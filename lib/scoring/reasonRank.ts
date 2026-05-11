export function rankReasons(warnings: string[], caps: string[], confidenceWarning: string | null): string[] {
  const reasons: string[] = [];

  // 1. Security cap/risk warning
  const securityWarnings = warnings.filter(w => w.includes("authority") || w.includes("Risk flag") || w.includes("Metadata"));
  if (caps.some(c => c.includes("Security"))) {
    reasons.push(securityWarnings[0] || "Security cap applied.");
  } else if (securityWarnings.length > 0) {
    reasons.push(securityWarnings[0]);
  }

  // 2. Holder concentration warning
  if (warnings.includes("Holder concentration weakens launch quality.")) {
    reasons.push("Holder concentration weakens launch quality.");
  }

  // 3. Trade-flow weakness
  if (warnings.includes("Recent flow is sell-volume heavy.")) {
    reasons.push("Recent flow is sell-volume heavy.");
  }

  // 4. Loud volume / weak price response
  if (warnings.includes("Loud volume, weak price response.")) {
    reasons.push("Loud volume, weak price response.");
  }

  // 5. Low confidence / thin data
  if (warnings.includes("Trade sample is thin.")) {
    reasons.push("Trade sample is thin.");
  }
  if (confidenceWarning) {
    reasons.push(confidenceWarning);
  }

  // 6. Missing endpoint/data warnings
  const missingWarnings = warnings.filter(w => w.includes("unavailable") || w.includes("incomplete") || w.includes("partial"));
  if (missingWarnings.length > 0) {
    reasons.push(missingWarnings[0]);
  }

  // Deduplicate and filter empty
  const uniqueReasons = Array.from(new Set(reasons.filter(Boolean)));

  // If we still need reasons, add positive support if clean
  if (uniqueReasons.length === 0 && warnings.length === 0) {
    uniqueReasons.push("No hard security disqualifier detected from available data.");
  }

  return uniqueReasons.slice(0, 3);
}
