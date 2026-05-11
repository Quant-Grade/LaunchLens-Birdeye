import { LaunchLensToken } from "@/lib/types";
import { ScoreBar } from "./ScoreBar";

export function ScoreGrid({ scores }: { scores: LaunchLensToken['scores'] }) {
  return (
    <div className="grid grid-cols-2 gap-4 my-4">
      <ScoreBar label="Security" score={scores.security.score} />
      <ScoreBar label="Holder Context" score={scores.holder.score} />
      <ScoreBar label="Trade Flow" score={scores.tradeFlow.score} />
      <ScoreBar label="PumpClean" score={scores.pumpClean.score} />
    </div>
  );
}
