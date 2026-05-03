import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowUpRight, ArrowDownRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Link } from "react-router-dom";

const data = [
  { name: 'Jan', income: 4000, expenses: 2400 },
  { name: 'Feb', income: 3000, expenses: 1398 },
  { name: 'Mar', income: 2000, expenses: 9800 },
  { name: 'Apr', income: 2780, expenses: 3908 },
  { name: 'May', income: 1890, expenses: 4800 },
  { name: 'Jun', income: 2390, expenses: 3800 },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Operational Overview</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Export Report</Button>
          <Link to="/app/transactions/import">
             <Button size="sm">Import Data</Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Net Income (YTD)", value: "$45,231.89", trend: "+20.1%", positive: true },
          { title: "Operating Expenses", value: "$32,109.00", trend: "+4.1%", positive: false },
          { title: "Accounts Receivable", value: "$12,450.00", trend: "-2.5%", positive: false },
          { title: "Inbox Items", value: "14", trend: "Needs review", positive: null },
        ].map((stat, i) => (
          <Card key={i} className="hover:border-slate-300 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs uppercase tracking-wider font-bold text-slate-500">{stat.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-mono tracking-tight font-bold text-slate-900">{stat.value}</div>
              {stat.trend && (
                <p className="text-xs text-slate-500 mt-1.5 flex items-center gap-1 font-semibold">
                  {stat.positive === true && <ArrowUpRight className="h-3 w-3 text-emerald-500" />}
                  {stat.positive === false && <ArrowDownRight className="h-3 w-3 text-amber-500" />}
                  {stat.trend}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 flex flex-col">
          <CardHeader className="border-b border-slate-100 pb-4">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Cash Flow</CardTitle>
                <CardDescription>Income vs Expenses over the last 6 months</CardDescription>
              </div>
              <select className="text-xs border-slate-200 rounded-sm bg-slate-50 h-7 px-2 font-semibold text-slate-700 outline-none">
                <option>Last 6 months</option>
                <option>Year to date</option>
              </select>
            </div>
          </CardHeader>
          <CardContent className="pl-0 pt-6 flex-1">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                     contentStyle={{ backgroundColor: '#18181b', color: '#fff', borderRadius: '4px', border: 'none', fontSize: '12px' }} 
                     itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" />
                  <Area type="monotone" dataKey="expenses" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorExpense)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader className="border-b border-slate-100 pb-4 flex flex-row items-center justify-between">
            <div>
              <CardTitle>Inbox Items</CardTitle>
              <CardDescription>Transactions requiring manual review</CardDescription>
            </div>
            <Link to="/app/inbox" className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1">
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              {[
                { merchant: "Stripe", amount: "$1,200.00", date: "Today", issue: "Missing Receipt" },
                { merchant: "AWS Services", amount: "$345.12", date: "Yesterday", issue: "Uncategorized" },
                { merchant: "SF Office Supply", amount: "$89.99", date: "Oct 24", issue: "Flagged" },
                { merchant: "Uber", amount: "$34.21", date: "Oct 23", issue: "Missing Receipt" },
                { merchant: "Gusto", amount: "$14,500.00", date: "Oct 21", issue: "Uncategorized" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 hover:bg-slate-50 transition-colors cursor-pointer group">
                  <div className="flex flex-col mb-2 sm:mb-0">
                    <span className="font-semibold text-sm text-slate-900 group-hover:text-brand-600 transition-colors">{item.merchant}</span>
                    <span className="text-xs font-medium text-slate-500">{item.date}</span>
                  </div>
                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-1">
                    <span className="font-mono text-sm tracking-tight font-bold">{item.amount}</span>
                    <Badge variant={item.issue === 'Uncategorized' ? 'warning' : 'danger'}>{item.issue}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
