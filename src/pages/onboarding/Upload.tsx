import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { ArrowRight, UploadCloud } from "lucide-react";

export default function Upload() {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-2">Import Historical Records</h2>
      <p className="text-slate-600 mb-8 max-w-sm mx-auto">
        If you skipped direct sync or need historical data, upload your bank CSV exports here.
      </p>
      
      <div className="border-2 border-dashed border-slate-300 rounded-lg p-10 mb-8 flex flex-col items-center hover:bg-slate-50 transition-colors cursor-pointer">
        <UploadCloud className="h-8 w-8 text-slate-400 mb-4" />
        <p className="text-sm font-medium text-slate-900">Drag and drop CSV files here</p>
        <p className="text-xs text-slate-500 mt-1">Maximum 50MB per file</p>
        <div className="mt-6">
          <Button variant="outline" size="sm">Browse Files</Button>
        </div>
      </div>

      <div className="pt-2 flex justify-between items-center relative">
        <Link to="/onboarding/goals" className="text-sm font-medium text-slate-500 hover:text-slate-900">
          Skip CSV import
        </Link>
        <div className="flex gap-1 absolute left-1/2 -translate-x-1/2">
          <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
          <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
          <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
          <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
          <div className="w-8 h-1.5 bg-slate-900 rounded-full"></div>
          <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
        </div>
        <Link to="/onboarding/goals">
          <Button variant="ghost" className="gap-2 px-0">Next <ArrowRight className="h-4 w-4" /></Button>
        </Link>
      </div>
    </div>
  );
}
