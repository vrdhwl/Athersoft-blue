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
  const endDate = new Date();
  const startDate = new Date(endDate);
  startDate.setUTCDate(endDate.getUTCDate() - (range - 1));
  const formatDate = (date: Date) => date.toISOString().slice(0, 10);
  const graphBase = "https://graph.facebook.com/v21.0";

  const metaFetch = (url: URL) =>
    fetch(url, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });

  const accountUrl = new URL(`${graphBase}/act_${accountId}`);
  accountUrl.searchParams.set(
    "fields",
    "id,name,currency,account_status,business_name,amount_spent,balance,spend_cap,min_daily_budget",
  );

  const performanceFields =
    "campaign_name,adset_name,ad_name,spend,impressions,clicks,unique_clicks,ctr,unique_ctr,cpc,cpm,cpp,frequency,reach,inline_link_clicks,inline_post_engagement,actions,action_values,cost_per_action_type";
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
  insightsUrl.searchParams.set(
    "time_range",
    JSON.stringify({ since: formatDate(startDate), until: formatDate(endDate) }),
  );
  if (section === "audience") {
    insightsUrl.searchParams.set("breakdowns", "age,gender");
  }

  try {
    const accountResponse = await metaFetch(accountUrl);
    const accountPayload = (await accountResponse.json()) as Record<string, unknown> & MetaErrorPayload;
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
        account: accountPayload,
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
      let pageId = process.env.META_PAGE_ID?.trim();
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
          account: accountPayload,
          range,
          forms: [],
          setup: "No accessible Facebook Page was found. Connect a Page to the Meta account with lead-form access.",
        });
      }
      if (!pageAccessToken) {
        return NextResponse.json({
          configured: true,
          account: accountPayload,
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
      return NextResponse.json({
        configured: true,
        account: accountPayload,
        range,
        forms: Array.isArray(formsPayload.data) ? formsPayload.data : [],
        error: formsResponse.ok ? undefined : formsPayload.error?.message,
      });
    }

    if (section === "account") {
      return NextResponse.json({
        configured: true,
        account: accountPayload,
        range,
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
        account: accountPayload,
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
      account: accountPayload,
      range,
      totals: {
        spend,
        impressions,
        clicks,
        reach,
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
