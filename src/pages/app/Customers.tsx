import { Card } from "@/components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Search, Plus } from "lucide-react";

export default function Customers() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Customers</h1>
          <p className="text-slate-500">Manage client profiles and lifetime value.</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Add Customer</Button>
      </div>

      <Card>
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 rounded-t-lg">
          <Input placeholder="Search customers..." leftIcon={<Search className="h-4 w-4" />} className="max-w-md bg-white" />
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Active Projects</TableHead>
              <TableHead className="text-right">Total Invoiced</TableHead>
              <TableHead className="text-right">Outstanding balance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              { id: 1, name: "Acme Corp", email: "billing@acme.com", projects: 2, total: 45000, outstanding: 0 },
              { id: 2, name: "Globex Inc", email: "finance@globex.inc", projects: 1, total: 12500, outstanding: 4500 },
              { id: 3, name: "Soylent Corp", email: "accounts@soylent.com", projects: 0, total: 8900, outstanding: 0 },
            ].map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-medium text-brand-600">{c.name}</TableCell>
                <TableCell className="text-slate-600">{c.email}</TableCell>
                <TableCell>{c.projects}</TableCell>
                <TableCell className="text-right font-mono text-slate-900">${c.total.toLocaleString()}</TableCell>
                <TableCell className="text-right font-mono font-medium">
                  {c.outstanding > 0 ? (
                    <span className="text-amber-600">${c.outstanding.toLocaleString()}</span>
                  ) : (
                    <span className="text-slate-400">$0</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
