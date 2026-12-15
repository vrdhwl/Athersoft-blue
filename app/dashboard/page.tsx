import { redirect } from "next/navigation";
import { getDashboardSession } from "@/lib/dashboard-auth";
import DashboardClient from "./DashboardClient";

export const instant = false;

// Server-gated entry point. The dashboard page never renders for unauthenticated visitors.
export default async function DashboardPage() {
  if (!(await getDashboardSession())) redirect("/login");
  return <DashboardClient />;
}
