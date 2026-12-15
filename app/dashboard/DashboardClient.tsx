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
    cpc: number;
    cpm: number;
    ctr: number;
  };
  days?: MetaDay[];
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

// Dashboard overview: live Meta KPIs, spend trend, and a compact operational queue.
export default function DashboardClient() {
  const router = useRouter();
  const [range, setRange] = useState<"7d" | "30d">("7d");
  const [data, setData] = useState<MetaResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`/api/dashboard/meta?range=${range}`, { cache: "no-store" })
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
      <aside className={styles.sidebar}>
        <Link className={styles.brandMark} href="/" aria-label="Athersoft home">
          <span>A</span>
          <div><strong>Athersoft</strong><small>Business workspace</small></div>
        </Link>

        <nav className={styles.sideNav} aria-label="Meta dashboard navigation">
          <p>SELL</p>
          {navSections.slice(0, 5).map(([label, href]) => (
            <Link key={href} href={href} className={label === "Overview" ? styles.sideActive : ""}>
              <i aria-hidden="true" />
              {label}
            </Link>
          ))}
          <p>OPERATE</p>
          {navSections.slice(5).map(([label, href]) => (
            <Link key={href} href={href}>
              <i aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>

        <div className={styles.profile}>
          <span>AS</span>
          <div><strong>Athersoft</strong><small>Administrator</small></div>
          <button type="button" onClick={logout} disabled={loggingOut} aria-label="Sign out">↗</button>
        </div>
      </aside>

      <section className={styles.workspace}>
        <header className={styles.topbar}>
          <div>
            <strong>Meta Ads</strong>
            <span>/</span>
            <small>Performance center</small>
          </div>
          <div className={styles.topActions}>
            <button type="button" aria-label="Search">⌕ <span>Search</span><kbd>⌘K</kbd></button>
            <i aria-label="Live connection" />
            <button type="button" aria-label="Notifications">◉</button>
            <Link href="/dashboard/campaigns">Open Meta view</Link>
          </div>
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
                  <div><span>Results</span><small>Link clicks</small></div>
                  <strong>{totals ? number(totals.clicks) : "—"}</strong>
                  <svg viewBox="0 0 160 34" aria-hidden="true"><path d="M1 23 C22 20 39 23 58 16 S89 14 105 10 S137 13 159 5" /></svg>
                </article>
                <article>
                  <div><span>Reach</span><small>Unique people</small></div>
                  <strong>{totals ? number(totals.reach) : "—"}</strong>
                  <svg viewBox="0 0 160 34" aria-hidden="true"><path d="M1 26 C24 23 44 20 62 21 S89 14 108 16 S138 8 159 11" /></svg>
                </article>
                <article>
                  <div><span>CTR</span><small>Click-through rate</small></div>
                  <strong>{totals ? `${totals.ctr.toFixed(2)}%` : "—"}</strong>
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
      </section>
    </main>
  );
}
