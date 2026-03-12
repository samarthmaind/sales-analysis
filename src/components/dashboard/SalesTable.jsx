import { useState, useMemo } from "react";
import { format, parseISO } from "date-fns";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

const statusStyles = {
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  refunded: "bg-red-50 text-red-700 border-red-200",
};

export default function SalesTable({ salesData }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = useMemo(() => {
    return salesData
      .filter(s => {
        const matchSearch = !search || 
          s.product_name?.toLowerCase().includes(search.toLowerCase()) ||
          s.customer_name?.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === "all" || s.status === statusFilter;
        return matchSearch && matchStatus;
      })
      .sort((a, b) => new Date(b.sale_date) - new Date(a.sale_date))
      .slice(0, 20);
  }, [salesData, search, statusFilter]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400">Recent Transactions</h3>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 h-9 w-48 bg-slate-50 border-slate-200 text-sm rounded-xl"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-36 h-9 bg-slate-50 border-slate-200 text-sm rounded-xl">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="refunded">Refunded</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Product</th>
              <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400 hidden md:table-cell">Customer</th>
              <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Amount</th>
              <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400 hidden sm:table-cell">Region</th>
              <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400 hidden lg:table-cell">Date</th>
              <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((sale, i) => (
              <tr key={sale.id || i} className="border-b border-slate-50 hover:bg-slate-25 transition-colors">
                <td className="py-3 px-4">
                  <div>
                    <p className="font-medium text-slate-800">{sale.product_name}</p>
                    <p className="text-xs text-slate-400">{sale.category}</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-slate-600 hidden md:table-cell">{sale.customer_name || "—"}</td>
                <td className="py-3 px-4 font-semibold text-slate-800">${sale.amount?.toLocaleString()}</td>
                <td className="py-3 px-4 text-slate-600 hidden sm:table-cell">{sale.region || "—"}</td>
                <td className="py-3 px-4 text-slate-500 hidden lg:table-cell">
                  {sale.sale_date ? format(parseISO(sale.sale_date), "MMM d, yyyy") : "—"}
                </td>
                <td className="py-3 px-4">
                  <Badge variant="outline" className={`text-xs border ${statusStyles[sale.status] || statusStyles.completed}`}>
                    {sale.status || "completed"}
                  </Badge>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="py-12 text-center text-slate-400">No transactions found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}