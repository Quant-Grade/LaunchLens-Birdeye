import { ScoreBlock } from "../types";
import { NormalizedTokenInput } from "./types";

export function pumpCleanScore(input: NormalizedTokenInput): ScoreBlock {
  const data = input.market;

  if (!data || !data.available) {
    return {
      label: "PumpClean",
      score: 50,
      evidence: ["Market data unavailable"],
      warnings: ["Market data is partial."]
    };
  }

  let score = 100;
  const evidence: string[] = [];
  const warnings: string[] = [];
  let loudWeak = false;

  if (data.volume5mUsd !== undefined && data.volume5mUsd !== null && data.priceChange5mPct !== undefined && data.priceChange5mPct !== null) {
    evidence.push(`5m Vol: $${Math.round(data.volume5mUsd)}`);
    evidence.push(`5m Price: ${data.priceChange5mPct.toFixed(2)}%`);
    
    // High volume but weak/negative price response
    if (data.volume5mUsd > 10000 && data.priceChange5mPct < 5) {
      score -= 40;
      loudWeak = true;
    } else if (data.volume5mUsd > 1000) {
      evidence.push("Volume has some price confirmation");
    }
  }

  if (data.liquidityUsd !== undefined && data.liquidityUsd !== null) {
    evidence.push(`Liquidity: $${Math.round(data.liquidityUsd)}`);
    if (data.volume5mUsd && data.volume5mUsd > data.liquidityUsd * 2) {
      score -= 30;
      warnings.push("Low liquidity relative to volume");
      loudWeak = true;
    } else {
      evidence.push("Liquidity supports short-term volume");
    }
  }

  if (loudWeak) {
    warnings.push("Loud volume, weak price response.");
  }

  if (data.priceChange1hPct !== undefined && data.priceChange1hPct !== null && data.priceChange1hPct < -50) {
    score -= 40;
    warnings.push("Extreme unstable price movement downward");
  }

  return {
    label: "PumpClean",
    score: Math.max(0, score),
    evidence,
    warnings
  };
}
