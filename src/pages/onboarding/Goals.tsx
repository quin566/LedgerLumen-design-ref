import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function Goals() {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-2">Operational Goals</h2>
      <p className="text-slate-600 mb-8">What are your primary objectives with LedgerLumen?</p>
      
      <div className="space-y-4 mb-8">
        {['Catch up on historical bookkeeping', 'Prepare for CA tax season', 'Invoice customers', 'Manage project profitability'].map((goal, i) => (
          <label key={i} className="flex items-start gap-3 p-4 border border-slate-200 rounded-lg cursor-pointer hover:border-slate-300">
            <input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
            <span className="text-sm font-medium text-slate-900">{goal}</span>
          </label>
        ))}
      </div>

      <div className="pt-2 flex justify-between items-center relative">
        <Link to="/onboarding/upload" className="text-sm font-medium text-slate-500 hover:text-slate-900">
          Back
        </Link>
        <div className="flex gap-1 absolute left-1/2 -translate-x-1/2">
          <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
          <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
          <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
          <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
          <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
          <div className="w-8 h-1.5 bg-slate-900 rounded-full"></div>
        </div>
        <Link to="/onboarding/complete">
          <Button className="gap-2">Finalize Setup <ArrowRight className="h-4 w-4" /></Button>
        </Link>
      </div>
    </div>
  );
}
