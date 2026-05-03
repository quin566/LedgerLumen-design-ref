import { Link } from "react-router-dom";
import { Activity } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function SignUp() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="h-10 w-10 rounded-md bg-slate-900 flex items-center justify-center text-white">
            <Activity className="h-6 w-6" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-slate-900">
          Open your operational ledger
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-brand-600 hover:text-brand-500">
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm border border-slate-200 sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); window.location.href = '/onboarding'; }}>
            <div className="grid grid-cols-2 gap-4">
              <Input label="First name" />
              <Input label="Last name" />
            </div>
            <Input label="Work Email" type="email" />
            <Input label="Password" type="password" />
            
            <Button type="submit" fullWidth>Start free trial</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
