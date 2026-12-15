"use client";

import { useEffect, useState } from "react";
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
  account?: { name?: string; currency?: string; account_status?: number | string };
  totals?: {
    spend: number;
    impressions: number;
    clicks: number;
    reach: number;
    leads: number;
    costPerLead: number;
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

function detail(value: unknown) {
  if (value === undefined || value === null || value === "") return "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function targetingSummary(value: unknown) {
  if (!value || typeof value !== "object") return "No targeting summary";
  const targeting = value as Record<string, unknown>;
  const parts: string[] = [];
  const geo = targeting.geo_locations as Record<string, unknown> | undefined;
  if (geo?.countries) parts.push(`Countries: ${Array.isArray(geo.countries) ? geo.countries.join(", ") : String(geo.countries)}`);
  if (geo?.cities) {
    const cities = geo.cities as Array<Record<string, unknown>>;
    parts.push(`Cities: ${cities.map((city) => city.name).filter(Boolean).join(", ") || "Not specified"}`);
  }
  if (targeting.age_min || targeting.age_max) parts.push(`Age ${targeting.age_min || "18"}–${targeting.age_max || "65+"}`);
  if (targeting.genders) parts.push(`Gender ${Array.isArray(targeting.genders) && targeting.genders.includes(1) ? "men" : Array.isArray(targeting.genders) && targeting.genders.includes(2) ? "women" : "all"}`);
  if (targeting.publisher_platforms) parts.push(`Platforms: ${(targeting.publisher_platforms as string[]).join(", ")}`);
  if (targeting.flexible_spec) parts.push("Interest, behavior or demographic targeting applied");
  return parts.length ? parts.join(" · ") : "Targeting configuration available";
}

function creativeSummary(value: unknown) {
  if (!value || typeof value !== "object") return "No creative details";
  const creative = value as Record<string, unknown>;
  const pieces: string[] = [];
  if (creative.title) pieces.push(`Headline: ${String(creative.title)}`);
  if (creative.body) pieces.push(`Text: ${String(creative.body)}`);
  if (creative.call_to_action_type) pieces.push(`CTA: ${String(creative.call_to_action_type)}`);
  if (creative.name) pieces.push(`Name: ${String(creative.name)}`);
  if (creative.thumbnail_url) pieces.push("Thumbnail available");
  if (creative.video_id) pieces.push(`Video ${String(creative.video_id)}`);
  return pieces.length ? pieces.join(" · ") : "Creative attached";
}

// Dashboard overview: live Meta KPIs, spend trend, and a compact operational queue.
export default function DashboardClient() {
  const router = useRouter();
  const [range, setRange] = useState<"7d" | "30d">("7d");
  const [data, setData] = useState<MetaResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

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
      .catch(() =>
        active &&
        setData({ configured: true, error: "Could not load Meta performance data." }),
      )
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
  const currencyCode = data?.account?.currency || "INR";
  const days = data?.days || [];
  const chartValues = days.map((day) => Number(day.spend || 0));
  const chartMax = Math.max(...chartValues, 1);
  const chartPoints = chartValues
    .map((value, index) =>
      `${(index / Math.max(chartValues.length - 1, 1)) * 100},${88 - (value / chartMax) * 76}`,
    )
    .join(" ");

  return (
    <main className={styles.shell}>
      {/* A compact control rail replaces the dashboard sidebar and keeps page chrome minimal. */}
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
              <p>{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "2-digit", month: "short" })}</p>
              <h1>Good <span>{new Date().getHours() < 12 ? "morning" : new Date().getHours() < 18 ? "afternoon" : "evening"}</span>.</h1>
              <small>Here is what is happening across the connected account.</small>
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
          <section className={styles.detailStack} aria-label="Full Meta reporting details">
            <details className={styles.detailPanel} open>
              <summary>
                <span>Campaign detail</span>
                <small>{data?.campaigns?.length || 0} campaigns</small>
              </summary>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Name</th><th>Status</th><th>Objective</th><th>Budget</th>
                      <th>Remaining</th><th>Dates</th><th>Buying</th><th>Issues</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(data?.campaigns || []).map((campaign) => (
                      <tr key={String(campaign.id)}>
                        <td>{detail(campaign.name)}<small>{detail(campaign.id)}</small></td>
                        <td><span className={styles.statusPill}>{detail(campaign.effective_status || campaign.status)}</span></td>
                        <td>{detail(campaign.objective)}</td>
                        <td>{number(Number(campaign.daily_budget || campaign.lifetime_budget || 0) / 100)} {currencyCode}</td>
                        <td>{number(Number(campaign.budget_remaining || 0) / 100)} {currencyCode}</td>
                        <td>{detail(campaign.start_time)}<small>{detail(campaign.stop_time)}</small></td>
                        <td>{detail(campaign.buying_type)}</td>
                        <td>{detail(campaign.issues_info)}</td>
                      </tr>
                    ))}
                    {!(data?.campaigns || []).length && <tr><td colSpan={8}>No campaigns returned.</td></tr>}
                  </tbody>
                </table>
              </div>
            </details>

            <details className={styles.detailPanel}>
              <summary>
                <span>Ad sets & targeting</span>
                <small>{data?.adsets?.length || 0} ad sets</small>
              </summary>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr><th>Name</th><th>Status</th><th>Campaign</th><th>Optimization</th><th>Billing</th><th>Budget</th><th>Targeting</th><th>Issues</th></tr>
                  </thead>
                  <tbody>
                    {(data?.adsets || []).map((adset) => (
                      <tr key={String(adset.id)}>
                        <td>{detail(adset.name)}<small>{detail(adset.id)}</small></td>
                        <td><span className={styles.statusPill}>{detail(adset.effective_status || adset.status)}</span></td>
                        <td>{detail(adset.campaign_id)}</td>
                        <td>{detail(adset.optimization_goal)}</td>
                        <td>{detail(adset.billing_event)}</td>
                        <td>{number(Number(adset.daily_budget || adset.lifetime_budget || 0) / 100)} {currencyCode}</td>
                        <td className={styles.wideCell}>{targetingSummary(adset.targeting)}</td>
                        <td>{detail(adset.issues_info)}</td>
                      </tr>
                    ))}
                    {!(data?.adsets || []).length && <tr><td colSpan={8}>No ad sets returned.</td></tr>}
                  </tbody>
                </table>
              </div>
            </details>

            <details className={styles.detailPanel}>
              <summary>
                <span>Ads & creatives</span>
                <small>{data?.ads?.length || 0} ads</small>
              </summary>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead><tr><th>Name</th><th>Status</th><th>Campaign</th><th>Ad set</th><th>Creative</th><th>Tracking</th><th>Created</th><th>Updated</th></tr></thead>
                  <tbody>
                    {(data?.ads || []).map((ad) => (
                      <tr key={String(ad.id)}>
                        <td>{detail(ad.name)}<small>{detail(ad.id)}</small></td>
                        <td><span className={styles.statusPill}>{detail(ad.effective_status || ad.status)}</span></td>
                        <td>{detail(ad.campaign_id)}</td>
                        <td>{detail(ad.adset_id)}</td>
                        <td className={styles.wideCell}>{creativeSummary(ad.creative)}</td>
                        <td className={styles.wideCell}>{Array.isArray(ad.tracking_specs) ? `${ad.tracking_specs.length} tracking configuration${ad.tracking_specs.length === 1 ? "" : "s"}` : "No tracking configuration"}</td>
                        <td>{detail(ad.created_time)}</td>
                        <td>{detail(ad.updated_time)}</td>
                      </tr>
                    ))}
                    {!(data?.ads || []).length && <tr><td colSpan={8}>No ads returned.</td></tr>}
                  </tbody>
                </table>
              </div>
            </details>

            <details className={styles.detailPanel}>
              <summary><span>Account & connected assets</span><small>Configuration and social</small></summary>
              <dl className={styles.detailGrid}>
                {Object.entries(data?.account || {}).map(([key, value]) => (
                  <div key={key}><dt>{key.replaceAll("_", " ")}</dt><dd>{detail(value)}</dd></div>
                ))}
                {(data?.pages || []).map((page) => (
                  <div key={String(page.id)}>
                    <dt>{detail(page.name)} page</dt>
                    <dd>{detail(page.category)} · {number(Number(page.followers_count || page.fan_count || 0))} followers · {detail(page.verification_status)}</dd>
                    {typeof page.instagram === "object" && page.instagram !== null && (
                      <small>{detail((page.instagram as Record<string, unknown>).username)} · {detail((page.instagram as Record<string, unknown>).media_count)} media</small>
                    )}
                  </div>
                ))}
              </dl>
            </details>

            <details className={styles.detailPanel}>
              <summary><span>Audience, location & placement</span><small>Available breakdowns</small></summary>
              <div className={styles.breakdownGrid}>
                {([
                  ["Age & gender", data?.breakdowns?.demographics],
                  ["Country", data?.breakdowns?.countries],
                  ["Placement", data?.breakdowns?.placements],
                  ["Device", data?.breakdowns?.devices],
                ] as const).map(([label, rows]) => (
                  <article key={label}>
                    <span>{label}</span>
                    {rows?.slice(0, 12).map((row, index) => (
                      <div key={index}>
                        <b>{detail(row.age || row.country || row.publisher_platform || row.device_platform || row.gender || "Other")}</b>
                        <small>{number(Number(row.impressions || 0))} impressions · {number(Number(row.clicks || 0))} clicks · {number(Number(row.spend || 0))} spend</small>
                      </div>
                    ))}
                    {!rows?.length && <p>No data in this granularity.</p>}
                  </article>
                ))}
              </div>
            </details>
          </section>

          {loading ? (
            <p className={styles.status}>Loading performance…</p>
          ) : data?.configured === false ? (
            <section className={styles.setup}>
              <span>Meta connection</span>
              <h2>One setup step remains.</h2>
              <p>{data.message}</p>
            </section>
          ) : data?.error ? (
            <section className={styles.setup}>
              <span>Meta connection</span>
              <h2>Couldn&apos;t refresh this view.</h2>
              <p>{data.error}</p>
            </section>
          ) : (
            <>
              <section className={styles.metrics} aria-label="Meta Ads totals">
                <article>
                  <div><span>Ad spend</span><small>Selected period</small></div>
                  <strong>{totals ? currency(totals.spend, currencyCode) : "—"}</strong>
                  <svg viewBox="0 0 160 34" aria-hidden="true"><path d="M1 26 C25 22 42 26 61 18 S96 13 110 15 S137 6 159 8" /></svg>
                </article>
                <article>
                  <div><span>Leads</span><small>Lead submissions</small></div>
                  <strong>{totals ? number(totals.leads || 0) : "—"}</strong>
                  <svg viewBox="0 0 160 34" aria-hidden="true"><path d="M1 23 C22 20 39 23 58 16 S89 14 105 10 S137 13 159 5" /></svg>
                </article>
                <article>
                  <div><span>Reach</span><small>Unique people</small></div>
                  <strong>{totals ? number(totals.reach) : "—"}</strong>
                  <svg viewBox="0 0 160 34" aria-hidden="true"><path d="M1 26 C24 23 44 20 62 21 S89 14 108 16 S138 8 159 11" /></svg>
                </article>
                <article>
                  <div><span>Cost per lead</span><small>From lead actions</small></div>
                  <strong>{totals ? currency(totals.costPerLead || 0, currencyCode) : "—"}</strong>
                  <svg viewBox="0 0 160 34" aria-hidden="true"><path d="M1 24 C20 28 38 17 58 19 S87 10 109 13 S141 7 159 9" /></svg>
                </article>
                <article>
                  <div><span>CPC</span><small>Cost per click</small></div>
                  <strong>{totals ? currency(totals.cpc, currencyCode) : "—"}</strong>
                  <svg viewBox="0 0 160 34" aria-hidden="true"><path d="M1 14 C24 10 44 18 63 13 S91 19 109 11 S137 13 159 7" /></svg>
                </article>
              </section>

              <section className={styles.operations}>
                <article className={styles.queue}>
                  <div className={styles.panelHead}>
                    <div><span>Needs attention</span><small>Account signals</small></div>
                    <div><button type="button" className={styles.queueFilter}>All</button><button type="button">Delivery</button></div>
                  </div>
                  <div className={styles.notice}>
                    <div className={styles.noticeIcon}>i</div>
                    <div>
                      <span>Meta connection</span>
                      <h2>{data?.account?.name || "Connected account"}</h2>
                      <p>Performance data refreshed for the selected period.</p>
                    </div>
                    <Link href="/dashboard/campaigns">Review</Link>
                  </div>
                </article>

                <article className={styles.chartCard}>
                  <div className={styles.chartHead}>
                    <div><span>Daily spend</span><strong>{totals ? currency(totals.spend, currencyCode) : "—"}</strong></div>
                    <small>Across selected period</small>
                  </div>
                  {chartValues.length ? (
                    <svg className={styles.chart} viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Daily spend chart">
                      <line x1="0" x2="100" y1="25" y2="25" />
                      <line x1="0" x2="100" y1="50" y2="50" />
                      <line x1="0" x2="100" y1="75" y2="75" />
                      <polyline points={chartPoints} />
                    </svg>
                  ) : (
                    <p className={styles.status}>No daily activity in this range.</p>
                  )}
                </article>
              </section>
            </>
          )}
      </div>
    </main>
  );
}
