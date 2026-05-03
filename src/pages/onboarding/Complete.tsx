import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";

export default function Complete() {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center">
      <div className="mx-auto w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
        <CheckCircle2 className="h-6 w-6 text-emerald-700" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-2">Workspace Configured</h2>
      <p className="text-slate-600 mb-8 max-w-sm mx-auto">
        Your operational ledger is ready. The structural foundations have been set to ensure maximum fidelity.
      </p>
      
      <Link to="/app/dashboard">
        <Button size="lg" className="w-full">Enter LedgerLumen</Button>
      </Link>
    </div>
  );
}
