import { notFound, redirect } from "next/navigation";
import { getDashboardSession } from "@/lib/dashboard-auth";
import DashboardSection from "../DashboardSection";

export const instant = false;

const sections = ["campaigns", "adsets", "ads", "audience", "social", "leads", "account"];

// Dynamic private dashboard routes: each URL is a server-gated Meta reporting section.
export default async function DashboardSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  if (!(await getDashboardSession())) redirect("/login");
  const { section } = await params;
  if (!sections.includes(section)) notFound();
  return <DashboardSection section={section} />;
}
