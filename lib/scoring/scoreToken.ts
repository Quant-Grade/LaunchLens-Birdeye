import { LaunchLensToken, EvidenceReceipt } from "../types";
import { NormalizedTokenInput } from "./types";
import { securityScore } from "./securityScore";
import { holderScore } from "./holderScore";
import { tradeFlowScore } from "./tradeFlowScore";
import { pumpCleanScore } from "./pumpCleanScore";
import { determineConfidence } from "./confidence";
import { verdictLaw } from "./verdictLaw";
import { rankReasons } from "./reasonRank";

export function scoreToken(input: NormalizedTokenInput): LaunchLensToken {
  const sec = securityScore(input);
  const hld = holderScore(input);
  const trd = tradeFlowScore(input);
  const pmp = pumpCleanScore(input);

  const rawWeightedScore = (sec.score * 0.30) + (hld.score * 0.25) + (trd.score * 0.25) + (pmp.score * 0.20);
  
  const scores = {
    security: sec,
    holder: hld,
    tradeFlow: trd,
    pumpClean: pmp
  };

  const confidence = determineConfidence(scores);
  const allWarnings = [
    ...sec.warnings,
    ...hld.warnings,
    ...trd.warnings,
    ...pmp.warnings
  ];

  const flags: string[] = [];
  if (allWarnings.includes("Loud volume, weak price response.") && (hld.score < 50 || trd.score < 50 || pmp.score < 50)) {
    flags.push("Active-but-Fragile");
  }

  if (allWarnings.includes("Recent flow is sell-volume heavy.")) {
    flags.push("Sell-Heavy Flow");
  }

  const { verdict, finalScore, capsApplied } = verdictLaw({
    rawWeightedScore,
    scores,
    confidence,
    warnings: allWarnings,
    flags
  });

  const confidenceWarning = confidence === "low" ? "Confidence reduced due to missing data." : null;
  if (confidenceWarning && !allWarnings.includes(confidenceWarning)) {
    allWarnings.push(confidenceWarning);
  }

  const reasons = rankReasons(allWarnings, capsApplied, confidenceWarning);

  const evidence: EvidenceReceipt[] = [];
  if (input.security) evidence.push({ label: "Security Data", value: input.security.available ? "Available" : "Missing" });
  if (input.holders && input.holders.holderCount) evidence.push({ label: "Holder Count", value: input.holders.holderCount });
  if (input.holders && input.holders.top10Pct) evidence.push({ label: "Top 10% Owns", value: `${(input.holders.top10Pct * 100).toFixed(1)}%` });
  if (input.trades && input.trades.sampleSize) evidence.push({ label: "Trade Sample", value: input.trades.sampleSize });
  if (capsApplied.length > 0) evidence.push({ label: "Verdict Caps", value: capsApplied.length, note: capsApplied.join(" | ") });

  return {
    address: input.address,
    symbol: input.symbol,
    name: input.name,
    chain: input.chain,
    ageMinutes: input.ageMinutes,
    verdict,
    score: finalScore,
    rawWeightedScore,
    confidence,
    scores,
    reasons,
    warnings: allWarnings,
    flags,
    endpointStatus: input.endpointStatus || {},
    evidence,
    capturedAt: new Date().toISOString(),
    dataMode: "cached-real" // Defaulting to cached-real for scoring output initially, but usually overridden by caller
  };
}
