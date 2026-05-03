import { Link } from "react-router-dom";
import { Copy, UploadCloud, ArrowLeft, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export default function CsvImport() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Link to="/app/transactions">
          <Button variant="ghost" size="sm" className="px-2 -ml-2"><ArrowLeft className="h-4 w-4" /></Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Import CSV Dataset</h1>
          <p className="text-slate-500">Upload bulk ledger movements via comma-separated values.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <Card className="border-dashed border-2 border-slate-300 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
            <CardContent className="flex flex-col items-center justify-center py-24">
              <UploadCloud className="h-10 w-10 text-brand-600 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-1">Select a CSV file to import</h3>
              <p className="text-slate-500 text-sm mb-6">Max file size: 50MB</p>
              <Button>Browse Files</Button>
            </CardContent>
          </Card>
        </div>
        
        <div className="col-span-1 space-y-4">
          <h4 className="font-semibold text-slate-900">Format Requirements</h4>
          <p className="text-sm text-slate-600">Ensure your CSV contains the following mandatory columns verbatim:</p>
          <div className="bg-slate-900 rounded-md p-4 mt-2">
            <pre className="text-xs text-brand-100 font-mono">
              Date<br/>
              Description<br/>
              Amount<br/>
              Currency
            </pre>
            <div className="mt-4 flex justify-end">
              <Button variant="outline" size="sm" className="bg-transparent text-white border-white/20 hover:bg-white/10 gap-2 h-7 text-xs">
                <Copy className="h-3 w-3" /> Copy Example
              </Button>
            </div>
          </div>
          
          <div className="pt-4 border-t border-slate-200">
            <div className="flex gap-2 items-start text-sm text-slate-600 mb-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
              <span>Duplicate detection is automatically enforced.</span>
            </div>
            <div className="flex gap-2 items-start text-sm text-slate-600">
              <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
              <span>Rows with malformed dates will be skipped.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
