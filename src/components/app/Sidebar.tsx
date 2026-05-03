import { Link, useLocation } from "react-router-dom";
import { Activity, AreaChart, Building2, FileText, Inbox, Search, Settings, Users, ArrowLeftRight, Landmark, Receipt, FileStack } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/app/dashboard", icon: AreaChart },
  { name: "Inbox", href: "/app/inbox", icon: Inbox, badge: "3" },
  { name: "Banking", href: "/app/banking", icon: Landmark },
  { name: "Transactions", href: "/app/transactions", icon: ArrowLeftRight },
  { name: "Customers", href: "/app/customers", icon: Users },
  { name: "Projects", href: "/app/projects", icon: Building2 },
  { name: "Invoices", href: "/app/invoices", icon: FileText },
  { name: "Receipts", href: "/app/receipts", icon: Receipt },
  { name: "Reports", href: "/app/reports", icon: FileStack },
  { name: "Tax Readiness", href: "/app/tax", icon: Building2 },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="flex h-screen w-60 flex-col border-r border-slate-200 bg-slate-50/50">
      <div className="flex h-14 shrink-0 items-center px-4 border-b border-slate-200 bg-white">
        <Link to="/app" className="flex items-center gap-3">
          <div className="flex h-6 w-6 items-center justify-center rounded-sm bg-brand-600 text-white">
            <Activity className="h-3.5 w-3.5" />
          </div>
          <span className="text-sm font-bold tracking-tight text-slate-900">LedgerLumen</span>
        </Link>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-0.5 px-2">
          {navigation.map((item) => {
            const isActive = location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "group flex items-center justify-between rounded-sm px-2.5 py-1.5 text-sm font-semibold transition-colors",
                  isActive 
                    ? "bg-slate-200/50 text-brand-700" 
                    : "text-slate-600 hover:bg-slate-200/50 hover:text-slate-900"
                )}
              >
                <div className="flex items-center gap-2.5">
                  <item.icon className={cn(
                    "flex-shrink-0 h-4 w-4",
                    isActive ? "text-brand-600" : "text-slate-400 group-hover:text-slate-600"
                  )} />
                  {item.name}
                </div>
                {item.badge && (
                  <span className="bg-brand-500 text-white ml-auto inline-block py-0.5 px-1.5 text-[10px] rounded font-bold">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
      
      <div className="border-t border-slate-200 p-2 bg-white">
        <Link 
          to="/app/settings" 
          className={cn(
            "group flex items-center gap-2.5 rounded-sm px-2.5 py-1.5 text-sm font-semibold transition-colors",
            location.pathname.startsWith("/app/settings")
              ? "bg-slate-200/50 text-slate-900"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          )}
        >
          <Settings className="h-4 w-4 text-slate-400 group-hover:text-slate-600" />
          Settings
        </Link>
      </div>
    </div>
  );
}
