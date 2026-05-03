import { Link } from "react-router-dom";
import { Activity } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function TopNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-sm bg-brand-600 text-white">
            <Activity className="h-4 w-4" />
          </div>
          <span className="text-base font-bold tracking-tight text-slate-900">LedgerLumen</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
          <Link to="/features" className="hover:text-slate-900 transition-colors">Features</Link>
          <Link to="/pricing" className="hover:text-slate-900 transition-colors">Pricing</Link>
          <Link to="/about" className="hover:text-slate-900 transition-colors">About</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">
            Sign In
          </Link>
          <Link to="/signup">
            <Button size="sm" className="font-bold">Deploy Instance</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
