"use client";

import dynamic from "next/dynamic";
import type { CategoryOrderPoint, DailyRevenuePoint } from "./DashboardCharts";

const DashboardCharts = dynamic(() => import("./DashboardCharts"), {
  ssr: false,
  loading: () => (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="h-[320px] animate-pulse rounded-[12px] border border-brand-100 bg-bg-muted" />
      <div className="h-[320px] animate-pulse rounded-[12px] border border-brand-100 bg-bg-muted" />
    </div>
  ),
});

interface DashboardChartsLazyProps {
  revenueSeries: DailyRevenuePoint[];
  categorySeries: CategoryOrderPoint[];
}

export default function DashboardChartsLazy({ revenueSeries, categorySeries }: DashboardChartsLazyProps) {
  return <DashboardCharts revenueSeries={revenueSeries} categorySeries={categorySeries} />;
}
