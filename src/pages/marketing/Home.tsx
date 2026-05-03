import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronRight, BarChart3, Database, Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-brand-50 text-brand-700 text-sm font-semibold mb-6 border border-brand-100">
                <span className="flex h-2 w-2 rounded-full bg-brand-500"></span>
                LedgerLumen Core v2.0
              </div>
              <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-7xl mb-6 leading-[1.1]">
                High-fidelity <br/><span className="text-brand-600">operational</span> ledger.
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
                For structural accounting practices without the noise. Consolidate your banking inputs into a rigorous, CA-compliant transaction engine.
              </p>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <Link to="/signup">
                  <Button size="lg" className="gap-2">
                    Start 14-day trial
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/features">
                  <Button size="lg" variant="outline" className="gap-2 text-slate-600">
                    See the proof <ChevronRight className="h-4 w-4 text-slate-400" />
                  </Button>
                </Link>
              </div>
              
              <div className="mt-12 flex items-center gap-8 text-sm text-slate-500 font-medium">
                <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> GAAP Compliant</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> 256-bit AES</div>
              </div>
            </div>
            
            {/* Architectural Mockup */}
            <div className="relative">
               <div className="absolute inset-0 bg-gradient-to-tr from-brand-100 to-slate-50 rounded-lg transform translate-x-4 translate-y-4 -z-10"></div>
               <div className="bg-white border border-slate-200 shadow-xl rounded-sm overflow-hidden flex flex-col h-[500px]">
                 <div className="h-12 border-b border-slate-100 bg-slate-50 flex items-center px-4 gap-4">
                   <div className="flex gap-1.5">
                     <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                     <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                     <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                   </div>
                   <div className="h-6 w-64 bg-white border border-slate-200 rounded-sm mx-auto flex items-center justify-center text-[10px] text-slate-400 font-mono tracking-wider">
                     app.ledgerlumen.com/ledger
                   </div>
                 </div>
                 <div className="flex-1 p-6 relative overflow-hidden bg-white">
                   <div className="flex justify-between items-end mb-6">
                     <div>
                       <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Q3 Net Profit</div>
                       <div className="text-4xl font-bold font-mono tracking-tight text-slate-900">$33,300.00</div>
                     </div>
                     <div className="px-2 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded border border-emerald-200">+12.4% MoM</div>
                   </div>
                   
                   <div className="space-y-3">
                     {[ 
                       { d: 'Oct 24', label: 'Stripe Payout', a: '+$2,400.00', pos: true },
                       { d: 'Oct 23', label: 'AWS Services', a: '-$432.10', pos: false },
                       { d: 'Oct 21', label: 'Gusto Payroll', a: '-$14,500.00', pos: false }
                     ].map((row, i) => (
                       <div key={i} className="flex justify-between items-center p-3 border border-slate-100 rounded-sm bg-slate-50">
                         <div className="flex items-center gap-4">
                           <div className="text-xs font-mono text-slate-400 w-12">{row.d}</div>
                           <div className="text-sm font-semibold text-slate-900">{row.label}</div>
                         </div>
                         <div className={`text-sm font-mono font-bold ${row.pos ? 'text-emerald-600' : 'text-slate-900'}`}>{row.a}</div>
                       </div>
                     ))}
                   </div>
                   
                   <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proof/Features Section */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">Precision over decoration.</h2>
            <p className="text-slate-600 max-w-2xl text-lg">We stripped away the fluff to give you a terminal-grade view of your business state.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Database,
                title: 'Reviewable Bookkeeping Inbox',
                description: 'Stop hunting for receipts. Our inbox consolidates action items, unlinked transactions, and required approvals into one searchable ledger.'
              },
              {
                icon: BarChart3,
                title: 'California CA Tax Readiness',
                description: 'Tax codes are unforgiving. LedgerLumen maps your spending to state-compliant deduction categories, ensuring readiness at year-end.'
              },
              {
                icon: Shield,
                title: 'Immutable Receipt Proofing',
                description: 'Link physical and digital proofs securely to every outbound transaction. Never fail an audit request again.'
              }
            ].map((feature, i) => (
              <div key={i} className="p-6 border border-slate-200 bg-white rounded-sm">
                <feature.icon className="h-8 w-8 text-brand-600 mb-4" />
                <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Product Led CTA */}
      <section className="py-32 bg-slate-900 text-center border-t border-slate-800">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-4xl font-bold tracking-tight text-white mb-6">
            Ready to structure your books?
          </h2>
          <p className="text-xl text-slate-400 mb-10">
            Join the operational tier of small businesses relying on rigorous financial foundations.
          </p>
          <div className="flex items-center justify-center gap-4">
             <Link to="/signup">
               <Button size="lg" className="bg-brand-600 text-white hover:bg-brand-500 border-none">Deploy LedgerLumen</Button>
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
