import { Card } from "@/components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Search, Download, UploadCloud } from "lucide-react";
import { Link } from "react-router-dom";

const transactions = [
  { id: "tx_1", date: "2026-05-03", description: "AWS Web Services", account: "Chase Business ...4492", category: "Software", amount: -432.10, status: "cleared" },
  { id: "tx_2", date: "2026-05-02", description: "Stripe Payout", account: "Chase Business ...4492", category: "Revenue", amount: 2400.00, status: "cleared" },
  { id: "tx_3", date: "2026-05-01", description: "Apple Store", account: "Brex Corp ...1002", category: "Hardware", amount: -2199.00, status: "pending" },
  { id: "tx_4", date: "2026-04-28", description: "Gusto Payroll", account: "Chase Business ...4492", category: "Payroll", amount: -14500.00, status: "cleared" },
  { id: "tx_5", date: "2026-04-27", description: "WeWork", account: "Brex Corp ...1002", category: "Rent", amount: -1200.00, status: "cleared" },
];

export default function Transactions() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">General Ledger</h1>
          <p className="text-sm text-slate-500 mt-1">All historical and pending financial movements.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/app/transactions/import">
            <Button size="sm" variant="outline" className="gap-2"><UploadCloud className="h-4 w-4" /> Import CSV</Button>
          </Link>
          <Button size="sm" variant="outline" className="gap-2"><Download className="h-4 w-4" /> Export</Button>
          <Button size="sm">Record Manual Entry</Button>
        </div>
      </div>

      <Card>
        <div className="p-3 border-b border-slate-200 flex gap-4 bg-slate-50/50 rounded-t-sm">
          <Input placeholder="Search description..." leftIcon={<Search className="h-4 w-4" />} className="max-w-xs bg-white" />
          <select className="h-9 rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-brand-500 hover:border-slate-400 transition-colors">
            <option>All Accounts</option>
            <option>Chase Business</option>
            <option>Brex Corp</option>
          </select>
          <select className="h-9 rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-brand-500 hover:border-slate-400 transition-colors">
            <option>All Categories</option>
            <option>Revenue</option>
            <option>Software</option>
            <option>Payroll</option>
          </select>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-28">Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Account</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="w-24 text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((t) => (
              <TableRow key={t.id} className="cursor-pointer hover:bg-slate-50">
                <TableCell className="font-mono text-xs">{t.date}</TableCell>
                <TableCell className="font-semibold text-slate-900">{t.description}</TableCell>
                <TableCell><Badge variant="secondary">{t.category}</Badge></TableCell>
                <TableCell className="text-xs font-mono text-slate-500">{t.account}</TableCell>
                <TableCell className="text-right font-mono font-bold tracking-tight">
                  <span className={t.amount > 0 ? "text-emerald-600" : "text-slate-900"}>
                    {t.amount > 0 ? "+" : ""}{t.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <Badge variant={t.status === 'pending' ? 'warning' : 'default'} className={t.status === 'cleared' ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : ''}>
                    {t.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
