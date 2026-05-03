import { Card } from "@/components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/Input";

export default function Invoices() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Invoices</h1>
          <p className="text-slate-500">Generate and issue invoices. Track receivables.</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Create Invoice</Button>
      </div>

      <Card>
        <div className="p-4 border-b border-slate-200 flex gap-4 bg-slate-50/50 rounded-t-lg">
          <Input placeholder="Search invoice #" leftIcon={<Search className="h-4 w-4" />} className="w-64 bg-white" />
          <select className="h-10 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500">
            <option>All Statuses</option>
            <option>Paid</option>
            <option>Sent</option>
            <option>Overdue</option>
          </select>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-24">Invoice #</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Issue Date</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="w-24 text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              { id: "INV-2026-042", client: "Acme Corp", issue: "May 1, 2026", due: "May 15, 2026", amount: 4500, status: "Sent" },
              { id: "INV-2026-041", client: "Globex Inc", issue: "Apr 15, 2026", due: "Apr 30, 2026", amount: 2100, status: "Overdue" },
              { id: "INV-2026-040", client: "Soylent Corp", issue: "Apr 10, 2026", due: "Apr 24, 2026", amount: 8900, status: "Paid" },
            ].map((inv) => (
              <TableRow key={inv.id}>
                <TableCell className="font-mono text-sm font-medium text-brand-600">{inv.id}</TableCell>
                <TableCell className="font-medium text-slate-900">{inv.client}</TableCell>
                <TableCell className="text-slate-600">{inv.issue}</TableCell>
                <TableCell className="text-slate-600">{inv.due}</TableCell>
                <TableCell className="text-right font-mono font-medium">${inv.amount.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={inv.status === 'Paid' ? 'success' : inv.status === 'Overdue' ? 'danger' : 'warning'}>
                    {inv.status}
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
