export default function About() {
  return (
    <div className="py-24 bg-white">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-8">About LedgerLumen</h1>
        <div className="prose prose-slate max-w-none prose-p:leading-relaxed prose-p:text-slate-600">
          <p className="text-lg mb-6">
            Our mission is to bring enterprise-grade rigorous accounting practices to small businesses without the noise. 
            Financial ledgers should be the ultimate source of truth. We build tools that make accuracy the default state.
          </p>
          <p className="mb-6">
            Based in San Francisco, California.
          </p>
        </div>
      </div>
    </div>
  );
}
