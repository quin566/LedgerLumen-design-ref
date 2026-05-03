import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ArrowRight, Plus } from "lucide-react";

export default function Invite() {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-2">Team Access</h2>
      <p className="text-slate-600 mb-8">Invite partners, accountants, or administrators to your ledger.</p>
      
      <form className="space-y-6">
        <div className="flex items-end gap-4">
          <div className="flex-1">
            <Input label="Collaborator Email" placeholder="colleague@company.com" />
          </div>
          <div className="w-32">
            <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
            <select className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500">
              <option>Admin</option>
              <option>Accountant</option>
              <option>Viewer</option>
            </select>
          </div>
        </div>
        <Button variant="outline" className="w-full gap-2 text-slate-600 border-dashed">
          <Plus className="h-4 w-4" /> Add another teammate
        </Button>
        
        <div className="pt-4 flex justify-between items-center relative">
          <Link to="/onboarding/bank" className="text-sm font-medium text-slate-500 hover:text-slate-900">
            Skip for now
          </Link>
          <div className="flex gap-1 absolute left-1/2 -translate-x-1/2">
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-8 h-1.5 bg-slate-900 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
          </div>
          <Link to="/onboarding/bank">
            <Button className="gap-2">Continue <ArrowRight className="h-4 w-4" /></Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
