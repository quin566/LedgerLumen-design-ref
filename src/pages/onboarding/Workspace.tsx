import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ArrowRight, ArrowLeft } from "lucide-react";

export default function Workspace() {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-2">Business Profile</h2>
      <p className="text-slate-600 mb-8">Establish your operational workspace details.</p>
      
      <form className="space-y-6">
        <Input label="Business Name" placeholder="Must match legal entity name" />
        <Input label="Industry" placeholder="e.g. Technology, Retail" />
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">State/Province</label>
            <select className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500">
              <option>California (CA)</option>
              <option>New York (NY)</option>
              <option>Other</option>
            </select>
            <p className="text-xs text-slate-500 mt-1">Dictates tax-readiness logic.</p>
          </div>
          <Input label="Tax ID / EIN" placeholder="Optional for now" />
        </div>
        
        <div className="pt-4 flex justify-between items-center">
          <Link to="/onboarding/profile" className="text-slate-500 hover:text-slate-900">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex gap-1 absolute left-1/2 -translate-x-1/2">
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-8 h-1.5 bg-slate-900 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
          </div>
          <Link to="/onboarding/invite">
            <Button className="gap-2">Continue <ArrowRight className="h-4 w-4" /></Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
