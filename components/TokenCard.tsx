import { LaunchLensToken } from "@/lib/types";
import { VerdictBadge } from "./VerdictBadge";
import { ConfidenceBadge } from "./ConfidenceBadge";
import { ScoreGrid } from "./ScoreGrid";
import { ReasonList } from "./ReasonList";
import { WarningList } from "./WarningList";
import { EvidenceDrawer } from "./EvidenceDrawer";

export function TokenCard({ token }: { token: LaunchLensToken }) {
  const shortAddress = `${token.address.slice(0, 6)}...${token.address.slice(-4)}`;
  
  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 shadow-xl max-w-2xl w-full">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            {token.name} <span className="text-slate-500 text-sm font-normal">{token.symbol}</span>
          </h2>
          <div className="flex gap-3 text-xs text-slate-400 mt-1 font-mono">
            <span>{shortAddress}</span>
            <span className="uppercase">{token.chain}</span>
            {token.ageMinutes !== undefined && <span>{token.ageMinutes}m old</span>}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-3">
            <div className="text-3xl font-black text-slate-200">{token.score}</div>
            <VerdictBadge verdict={token.verdict} />
          </div>
          <ConfidenceBadge confidence={token.confidence} />
        </div>
      </div>

      {token.flags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {token.flags.map(f => (
            <span key={f} className="px-2 py-0.5 bg-slate-800 text-slate-300 text-xs rounded">
              {f}
            </span>
          ))}
        </div>
      )}

      <ScoreGrid scores={token.scores} />
      <ReasonList reasons={token.reasons} />
      <WarningList warnings={token.warnings} />
      <EvidenceDrawer token={token} />
    </div>
  );
}
