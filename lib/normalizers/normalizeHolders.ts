export interface NormalizedHolders {
  available: boolean;
  holderCount?: number | null;
  top1Pct?: number | null;
  top5Pct?: number | null;
  top10Pct?: number | null;
  warnings: string[];
}

export function normalizeHolders(rawData: any, totalSupply?: number | null): NormalizedHolders {
  const result: NormalizedHolders = { available: false, warnings: [] };

  if (!rawData || typeof rawData !== "object" || !rawData.data || !Array.isArray(rawData.data.items)) {
    result.warnings.push("Holders data missing or invalid shape");
    return result;
  }

  result.available = true;
  result.holderCount = rawData.data.total || null;

  const items = rawData.data.items;
  
  // If we don't have supply, we cannot reliably compute percentage concentration
  if (!totalSupply || totalSupply <= 0) {
    result.warnings.push("Holder concentration partial or missing due to lack of supply denominator.");
    return result;
  }

  let top10PctAcc = 0;
  let hasValidAmounts = true;
  for (let i = 0; i < Math.min(10, items.length); i++) {
    const item = items[i];
    if (typeof item.ui_amount === 'number') {
      const pct = item.ui_amount / totalSupply;
      top10PctAcc += pct;
      if (i === 0) result.top1Pct = top10PctAcc;
      if (i === 4) result.top5Pct = top10PctAcc;
      if (i === 9) result.top10Pct = top10PctAcc;
    } else {
      hasValidAmounts = false;
    }
  }

  if (!hasValidAmounts) {
    result.warnings.push("Holder concentration partial due to missing ui_amount field.");
  }

  return result;
}
