import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/Input";

export function Header() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-6 shrink-0">
      <div className="flex flex-1 items-center gap-4">
        <div className="w-full max-w-md">
          <Input 
            placeholder="Search ledgers, transactions, invoices..." 
            leftIcon={<Search className="h-4 w-4" />}
            className="bg-slate-50 border-slate-200"
          />
        </div>
      </div>
      <div className="flex items-center gap-5 ml-auto">
        <button className="text-slate-400 hover:text-slate-600 relative">
          <span className="absolute -top-1 -right-1 block h-2 w-2 rounded-full bg-brand-500 ring-2 ring-white" />
          <Bell className="h-4 w-4" />
        </button>
        <div className="h-7 w-7 cursor-pointer rounded-sm bg-slate-900 flex items-center justify-center text-white text-[10px] font-bold">
          MQ
        </div>
      </div>
    </header>
  );
}
