"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./dashboard.module.css";

type SectionResponse = {
  configured?: boolean;
  message?: string;
  error?: string;
  account?: Record<string, unknown>;
  totals?: {
    spend: number;
    impressions: number;
    reach: number;
    clicks: number;
    leads: number;
    costPerLead: number;
    ctr: number;
    cpc: number;
    cpm: number;
    frequency: number;
    uniqueClicks: number;
    uniqueCtr: number;
    outboundClicks: number;
    videoPlays: number;
  };
  days?: Array<{ date_start?: string; spend?: string }>;
  objects?: Array<Record<string, unknown>>;
  insights?: Array<Record<string, unknown>>;
  campaigns?: Array<Record<string, unknown>>;
  adsets?: Array<Record<string, unknown>>;
  ads?: Array<Record<string, unknown>>;
  leadBreakdown?: Array<{
    campaignId?: string;
    campaignName?: string;
    objective?: string;
    spend: number;
    actionType?: string | null;
    leads: number;
  }>;
  pages?: Array<Record<string, unknown>>;
  forms?: Array<Record<string, unknown>>;
  setup?: string;
  warnings?: Record<string, string | undefined>;
};

const sectionLabels: Record<string, string> = {
  campaigns: "Campaigns",
  adsets: "Ad sets",
  ads: "Ads",
  audience: "Audience",
  social: "Facebook & Instagram",
  leads: "Lead forms",
  account: "Account",
};

function display(value: unknown) {
  if (value === undefined || value === null || value === "") return "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function number(value: unknown) {
  const numeric = Number(value || 0);
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(numeric);
}

function currency(value: unknown, code = "INR") {
  const numeric = Number(value || 0);
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: code,
    maximumFractionDigits: 0,
  }).format(Number.isFinite(numeric) ? numeric : 0);
}

function capabilityCategory(flag: string) {
  if (/INSTAGRAM|IG_/.test(flag)) return "Instagram";
  if (/VIDEO|REELS|STORY|FEED|PLACEMENT|EXPLORE|MARKETPLACE|INSTREAM/.test(flag)) return "Placements & formats";
  if (/LEAD|MESSENGER|WHATSAPP|CONVERSATION|CALL/.test(flag)) return "Leads & messaging";
  if (/CONVERSION|EVENT|OPTIMIZATION|BIDDING|OBJECTIVE|PURCHASE|APP_/.test(flag)) return "Optimization & measurement";
  if (/BUDGET|BILLING|PAYMENT|SPEND|ACCOUNT|TRUST_TIER|REQUIREMENTS/.test(flag)) return "Account & billing";
  return "Other features";
}

function capabilityLabel(flag: string) {
  const prefix = /^(CAN_USE|CAN_SEE|CAN_CREATE|ENABLE|ALLOW|HAS|IS_IN)_?/.exec(flag)?.[1];
  const description = flag
    .replace(/^(CAN_USE|CAN_SEE|CAN_CREATE|ENABLE|ALLOW|HAS|IS_IN)_?/, "")
    .replace(/^ADS_/, "")
    .replaceAll("_", " ")
    .toLowerCase();
  const lead = {
    CAN_USE: "Can use",
    CAN_SEE: "Can access",
    CAN_CREATE: "Can create",
    ENABLE: "Enabled",
    ALLOW: "Allowed",
    HAS: "Has",
    IS_IN: "Included in",
  }[prefix || ""];
  return `${lead || "Available"} ${description}`;
}


// Generic read-only section page: section prop selects the Meta report and table shape.
export default function DashboardSection({ section }: { section: string }) {
  const router = useRouter();
  const [range, setRange] = useState<"7d" | "30d">("7d");
  const [data, setData] = useState<SectionResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`/api/dashboard/meta?section=${section}&range=${range}`, { cache: "no-store" })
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
        setData({ configured: true, error: "Could not load this Meta view." }),
      )
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [range, router, section]);

  async function logout() {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const isObjects = ["campaigns", "adsets", "ads"].includes(section);
  const accountName = display(data?.account?.name || "Meta Ads");
  const currencyCode = String(data?.account?.currency || "INR");
  const accountTotals = data?.totals;
  const accountCapabilities = Array.isArray(data?.account?.capabilities)
    ? data.account.capabilities.filter((flag): flag is string => typeof flag === "string")
    : [];
  const capabilityGroups = accountCapabilities.reduce<Record<string, string[]>>((groups, flag) => {
    const category = capabilityCategory(flag);
    (groups[category] ||= []).push(flag);
    return groups;
  }, {});
  const deliveryCounts = (items: Array<Record<string, unknown>> = []) => {
    const counts = { active: 0, paused: 0, other: 0 };
    for (const item of items) {
      const status = String(item.effective_status || item.status || "").toUpperCase();
      if (status === "ACTIVE") counts.active += 1;
      else if (status === "PAUSED") counts.paused += 1;
      else counts.other += 1;
    }
    return counts;
  };
  const accountCollections = [
    { label: "Campaigns", href: "/dashboard/campaigns", items: data?.campaigns || [] },
    { label: "Ad sets", href: "/dashboard/adsets", items: data?.adsets || [] },
    { label: "Ads", href: "/dashboard/ads", items: data?.ads || [] },
  ].map((collection) => ({
    ...collection,
    counts: deliveryCounts(collection.items),
  }));
  const accountDays = data?.days || [];
  const maxDailySpend = Math.max(...accountDays.map((day) => Number(day.spend || 0)), 1);
  const spendPoints = accountDays
    .map((day, index) => {
      const x = (index / Math.max(accountDays.length - 1, 1)) * 100;
      const y = 86 - (Number(day.spend || 0) / maxDailySpend) * 68;
      return `${x},${y}`;
    })
    .join(" ");
  const rawSpendCap = Number(data?.account?.spend_cap || 0);
  const lifetimeSpent = Number(data?.account?.amount_spent || 0);
  const capRemaining = Math.max(0, rawSpendCap - lifetimeSpent);
  const dailyPace = (accountTotals?.spend || 0) / (range === "30d" ? 30 : 7);
  const estimatedDaysToCap = dailyPace > 0 && rawSpendCap > 0 ? capRemaining / dailyPace : null;
  const activeAds = accountCollections[2].counts.active;
  const deliveryIssues = [...(data?.campaigns || []), ...(data?.adsets || [])].reduce(
    (count, item) => count + (Array.isArray(item.issues_info) ? item.issues_info.length : 0),
    0,
  );
  const accountSignals = [
    ...(Number(data?.account?.account_status) !== 1
      ? ["Meta reports a non-active account status. Check delivery and billing in Ads Manager."]
      : []),
    ...(rawSpendCap > 0 && capRemaining <= dailyPace * 3 && dailyPace > 0
      ? [`About ${number(estimatedDaysToCap)} days of account spending limit remain at the selected-period pace.`]
      : []),
    ...(activeAds === 0 && (data?.ads?.length || 0) > 0
      ? ["No ads are currently marked active."]
      : []),
    ...(deliveryIssues > 0
      ? [`Meta returned ${deliveryIssues} delivery issue${deliveryIssues === 1 ? "" : "s"} across campaigns and ad sets.`]
      : []),
    ...((accountTotals?.spend || 0) > 0 && (accountTotals?.clicks || 0) === 0
      ? ["Ads spent money in this period but recorded no clicks."]
      : []),
    ...Object.values(data?.warnings || {}).filter((warning): warning is string => Boolean(warning)),
  ];

  return (
    <main className={styles.shell}>
      {/* Subpages reuse the compact control rail from the overview. */}
      <header className={styles.compactHeader}>
        <Link className={styles.brandMark} href="/" aria-label="Athersoft home">
          <span>A</span>
          <strong>Athersoft</strong>
        </Link>
        <nav className={styles.compactNav} aria-label="Dashboard sections">
          <Link href="/dashboard" className={section === "overview" ? styles.activeTab : ""}>Overview</Link>
          <Link href="/dashboard/campaigns" className={section === "campaigns" ? styles.activeTab : ""}>Campaigns</Link>
          <Link href="/dashboard/adsets" className={section === "adsets" ? styles.activeTab : ""}>Ad sets</Link>
          <Link href="/dashboard/ads" className={section === "ads" ? styles.activeTab : ""}>Ads</Link>
          <Link href="/dashboard/audience" className={section === "audience" ? styles.activeTab : ""}>Audience</Link>
          <Link href="/dashboard/social" className={section === "social" ? styles.activeTab : ""}>Social</Link>
          <Link href="/dashboard/leads" className={section === "leads" ? styles.activeTab : ""}>Leads</Link>
          <Link href="/dashboard/account" className={section === "account" ? styles.activeTab : ""}>Account</Link>
        </nav>
        <button type="button" className={styles.signOut} onClick={logout} disabled={loggingOut}>
          {loggingOut ? "Signing out…" : "Sign out"}
        </button>
      </header>

      <div className={styles.content}>
          <section className={styles.greeting}>
          <div>
            <p>Business dashboard</p>
            <h1>{sectionLabels[section]}</h1>
          </div>
          {section !== "social" && (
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
          )}
        </section>

        {loading ? (
          <p className={styles.status}>Loading {accountName}…</p>
        ) : data?.configured === false ? (
          <section className={styles.setup}>
            <span>Meta connection</span>
            <h2>One setup step remains.</h2>
            <p>{data.message}</p>
          </section>
        ) : data?.setup ? (
          <section className={styles.setup}>
            <span>Lead forms</span>
            <h2>One setup value is needed.</h2>
            <p>{data.setup}</p>
          </section>
        ) : data?.error ? (
          <section className={styles.setup}>
            <span>Meta connection</span>
            <h2>Couldn&apos;t refresh this view.</h2>
            <p>{data.error}</p>
          </section>
        ) : section === "account" ? (
          <div className={styles.accountOverview}>
            <section className={styles.accountIdentity}>
              <div>
                <span>Business ad account</span>
                <h2>{display(data?.account?.business_name || data?.account?.name)}</h2>
                <p>{display(data?.account?.name)} · ID {display(data?.account?.id)}</p>
              </div>
              <div className={styles.accountMeta}>
                <span className={Number(data?.account?.account_status) === 1 ? styles.statusPill : styles.statusPillWarning}>
                  {Number(data?.account?.account_status) === 1 ? "Account active" : `Status ${display(data?.account?.account_status)}`}
                </span>
                <small>{display(data?.account?.currency)} · {display(data?.account?.timezone_name)}</small>
              </div>
            </section>

            <section className={styles.metrics} aria-label="Account performance for selected period">
              <article><span>Ad spend</span><strong>{currency(accountTotals?.spend, currencyCode)}</strong><small>Selected period</small></article>
              <article><span>Leads</span><strong>{number(accountTotals?.leads)}</strong><small>Campaign results</small></article>
              <article><span>Cost / lead</span><strong>{currency(accountTotals?.costPerLead, currencyCode)}</strong><small>Blended rate</small></article>
              <article><span>Reach</span><strong>{number(accountTotals?.reach)}</strong><small>People reached</small></article>
              <article><span>Impressions</span><strong>{number(accountTotals?.impressions)}</strong><small>{number(accountTotals?.frequency)} avg. frequency</small></article>
              <article><span>Clicks</span><strong>{number(accountTotals?.clicks)}</strong><small>{number(accountTotals?.ctr)}% CTR · {currency(accountTotals?.cpc, currencyCode)} CPC</small></article>
            </section>

            <section className={styles.accountInsightGrid}>
              <article className={styles.accountPanel}>
                <div className={styles.cardHead}>
                  <div><span>Spend trend</span><strong>{currency(accountTotals?.spend, currencyCode)}</strong></div>
                  <small>Daily · {range === "7d" ? "7 days" : "30 days"}</small>
                </div>
                {accountDays.length ? (
                  <div className={styles.lineChart}>
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Account daily spend trend">
                      <line x1="0" x2="100" y1="25" y2="25" />
                      <line x1="0" x2="100" y1="50" y2="50" />
                      <line x1="0" x2="100" y1="75" y2="75" />
                      <polyline points={spendPoints} />
                    </svg>
                    <div className={styles.chartDates}>
                      {accountDays.filter((_, index) => index === 0 || index === accountDays.length - 1).map((day) => (
                        <small key={day.date_start}>{day.date_start?.slice(5) || ""}</small>
                      ))}
                    </div>
                  </div>
                ) : <p className={styles.status}>No daily spend recorded in this period.</p>}
              </article>

              <article className={styles.accountPanel}>
                <div className={styles.cardHead}><div><span>Spend capacity</span><strong>Account limit &amp; billing</strong></div></div>
                <div className={styles.accountBudget}>
                  <div className={styles.accountBudgetMain}>
                    <span>Remaining account limit</span>
                    <strong>{rawSpendCap > 0 ? currency(capRemaining, currencyCode) : "No limit set"}</strong>
                    <small>{rawSpendCap > 0 ? `${currency(lifetimeSpent, currencyCode)} of ${currency(rawSpendCap, currencyCode)} used` : "Meta does not report an account spending limit."}</small>
                  </div>
                  <dl>
                    <div><dt>Account balance</dt><dd>{currency(data?.account?.balance, currencyCode)}</dd></div>
                    <div><dt>Minimum daily budget</dt><dd>{currency(Number(data?.account?.min_daily_budget || 0), currencyCode)}</dd></div>
                    <div><dt>Selected-period CPM</dt><dd>{currency(accountTotals?.cpm, currencyCode)}</dd></div>
                  </dl>
                  {estimatedDaysToCap !== null && rawSpendCap > 0 && (
                    <p className={styles.paceNote}>At {currency(dailyPace, currencyCode)} average daily spend, the remaining limit lasts about {number(estimatedDaysToCap)} days.</p>
                  )}
                </div>
              </article>
            </section>

            <section className={styles.accountInsightGrid}>
              <article className={styles.accountPanel}>
                <div className={styles.cardHead}><div><span>Traffic quality</span><strong>Clicks beyond the headline count</strong></div></div>
                <dl className={styles.trafficMetrics}>
                  <div><dt>Unique clicks</dt><dd>{number(accountTotals?.uniqueClicks)}</dd></div>
                  <div><dt>Outbound clicks</dt><dd>{number(accountTotals?.outboundClicks)}</dd></div>
                  <div><dt>Unique CTR</dt><dd>{number(accountTotals?.uniqueCtr)}%</dd></div>
                  <div><dt>Video plays</dt><dd>{number(accountTotals?.videoPlays)}</dd></div>
                </dl>
              </article>
              <article className={styles.accountPanel}>
                <div className={styles.cardHead}>
                  <div><span>Campaign results</span><strong>Spend and leads by campaign</strong></div>
                  <Link href="/dashboard/campaigns">Campaign details</Link>
                </div>
                <div className={styles.campaignInsights}>
                  {(data?.leadBreakdown || []).map((campaign) => (
                    <div className={styles.campaignInsightRow} key={campaign.campaignId || campaign.campaignName}>
                      <div><strong>{display(campaign.campaignName)}</strong><small>{display(campaign.objective)} · {display(campaign.actionType || "No lead action")}</small></div>
                      <span>{currency(campaign.spend, currencyCode)} spend</span>
                      <b>{number(campaign.leads)} leads</b>
                      <small>{currency(campaign.leads > 0 ? campaign.spend / campaign.leads : 0, currencyCode)} / lead</small>
                    </div>
                  ))}
                  {!(data?.leadBreakdown || []).length && <p className={styles.status}>No campaign-level results were returned for this period.</p>}
                </div>
              </article>
            </section>

            <section className={styles.deliveryGrid} aria-label="Ad delivery status">
              {accountCollections.map((collection) => (
                <Link className={styles.deliveryCard} href={collection.href} key={collection.label}>
                  <span>{collection.label}</span>
                  <strong>{collection.items.length}</strong>
                  <div><small><i className={styles.liveDot} />{collection.counts.active} active</small><small>{collection.counts.paused} paused</small></div>
                </Link>
              ))}
            </section>

            {accountSignals.length > 0 && (
              <section className={styles.accountPanel}>
                <div className={styles.cardHead}><div><span>Account signals</span><strong>Items to review</strong></div></div>
                <ul className={styles.signalList}>
                  {accountSignals.map((signal, index) => <li key={`${index}-${signal}`}>{signal}</li>)}
                </ul>
              </section>
            )}

            <section className={styles.socialGrid}>
              {(data?.pages || []).map((page) => {
                const instagram = page.instagram as Record<string, unknown> | undefined;
                return (
                  <article className={styles.socialCard} key={String(page.id)}>
                    <span>Connected business asset</span>
                    <h2>{display(page.name)}</h2>
                    <dl>
                      <div><dt>Page category</dt><dd>{display(page.category)}</dd></div>
                      <div><dt>Verification</dt><dd>{display(page.verification_status)}</dd></div>
                      <div><dt>Followers</dt><dd>{number(page.followers_count || page.fan_count)}</dd></div>
                      <div><dt>Website</dt><dd>{display(page.website)}</dd></div>
                    </dl>
                    {instagram && (
                      <>
                        <h3 className={styles.assetSubheading}>Instagram · @{display(instagram.username)}</h3>
                        <dl>
                          <div><dt>Followers</dt><dd>{number(instagram.followers_count)}</dd></div>
                          <div><dt>Published media</dt><dd>{number(instagram.media_count)}</dd></div>
                          <div><dt>Following</dt><dd>{number(instagram.follows_count)}</dd></div>
                          <div><dt>Website</dt><dd>{display(instagram.website)}</dd></div>
                        </dl>
                      </>
                    )}
                  </article>
                );
              })}
              {!(data?.pages || []).length && (
                <article className={styles.socialCard}><span>Connected business asset</span><h2>No Page assets returned.</h2></article>
              )}
            </section>

            <section className={styles.accountPanel}>
              <div className={styles.cardHead}>
                <div><span>Meta account features</span><strong>{accountCapabilities.length} available capabilities</strong></div>
              </div>
              <div className={styles.capabilityGroups}>
                {Object.entries(capabilityGroups).map(([category, flags]) => (
                  <details className={styles.capabilityGroup} key={category}>
                    <summary><strong>{category}</strong><span>{flags.length} features</span></summary>
                    <ul>{flags.map((flag) => <li key={flag}><span>{capabilityLabel(flag)}</span><code>{flag}</code></li>)}</ul>
                  </details>
                ))}
                {!accountCapabilities.length && <p className={styles.status}>Meta did not return account capabilities.</p>}
              </div>
            </section>
          </div>
        ) : section === "social" ? (
          <section className={styles.socialGrid}>
            {(data?.pages || []).map((page) => {
              const instagram = page.instagram as Record<string, unknown> | undefined;
              return (
                <article className={styles.socialCard} key={String(page.id)}>
                  <span>Facebook page</span>
                  <h2>{display(page.name)}</h2>
                  <dl>
                    <div><dt>Followers</dt><dd>{number(page.followers_count)}</dd></div>
                    <div><dt>Likes</dt><dd>{number(page.fan_count)}</dd></div>
                    <div><dt>Category</dt><dd>{display(page.category)}</dd></div>
                    <div><dt>Verification</dt><dd>{display(page.verification_status)}</dd></div>
                  </dl>
                  {instagram && (
                    <>
                      <h2>{display(instagram.username)}</h2>
                      <dl>
                        <div><dt>Instagram followers</dt><dd>{number(instagram.followers_count)}</dd></div>
                        <div><dt>Following</dt><dd>{number(instagram.follows_count)}</dd></div>
                        <div><dt>Media</dt><dd>{number(instagram.media_count)}</dd></div>
                      </dl>
                    </>
                  )}
                </article>
              );
            })}
            {!(data?.pages || []).length && (
              <article className={styles.socialCard}>
                <span>Social accounts</span>
                <h2>No connected pages found.</h2>
              </article>
            )}
          </section>
        ) : section === "leads" ? (
          <section className={styles.tableCard}>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr><th>Name</th><th>Status</th><th>Leads</th><th>Created</th><th>Updated</th></tr>
                </thead>
                <tbody>
                  {(data?.forms || [])
                    .filter((form) => String(form.status || "").toUpperCase() !== "ARCHIVED")
                    .map((form) => (
                    <tr key={String(form.id)}>
                      <td>{display(form.name)}</td>
                      <td><span className={styles.statusPill}>{display(form.status)}</span></td>
                      <td>{number(form.leads_count)}</td>
                      <td>{display(form.created_time)}</td>
                      <td>{display(form.updated_time)}</td>
                    </tr>
                  ))}
                  {!(data?.forms || []).length && (
                    <tr><td colSpan={5}>No lead forms found for this account.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ) : section === "audience" ? (
          <section className={styles.tableCard}>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead><tr><th>Age</th><th>Gender</th><th>Spend</th><th>Impressions</th><th>Reach</th><th>Clicks</th><th>CTR</th></tr></thead>
                <tbody>
                  {(data?.insights || []).map((row, index) => (
                    <tr key={`${display(row.age)}-${display(row.gender)}-${index}`}>
                      <td>{display(row.age)}</td>
                      <td>{display(row.gender)}</td>
                      <td>{number(row.spend)}</td>
                      <td>{number(row.impressions)}</td>
                      <td>{number(row.reach)}</td>
                      <td>{number(row.clicks)}</td>
                      <td>{number(row.ctr)}%</td>
                    </tr>
                  ))}
                  {!(data?.insights || []).length && (
                    <tr><td colSpan={7}>No audience activity in this range.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ) : isObjects ? (
          <section className={styles.tableCard}>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Status</th>
                    <th>{section === "campaigns" ? "Objective" : section === "adsets" ? "Optimization" : "Ad set"}</th>
                    <th>Spend</th>
                    <th>Impressions</th>
                    <th>Clicks</th>
                    <th>CTR</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.objects || []).map((object) => {
                    const insight = (data?.insights || []).find((row) =>
                      section === "campaigns"
                        ? row.campaign_name === object.name
                        : section === "adsets"
                          ? row.adset_name === object.name
                          : row.ad_name === object.name,
                    ) || {};
                    return (
                      <tr key={String(object.id)}>
                        <td>{display(object.name)}</td>
                        <td><span className={styles.statusPill}>{display(object.effective_status || object.status)}</span></td>
                        <td>{display(object.objective || object.optimization_goal || object.adset_id)}</td>
                        <td>{number(insight.spend)}</td>
                        <td>{number(insight.impressions)}</td>
                        <td>{number(insight.clicks)}</td>
                        <td>{number(insight.ctr)}%</td>
                      </tr>
                    );
                  })}
                  {!(data?.objects || []).length && (
                    <tr><td colSpan={7}>No {sectionLabels[section].toLowerCase()} found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
