import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Area, AreaChart, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Button } from "@/components/ui/Button";
import { Download } from "lucide-react";

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Financial Reports</h1>
          <p className="text-slate-500">Exportable operational metrics and P&L statements.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Schedule Reports</Button>
          <Button className="gap-2"><Download className="h-4 w-4" /> Download PDF</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Profit & Loss Summary</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
               <div className="flex justify-between border-b border-slate-200 pb-2">
                 <span className="font-medium text-slate-900">Gross Income</span>
                 <span className="font-mono text-slate-900">$142,500.00</span>
               </div>
               <div className="flex justify-between text-sm text-slate-600">
                 <span>Operating Expenses</span>
                 <span className="font-mono">-$45,200.00</span>
               </div>
               <div className="flex justify-between text-sm text-slate-600">
                 <span>Cost of Goods Sold</span>
                 <span className="font-mono">-$12,000.00</span>
               </div>
               <div className="flex justify-between text-sm text-slate-600 border-b border-slate-200 pb-2">
                 <span>Payroll</span>
                 <span className="font-mono">-$52,000.00</span>
               </div>
               <div className="flex justify-between pt-2">
                 <span className="font-bold text-slate-900">Net Profit</span>
                 <span className="font-mono font-bold text-emerald-600">$33,300.00</span>
               </div>
             </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Expense Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { name: 'Payroll', value: 52000 },
                  { name: 'Software', value: 12400 },
                  { name: 'Rent', value: 14400 },
                  { name: 'Legal', value: 5000 },
                  { name: 'Travel', value: 3800 },
                ]} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} fontSize={12} stroke="#475569" />
                  <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '6px', border: '1px solid #e2e8f0' }} />
                  <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
