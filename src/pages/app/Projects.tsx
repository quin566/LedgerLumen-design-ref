import { Card } from "@/components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";

export default function Projects() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Projects</h1>
          <p className="text-slate-500">Track localized P&L and allocate expenses by project.</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> New Project</Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project Name</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Revenue</TableHead>
              <TableHead className="text-right">Costs</TableHead>
              <TableHead className="text-right">Margin</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              { id: 1, name: "Q3 Marketing Campaign", client: "Acme Corp", status: "Active", rev: 25000, cost: 8400 },
              { id: 2, name: "Website Replatform", client: "Globex Inc", status: "Active", rev: 12500, cost: 2100 },
              { id: 3, name: "SEO Audit", client: "Acme Corp", status: "Completed", rev: 5000, cost: 500 },
            ].map((p) => {
              const margin = ((p.rev - p.cost) / p.rev) * 100;
              return (
                <TableRow key={p.id}>
                  <TableCell className="font-medium text-slate-900">{p.name}</TableCell>
                  <TableCell className="text-slate-600">{p.client}</TableCell>
                  <TableCell>
                    <Badge variant={p.status === 'Active' ? 'success' : 'secondary'}>{p.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono">${p.rev.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-mono text-red-600">${p.cost.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-mono font-medium text-emerald-600">
                    {margin.toFixed(1)}%
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
