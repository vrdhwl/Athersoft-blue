import styles from "./project-preview.module.css";

type PreviewKind =
  | "dealer"
  | "campus"
  | "trail"
  | "crm"
  | "quality"
  | "store";

// Connect work-data project IDs to the handcrafted preview scenes below.
const previewKinds: Record<string, PreviewKind> = {
  "dealer-order-portal": "dealer",
  "campus-suite": "campus",
  "trailnest-platform": "trail",
  "brightpath-crm": "crm",
  "quality-document-tracker": "quality",
  "rangoli-storefront": "store",
};

function Bars({ count = 4 }: { count?: number }) {
  return (
    <div className={styles.bars} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <i key={index} />
      ))}
    </div>
  );
}

function PreviewContent({ kind }: { kind: PreviewKind }) {
  if (kind === "dealer") {
    return (
      <>
        <div className={styles.previewHeading}><span>Good morning, Asha</span><i /></div>
        <div className={styles.statRow}>
          <div><small>Open orders</small><b>24</b></div>
          <div><small>Pending approval</small><b>08</b></div>
          <div><small>Available credit</small><b>₹2.4L</b></div>
        </div>
        <div className={styles.orderPanel}>
          <div className={styles.panelTitle}>Popular products <span>View catalogue →</span></div>
          <div className={styles.productRow}><i /><span><b>Monsoon Crop Care</b><small>In stock · Tier 2 pricing</small></span><strong>₹1,250</strong></div>
          <div className={styles.productRow}><i /><span><b>Soil Health Blend</b><small>In stock · Tier 2 pricing</small></span><strong>₹860</strong></div>
        </div>
      </>
    );
  }

  if (kind === "campus") {
    return (
      <>
        <div className={styles.previewHeading}><span>Campus overview</span><i /></div>
        <div className={styles.statRow}>
          <div><small>Students present</small><b>94%</b></div>
          <div><small>Fees collected</small><b>82%</b></div>
          <div><small>New applications</small><b>126</b></div>
        </div>
        <div className={styles.orderPanel}>
          <div className={styles.panelTitle}>Today at a glance <span>Monday, 08:30</span></div>
          <div className={styles.scheduleRow}><i /><span><b>Admissions review</b><small>Office · 10:00 am</small></span><em>In progress</em></div>
          <div className={styles.scheduleRow}><i /><span><b>Class 11 attendance</b><small>Science section · Updated</small></span><em>Complete</em></div>
        </div>
      </>
    );
  }

  if (kind === "trail") {
    return (
      <>
        <div className={styles.trailHero}>
          <span>PLAN YOUR NEXT OUTDOOR ESCAPE</span>
          <b>Find your<br />next trail.</b>
          <i>Explore trips&nbsp; →</i>
        </div>
        <div className={styles.trailBottom}>
          <span><b>Upcoming departures</b><small>Curated trips for every pace</small></span>
          <div><i /><span><b>Valley of Flowers</b><small>6 days · 12 spots left</small></span></div>
          <div><i /><span><b>Western Ghats</b><small>3 days · Easy</small></span></div>
        </div>
      </>
    );
  }

  if (kind === "crm") {
    return (
      <>
        <div className={styles.previewHeading}><span>Leads pipeline</span><i /></div>
        <div className={styles.pipeline}>
          {[
            ["New enquiry", "02", "Website refresh", "Kitchen redesign"],
            ["In conversation", "04", "Studio project", "Living room"],
            ["Proposal sent", "03", "Full home", "Office interior"],
          ].map(([column, number, first, second]) => (
            <div className={styles.pipelineColumn} key={column}>
              <div><b>{column}</b><small>{number}</small></div>
              <article><i /><b>{first}</b><small>Follow up today</small></article>
              <article><i /><b>{second}</b><small>Updated yesterday</small></article>
            </div>
          ))}
        </div>
      </>
    );
  }

  if (kind === "quality") {
    return (
      <>
        <div className={styles.previewHeading}><span>Quality workspace</span><i /></div>
        <div className={styles.qualitySummary}>
          <div><small>Documents in review</small><b>12</b><Bars count={5} /></div>
          <div><small>Next review due</small><b>3 days</b><span className={styles.reviewBadge}>On track</span></div>
        </div>
        <div className={styles.documentList}>
          <div><i /><span><b>Lab Safety SOP</b><small>Version 4.2 · Updated today</small></span><em>In review</em></div>
          <div><i /><span><b>Sample Handling</b><small>Version 2.1 · Approved</small></span><em>Approved</em></div>
          <div><i /><span><b>Equipment Calibration</b><small>Version 1.8 · Due soon</small></span><em>Review due</em></div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className={styles.storeHero}>
        <span>RANGOLI HANDLOOM</span>
        <b>Made slowly.<br />Worn for years.</b>
        <i>Explore the collection&nbsp; →</i>
      </div>
      <div className={styles.storeProducts}>
        <div><i /><b>Everyday cotton</b><small>From ₹1,850</small></div>
        <div><i /><b>Festive classics</b><small>From ₹3,200</small></div>
        <div><i /><b>Handwoven silk</b><small>From ₹4,600</small></div>
      </div>
    </>
  );
}

/** Displays the illustrative interface mockup assigned to a portfolio project. */
export default function ProjectPreview({
  projectId,
  title,
}: {
  projectId: string;
  title: string;
}) {
  const kind = previewKinds[projectId];
  if (!kind) return null;

  return (
    <div
      className={`${styles.preview} ${styles[kind]}`}
      role="img"
      aria-label={`Illustrative interface concept for ${title}`}
    >
      <div className={styles.browserBar} aria-hidden="true">
        <span /><span /><span />
        <i>workspace.example</i>
      </div>
      <div className={styles.interface}>
        <aside className={styles.sidebar} aria-hidden="true">
          <b />
          <i /><i /><i /><i />
          <em />
        </aside>
        <div className={styles.screen}>
          <PreviewContent kind={kind} />
        </div>
      </div>
      <div className={styles.caption}><span /> Illustrative interface concept</div>
    </div>
  );
}
