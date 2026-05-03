import { Link } from "react-router-dom";
import { Activity, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function ResetPassword() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/login" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 mb-8">
          <ArrowLeft className="h-4 w-4" /> Back to sign in
        </Link>
        <div className="flex justify-start">
          <div className="h-10 w-10 rounded-md bg-slate-900 flex items-center justify-center text-white">
            <Activity className="h-6 w-6" />
          </div>
        </div>
        <h2 className="mt-6 text-2xl font-bold tracking-tight text-slate-900">
          Reset password
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Enter the email associated with your ledger to receive recovery instructions.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm border border-slate-200 sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <Input label="Email address" type="email" />
            <Button type="submit" fullWidth>Send Instructions</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
