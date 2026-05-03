import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";

export default function Welcome() {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">Welcome to LedgerLumen.</h1>
      <p className="text-slate-600 mb-8 max-w-md mx-auto">
        Let's configure your workspace. This operational setup ensures your charts of accounts and compliance states are correct from day one.
      </p>
      <Link to="/onboarding/profile">
        <Button size="lg" className="w-full sm:w-auto">Begin Configuration</Button>
      </Link>
    </div>
  );
}
