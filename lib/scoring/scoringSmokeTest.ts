import { scoreToken } from "./scoreToken";
import { 
  cleanerWatchCandidate, 
  activeButFragile, 
  holderConcentrationWeak, 
  sellHeavyFlow, 
  missingSecurity, 
  lowConfidence 
} from "./fixtures";

const fixtures = [
  { name: "Cleaner watch candidate", data: cleanerWatchCandidate },
  { name: "Active-but-Fragile", data: activeButFragile },
  { name: "Holder concentration weak", data: holderConcentrationWeak },
  { name: "Sell-heavy flow", data: sellHeavyFlow },
  { name: "Missing security", data: missingSecurity },
  { name: "Low confidence", data: lowConfidence },
];

let failed = false;

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error("❌ " + message);
    failed = true;
  } else {
    console.log("✅ " + message);
  }
}

const bannedWords = ["safe token", "scam", "rug", "buy", "sell now", "moon", "gem", "guaranteed", "will pump", "will dump"];

for (const { name, data } of fixtures) {
  console.log(`\n--- Scoring Fixture: ${name} ---`);
  const result = scoreToken(data);
  
  console.log(`Verdict: ${result.verdict}`);
  console.log(`Score: ${result.score} (Raw: ${result.rawWeightedScore?.toFixed(1)})`);
  console.log(`Confidence: ${result.confidence}`);
  console.log(`Flags: ${result.flags.join(", ")}`);
  console.log(`Reasons: ${result.reasons.join(" | ")}`);

  assert(result.score >= 0 && result.score <= 100, "Score is 0-100");
  assert(["WATCH", "CAUTION", "AVOID"].includes(result.verdict), "Verdict is WATCH/CAUTION/AVOID");
  assert(result.reasons.length <= 3, "Reasons max length is 3");
  
  const allText = [...result.reasons, ...result.warnings].join(" ").toLowerCase();
  const containsBanned = bannedWords.some(w => allText.includes(w));
  assert(!containsBanned, "No banned language appears");

  assert(Array.isArray(result.scores.security.evidence) && Array.isArray(result.scores.security.warnings), "Security ScoreBlock has evidence and warnings");
  assert(Array.isArray(result.scores.holder.evidence) && Array.isArray(result.scores.holder.warnings), "Holder ScoreBlock has evidence and warnings");

  if (name === "Cleaner watch candidate") {
    assert(result.verdict === "WATCH" || result.verdict === "CAUTION", "Cleaner candidate is WATCH or high CAUTION");
  }

  if (name === "Active-but-Fragile") {
    assert(result.flags.includes("Active-but-Fragile"), "Flags Active-but-Fragile");
    assert(result.reasons.includes("Loud volume, weak price response."), "Reason includes 'Loud volume, weak price response.'");
  }

  if (name === "Holder concentration weak") {
    assert(result.scores.holder.score < 30, "Holder score < 30");
    assert(result.verdict === "AVOID", "Caps to AVOID due to holder concentration");
  }

  if (name === "Sell-heavy flow") {
    assert(result.reasons.includes("Recent flow is sell-volume heavy."), "Reason includes 'Recent flow is sell-volume heavy.'");
    assert(result.verdict === "CAUTION" || result.verdict === "AVOID", "Sell-heavy flow is capped to CAUTION or AVOID");
  }

  if (name === "Missing security") {
    assert(result.confidence !== "high", "Confidence is reduced due to missing security");
    assert(result.warnings.includes("Security evidence is incomplete."), "Warning 'Security evidence is incomplete.' present");
  }

  if (name === "Low confidence") {
    assert(result.confidence === "low", "Confidence is low");
    assert(result.verdict !== "WATCH", "Low confidence cannot become WATCH");
  }
}

if (failed) {
  console.error("\n❌ Smoke tests failed.");
  process.exit(1);
} else {
  console.log("\n✅ All smoke tests passed.");
}
