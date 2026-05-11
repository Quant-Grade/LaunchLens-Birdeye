import { Verdict, Confidence, ScoreBlock } from "../types";

export interface VerdictLawInput {
  rawWeightedScore: number;
  scores: {
    security: ScoreBlock;
    holder: ScoreBlock;
    tradeFlow: ScoreBlock;
    pumpClean: ScoreBlock;
  };
  confidence: Confidence;
  warnings: string[];
  flags: string[];
}

export function verdictLaw(input: VerdictLawInput): { verdict: Verdict; finalScore: number; capsApplied: string[] } {
  const { rawWeightedScore, scores, confidence } = input;
  
  let finalScore = Math.round(rawWeightedScore);
  const capsApplied: string[] = [];

  // Determine base verdict
  let baseVerdict: Verdict = "AVOID";
  if (finalScore >= 80) baseVerdict = "WATCH";
  else if (finalScore >= 55) baseVerdict = "CAUTION";

  // Apply caps
  let cappedVerdict = baseVerdict;

  if (scores.security.score < 35) {
    if (cappedVerdict !== "AVOID") capsApplied.push("Security score < 35 caps verdict to AVOID");
    cappedVerdict = "AVOID";
  }
  
  if (scores.holder.score < 30) {
    if (cappedVerdict !== "AVOID") capsApplied.push("Holder score < 30 caps verdict to AVOID");
    cappedVerdict = "AVOID";
  }

  if (scores.tradeFlow.score < 30) {
    if (cappedVerdict !== "AVOID") capsApplied.push("Trade Flow score < 30 caps verdict to AVOID");
    cappedVerdict = "AVOID";
  }

  if (confidence === "low" && cappedVerdict === "WATCH") {
    capsApplied.push("Low confidence caps verdict to CAUTION");
    cappedVerdict = "CAUTION";
  }

  if (input.flags.includes("Sell-Heavy Flow") && cappedVerdict === "WATCH") {
    capsApplied.push("Sell-heavy flow caps verdict to CAUTION");
    cappedVerdict = "CAUTION";
  }

  return {
    verdict: cappedVerdict,
    finalScore, // Preserve raw score but verdict is capped
    capsApplied,
  };
}
