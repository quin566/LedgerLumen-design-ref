import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Link } from "react-router-dom";

export default function Pricing() {
  return (
    <div className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Transparent modeling.</h1>
          <p className="text-lg text-slate-600">No complex tiers. One simple subscription for access to all operational bookkeeping features.</p>
        </div>
        
        <div className="max-w-md mx-auto border border-slate-200 rounded-2xl p-8 bg-slate-50 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-brand-600"></div>
          <h3 className="text-2xl font-semibold text-slate-900 mb-2">Standard Ledger</h3>
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-4xl font-bold tracking-tight text-slate-900">$29</span>
            <span className="text-slate-500">/mo</span>
          </div>
          
          <ul className="space-y-4 mb-8">
            {['Unlimited transactions', 'Banking connections', 'Invoice generation', 'Receipt storage', 'California tax-readiness', 'Multi-user workspace access'].map((feature, i) => (
              <li key={i} className="flex gap-3 text-slate-600">
                <Check className="h-5 w-5 text-brand-600 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          
          <Link to="/signup">
            <Button className="w-full" size="lg">Start 14-day trial</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
