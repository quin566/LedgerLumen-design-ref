export default function Features() {
  return (
    <div className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-12">Operational Features</h1>
        <div className="grid sm:grid-cols-2 gap-8">
          <div className="p-8 border border-slate-200 rounded-xl bg-slate-50">
            <h3 className="text-xl font-semibold mb-2">Transactions & Banking</h3>
            <p className="text-slate-600 mb-4">Live sync via Plaid or manual CSV import with intelligent column mapping and data validation.</p>
          </div>
          <div className="p-8 border border-slate-200 rounded-xl bg-slate-50">
            <h3 className="text-xl font-semibold mb-2">Projects & Customers</h3>
            <p className="text-slate-600 mb-4">Keep income and expenses tied strictly to the respective entities for localized P&L tracking.</p>
          </div>
          <div className="p-8 border border-slate-200 rounded-xl bg-slate-50">
            <h3 className="text-xl font-semibold mb-2">Invoicing & Receivables</h3>
            <p className="text-slate-600 mb-4">Generate and dispatch professional invoices, linking them back directly to bank deposits.</p>
          </div>
          <div className="p-8 border border-slate-200 rounded-xl bg-slate-50">
            <h3 className="text-xl font-semibold mb-2">Audit & Proofing</h3>
            <p className="text-slate-600 mb-4">Attach PDFs and image proofs seamlessly. Tax categorization ensures robust end-of-year reporting.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
