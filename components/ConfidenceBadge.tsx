import { Confidence } from "@/lib/types";

export function ConfidenceBadge({ confidence }: { confidence: Confidence }) {
  const colors = {
    high: "bg-emerald-500/10 text-emerald-400",
    medium: "bg-yellow-500/10 text-yellow-400",
    low: "bg-slate-500/10 text-slate-400",
  };

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium uppercase tracking-wider ${colors[confidence]}`}>
      {confidence} Conf
    </span>
  );
}
