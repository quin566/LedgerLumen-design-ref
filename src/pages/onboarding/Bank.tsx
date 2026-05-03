import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Landmark, Lock, AlertCircle, RefreshCw } from "lucide-react";

export default function Bank() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');

  const handleConnect = () => {
    setStatus('loading');
    setTimeout(() => setStatus('error'), 1500); // Simulate error
  };

  const handleRetry = () => {
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1500); // Simulate success
  };

  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center min-h-[400px] flex flex-col justify-center">
      
      {status === 'idle' && (
        <>
          <div className="mx-auto w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-4">
            <Landmark className="h-6 w-6 text-slate-700" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-2">Connect Banking</h2>
          <p className="text-slate-600 mb-8 max-w-sm mx-auto">
            Establish a direct read-only sync with your bank via our secure Plaid integration.
          </p>
          
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 mb-8 text-sm text-slate-600 flex flex-col items-center">
            <Lock className="h-4 w-4 text-slate-400 mb-2" />
            <p>End-to-end 256-bit encryption.</p>
            <p>We never store your banking credentials.</p>
          </div>

          <div className="flex flex-col gap-4">
            <Button size="lg" className="w-full" onClick={handleConnect}>Link Bank Account</Button>
            
            <div className="pt-2 flex justify-between items-center relative">
              <Link to="/onboarding/upload" className="text-sm font-medium text-slate-500 hover:text-slate-900">
                Skip connection
              </Link>
              <div className="flex gap-1 absolute left-1/2 -translate-x-1/2">
                <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
                <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
                <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
                <div className="w-8 h-1.5 bg-slate-900 rounded-full"></div>
                <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
                <div className="w-2 h-1.5 bg-slate-200 rounded-full"></div>
              </div>
              <Link to="/onboarding/upload">
                 <Button variant="ghost" className="gap-2 px-0">Next <ArrowRight className="h-4 w-4" /></Button>
              </Link>
            </div>
          </div>
        </>
      )}

      {status === 'loading' && (
        <div className="flex flex-col items-center justify-center py-12">
          <RefreshCw className="h-10 w-10 text-brand-600 animate-spin mb-6" />
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Connecting to provider...</h3>
          <p className="text-slate-500 max-w-sm">Please do not close this window. We are establishing a secure handshake with institutions.</p>
        </div>
      )}

      {status === 'error' && (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
            <AlertCircle className="h-8 w-8 text-red-600" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Connection Interrupted</h3>
          <p className="text-slate-500 max-w-sm mb-8">Your bank took too long to respond. This occasionally happens during high load periods.</p>
          <div className="flex gap-4">
            <Button variant="outline" onClick={() => setStatus('idle')}>Cancel</Button>
            <Button className="gap-2" onClick={handleRetry}><RefreshCw className="h-4 w-4" /> Try connecting again</Button>
          </div>
        </div>
      )}

      {status === 'success' && (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
            <Lock className="h-8 w-8 text-emerald-600" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Connection Standardized</h3>
          <p className="text-slate-500 max-w-sm mb-8">Transactions from your 2 connected accounts will now stream into the ledger.</p>
          <Link to="/onboarding/upload">
            <Button size="lg" className="w-full gap-2">Continue to Import <ArrowRight className="h-4 w-4" /></Button>
          </Link>
        </div>
      )}

    </div>
  );
}
