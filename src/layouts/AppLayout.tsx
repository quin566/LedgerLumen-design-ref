import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/app/Sidebar";
import { Header } from "@/components/app/Header";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex text-slate-900 bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
