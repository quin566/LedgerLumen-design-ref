import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ArrowRight } from "lucide-react";

export default function Profile() {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-2">Personal Profile</h2>
      <p className="text-slate-600 mb-8">Verify your personal details before setting up the business entity.</p>
      
      <form className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <Input label="First Name" defaultValue="Admin" />
          <Input label="Last Name" defaultValue="User" />
        </div>
        <Input label="Job Title / Role" placeholder="e.g. Founder, CPA" />
        
        <div className="pt-4 flex justify-between items-center">
          <div className="flex gap-1">
            <div className="w-8 h-1.5 bg-slate-900 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
          </div>
          <Link to="/onboarding/workspace">
            <Button className="gap-2">Continue <ArrowRight className="h-4 w-4" /></Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
