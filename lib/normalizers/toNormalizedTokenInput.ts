import { NormalizedTokenInput } from "../scoring/types";
import { EndpointStatus } from "../types";

export interface NormalizerInput {
  address: string;
  symbol: string;
  name: string;
  chain: "solana";
  ageMinutes?: number;
  security: ReturnType<typeof import("./normalizeSecurity").normalizeSecurity>;
  overview: ReturnType<typeof import("./normalizeOverview").normalizeOverview>;
  holders: ReturnType<typeof import("./normalizeHolders").normalizeHolders>;
  trades: ReturnType<typeof import("./normalizeTrades").normalizeTrades>;
  endpointStatus: Record<string, EndpointStatus>;
}

export function toNormalizedTokenInput(input: NormalizerInput): NormalizedTokenInput {
  return {
    address: input.address,
    symbol: input.symbol,
    name: input.name,
    chain: input.chain,
    ageMinutes: input.ageMinutes,
    endpointStatus: input.endpointStatus,
    security: {
      available: input.security.available,
      mintAuthorityDisabled: input.security.mintAuthorityDisabled,
      freezeAuthorityDisabled: input.security.freezeAuthorityDisabled,
      ownershipRenounced: input.security.ownershipRenounced,
      mutableMetadata: input.security.mutableMetadata,
      rawRiskFlags: input.security.rawRiskFlags,
    },
    holders: {
      available: input.holders.available,
      holderCount: input.holders.holderCount,
      top1Pct: input.holders.top1Pct,
      top5Pct: input.holders.top5Pct,
      top10Pct: input.holders.top10Pct,
    },
    trades: {
      available: input.trades.available,
      sampleSize: input.trades.sampleSize,
      buyCount: input.trades.buyCount,
      sellCount: input.trades.sellCount,
      buyVolumeUsd: input.trades.buyVolumeUsd,
      sellVolumeUsd: input.trades.sellVolumeUsd,
      unknownSideCount: input.trades.unknownSideCount,
    },
    market: {
      available: input.overview.available,
      liquidityUsd: input.overview.liquidityUsd,
      volume5mUsd: input.overview.volume5mUsd,
      volume1hUsd: input.overview.volume1hUsd,
      priceChange5mPct: input.overview.priceChange5mPct,
      priceChange1hPct: input.overview.priceChange1hPct,
    }
  };
}
