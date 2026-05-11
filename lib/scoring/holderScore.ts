import { ScoreBlock } from "../types";
import { NormalizedTokenInput } from "./types";

export function holderScore(input: NormalizedTokenInput): ScoreBlock {
  const data = input.holders;
  
  if (!data || !data.available) {
    return {
      label: "Holder Context",
      score: 50,
      evidence: ["Holder endpoint data unavailable"],
      warnings: ["Holder data unavailable."]
    };
  }

  let score = 100;
  const evidence: string[] = [];
  const warnings: string[] = [];

  if (data.holderCount !== undefined && data.holderCount !== null) {
    evidence.push(`Holders: ${data.holderCount}`);
    if (data.holderCount < 100) {
      score -= 30;
      warnings.push("Very low holder count");
    } else {
      evidence.push("Reasonable holder count");
    }
  }

  let isConcentrated = false;

  if (data.top1Pct !== undefined && data.top1Pct !== null) {
    evidence.push(`Top 1% owns ${(data.top1Pct * 100).toFixed(1)}%`);
    if (data.top1Pct > 0.50) {
      score -= 40;
      isConcentrated = true;
    }
  }

  if (data.top5Pct !== undefined && data.top5Pct !== null) {
    evidence.push(`Top 5% owns ${(data.top5Pct * 100).toFixed(1)}%`);
    if (data.top5Pct > 0.70) {
      score -= 20;
      isConcentrated = true;
    }
  }

  if (data.top10Pct !== undefined && data.top10Pct !== null) {
    evidence.push(`Top 10% owns ${(data.top10Pct * 100).toFixed(1)}%`);
    if (data.top10Pct > 0.85) {
      score -= 10;
      isConcentrated = true;
    }
  }

  if (isConcentrated) {
    warnings.push("Holder concentration weakens launch quality.");
  } else if (data.top1Pct !== undefined && data.top1Pct !== null) {
    evidence.push("Wider distribution");
  }

  return {
    label: "Holder Context",
    score: Math.max(0, score),
    evidence,
    warnings
  };
}
