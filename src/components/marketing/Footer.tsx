import { Link } from "react-router-dom";
import { Activity } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-slate-900 text-white">
                <Activity className="h-4 w-4" />
              </div>
              <span className="text-base font-bold tracking-tight text-slate-900">LedgerLumen</span>
            </Link>
            <p className="text-sm text-slate-500">
              Utilitarian clarity for small business bookkeeping.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link to="/features" className="hover:text-slate-900">Features</Link></li>
              <li><Link to="/pricing" className="hover:text-slate-900">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link to="/about" className="hover:text-slate-900">About</Link></li>
              <li><Link to="/contact" className="hover:text-slate-900">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link to="/legal" className="hover:text-slate-900">Privacy Policy</Link></li>
              <li><Link to="/legal" className="hover:text-slate-900">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-200 text-sm text-slate-500 flex justify-between items-center">
          <p>© {new Date().getFullYear()} LedgerLumen Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
