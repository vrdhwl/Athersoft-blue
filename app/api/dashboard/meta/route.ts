import { NextRequest, NextResponse } from "next/server";
import { getDashboardSession } from "@/lib/dashboard-auth";

// Server-only proxy: validates the dashboard session, then calls Meta Graph without exposing its token.
export async function GET(request: NextRequest) {
  if (!(await getDashboardSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const token = process.env.META_ACCESS_TOKEN;
  const accountId = process.env.META_AD_ACCOUNT_ID?.replace(/^act_/, "");
  if (!token || !accountId) {
    return NextResponse.json(
      {
        configured: false,
        message: "Add META_ACCESS_TOKEN and META_AD_ACCOUNT_ID in Vercel environment variables.",
      },
      { status: 200 },
    );
  }

  const range = request.nextUrl.searchParams.get("range") === "30d" ? 30 : 7;
  const endDate = new Date();
  const startDate = new Date(endDate);
  startDate.setUTCDate(endDate.getUTCDate() - (range - 1));
  const formatDate = (date: Date) => date.toISOString().slice(0, 10);

  const accountUrl = new URL(`https://graph.facebook.com/v21.0/act_${accountId}`);
  accountUrl.searchParams.set("fields", "name,currency,account_status");
  accountUrl.searchParams.set("access_token", token);

  const insightsUrl = new URL(`https://graph.facebook.com/v21.0/act_${accountId}/insights`);
  insightsUrl.searchParams.set(
    "fields",
    "spend,impressions,clicks,ctr,cpc,cpm,frequency,reach,actions,action_values",
  );
  insightsUrl.searchParams.set("level", "account");
  insightsUrl.searchParams.set("time_increment", "1");
  insightsUrl.searchParams.set(
    "time_range",
    JSON.stringify({ since: formatDate(startDate), until: formatDate(endDate) }),
  );
  insightsUrl.searchParams.set("access_token", token);

  try {
    const [accountResponse, insightsResponse] = await Promise.all([
      fetch(accountUrl, { cache: "no-store" }),
      fetch(insightsUrl, { cache: "no-store" }),
    ]);

    const accountPayload = await accountResponse.json();
    const insightsPayload = await insightsResponse.json();
    if (!accountResponse.ok) {
      return NextResponse.json(
        { configured: true, error: accountPayload.error?.message || "Meta account request failed" },
        { status: 502 },
      );
    }
    if (!insightsResponse.ok) {
      return NextResponse.json(
        { configured: true, error: insightsPayload.error?.message || "Meta insights request failed" },
        { status: 502 },
      );
    }

    const days = Array.isArray(insightsPayload.data) ? insightsPayload.data : [];
    const sum = (key: string) =>
      days.reduce((total: number, day: Record<string, unknown>) => {
        const value = Number(day[key] ?? 0);
        return total + (Number.isFinite(value) ? value : 0);
      }, 0);

    const spend = sum("spend");
    const impressions = sum("impressions");
    const clicks = sum("clicks");
    const reach = sum("reach");
    const cpc = sum("cpc");
    const cpm = sum("cpm");

    return NextResponse.json({
      configured: true,
      account: accountPayload,
      range,
      totals: {
        spend,
        impressions,
        clicks,
        reach,
        cpc: clicks ? cpc / days.length : 0,
        cpm: impressions ? cpm / days.length : 0,
        ctr: impressions ? (clicks / impressions) * 100 : 0,
      },
      days,
    });
  } catch (error) {
    return NextResponse.json(
      {
        configured: true,
        error: error instanceof Error ? error.message : "Could not reach Meta",
      },
      { status: 502 },
    );
  }
}
