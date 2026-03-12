import { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981"];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-lg px-4 py-3">
      <p className="text-xs font-medium text-slate-400 mb-1">{payload[0].payload.region}</p>
      <p className="text-sm font-bold text-slate-900">${payload[0].value.toLocaleString()}</p>
    </div>
  );
};

export default function RegionChart({ salesData }) {
  const chartData = useMemo(() => {
    const grouped = {};
    salesData
      .filter(s => s.status !== "refunded" && s.region)
      .forEach(sale => {
        grouped[sale.region] = (grouped[sale.region] || 0) + (sale.amount || 0);
      });
    return Object.entries(grouped)
      .map(([region, revenue]) => ({ region, revenue: Math.round(revenue) }))
      .sort((a, b) => b.revenue - a.revenue);
  }, [salesData]);

  const total = chartData.reduce((s, d) => s + d.revenue, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm"
    >
      <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-6">Regional Performance</h3>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              dataKey="revenue"
              nameKey="region"
              paddingAngle={3}
              strokeWidth={0}
            >
              {chartData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap gap-3 justify-center mt-2">
        {chartData.map((item, i) => (
          <div key={item.region} className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
            {item.region} ({total ? Math.round((item.revenue / total) * 100) : 0}%)
          </div>
        ))}
      </div>
    </motion.div>
  );
}