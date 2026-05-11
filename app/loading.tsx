export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 border-4 border-slate-800 border-t-blue-500 rounded-full animate-spin mx-auto mb-6"></div>
        <h2 className="text-2xl font-bold text-slate-200">Scanning Solana...</h2>
        <p className="text-slate-400">Respecting Birdeye free-plan limits (1 req/sec).<br/>This may take ~20 seconds.</p>
      </div>
    </div>
  );
}
