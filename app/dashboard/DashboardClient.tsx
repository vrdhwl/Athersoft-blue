"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./dashboard.module.css";

type MetaDay = {
  date_start?: string;
  spend?: string;
  impressions?: string;
  clicks?: string;
  reach?: string;
  ctr?: string;
  actions?: Array<{ action_type?: string; value?: string }>;
};

type MetaResponse = {
  configured?: boolean;
  message?: string;
  error?: string;
  account?: Record<string, unknown>;
  totals?: {
    spend: number;
    impressions: number;
    clicks: number;
    reach: number;
    leads: number;
    costPerLead: number;
    leadActionType?: string | null;
    cpc: number;
    cpm: number;
    ctr: number;
  };
  days?: MetaDay[];
  breakdowns?: {
    demographics?: Array<Record<string, unknown>>;
    countries?: Array<Record<string, unknown>>;
    placements?: Array<Record<string, unknown>>;
    devices?: Array<Record<string, unknown>>;
  };
  campaigns?: Array<Record<string, unknown>>;
  adsets?: Array<Record<string, unknown>>;
  ads?: Array<Record<string, unknown>>;
  pages?: Array<Record<string, unknown>>;
  leadBreakdown?: Array<{
    campaignId?: string;
    campaignName?: string;
    objective?: string;
    actionType?: string | null;
    leads: number;
    reportedLeadActions: Array<{ actionType: string; count: number }>;
  }>;
  warnings?: Record<string, string | undefined>;
};

const navSections = [
  ["Overview", "/dashboard"],
  ["Campaigns", "/dashboard/campaigns"],
  ["Ad sets", "/dashboard/adsets"],
  ["Ads", "/dashboard/ads"],
  ["Audience", "/dashboard/audience"],
  ["Social", "/dashboard/social"],
  ["Leads", "/dashboard/leads"],
  ["Account", "/dashboard/account"],
] as const;

function subscribeToClock(callback: () => void) {
  const timer = window.setInterval(callback, 60_000);
  return () => window.clearInterval(timer);
}

function getLocalClockSnapshot() {
  const now = new Date();
  const date = now.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "short",
  });
  return `${date}|${now.getHours()}`;
}

function getServerClockSnapshot() {
  return "";
}

function number(value: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value);
}

function currency(value: number, code = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: code,
    maximumFractionDigits: 0,
  }).format(value);
}

function text(value: unknown) {
  if (value === undefined || value === null || value === "") return "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function budget(value: unknown) {
  return currency(Number(value || 0) / 100);
}

function targetingSummary(value: unknown) {
  if (!value || typeof value !== "object") return "Targeting configuration";
  const targeting = value as Record<string, unknown>;
  const parts: string[] = [];
  const geo = targeting.geo_locations as Record<string, unknown> | undefined;
  if (geo?.cities && Array.isArray(geo.cities)) {
    const cities = geo.cities as Array<Record<string, unknown>>;
    parts.push(cities.map((city) => city.name).filter(Boolean).join(", "));
  } else if (geo?.countries) {
    parts.push(Array.isArray(geo.countries) ? geo.countries.join(", ") : String(geo.countries));
  }
  if (targeting.age_min || targeting.age_max) {
    parts.push(`Age ${targeting.age_min || 18}–${targeting.age_max || "65+"}`);
  }
  if (targeting.genders) parts.push("All genders");
  if (targeting.publisher_platforms && Array.isArray(targeting.publisher_platforms)) {
    parts.push(targeting.publisher_platforms.join(", "));
  }
  if (targeting.flexible_spec) parts.push("Interest / behavior targeting");
  return parts.join(" · ") || "Targeting configuration";
}

function creativeSummary(value: unknown) {
  if (!value || typeof value !== "object") return "Creative attached";
  const creative = value as Record<string, unknown>;
  const parts: string[] = [];
  if (creative.title) parts.push(String(creative.title));
  if (creative.body) parts.push(String(creative.body));
  if (creative.call_to_action_type) parts.push(`CTA · ${String(creative.call_to_action_type)}`);
  if (creative.thumbnail_url) parts.push("Thumbnail");
  if (creative.video_id) parts.push("Video");
  return parts.join(" · ") || "Creative attached";
}

// Full Meta overview: high-level KPIs, charts, account health, and compact entity details.
export default function DashboardClient() {
  const router = useRouter();
  const [range, setRange] = useState<"7d" | "30d">("7d");
  const [data, setData] = useState<MetaResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const clock = useSyncExternalStore(subscribeToClock, getLocalClockSnapshot, getServerClockSnapshot);
  const [localDate, hourText] = clock.split("|");
  const localHour = Number(hourText);

  useEffect(() => {
    let active = true;
    fetch(`/api/dashboard/meta?section=full&range=${range}`, { cache: "no-store" })
      .then(async (response) => {
        const payload = await response.json();
        if (response.status === 401) {
          router.replace("/login");
          return;
        }
        if (active) setData(payload);
      })
      .catch(() => active && setData({ configured: true, error: "Could not load Meta performance data." }))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [range, router]);

  async function logout() {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const totals = data?.totals;
  const account = data?.account || {};
  const currencyCode = String(account.currency || "INR");
  const days = useMemo(() => data?.days || [], [data?.days]);
  const placements = useMemo(() => data?.breakdowns?.placements || [], [data?.breakdowns?.placements]);
  const demographics = useMemo(() => data?.breakdowns?.demographics || [], [data?.breakdowns?.demographics]);
  const countryRows = data?.breakdowns?.countries || [];

  const spendChart = useMemo(() => {
    const values = days.map((day) => Number(day.spend || 0));
    const max = Math.max(...values, 1);
    const points = values.map((value, index) =>
      `${(index / Math.max(values.length - 1, 1)) * 100},${86 - (value / max) * 68}`,
    );
    return { values, points: points.join(" "), max };
  }, [days]);

  const platformMix = useMemo(() => {
    const totalsByPlatform = new Map<string, { spend: number; clicks: number; impressions: number }>();
    for (const row of placements) {
      const platform = String(row.publisher_platform || "Other");
      const current = totalsByPlatform.get(platform) || { spend: 0, clicks: 0, impressions: 0 };
      current.spend += Number(row.spend || 0);
      current.clicks += Number(row.clicks || 0);
      current.impressions += Number(row.impressions || 0);
      totalsByPlatform.set(platform, current);
    }
    return Array.from(totalsByPlatform.entries())
      .map(([name, value]) => ({ name, ...value }))
      .sort((a, b) => b.spend - a.spend);
  }, [placements]);

  const ageMix = useMemo(() => {
    const totalsByAge = new Map<string, { spend: number; impressions: number; clicks: number }>();
    for (const row of demographics) {
      const age = String(row.age || "Unknown");
      const current = totalsByAge.get(age) || { spend: 0, impressions: 0, clicks: 0 };
      current.spend += Number(row.spend || 0);
      current.impressions += Number(row.impressions || 0);
      current.clicks += Number(row.clicks || 0);
      totalsByAge.set(age, current);
    }
    return Array.from(totalsByAge.entries())
      .map(([name, value]) => ({ name, ...value }))
      .sort((a, b) => b.spend - a.spend);
  }, [demographics]);

  const spendCap = Number(account.spend_cap || 0);
  const amountSpent = Number(account.amount_spent || 0);
  const spendCapUsed = spendCap > 0 ? Math.min(100, (amountSpent / spendCap) * 100) : 0;

  return (
    <main className={styles.shell}>
      <header className={styles.compactHeader}>
        <Link className={styles.brandMark} href="/" aria-label="Athersoft home">
          <span>A</span>
          <strong>Athersoft</strong>
        </Link>
        <nav className={styles.compactNav} aria-label="Dashboard sections">
          {navSections.map(([label, href]) => (
            <Link key={href} href={href} className={label === "Overview" ? styles.activeTab : ""}>
              {label}
            </Link>
          ))}
        </nav>
        <button type="button" className={styles.signOut} onClick={logout} disabled={loggingOut}>
          {loggingOut ? "Signing out…" : "Sign out"}
        </button>
      </header>

      <div className={styles.content}>
        <section className={styles.greeting}>
          <div>
            <p>{localDate || "Your local time"}</p>
            <h1>Good <span>{clock ? localHour < 12 ? "morning" : localHour < 18 ? "afternoon" : "evening" : "day"}</span>.</h1>
          </div>
          <div className={styles.ranges} aria-label="Date range">
            {(["7d", "30d"] as const).map((option) => (
              <button
                type="button"
                key={option}
                data-active={range === option}
                onClick={() => {
                  setLoading(true);
                  setRange(option);
                }}
              >
                {option === "7d" ? "Last 7 days" : "Last 30 days"}
              </button>
            ))}
          </div>
        </section>

        {loading ? (
          <p className={styles.status}>Loading performance…</p>
        ) : data?.configured === false ? (
          <section className={styles.setup}><span>Meta connection</span><h2>One setup step remains.</h2><p>{data.message}</p></section>
        ) : data?.error ? (
          <section className={styles.setup}><span>Meta connection</span><h2>Couldn&apos;t refresh this view.</h2><p>{data.error}</p></section>
        ) : (
          <>
            <section className={styles.metrics} aria-label="Meta Ads totals">
              <article><span>Ad spend</span><strong>{totals ? currency(totals.spend, currencyCode) : "—"}</strong><small>Selected period</small></article>
              <article className={styles.leadMetric}>
                <span>Leads</span>
                <strong>{totals ? number(totals.leads || 0) : "—"}</strong>
                <small>{totals?.leadActionType ? `Campaign result · ${totals.leadActionType}` : "Lead submissions"}</small>
                {!!data?.leadBreakdown?.length && (
                  <details className={styles.leadAudit}>
                    <summary>How this total is counted</summary>
                    {data.leadBreakdown.map((campaign) => (
                      <div key={campaign.campaignId || campaign.campaignName}>
                        <b>{campaign.campaignName || "Campaign"}: {number(campaign.leads)}</b>
                        <small>Counted as {campaign.actionType || "no lead action"}</small>
                        {campaign.reportedLeadActions.length > 1 && (
                          <small>Other reported lead actions: {campaign.reportedLeadActions
                            .filter((action) => action.actionType !== campaign.actionType)
                            .map((action) => `${action.actionType} (${number(action.count)})`)
                            .join(", ")}</small>
                        )}
                      </div>
                    ))}
                  </details>
                )}
              </article>
              <article><span>Cost / lead</span><strong>{totals ? currency(totals.costPerLead || 0, currencyCode) : "—"}</strong><small>Blended rate</small></article>
              <article><span>Reach</span><strong>{totals ? number(totals.reach) : "—"}</strong><small>Unique people</small></article>
              <article><span>Clicks</span><strong>{totals ? number(totals.clicks) : "—"}</strong><small>Cost per click · {totals ? currency(totals.cpc, currencyCode) : "—"}</small></article>
              <article><span>Impressions</span><strong>{totals ? number(totals.impressions) : "—"}</strong><small>Selected period</small></article>
            </section>

            <section className={styles.analysisGrid}>
              <article className={styles.chartCard}>
                <div className={styles.cardHead}>
                  <div><span>Daily spend</span><strong>{currency(totals?.spend || 0, currencyCode)}</strong></div>
                  <small>{range === "7d" ? "7 day view" : "30 day view"}</small>
                </div>
                {spendChart.values.length ? (
                  <div className={styles.lineChart}>
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Daily spend trend">
                      <defs>
                        <linearGradient id="spend-area" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#83adff" stopOpacity=".3" />
                          <stop offset="100%" stopColor="#83adff" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <line x1="0" x2="100" y1="25" y2="25" />
                      <line x1="0" x2="100" y1="50" y2="50" />
                      <line x1="0" x2="100" y1="75" y2="75" />
                      {/* Anchor the trend fill to the chart baseline for faster scanning. */}
                      <polygon points={`0,100 ${spendChart.points} 100,100`} fill="url(#spend-area)" />
                      <polyline points={spendChart.points} />
                      {spendChart.values.map((value, index) => (
                        <circle
                          key={`${days[index]?.date_start}-${index}`}
                          cx={(index / Math.max(spendChart.values.length - 1, 1)) * 100}
                          cy={86 - (value / spendChart.max) * 68}
                          r="1.2"
                        />
                      ))}
                    </svg>
                    <div className={styles.chartDates}>
                      {days.filter((_, index) => index === 0 || index === days.length - 1).map((day) => (
                        <small key={day.date_start}>{day.date_start?.slice(5) || ""}</small>
                      ))}
                    </div>
                  </div>
                ) : <p className={styles.status}>No daily activity in this range.</p>}
              </article>

              <article className={styles.funnelCard}>
                <div className={styles.cardHead}><div><span>Delivery funnel</span><strong>From reach to lead</strong></div></div>
                <div className={styles.funnel}>
                  {[
                    ["Reach", totals?.reach || 0],
                    ["Impressions", totals?.impressions || 0],
                    ["Clicks", totals?.clicks || 0],
                    ["Leads", totals?.leads || 0],
                  ].map(([label, value], index) => {
                    const numeric = Number(value);
                    const reachValue = Number(totals?.reach || 1);
                    const width = 100 - index * 15;
                    return (
                      <div className={styles.funnelStep} key={String(label)} style={{ width: `${width}%` }}>
                        <span>{label}</span><strong>{number(numeric)}</strong>
                        <small>{index === 0 ? "100%" : `${Math.max(0, (numeric / reachValue) * 100).toFixed(index === 3 ? 2 : 1)}% of reach`}</small>
                      </div>
                    );
                  })}
                </div>
              </article>

              <article className={styles.platformCard}>
                <div className={styles.cardHead}><div><span>Platform mix</span><strong>Spend</strong></div></div>
                <div className={styles.platformBars}>
                  {platformMix.map((platform) => {
                    const max = Math.max(...platformMix.map((item) => item.spend), 1);
                    return (
                      <div key={platform.name}>
                        <div><b>{platform.name === "facebook" ? "Facebook" : platform.name === "instagram" ? "Instagram" : "Audience Network"}</b><strong>{number(platform.spend)}</strong></div>
                        <i><span style={{ width: `${(platform.spend / max) * 100}%` }} /></i>
                        <small>{number(platform.clicks)} clicks · {number(platform.impressions)} impressions</small>
                      </div>
                    );
                  })}
                  {!platformMix.length && <p className={styles.status}>No platform breakdown yet.</p>}
                </div>
              </article>

              <article className={styles.audienceCard}>
                <div className={styles.cardHead}><div><span>Audience</span><strong>Age distribution</strong></div></div>
                <div className={styles.ageBars}>
                  {ageMix.map((age) => {
                    const max = Math.max(...ageMix.map((item) => item.spend), 1);
                    return (
                      <div key={age.name}>
                        <small>{age.name}</small>
                        <i><span style={{ height: `${(age.spend / max) * 100}%` }} /></i>
                        <b>{number(age.spend)}</b>
                      </div>
                    );
                  })}
                  {!ageMix.length && <p className={styles.status}>No audience breakdown yet.</p>}
                </div>
              </article>
            </section>

            <section className={styles.healthGrid}>
              <article className={styles.healthCard}>
                <div className={styles.cardHead}><div><span>Account health</span><strong>Spending limit</strong></div></div>
                <div className={styles.capGauge}>
                  <div className={styles.ring} style={{ "--progress": `${spendCapUsed * 3.6}deg` } as React.CSSProperties}>
                    <div><strong>{spendCapUsed.toFixed(0)}%</strong><small>used</small></div>
                  </div>
                  <dl>
                    <div><dt>Spent</dt><dd>{currency(amountSpent, currencyCode)}</dd></div>
                    <div><dt>Limit</dt><dd>{currency(spendCap, currencyCode)}</dd></div>
                    <div><dt>Remaining</dt><dd>{currency(Math.max(0, spendCap - amountSpent), currencyCode)}</dd></div>
                  </dl>
                </div>
              </article>

              <article className={styles.countryCard}>
                <div className={styles.cardHead}><div><span>Location</span><strong>Country</strong></div></div>
                {countryRows.map((country) => (
                  <div className={styles.countryRow} key={String(country.country)}>
                    <span className={styles.countryCode}>{String(country.country || "—")}</span>
                    <div><b>{number(Number(country.spend || 0))}</b><small>{number(Number(country.impressions || 0))} impressions</small></div>
                  </div>
                ))}
                {!countryRows.length && <p className={styles.status}>No country data.</p>}
              </article>

              <article className={styles.pageCard}>
                <div className={styles.cardHead}><div><span>Connected asset</span><strong>Facebook Page</strong></div></div>
                {(data?.pages || []).slice(0, 1).map((page) => (
                  <div className={styles.assetDetails} key={String(page.id)}>
                    <div className={styles.assetMark}>A</div>
                    <div><strong>{text(page.name)}</strong><small>Page ID · {text(page.id)}</small></div>
                    <dl>
                      <div><dt>Category</dt><dd>{text(page.category)}</dd></div>
                      <div><dt>Followers</dt><dd>{number(Number(page.followers_count || page.fan_count || 0))}</dd></div>
                    </dl>
                  </div>
                ))}
                {!data?.pages?.length && <p className={styles.status}>No connected page found.</p>}
              </article>
            </section>

            <section className={styles.entityGrid}>
              <article className={styles.entityCard}>
                <div className={styles.cardHead}>
                  <div><span>Campaign</span><strong>{text(data?.campaigns?.[0]?.name)}</strong></div>
                  <Link href="/dashboard/campaigns">View all</Link>
                </div>
                {(data?.campaigns || []).map((campaign) => (
                  <div className={styles.entityRow} key={String(campaign.id)}>
                    <div><i className={styles.liveDot} /><strong>{text(campaign.name)}</strong><small>{text(campaign.objective)}</small></div>
                    <dl>
                      <div><dt>Status</dt><dd>{text(campaign.effective_status || campaign.status)}</dd></div>
                      <div><dt>Budget</dt><dd>{budget(campaign.daily_budget || campaign.lifetime_budget)}</dd></div>
                      <div><dt>Remaining</dt><dd>{budget(campaign.budget_remaining)}</dd></div>
                    </dl>
                  </div>
                ))}
              </article>

              <article className={styles.entityCard}>
                <div className={styles.cardHead}>
                  <div><span>Active ad set</span><strong>{text(data?.adsets?.[0]?.name)}</strong></div>
                  <Link href="/dashboard/adsets">View all</Link>
                </div>
                {(data?.adsets || []).map((adset) => (
                  <div className={styles.targetRow} key={String(adset.id)}>
                    <div><span>Targeting</span><strong>{targetingSummary(adset.targeting)}</strong></div>
                    <dl>
                      <div><dt>Optimization</dt><dd>{text(adset.optimization_goal)}</dd></div>
                      <div><dt>Budget</dt><dd>{budget(adset.daily_budget || adset.lifetime_budget)}</dd></div>
                    </dl>
                  </div>
                ))}
              </article>

              <article className={styles.entityCard}>
                <div className={styles.cardHead}>
                  <div><span>Top creative</span><strong>Active ad</strong></div>
                  <Link href="/dashboard/ads">View all</Link>
                </div>
                {(data?.ads || []).map((ad) => (
                  <div className={styles.creativeRow} key={String(ad.id)}>
                    <div className={styles.creativeThumb}><span>A</span></div>
                    <div><strong>{text((ad.creative as Record<string, unknown> | undefined)?.name)}</strong><p>{creativeSummary(ad.creative)}</p></div>
                    <small>{text(ad.effective_status || ad.status)}</small>
                  </div>
                ))}
              </article>
            </section>

            <details className={styles.rawDetails}>
              <summary>Technical account details <small>{text(account.timezone_name)} · {text(account.age)} days</small></summary>
              <dl>
                <div><dt>Account ID</dt><dd>{text(account.id)}</dd></div>
                <div><dt>Account status</dt><dd>{text(account.account_status)}</dd></div>
                <div><dt>Amount spent</dt><dd>{currency(amountSpent, currencyCode)}</dd></div>
                <div><dt>Balance</dt><dd>{currency(Number(account.balance || 0), currencyCode)}</dd></div>
                <div><dt>Spend cap</dt><dd>{currency(spendCap, currencyCode)}</dd></div>
                <div><dt>Page ID</dt><dd>1497585216772566</dd></div>
              </dl>
            </details>
          </>
        )}
      </div>
    </main>
  );
}
