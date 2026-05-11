export interface NormalizedOverview {
  available: boolean;
  liquidityUsd?: number | null;
  volume5mUsd?: number | null;
  volume1hUsd?: number | null;
  priceChange5mPct?: number | null;
  priceChange1hPct?: number | null;
  totalSupply?: number | null;
  warnings: string[];
}

export function normalizeOverview(rawData: any): NormalizedOverview {
  const result: NormalizedOverview = { available: false, warnings: [] };

  if (!rawData || typeof rawData !== "object" || !rawData.data) {
    result.warnings.push("Overview data missing or invalid shape");
    return result;
  }

  const d = rawData.data;
  result.available = true;

  if (typeof d.liquidity === 'number') result.liquidityUsd = d.liquidity;
  if (typeof d.v5m === 'number') result.volume5mUsd = d.v5m;
  if (typeof d.v1h === 'number') result.volume1hUsd = d.v1h;
  if (typeof d.priceChange5m === 'number') result.priceChange5mPct = d.priceChange5m;
  if (typeof d.priceChange1h === 'number') result.priceChange1hPct = d.priceChange1h;
  if (typeof d.supply === 'number') result.totalSupply = d.supply;

  if (result.liquidityUsd === undefined) {
    result.warnings.push("FIELD_SHAPE_UNKNOWN: liquidity");
  }

  return result;
}
