import { NextRequest, NextResponse } from "next/server";
import { getDashboardSession } from "@/lib/dashboard-auth";

type MetaErrorPayload = {
  error?: {
    code?: number;
    message?: string;
  };
};

// Server-only Meta proxy. Every result is read-only and requires the dashboard session.
export async function GET(request: NextRequest) {
  if (!(await getDashboardSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const token = process.env.META_ACCESS_TOKEN;
  const accountId = process.env.META_AD_ACCOUNT_ID?.replace(/^act_/, "");
  if (!token || !accountId) {
    return NextResponse.json(
      {
        configured: false,
        message: "Add META_ACCESS_TOKEN and META_AD_ACCOUNT_ID in Vercel environment variables.",
      },
      { status: 200 },
    );
  }

  const range = request.nextUrl.searchParams.get("range") === "30d" ? 30 : 7;
  const section = request.nextUrl.searchParams.get("section") || "overview";
  const graphBase = "https://graph.facebook.com/v25.0";

  const minorUnitFields = [
    "amount_spent",
    "balance",
    "spend_cap",
    "min_daily_budget",
  ];
  const normalizeAccount = (account: Record<string, unknown>) => {
    const normalized = { ...account };
    for (const field of minorUnitFields) {
      if (normalized[field] !== undefined && normalized[field] !== null) {
        const value = Number(normalized[field]);
        if (Number.isFinite(value)) normalized[field] = value / 100;
      }
    }
    return normalized;
  };
  const leadActionPriority = [
    "lead",
    "onsite_conversion.lead_grouped",
    "onsite_conversion.lead",
    "offsite_conversion.fb_pixel_lead",
    "onsite_conversion.leadgen_grouped",
    "leadgen.other",
  ];
  const getLeadResults = (rows: Array<Record<string, unknown>>) => {
    const actionsByType = rows.flatMap((row) =>
      Array.isArray(row.actions)
        ? (row.actions as Array<Record<string, unknown>>)
        : [],
    );
    const availableTypes = new Set(
      actionsByType.map((action) => String(action.action_type || "").toLowerCase()),
    );
    const totalForType = (type: string) =>
      actionsByType.reduce((total, action) => {
        if (String(action.action_type || "").toLowerCase() !== type) return total;
        const value = Number(action.value || 0);
        return total + (Number.isFinite(value) ? value : 0);
      }, 0);
    // Meta can report one conversion under multiple overlapping action types.
    // Pick one canonical type instead of adding all "lead"-named types together.
    const actionType =
      leadActionPriority.find((type) => availableTypes.has(type) && totalForType(type) > 0) ||
      leadActionPriority.find((type) => availableTypes.has(type)) ||
      Array.from(availableTypes).find((type) => type === "lead");
    const leads = actionType ? totalForType(actionType) : 0;
    const breakdown = Array.from(availableTypes)
      .filter((type) => /lead/.test(type))
      .map((type) => ({ actionType: type, count: totalForType(type) }))
      .filter((action) => action.count > 0)
      .sort((a, b) => b.count - a.count);
    return { leads, actionType: actionType || null, breakdown };
  };
  const costPerLead = (rows: Array<Record<string, unknown>>, leads: number) => {
    const spend = rows.reduce((total, row) => {
      const value = Number(row.spend || 0);
      return total + (Number.isFinite(value) ? value : 0);
    }, 0);
    return leads > 0 ? spend / leads : 0;
  };

  const metaFetch = (url: URL) =>
    fetch(url, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });

  const accountUrl = new URL(`${graphBase}/act_${accountId}`);
  accountUrl.searchParams.set(
    "fields",
    "id,name,currency,account_status,business_name,amount_spent,balance,spend_cap,min_daily_budget,timezone_id,timezone_name,timezone_offset_hours_utc,disable_reason,age,capabilities,media_agency,partner,owner",
  );

  const performanceFields =
    [
      "account_id","account_name","campaign_id","campaign_name","adset_id","adset_name","ad_id","ad_name",
      "objective","date_start","date_stop",
      "spend","impressions","reach","frequency","cpm","cpp",
      "clicks","ctr","cpc","unique_clicks","unique_ctr","cost_per_unique_click",
      "inline_link_clicks","inline_link_click_ctr","cost_per_inline_link_click",
      "outbound_clicks","outbound_clicks_ctr",
      "actions","cost_per_action_type","action_values","purchase_roas","conversions","cost_per_conversion",
      "video_play_actions","video_p25_watched_actions","video_p50_watched_actions","video_p75_watched_actions","video_p100_watched_actions","video_avg_time_watched_actions",
      "quality_ranking","engagement_rate_ranking","conversion_rate_ranking",
    ].join(",");
  const insightsUrl = new URL(`${graphBase}/act_${accountId}/insights`);
  insightsUrl.searchParams.set("fields", performanceFields);
  insightsUrl.searchParams.set(
    "level",
    section === "campaigns"
      ? "campaign"
      : section === "adsets"
        ? "adset"
        : section === "ads"
          ? "ad"
          : "account",
  );
  insightsUrl.searchParams.set("time_increment", "1");
  insightsUrl.searchParams.set("date_preset", range === 30 ? "last_30d" : "last_7d");
  if (section === "audience") {
    insightsUrl.searchParams.set("breakdowns", "age,gender");
  }

  try {
    const accountResponse = await metaFetch(accountUrl);
    const accountPayload = (await accountResponse.json()) as Record<string, unknown> & MetaErrorPayload;
    const normalizedAccount = normalizeAccount(accountPayload);
    if (!accountResponse.ok) {
      const metaError = accountPayload.error;
      const invalidToken =
        metaError?.code === 190 ||
        /access token|oauth|cannot parse/i.test(metaError?.message || "");
      return NextResponse.json(
        {
          configured: true,
          error: invalidToken
            ? "The Meta connection needs a valid server-side access token."
            : metaError?.message || "Meta account request failed",
        },
        { status: 502 },
      );
    }

    if (section === "full") {
      const accountInsightsUrl = new URL(`${graphBase}/act_${accountId}/insights`);
      accountInsightsUrl.searchParams.set("fields", performanceFields);
      accountInsightsUrl.searchParams.set("level", "account");
      accountInsightsUrl.searchParams.set("time_increment", "1");
      accountInsightsUrl.searchParams.set("date_preset", range === 30 ? "last_30d" : "last_7d");

      const campaignInsightsUrl = new URL(`${graphBase}/act_${accountId}/insights`);
      campaignInsightsUrl.searchParams.set(
        "fields",
        "campaign_id,campaign_name,objective,spend,actions,cost_per_action_type",
      );
      campaignInsightsUrl.searchParams.set("level", "campaign");
      campaignInsightsUrl.searchParams.set("date_preset", range === 30 ? "last_30d" : "last_7d");

      const breakdownBase = new URL(`${graphBase}/act_${accountId}/insights`);
      breakdownBase.searchParams.set("fields", performanceFields);
      breakdownBase.searchParams.set("level", "account");
      breakdownBase.searchParams.set("date_preset", range === 30 ? "last_30d" : "last_7d");

      const campaignUrl = new URL(`${graphBase}/act_${accountId}/campaigns`);
      campaignUrl.searchParams.set(
        "fields",
        "id,name,status,effective_status,objective,bid_strategy,budget_remaining,daily_budget,lifetime_budget,configured_status,start_time,stop_time,created_time,updated_time,buying_type,special_ad_categories,special_ad_category_country,bid_amount,spend_cap,issues_info",
      );
      const adsetUrl = new URL(`${graphBase}/act_${accountId}/adsets`);
      adsetUrl.searchParams.set(
        "fields",
        "id,name,status,effective_status,campaign_id,daily_budget,lifetime_budget,budget_remaining,bid_strategy,bid_amount,billing_event,optimization_goal,targeting,start_time,end_time,created_time,updated_time,configured_status,issues_info,attribution_spec,pacing_type,promoted_object",
      );
      const adsUrl = new URL(`${graphBase}/act_${accountId}/ads`);
      adsUrl.searchParams.set(
        "fields",
        "id,name,status,effective_status,campaign_id,adset_id,creative{id,name,title,body,call_to_action_type,thumbnail_url,image_url,video_id,object_story_spec,asset_feed_spec,product_set_id,effective_object_story_id},configured_status,created_time,updated_time,tracking_specs,conversion_specs",
      );
      const pagesUrl = new URL(`${graphBase}/me/accounts`);
      pagesUrl.searchParams.set(
        "fields",
        "id,name,category,fan_count,followers_count,link,verification_status,tasks,about,website,phone,location,emails,access_token,instagram_business_account{id,username,name,profile_picture_url,followers_count,follows_count,media_count,biography,website}",
      );

      const demographicsUrl = new URL(breakdownBase);
      demographicsUrl.searchParams.set("breakdowns", "age,gender");
      const countryUrl = new URL(breakdownBase);
      countryUrl.searchParams.set("breakdowns", "country");
      const placementUrl = new URL(breakdownBase);
      placementUrl.searchParams.set("breakdowns", "publisher_platform,platform_position");
      const deviceUrl = new URL(breakdownBase);
      deviceUrl.searchParams.set("breakdowns", "device_platform");

      const [
        accountInsightsResponse,
        campaignInsightsResponse,
        campaignsResponse,
        adsetsResponse,
        adsResponse,
        demographicsResponse,
        countryResponse,
        placementResponse,
        deviceResponse,
        pagesResponse,
      ] = await Promise.all([
        metaFetch(accountInsightsUrl),
        metaFetch(campaignInsightsUrl),
        metaFetch(campaignUrl),
        metaFetch(adsetUrl),
        metaFetch(adsUrl),
        metaFetch(demographicsUrl),
        metaFetch(countryUrl),
        metaFetch(placementUrl),
        metaFetch(deviceUrl),
        metaFetch(pagesUrl),
      ]);

      const json = async (response: Response) =>
        (await response.json()) as Record<string, unknown> & MetaErrorPayload;
      const [
        accountInsights,
        campaignInsights,
        campaigns,
        adsets,
        ads,
        demographics,
        countries,
        placements,
        devices,
        pages,
      ] = await Promise.all([
        json(accountInsightsResponse),
        json(campaignInsightsResponse),
        json(campaignsResponse),
        json(adsetsResponse),
        json(adsResponse),
        json(demographicsResponse),
        json(countryResponse),
        json(placementResponse),
        json(deviceResponse),
        json(pagesResponse),
      ]);

      const rows = Array.isArray(accountInsights.data)
        ? (accountInsights.data as Array<Record<string, unknown>>)
        : [];
      console.info("[meta-insights]", {
        range,
        level: "account",
        datePreset: range === 30 ? "last_30d" : "last_7d",
        status: accountInsightsResponse.status,
        response: accountInsights,
      });
      const sum = (key: string) =>
        rows.reduce((total, row) => {
          const value = Number(row[key] ?? 0);
          return total + (Number.isFinite(value) ? value : 0);
        }, 0);

      const spend = sum("spend");
      const impressions = sum("impressions");
      const clicks = sum("clicks");
      const reach = sum("reach");
      const cpc = sum("cpc");
      const cpm = sum("cpm");
      const campaignResultRows = Array.isArray(campaignInsights.data)
        ? (campaignInsights.data as Array<Record<string, unknown>>)
        : [];
      console.info("[meta-campaign-insights]", {
        range,
        level: "campaign",
        datePreset: range === 30 ? "last_30d" : "last_7d",
        status: campaignInsightsResponse.status,
        response: campaignInsights,
      });

      // Ads Manager reports results per campaign. Select one result type within each
      // campaign, then sum those campaign totals to avoid account-level action overlap.
      const leadBreakdown = campaignInsightsResponse.ok
        ? campaignResultRows.map((row) => {
            const result = getLeadResults([row]);
            return {
              campaignId: typeof row.campaign_id === "string" ? row.campaign_id : undefined,
              campaignName: typeof row.campaign_name === "string" ? row.campaign_name : undefined,
              objective: typeof row.objective === "string" ? row.objective : undefined,
              spend: Number(row.spend || 0),
              actionType: result.actionType,
              leads: result.leads,
              reportedLeadActions: result.breakdown,
            };
          })
        : [];
      const accountLeadResult = getLeadResults(rows);
      const leads = campaignInsightsResponse.ok
        ? leadBreakdown.reduce((total, campaign) => total + campaign.leads, 0)
        : accountLeadResult.leads;
      const leadActionType = campaignInsightsResponse.ok
        ? Array.from(new Set(leadBreakdown.map((campaign) => campaign.actionType).filter(Boolean))).join(", ") || null
        : accountLeadResult.actionType;
      console.info("[meta-lead-results]", {
        source: campaignInsightsResponse.ok ? "campaign insights" : "account insights fallback",
        leads,
        leadBreakdown,
      });

      return NextResponse.json({
        configured: true,
        account: normalizedAccount,
        range,
        totals: {
          spend,
          impressions,
          clicks,
          reach,
          leads,
          costPerLead: costPerLead(rows, leads),
          leadActionType,
          cpc: rows.length ? cpc / rows.length : 0,
          cpm: rows.length ? cpm / rows.length : 0,
          ctr: impressions ? (clicks / impressions) * 100 : 0,
        },
        days: rows,
        leadBreakdown,
        campaigns: Array.isArray(campaigns.data) ? campaigns.data : [],
        adsets: Array.isArray(adsets.data) ? adsets.data : [],
        ads: Array.isArray(ads.data) ? ads.data : [],
        breakdowns: {
          demographics: Array.isArray(demographics.data) ? demographics.data : [],
          countries: Array.isArray(countries.data) ? countries.data : [],
          placements: Array.isArray(placements.data) ? placements.data : [],
          devices: Array.isArray(devices.data) ? devices.data : [],
        },
        pages: Array.isArray(pages.data)
          ? pages.data.map((page: Record<string, unknown>) => ({
              id: page.id,
              name: page.name,
              category: page.category,
              fan_count: page.fan_count,
              followers_count: page.followers_count,
              link: page.link,
              verification_status: page.verification_status,
              tasks: page.tasks,
              about: page.about,
              website: page.website,
              phone: page.phone,
              location: page.location,
              emails: page.emails,
              instagram: page.instagram_business_account,
            }))
          : [],
        warnings: {
          accountInsights: accountInsightsResponse.ok ? undefined : accountInsights.error?.message,
          campaigns: campaignsResponse.ok ? undefined : campaigns.error?.message,
          adsets: adsetsResponse.ok ? undefined : adsets.error?.message,
          ads: adsResponse.ok ? undefined : ads.error?.message,
          demographics: demographicsResponse.ok ? undefined : demographics.error?.message,
          countries: countryResponse.ok ? undefined : countries.error?.message,
          placements: placementResponse.ok ? undefined : placements.error?.message,
          devices: deviceResponse.ok ? undefined : devices.error?.message,
          pages: pagesResponse.ok ? undefined : pages.error?.message,
        },
      });
    }

    if (section === "social") {
      const pagesUrl = new URL(`${graphBase}/me/accounts`);
      pagesUrl.searchParams.set(
        "fields",
        "id,name,category,fan_count,followers_count,link,verification_status,instagram_business_account{id,username,name,profile_picture_url,followers_count,follows_count,media_count}",
      );
      const pagesResponse = await metaFetch(pagesUrl);
      const pagesPayload = (await pagesResponse.json()) as Record<string, unknown> & MetaErrorPayload;
      return NextResponse.json({
        configured: true,
        account: normalizedAccount,
        range,
        pages: Array.isArray(pagesPayload.data)
          ? pagesPayload.data.map((page: Record<string, unknown>) => ({
              id: page.id,
              name: page.name,
              category: page.category,
              fan_count: page.fan_count,
              followers_count: page.followers_count,
              link: page.link,
              verification_status: page.verification_status,
              instagram: page.instagram_business_account,
            }))
          : [],
        error: pagesResponse.ok ? undefined : pagesPayload.error?.message,
      });
    }

    if (section === "leads") {
      let pageId = process.env.META_PAGE_ID?.trim() || "1497585216772566";
      let pageAccessToken = process.env.META_PAGE_ACCESS_TOKEN?.trim();

      // Lead endpoints require a Page Access Token. Discover it from the same
      // server token and, if needed, keep META_PAGE_ACCESS_TOKEN as an override.
      const pagesUrl = new URL(`${graphBase}/me/accounts`);
      pagesUrl.searchParams.set(
        "fields",
        pageId ? "id,name,access_token" : "id,name,access_token",
      );
      const pagesResponse = await metaFetch(pagesUrl);
      const pagesPayload = (await pagesResponse.json()) as Record<string, unknown> & MetaErrorPayload;
      if (pagesResponse.ok) {
        const pages = Array.isArray(pagesPayload.data)
          ? (pagesPayload.data as Array<Record<string, unknown>>)
          : [];
        const matchedPage = pageId
          ? pages.find((page) => page.id === pageId)
          : pages[0];
        if (matchedPage) {
          pageId = typeof matchedPage.id === "string" ? matchedPage.id : pageId;
          pageAccessToken =
            typeof matchedPage.access_token === "string"
              ? matchedPage.access_token
              : pageAccessToken;
        }
      }

      if (!pageId) {
        return NextResponse.json({
          configured: true,
          account: normalizedAccount,
          range,
          forms: [],
          setup: "No accessible Facebook Page was found. Connect a Page to the Meta account with lead-form access.",
        });
      }
      if (!pageAccessToken) {
        return NextResponse.json({
          configured: true,
          account: normalizedAccount,
          range,
          forms: [],
          setup: "A Facebook Page is visible, but no Page Access Token was returned. Check Page and Lead Ads permissions.",
        });
      }

      const formsUrl = new URL(`${graphBase}/${pageId}/leadgen_forms`);
      formsUrl.searchParams.set(
        "fields",
        "id,name,status,leads_count,created_time,updated_time,questions",
      );
      const formsResponse = await fetch(formsUrl, {
        cache: "no-store",
        headers: { Authorization: `Bearer ${pageAccessToken}` },
      });
      const formsPayload = (await formsResponse.json()) as Record<string, unknown> & MetaErrorPayload;
      const activeForms = Array.isArray(formsPayload.data)
        ? (formsPayload.data as Array<Record<string, unknown>>).filter(
            (form) => String(form.status || "").toUpperCase() !== "ARCHIVED",
          )
        : [];
      return NextResponse.json({
        configured: true,
        account: normalizedAccount,
        range,
        forms: activeForms,
        error: formsResponse.ok ? undefined : formsPayload.error?.message,
      });
    }

    if (section === "account") {
      const summaryUrl = new URL(`${graphBase}/act_${accountId}/insights`);
      summaryUrl.searchParams.set(
        "fields",
        "spend,impressions,reach,clicks,ctr,cpc,cpm,frequency,unique_clicks,unique_ctr,outbound_clicks,actions,video_play_actions",
      );
      summaryUrl.searchParams.set("level", "account");
      summaryUrl.searchParams.set("date_preset", range === 30 ? "last_30d" : "last_7d");

      const campaignResultsUrl = new URL(`${graphBase}/act_${accountId}/insights`);
      campaignResultsUrl.searchParams.set(
        "fields",
        "campaign_id,campaign_name,objective,spend,actions",
      );
      campaignResultsUrl.searchParams.set("level", "campaign");
      campaignResultsUrl.searchParams.set("date_preset", range === 30 ? "last_30d" : "last_7d");

      const campaignsUrl = new URL(`${graphBase}/act_${accountId}/campaigns`);
      campaignsUrl.searchParams.set(
        "fields",
        "id,name,status,effective_status,objective,daily_budget,lifetime_budget,budget_remaining,start_time,stop_time,issues_info",
      );
      const adsetsUrl = new URL(`${graphBase}/act_${accountId}/adsets`);
      adsetsUrl.searchParams.set(
        "fields",
        "id,name,status,effective_status,campaign_id,optimization_goal,billing_event,daily_budget,lifetime_budget,budget_remaining,issues_info",
      );
      const adsUrl = new URL(`${graphBase}/act_${accountId}/ads`);
      adsUrl.searchParams.set(
        "fields",
        "id,name,status,effective_status,campaign_id,adset_id,created_time,creative{id,name,title,call_to_action_type}",
      );
      const pagesUrl = new URL(`${graphBase}/me/accounts`);
      pagesUrl.searchParams.set(
        "fields",
        "id,name,category,fan_count,followers_count,website,verification_status,instagram_business_account{id,username,name,followers_count,follows_count,media_count,website}",
      );

      const [
        summaryResponse,
        campaignResultsResponse,
        campaignsResponse,
        adsetsResponse,
        adsResponse,
        pagesResponse,
        trendResponse,
      ] = await Promise.all([
        metaFetch(summaryUrl),
        metaFetch(campaignResultsUrl),
        metaFetch(campaignsUrl),
        metaFetch(adsetsUrl),
        metaFetch(adsUrl),
        metaFetch(pagesUrl),
        metaFetch(insightsUrl),
      ]);
      const [
        summaryPayload,
        campaignResultsPayload,
        campaignsPayload,
        adsetsPayload,
        adsPayload,
        pagesPayload,
        trendPayload,
      ] = await Promise.all([
        summaryResponse.json() as Promise<Record<string, unknown> & MetaErrorPayload>,
        campaignResultsResponse.json() as Promise<Record<string, unknown> & MetaErrorPayload>,
        campaignsResponse.json() as Promise<Record<string, unknown> & MetaErrorPayload>,
        adsetsResponse.json() as Promise<Record<string, unknown> & MetaErrorPayload>,
        adsResponse.json() as Promise<Record<string, unknown> & MetaErrorPayload>,
        pagesResponse.json() as Promise<Record<string, unknown> & MetaErrorPayload>,
        trendResponse.json() as Promise<Record<string, unknown> & MetaErrorPayload>,
      ]);
      if (!summaryResponse.ok) {
        return NextResponse.json(
          { configured: true, error: summaryPayload.error?.message || "Meta account insights request failed" },
          { status: 502 },
        );
      }

      const summaryRows = Array.isArray(summaryPayload.data)
        ? (summaryPayload.data as Array<Record<string, unknown>>)
        : [];
      const summary = summaryRows[0] || {};
      const sumActionValues = (rows: Array<Record<string, unknown>>, key: string) =>
        rows.reduce((total, row) => {
          if (!Array.isArray(row[key])) return total;
          return total + (row[key] as Array<Record<string, unknown>>).reduce((actionTotal, action) => {
            const value = Number(action.value || 0);
            return actionTotal + (Number.isFinite(value) ? value : 0);
          }, 0);
        }, 0);
      const campaignResultRows = Array.isArray(campaignResultsPayload.data)
        ? (campaignResultsPayload.data as Array<Record<string, unknown>>)
        : [];
      const leadBreakdown = campaignResultsResponse.ok
        ? campaignResultRows.map((row) => {
            const result = getLeadResults([row]);
            return {
              campaignId: typeof row.campaign_id === "string" ? row.campaign_id : undefined,
              campaignName: typeof row.campaign_name === "string" ? row.campaign_name : undefined,
              objective: typeof row.objective === "string" ? row.objective : undefined,
              actionType: result.actionType,
              leads: result.leads,
              reportedLeadActions: result.breakdown,
            };
          })
        : [];
      const leads = campaignResultsResponse.ok
        ? leadBreakdown.reduce((total, campaign) => total + campaign.leads, 0)
        : getLeadResults(summaryRows).leads;
      const spend = Number(summary.spend || 0);
      const impressions = Number(summary.impressions || 0);
      const clicks = Number(summary.clicks || 0);
      const trendRows = Array.isArray(trendPayload.data)
        ? (trendPayload.data as Array<Record<string, unknown>>)
        : [];
      const objectRows = (payload: Record<string, unknown>) =>
        Array.isArray(payload.data) ? payload.data : [];
      const pageRows = objectRows(pagesPayload).map((page) => {
        const pageData = page as Record<string, unknown>;
        return {
          id: pageData.id,
          name: pageData.name,
          category: pageData.category,
          fan_count: pageData.fan_count,
          followers_count: pageData.followers_count,
          website: pageData.website,
          verification_status: pageData.verification_status,
          instagram: pageData.instagram_business_account,
        };
      });

      return NextResponse.json({
        configured: true,
        account: normalizedAccount,
        range,
        totals: {
          spend,
          impressions,
          reach: Number(summary.reach || 0),
          clicks,
          leads,
          costPerLead: leads > 0 ? spend / leads : 0,
          ctr: Number(summary.ctr || 0),
          cpc: Number(summary.cpc || 0),
          cpm: Number(summary.cpm || 0),
          frequency: Number(summary.frequency || 0),
          uniqueClicks: Number(summary.unique_clicks || 0),
          uniqueCtr: Number(summary.unique_ctr || 0),
          outboundClicks: sumActionValues(summaryRows, "outbound_clicks"),
          videoPlays: sumActionValues(summaryRows, "video_play_actions"),
        },
        days: trendRows,
        campaigns: objectRows(campaignsPayload),
        adsets: objectRows(adsetsPayload),
        ads: objectRows(adsPayload),
        pages: pageRows,
        leadBreakdown,
        warnings: {
          campaignResults: campaignResultsResponse.ok ? undefined : campaignResultsPayload.error?.message,
          campaigns: campaignsResponse.ok ? undefined : campaignsPayload.error?.message,
          adsets: adsetsResponse.ok ? undefined : adsetsPayload.error?.message,
          ads: adsResponse.ok ? undefined : adsPayload.error?.message,
          pages: pagesResponse.ok ? undefined : pagesPayload.error?.message,
          dailyTrend: trendResponse.ok ? undefined : trendPayload.error?.message,
        },
      });
    }

    if (section === "campaigns" || section === "adsets" || section === "ads") {
      const collection =
        section === "campaigns" ? "campaigns" : section === "adsets" ? "adsets" : "ads";
      const objectUrl = new URL(`${graphBase}/act_${accountId}/${collection}`);
      objectUrl.searchParams.set(
        "fields",
        section === "campaigns"
          ? "id,name,status,effective_status,objective,daily_budget,lifetime_budget,configured_status,start_time,stop_time,created_time,buying_type"
          : section === "adsets"
            ? "id,name,status,effective_status,optimization_goal,bid_strategy,daily_budget,lifetime_budget,start_time,end_time,created_time,campaign_id"
            : "id,name,status,effective_status,creative{id,name,title,thumbnail_url,object_story_spec},campaign_id,adset_id,created_time",
      );
      const [objectsResponse, insightsResponse] = await Promise.all([
        metaFetch(objectUrl),
        metaFetch(insightsUrl),
      ]);
      const objectsPayload = (await objectsResponse.json()) as Record<string, unknown> & MetaErrorPayload;
      const insightsPayload = (await insightsResponse.json()) as Record<string, unknown> & MetaErrorPayload;
      return NextResponse.json({
        configured: true,
        account: normalizedAccount,
        range,
        objects: Array.isArray(objectsPayload.data) ? objectsPayload.data : [],
        insights: Array.isArray(insightsPayload.data) ? insightsPayload.data : [],
        error: !objectsResponse.ok
          ? objectsPayload.error?.message
          : !insightsResponse.ok
            ? insightsPayload.error?.message
            : undefined,
      });
    }

    const insightsResponse = await metaFetch(insightsUrl);
    const insightsPayload = (await insightsResponse.json()) as Record<string, unknown> & MetaErrorPayload;
    if (!insightsResponse.ok) {
      return NextResponse.json(
        { configured: true, error: insightsPayload.error?.message || "Meta insights request failed" },
        { status: 502 },
      );
    }
    const rows = Array.isArray(insightsPayload.data)
      ? (insightsPayload.data as Array<Record<string, unknown>>)
      : [];
    console.info("[meta-insights]", {
      range,
      level: section === "campaigns" ? "campaign" : section === "adsets" ? "adset" : section === "ads" ? "ad" : "account",
      datePreset: range === 30 ? "last_30d" : "last_7d",
      status: insightsResponse.status,
      response: insightsPayload,
    });
    const sum = (key: string) =>
      rows.reduce((total, row) => {
        const value = Number(row[key] ?? 0);
        return total + (Number.isFinite(value) ? value : 0);
      }, 0);
    const spend = sum("spend");
    const impressions = sum("impressions");
    const clicks = sum("clicks");
    const reach = sum("reach");
    const cpc = sum("cpc");
    const cpm = sum("cpm");

    return NextResponse.json({
      configured: true,
      account: normalizedAccount,
      range,
      totals: {
        spend,
        impressions,
        clicks,
        reach,
        leads: getLeadResults(rows).leads,
        costPerLead: costPerLead(rows, getLeadResults(rows).leads),
        cpc: rows.length ? cpc / rows.length : 0,
        cpm: rows.length ? cpm / rows.length : 0,
        ctr: impressions ? (clicks / impressions) * 100 : 0,
      },
      days: rows,
      insights: rows,
      breakdowns: section === "audience" ? rows : undefined,
    });
  } catch (error) {
    return NextResponse.json(
      {
        configured: true,
        error: error instanceof Error ? error.message : "Could not reach Meta",
      },
      { status: 502 },
    );
  }
}
