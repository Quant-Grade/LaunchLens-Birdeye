import { ScoreBlock } from "../types";
import { NormalizedTokenInput } from "./types";

export function tradeFlowScore(input: NormalizedTokenInput): ScoreBlock {
  const data = input.trades;

  if (!data || !data.available) {
    return {
      label: "Trade Flow",
      score: 50,
      evidence: ["Trade flow data unavailable"],
      warnings: ["Trade sample is thin."]
    };
  }

  let score = 100;
  const evidence: string[] = [];
  const warnings: string[] = [];

  if (data.sampleSize !== undefined) {
    evidence.push(`Analyzed ${data.sampleSize} trades`);
    if (data.sampleSize < 10) {
      score -= 30;
      warnings.push("Trade sample is thin.");
    } else {
      evidence.push("Usable trade sample");
    }
  }

  if (data.unknownSideCount !== undefined && data.unknownSideCount > 0) {
    evidence.push(`${data.unknownSideCount} trades with unknown side`);
    if (data.sampleSize && data.unknownSideCount / data.sampleSize > 0.3) {
      score -= 20;
      warnings.push("High number of unresolved trade sides");
    }
  }

  let flowImbalance = false;

  if (data.buyVolumeUsd !== undefined && data.sellVolumeUsd !== undefined) {
    evidence.push(`Buy Vol: $${Math.round(data.buyVolumeUsd)}, Sell Vol: $${Math.round(data.sellVolumeUsd)}`);
    if (data.sellVolumeUsd > data.buyVolumeUsd * 2) {
      score -= 30;
      flowImbalance = true;
    }
  }

  if (data.buyCount !== undefined && data.sellCount !== undefined) {
    evidence.push(`Buys: ${data.buyCount}, Sells: ${data.sellCount}`);
    if (data.sellCount > data.buyCount * 2) {
      score -= 20;
      flowImbalance = true;
    }
  }

  if (flowImbalance) {
    warnings.push("Recent flow is sell-volume heavy.");
  } else if (data.sampleSize !== undefined && data.sampleSize >= 10) {
    evidence.push("Buy/sell flow is not severely imbalanced");
  }

  return {
    label: "Trade Flow",
    score: Math.max(0, score),
    evidence,
    warnings
  };
}
