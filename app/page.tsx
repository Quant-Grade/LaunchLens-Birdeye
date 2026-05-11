import { ScanResponse } from "@/lib/types";
import { DataModeBanner } from "@/components/DataModeBanner";
import { TokenCard } from "@/components/TokenCard";
import Link from "next/link";

async function getScanData(demo: boolean): Promise<ScanResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/scan${demo ? '?demo=true' : ''}`, { 
    cache: 'no-store' 
  });
  if (!res.ok) {
    throw new Error('Failed to fetch scan data');
  }
  return res.json();
}

export default async function Home({ searchParams }: { searchParams: Promise<{ demo?: string }> }) {
  const params = await searchParams;
  const isDemo = params.demo === "true";
  
  let scan: ScanResponse | null = null;
  let error: string | null = null;

  try {
    scan = await getScanData(isDemo);
  } catch (e: any) {
    error = e.message;
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {scan && <DataModeBanner mode={scan.dataMode} />}
      {error && <DataModeBanner mode="error" />}

      <div className="max-w-4xl mx-auto px-4 py-12">
        <header className="mb-12 text-center space-y-4">
          <h1 className="text-5xl font-black tracking-tight bg-gradient-to-br from-white to-slate-500 bg-clip-text text-transparent">
            LaunchLens
          </h1>
          <p className="text-xl font-medium text-slate-400">Receipts, not vibes.</p>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Fresh Solana launches compressed into explainable WATCH / CAUTION / AVOID cards using Birdeye data.
          </p>
          
          <div className="flex justify-center gap-4 pt-4">
            <Link 
              href="/?demo=true" 
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${isDemo ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
            >
              View cached demo
            </Link>
            <Link 
              href="/" 
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${!isDemo ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
            >
              View live scan
            </Link>
          </div>
        </header>

        <section className="space-y-6 flex flex-col items-center">
          {scan && scan.tokens.length > 0 ? (
            scan.tokens.map(token => <TokenCard key={token.address} token={token} />)
          ) : (
            <div className="text-center p-12 border border-slate-800 rounded-xl bg-slate-900/50 w-full max-w-2xl">
              <h3 className="text-lg font-semibold text-slate-300 mb-2">No tokens found</h3>
              <p className="text-slate-500 mb-4">{scan?.message || error || "Empty state."}</p>
              {scan?.warnings && scan.warnings.length > 0 && (
                <div className="text-left bg-slate-950 p-4 rounded border border-slate-800">
                  <h4 className="text-xs text-red-400 uppercase tracking-wider mb-2">Warnings</h4>
                  <ul className="list-disc pl-4 space-y-1 text-sm text-slate-400">
                    {scan.warnings.map((w, i) => <li key={i}>{w}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>

        <footer className="mt-20 pt-8 border-t border-slate-800 text-sm text-slate-500 space-y-4">
          <div>
            <h4 className="font-semibold text-slate-400 mb-1">Scoring Explanation</h4>
            <p>Scores are calculated out of 100 based on Security, Holder Context, Trade Flow, and PumpClean metrics.</p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-400 mb-1">Limitations</h4>
            <ul className="list-disc pl-4 space-y-1">
              <li>Not financial advice.</li>
              <li>Not a price predictor.</li>
              <li>WATCH does not mean safe.</li>
              <li>AVOID does not mean scam.</li>
            </ul>
          </div>
        </footer>
      </div>
    </main>
  );
}
