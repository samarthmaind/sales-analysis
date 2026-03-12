import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { DollarSign, ShoppingCart, TrendingUp, RotateCcw, Loader2 } from "lucide-react";

import KPICard from "@/components/dashboard/KPICard";
import RevenueTrendChart from "@/components/dashboard/RevenueTrendChart";
import CategoryChart from "@/components/dashboard/CategoryChart";
import RegionChart from "@/components/dashboard/RegionChart";
import SalesTable from "@/components/dashboard/SalesTable";

export default function Dashboard() {
  const { data: salesData = [], isLoading } = useQuery({
    queryKey: ["sales"],
    queryFn: () => base44.entities.SalesData.list("-sale_date", 500),
  });

  const completed = salesData.filter(s => s.status !== "refunded");
  const refunded = salesData.filter(s => s.status === "refunded");
  const totalRevenue = completed.reduce((s, d) => s + (d.amount || 0), 0);
  const totalOrders = completed.length;
  const avgOrderValue = totalOrders ? totalRevenue / totalOrders : 0;
  const refundRate = salesData.length ? (refunded.length / salesData.length) * 100 : 0;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Sales Analytics</h1>
          <p className="text-slate-500 mt-2 text-sm">Real-time overview of your business performance</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <KPICard
            title="Total Revenue"
            value={`$${totalRevenue.toLocaleString()}`}
            subtitle={`${totalOrders} orders`}
            icon={DollarSign}
            accentColor="#6366f1"
            delay={0}
          />
          <KPICard
            title="Total Orders"
            value={totalOrders.toLocaleString()}
            subtitle="completed"
            icon={ShoppingCart}
            accentColor="#8b5cf6"
            delay={0.05}
          />
          <KPICard
            title="Avg. Order Value"
            value={`$${avgOrderValue.toFixed(2)}`}
            icon={TrendingUp}
            accentColor="#10b981"
            delay={0.1}
          />
          <KPICard
            title="Refund Rate"
            value={`${refundRate.toFixed(1)}%`}
            subtitle={`${refunded.length} refunded`}
            icon={RotateCcw}
            accentColor="#f43f5e"
            delay={0.15}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
          <div className="lg:col-span-2">
            <RevenueTrendChart salesData={salesData} />
          </div>
          <RegionChart salesData={salesData} />
        </div>

        {/* Category Chart */}
        <div className="mb-8">
          <CategoryChart salesData={salesData} />
        </div>

        {/* Transactions Table */}
        <SalesTable salesData={salesData} />
      </div>
    </div>
  );
}