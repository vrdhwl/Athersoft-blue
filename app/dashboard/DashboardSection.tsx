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
  objects?: Array<Record<string, unknown>>;
  insights?: Array<Record<string, unknown>>;
  pages?: Array<Record<string, unknown>>;
  forms?: Array<Record<string, unknown>>;
  setup?: string;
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

  return (
    <main className={styles.shell}>
      <aside className={styles.sidebar}>
        <Link className={styles.brandMark} href="/" aria-label="Athersoft home">
          <span>A</span>
          <div><strong>Athersoft</strong><small>Business workspace</small></div>
        </Link>
        <nav className={styles.sideNav} aria-label="Meta dashboard navigation">
          <p>SELL</p>
          <Link href="/dashboard" className={section === "overview" ? styles.sideActive : ""}><i aria-hidden="true" />Overview</Link>
          <Link href="/dashboard/campaigns" className={section === "campaigns" ? styles.sideActive : ""}><i aria-hidden="true" />Campaigns</Link>
          <Link href="/dashboard/adsets" className={section === "adsets" ? styles.sideActive : ""}><i aria-hidden="true" />Ad sets</Link>
          <Link href="/dashboard/ads" className={section === "ads" ? styles.sideActive : ""}><i aria-hidden="true" />Ads</Link>
          <Link href="/dashboard/audience" className={section === "audience" ? styles.sideActive : ""}><i aria-hidden="true" />Audience</Link>
          <p>OPERATE</p>
          <Link href="/dashboard/social" className={section === "social" ? styles.sideActive : ""}><i aria-hidden="true" />Social</Link>
          <Link href="/dashboard/leads" className={section === "leads" ? styles.sideActive : ""}><i aria-hidden="true" />Leads</Link>
          <Link href="/dashboard/account" className={section === "account" ? styles.sideActive : ""}><i aria-hidden="true" />Account</Link>
        </nav>
        <div className={styles.profile}>
          <span>AS</span>
          <div><strong>Athersoft</strong><small>Administrator</small></div>
          <button type="button" onClick={logout} disabled={loggingOut} aria-label="Sign out">↗</button>
        </div>
      </aside>

      <section className={styles.workspace}>
        <header className={styles.topbar}>
          <div><strong>{sectionLabels[section]}</strong><span>/</span><small>Meta reporting</small></div>
          <div className={styles.topActions}>
            <button type="button" aria-label="Search">⌕ <span>Search</span><kbd>⌘K</kbd></button>
            <i aria-label="Live connection" />
            <button type="button" aria-label="Notifications">◉</button>
            <Link href="/dashboard">Back to overview</Link>
          </div>
        </header>

        <div className={styles.content}>
          <section className={styles.greeting}>
          <div>
            <p>Business dashboard</p>
            <h1>{sectionLabels[section]}</h1>
          </div>
          {section !== "social" && section !== "account" && (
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
          <section className={styles.detailCard}>
            <dl className={styles.detailGrid}>
              {Object.entries(data?.account || {}).map(([key, value]) => (
                <div key={key}>
                  <dt>{key.replaceAll("_", " ")}</dt>
                  <dd>{display(value)}</dd>
                </div>
              ))}
            </dl>
          </section>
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
                  {(data?.forms || []).map((form) => (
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
      </section>
    </main>
  );
}
