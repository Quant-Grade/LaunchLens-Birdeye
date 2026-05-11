export type Verdict = "WATCH" | "CAUTION" | "AVOID";
export type Confidence = "high" | "medium" | "low";
export type DataMode = "live" | "cached-real" | "empty-cache" | "error";

export interface ScoreBlock {
  label: string;
  score: number;
  evidence: string[];
  warnings: string[];
}

export interface EndpointStatus {
  ok: boolean;
  status: number | null;
  message: string;
}

export interface EvidenceReceipt {
  label: string;
  value: string | number | boolean | null;
  note?: string;
}

export interface LaunchLensToken {
  address: string;
  symbol: string;
  name: string;
  logoURI?: string;
  chain: "solana";
  ageMinutes?: number;
  verdict: Verdict;
  score: number;
  rawWeightedScore?: number;
  confidence: Confidence;
  scores: {
    security: ScoreBlock;
    holder: ScoreBlock;
    tradeFlow: ScoreBlock;
    pumpClean: ScoreBlock;
  };
  reasons: string[];
  warnings: string[];
  flags: string[];
  endpointStatus: Record<string, EndpointStatus>;
  evidence: EvidenceReceipt[];
  capturedAt: string;
  dataMode: DataMode;
}

export interface ScanResponse {
  ok: boolean;
  dataMode: DataMode;
  capturedAt: string | null;
  source: string;
  tokens: LaunchLensToken[];
  warnings: string[];
  message?: string;
}
