import { Verdict } from "@/lib/types";

export function VerdictBadge({ verdict }: { verdict: Verdict }) {
  const colors = {
    WATCH: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    CAUTION: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    AVOID: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colors[verdict]}`}>
      {verdict}
    </span>
  );
}
