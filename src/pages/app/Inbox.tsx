import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const inboxItems = [
  { id: 1, date: "2026-05-03", description: "AWS Web Services", amount: -432.10, status: "needs_category" },
  { id: 2, date: "2026-05-02", description: "Stripe Payout", amount: 2400.00, status: "needs_matching" },
  { id: 3, date: "2026-05-01", description: "Apple Store", amount: -2199.00, status: "missing_receipt" },
];

export default function Inbox() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Bookkeeping Inbox</h1>
          <p className="text-slate-500">Review and categorize pending items to validate the ledger.</p>
        </div>
        <Button>Review All (3)</Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-32">Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Issue</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inboxItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-mono text-xs">{item.date}</TableCell>
                <TableCell className="font-medium text-slate-900">{item.description}</TableCell>
                <TableCell className="font-mono text-sm">
                  <span className={item.amount > 0 ? "text-emerald-600" : "text-slate-900"}>
                    {item.amount > 0 ? "+" : ""}${Math.abs(item.amount).toFixed(2)}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge variant={item.status === 'missing_receipt' ? 'danger' : 'warning'}>
                    {item.status.replace('_', ' ')}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm">Resolve</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
