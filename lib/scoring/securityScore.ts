import { ScoreBlock } from "../types";
import { NormalizedTokenInput } from "./types";

export function securityScore(input: NormalizedTokenInput): ScoreBlock {
  const data = input.security;
  
  if (!data || !data.available) {
    return {
      label: "Security",
      score: 50,
      evidence: ["Security endpoint data unavailable"],
      warnings: ["Security evidence is incomplete."]
    };
  }

  let score = 100;
  const evidence: string[] = [];
  const warnings: string[] = [];

  // Positives
  if (data.mintAuthorityDisabled) {
    evidence.push("Mint authority disabled");
  }
  if (data.freezeAuthorityDisabled) {
    evidence.push("Freeze authority disabled");
  }

  // Negatives
  if (data.mintAuthorityDisabled === false) {
    score -= 40;
    warnings.push("Mint authority remains enabled");
  }
  if (data.freezeAuthorityDisabled === false) {
    score -= 20;
    warnings.push("Freeze authority remains enabled");
  }
  if (data.mutableMetadata) {
    score -= 10;
    warnings.push("Metadata is mutable");
  }
  if (data.rawRiskFlags && data.rawRiskFlags.length > 0) {
    score -= 20 * data.rawRiskFlags.length;
    data.rawRiskFlags.forEach(f => warnings.push(`Risk flag: ${f}`));
  }

  if (warnings.length === 0 && evidence.length > 0) {
    evidence.push("No obvious raw risk flags");
  }

  return {
    label: "Security",
    score: Math.max(0, score),
    evidence,
    warnings
  };
}
