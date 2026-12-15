export type WorkProject = {
  id: string;
  title: string;
  client: string;
  city: string;
  category: string;
  description: string;
  result: string;
  stack: string[];
};

// Portfolio content shared by the homepage cards, project previews, and work page.
// All clients, outcomes, and testimonials are illustrative examples, not real engagements.
export const workProjects: WorkProject[] = [
  {
    id: "dealer-order-portal",
    title: "Dealer Order Portal",
    client: "Sahyadri Agro Distributors",
    city: "Pune",
    category: "B2B",
    description:
      "Self-service ordering for 180 dealers with tier pricing, credit limits, invoices and approvals.",
    result: "Order entry time cut by about 70%",
    stack: ["Next.js", "Node.js", "PostgreSQL"],
  },
  {
    id: "campus-suite",
    title: "Campus Suite",
    client: "Vidyanjali Junior College",
    city: "Nagpur",
    category: "Institution",
    description:
      "Online admissions, fee collection, attendance, notices and a parent portal for 2,100 students.",
    result: "Fee dues down by a third in one term",
    stack: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: "trailnest-platform",
    title: "TrailNest Platform",
    client: "TrailNest Technologies",
    city: "Bengaluru",
    category: "Startup",
    description:
      "Subscription SaaS MVP for trekking operators: bookings, team accounts, plans and billing.",
    result: "MVP live in 9 weeks; 40 paying operators in 3 months",
    stack: ["Next.js", "REST API", "PostgreSQL"],
  },
  {
    id: "brightpath-crm",
    title: "BrightPath CRM",
    client: "BrightPath Interiors",
    city: "Ahmedabad",
    category: "Services",
    description:
      "Lead pipeline, follow-up reminders, quotation templates and conversion reports.",
    result: "Lead response time down from 2 days to 3 hours",
    stack: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: "quality-document-tracker",
    title: "Quality & Document Tracker",
    client: "Kalpa Biotech Pvt. Ltd.",
    city: "Hyderabad",
    category: "Manufacturing",
    description:
      "Controlled SOPs, approvals, audit trail, non-conformity tracking and expiry alerts.",
    result: "Audit document retrieval from hours to minutes",
    stack: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: "rangoli-storefront",
    title: "Rangoli Storefront",
    client: "Rangoli Handloom Co.",
    city: "Jaipur",
    category: "D2C e-commerce",
    description:
      "Fast catalogue, UPI and card checkout, GST-ready invoices and order tracking.",
    result: "Online sales up 2.4x in the first quarter",
    stack: ["Next.js", "Node.js", "Payment gateway"],
  },
];

export const detailedCaseStudies = [
  {
    projectId: "dealer-order-portal",
    headline:
      "Replacing phone calls, WhatsApp orders and spreadsheets with one ordering system.",
    clientContext:
      "A regional agri-inputs distributor serving about 180 dealers across Maharashtra and Karnataka.",
    challenge:
      "Orders arrived by phone, WhatsApp and email and were retyped into spreadsheets by a small sales-support team. Errors were frequent, confirmations were slow, and nobody had a single view of dealer credit, pricing or order status.",
    solution: [
      "Dealer login with tier-based pricing and a live product catalogue designed for mobile",
      "Credit-limit checks and approval rules applied automatically before an order is accepted",
      "Order history, one-tap reorder, downloadable invoices and account statements",
      "Admin dashboard for pending approvals, top dealers and outstanding amounts",
      "Status notifications by email and WhatsApp-style messages, plus CSV export to accounting software",
    ],
    delivery:
      "Illustrative concept: Next.js, a Node.js REST API and PostgreSQL, hosted with SSL and automated backups. Sample delivery timeline: 12 weeks, including a pilot with 15 dealers before full rollout.",
    results: [
      "Manual order entry reduced by about 70%",
      "Order errors down from roughly 1 in 12 to fewer than 1 in 100",
      "Dealer calls asking for order status dropped sharply within two months",
    ],
  },
  {
    projectId: "campus-suite",
    headline:
      "One system for admissions, fees, attendance and parent communication.",
    clientContext:
      "A fictional private junior college and school section with about 2,100 students and 120 staff.",
    challenge:
      "Admissions ran on paper forms, fees were tracked in several registers and parents heard about notices through scattered messages. Staff re-entered the same student data in multiple places and leadership had no live picture of admissions or collections.",
    solution: [
      "Online admission forms with document upload and applicant status tracking",
      "Fee structures, instalments, receipts and automatic dues reminders to parents",
      "Daily teacher attendance with monthly summaries and low-attendance alerts",
      "Notice board and circulars targeted by class, section or the whole institution",
      "Parent and student portal, plus a principal’s dashboard for admissions and collections",
    ],
    delivery:
      "Illustrative concept: React, a Node.js REST API and PostgreSQL, with role-based access for each user type. Sample phased delivery timeline: 16 weeks, admissions and fees first, then attendance and communication.",
    results: [
      "Outstanding fee dues reduced by about one third within a single term",
      "Admission processing time cut from days to hours",
      "Over 85% of parents active on the portal within the first month",
    ],
  },
] as const;

export const sampleTestimonials = [
  {
    quote:
      "Athersoft built our MVP in nine weeks and, more importantly, built it so we could keep growing on it. Clear communication throughout.",
    attribution: "Illustrative founder, TrailNest Technologies",
  },
  {
    quote:
      "Our enquiries used to get lost in WhatsApp chats. The CRM keeps every lead moving, and my team actually enjoys using it.",
    attribution: "Illustrative director, BrightPath Interiors",
  },
  {
    quote:
      "Document control used to mean searching folders before every audit. Now everything is versioned, approved and traceable in one place.",
    attribution: "Illustrative quality lead, Kalpa Biotech",
  },
  {
    quote:
      "Our online sales more than doubled after the new store went live. Checkout is fast, payments just work and support is quick to respond.",
    attribution: "Illustrative founder, Rangoli Handloom Co.",
  },
];
