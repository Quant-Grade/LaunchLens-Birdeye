import { NormalizedTokenInput } from "./types";

export const cleanerWatchCandidate: NormalizedTokenInput = {
  address: "Watch1111111111111111111111111111111111111",
  symbol: "WATCH",
  name: "Watch Token",
  chain: "solana",
  security: {
    available: true,
    mintAuthorityDisabled: true,
    freezeAuthorityDisabled: true,
    ownershipRenounced: true,
    mutableMetadata: false,
    rawRiskFlags: []
  },
  holders: {
    available: true,
    holderCount: 500,
    top1Pct: 0.15,
    top5Pct: 0.30,
    top10Pct: 0.40
  },
  trades: {
    available: true,
    sampleSize: 50,
    buyCount: 25,
    sellCount: 25,
    buyVolumeUsd: 5000,
    sellVolumeUsd: 5100,
    unknownSideCount: 0
  },
  market: {
    available: true,
    liquidityUsd: 20000,
    volume5mUsd: 1500,
    priceChange5mPct: 2.5
  }
};

export const activeButFragile: NormalizedTokenInput = {
  address: "Fragile2222222222222222222222222222222222",
  symbol: "FRAG",
  name: "Fragile Token",
  chain: "solana",
  security: {
    available: true,
    mintAuthorityDisabled: true,
    freezeAuthorityDisabled: true,
    mutableMetadata: false,
    rawRiskFlags: []
  },
  holders: {
    available: true,
    holderCount: 150,
    top1Pct: 0.55, // concentrated to lower score naturally
    top5Pct: 0.75,
    top10Pct: 0.90
  },
  trades: {
    available: true,
    sampleSize: 40,
    buyCount: 22,
    sellCount: 18,
    buyVolumeUsd: 12000,
    sellVolumeUsd: 11000,
    unknownSideCount: 0
  },
  market: {
    available: true,
    liquidityUsd: 3000,
    volume5mUsd: 15000,
    priceChange5mPct: 1.2 // Loud volume, weak response
  }
};

export const holderConcentrationWeak: NormalizedTokenInput = {
  address: "Hold3333333333333333333333333333333333333",
  symbol: "HOLD",
  name: "Concentrated Token",
  chain: "solana",
  security: {
    available: true,
    mintAuthorityDisabled: true,
    freezeAuthorityDisabled: true,
  },
  holders: {
    available: true,
    holderCount: 50,
    top1Pct: 0.65, // very concentrated
    top5Pct: 0.85,
    top10Pct: 0.95
  },
  trades: {
    available: true,
    sampleSize: 15,
  },
  market: {
    available: true,
  }
};

export const sellHeavyFlow: NormalizedTokenInput = {
  address: "Sell4444444444444444444444444444444444444",
  symbol: "SELL",
  name: "Sell Heavy Token",
  chain: "solana",
  security: {
    available: true,
    mintAuthorityDisabled: true,
    freezeAuthorityDisabled: true,
  },
  holders: {
    available: true,
    holderCount: 300,
    top1Pct: 0.20,
  },
  trades: {
    available: true,
    sampleSize: 60,
    buyCount: 10,
    sellCount: 50,
    buyVolumeUsd: 1000,
    sellVolumeUsd: 15000, // much larger than buy
  },
  market: {
    available: true,
  }
};

export const missingSecurity: NormalizedTokenInput = {
  address: "Miss5555555555555555555555555555555555555",
  symbol: "MISS",
  name: "Missing Security Token",
  chain: "solana",
  security: {
    available: false,
  },
  holders: {
    available: true,
    holderCount: 400,
    top1Pct: 0.15,
  },
  trades: {
    available: true,
    sampleSize: 30,
  },
  market: {
    available: true,
  }
};

export const lowConfidence: NormalizedTokenInput = {
  address: "Low66666666666666666666666666666666666666",
  symbol: "LOW",
  name: "Low Confidence Token",
  chain: "solana",
  security: {
    available: true,
    mintAuthorityDisabled: true,
    freezeAuthorityDisabled: true,
  },
  holders: {
    available: false,
  },
  trades: {
    available: false,
  },
  market: {
    available: false,
  }
};
