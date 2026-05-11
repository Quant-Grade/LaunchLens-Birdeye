import { EndpointStatus } from "../types";

export interface NormalizedTokenInput {
  address: string;
  symbol: string;
  name: string;
  chain: "solana";
  ageMinutes?: number;
  security?: {
    available: boolean;
    mintAuthorityDisabled?: boolean | null;
    freezeAuthorityDisabled?: boolean | null;
    ownershipRenounced?: boolean | null;
    mutableMetadata?: boolean | null;
    rawRiskFlags?: string[];
  };
  holders?: {
    available: boolean;
    holderCount?: number | null;
    top1Pct?: number | null;
    top5Pct?: number | null;
    top10Pct?: number | null;
  };
  trades?: {
    available: boolean;
    sampleSize?: number;
    buyCount?: number;
    sellCount?: number;
    buyVolumeUsd?: number;
    sellVolumeUsd?: number;
    unknownSideCount?: number;
  };
  market?: {
    available: boolean;
    liquidityUsd?: number | null;
    volume5mUsd?: number | null;
    volume1hUsd?: number | null;
    priceChange5mPct?: number | null;
    priceChange1hPct?: number | null;
  };
  endpointStatus?: Record<string, EndpointStatus>;
}
