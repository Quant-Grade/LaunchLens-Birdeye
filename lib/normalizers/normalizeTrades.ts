export interface NormalizedTrades {
  available: boolean;
  sampleSize?: number;
  buyCount?: number;
  sellCount?: number;
  buyVolumeUsd?: number;
  sellVolumeUsd?: number;
  unknownSideCount?: number;
  warnings: string[];
}

export function normalizeTrades(rawData: any): NormalizedTrades {
  const result: NormalizedTrades = { available: false, warnings: [] };

  if (!rawData || typeof rawData !== "object" || !rawData.data || !Array.isArray(rawData.data.items)) {
    result.warnings.push("Trades data missing or invalid shape");
    return result;
  }

  result.available = true;
  const items = rawData.data.items;
  result.sampleSize = items.length;

  let buyCount = 0;
  let sellCount = 0;
  let unknownSideCount = 0;
  let buyVolumeUsd = 0;
  let sellVolumeUsd = 0;

  for (const item of items) {
    if (item.side === "buy") {
      buyCount++;
      buyVolumeUsd += item.volumeUSD || 0;
    } else if (item.side === "sell") {
      sellCount++;
      sellVolumeUsd += item.volumeUSD || 0;
    } else {
      unknownSideCount++;
      result.warnings.push("FIELD_SHAPE_UNKNOWN: Trade side is not clearly buy/sell");
    }
  }

  result.buyCount = buyCount;
  result.sellCount = sellCount;
  result.buyVolumeUsd = buyVolumeUsd;
  result.sellVolumeUsd = sellVolumeUsd;
  result.unknownSideCount = unknownSideCount;

  return result;
}
