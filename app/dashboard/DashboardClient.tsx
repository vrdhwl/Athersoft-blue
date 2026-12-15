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
};

type MetaResponse = {
  configured?: boolean;
  message?: string;
  error?: string;
  account?: { name?: string; currency?: string };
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

// Dashboard data and controls live here; Meta secrets are never included in this client bundle.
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
        setData({
          configured: true,
          error: "Could not load Meta performance data.",
        }),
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
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Athersoft home">Athersoft</Link>
        <nav aria-label="Dashboard navigation">
          <Link className={styles.activeNav} href="/dashboard">Overview</Link>
          <Link href="/dashboard/campaigns">Campaigns</Link>
          <Link href="/dashboard/adsets">Ad sets</Link>
          <Link href="/dashboard/ads">Ads</Link>
          <Link href="/dashboard/audience">Audience</Link>
          <Link href="/dashboard/social">Social</Link>
          <Link href="/dashboard/leads">Leads</Link>
          <Link href="/dashboard/account">Account</Link>
        </nav>
        <button type="button" onClick={logout} disabled={loggingOut}>
          {loggingOut ? "Signing out…" : "Sign out"}
        </button>
      </header>

      <div className={styles.content}>
        <section className={styles.titleRow}>
          <div>
            <p>Business dashboard</p>
            <h1>{data?.account?.name || "Meta Ads"}</h1>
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
            <code>META_ACCESS_TOKEN · META_AD_ACCOUNT_ID</code>
          </section>
        ) : data?.error ? (
          <section className={styles.setup}>
            {/* Keep internal Meta details hidden while showing a clear recovery message. */}
            <span>Meta connection</span>
            <h2>Couldn&apos;t refresh this view.</h2>
            <p>{data.error}</p>
          </section>
        ) : (
          <>
            <section className={styles.metrics} aria-label="Meta Ads totals">
              <article>
                <span>Spend</span>
                <strong>{totals ? currency(totals.spend, currencyCode) : "—"}</strong>
                <small>Across selected period</small>
              </article>
              <article>
                <span>Results</span>
                <strong>{totals ? number(totals.clicks) : "—"}</strong>
                <small>Link clicks</small>
              </article>
              <article>
                <span>Reach</span>
                <strong>{totals ? number(totals.reach) : "—"}</strong>
                <small>Unique people</small>
              </article>
              <article>
                <span>CTR</span>
                <strong>{totals ? `${totals.ctr.toFixed(2)}%` : "—"}</strong>
                <small>Click-through rate</small>
              </article>
            </section>

            <section className={styles.chartCard}>
              <div className={styles.chartHead}>
                <div>
                  <span>Daily spend</span>
                  <strong>{totals ? currency(totals.spend, currencyCode) : "—"}</strong>
                </div>
                <small>Data refreshes from Meta when this view opens</small>
              </div>
              {chartValues.length ? (
                <svg
                  className={styles.chart}
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  role="img"
                  aria-label="Daily advertising spend chart"
                >
                  <line x1="0" x2="100" y1="25" y2="25" />
                  <line x1="0" x2="100" y1="50" y2="50" />
                  <line x1="0" x2="100" y1="75" y2="75" />
                  <polyline points={chartPoints} />
                  {chartValues.map((value, index) => (
                    <circle
                      key={`${days[index]?.date_start}-${index}`}
                      cx={(index / Math.max(chartValues.length - 1, 1)) * 100}
                      cy={88 - (value / chartMax) * 76}
                      r="1.4"
                    />
                  ))}
                </svg>
              ) : (
                <p className={styles.status}>No daily activity in this range.</p>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
