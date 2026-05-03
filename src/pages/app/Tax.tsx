import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AlertCircle, CheckCircle2, Download } from "lucide-react";

export default function Tax() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Tax Readiness (CA)</h1>
          <p className="text-slate-500">State-compliant deduction mapping and compliance checks.</p>
        </div>
        <Button className="gap-2"><Download className="h-4 w-4" /> Export CPA Package</Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader className="border-b border-slate-100 pb-4">
              <div className="flex justify-between items-center">
                <CardTitle>California Compliance Checklist</CardTitle>
                <Badge variant="warning">Action Required</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-start gap-3">
                 <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
                 <div>
                   <h4 className="font-medium text-slate-900">Franchise Tax Board (FTB) Setup</h4>
                   <p className="text-sm text-slate-600">Entity type and state IDs are configured.</p>
                 </div>
              </div>
              <div className="flex items-start gap-3">
                 <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
                 <div>
                   <h4 className="font-medium text-slate-900">CA R&D Credit Mapping</h4>
                   <p className="text-sm text-slate-600">Payroll and software expenses are properly decoupled from general OPEX.</p>
                 </div>
              </div>
              <div className="flex items-start gap-3 bg-red-50 p-3 rounded-lg border border-red-100">
                 <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                 <div>
                   <h4 className="font-medium text-slate-900">Uncategorized Nexus Expenses</h4>
                   <p className="text-sm text-slate-600">3 transactions over $5,000 lack proper vendor location data for use-tax determination.</p>
                   <Button variant="outline" size="sm" className="mt-2 bg-white">Resolve Now</Button>
                 </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Estimated CA State Tax</CardTitle>
              <CardDescription>Based on Q1-Q3 annualized projections.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-mono tracking-tight text-slate-900 mb-4">$12,450.00</div>
              <div className="w-full bg-slate-100 rounded-full h-2 mb-2 overflow-hidden">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
              <p className="text-xs text-slate-500">45% of safe harbor target funded</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
