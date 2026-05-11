import { DataMode } from "@/lib/types";

export function DataModeBanner({ mode }: { mode: DataMode }) {
  const configs = {
    "cached-real": {
      text: "CACHED REAL DATA — timestamped Birdeye scan used for stable demo.",
      styles: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
    "empty-cache": {
      text: "EMPTY CACHE — no real Birdeye scan has been captured yet.",
      styles: "bg-slate-800 text-slate-400 border-slate-700",
    },
    "live": {
      text: "LIVE BIRDEYE DATA — endpoint coverage may vary.",
      styles: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
    "error": {
      text: "Live scan unavailable. Cached demo mode is available.",
      styles: "bg-red-500/10 text-red-400 border-red-500/20",
    }
  };

  const config = configs[mode];

  return (
    <div className={`w-full p-3 text-center text-sm font-medium border-b ${config.styles}`}>
      {config.text}
    </div>
  );
}
