import { Confidence, ScoreBlock } from "../types";

export function determineConfidence(scores: { security: ScoreBlock, holder: ScoreBlock, tradeFlow: ScoreBlock, pumpClean: ScoreBlock }): Confidence {
  // Confidence means data completeness
  const availableCategories = [
    scores.security.evidence.length > 0 && scores.security.evidence[0] !== "Security endpoint data unavailable",
    scores.holder.evidence.length > 0 && scores.holder.evidence[0] !== "Holder endpoint data unavailable",
    scores.tradeFlow.evidence.length > 0 && scores.tradeFlow.evidence[0] !== "Trade flow data unavailable",
    scores.pumpClean.evidence.length > 0 && scores.pumpClean.evidence[0] !== "Market data unavailable"
  ];

  const availableCount = availableCategories.filter(Boolean).length;

  if (availableCount === 4) {
    return "high";
  } else if (availableCount === 3) {
    return "medium";
  } else {
    return "low";
  }
}
