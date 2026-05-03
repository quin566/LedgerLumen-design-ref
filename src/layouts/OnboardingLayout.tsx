import { Outlet } from "react-router-dom";
import { Activity } from "lucide-react";

export default function OnboardingLayout() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-slate-900 flex items-center justify-center text-white">
            <Activity className="h-5 w-5" />
          </div>
          <span className="font-semibold text-lg tracking-tight text-slate-900">LedgerLumen</span>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-lg">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
