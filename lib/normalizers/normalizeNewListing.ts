export interface CandidateToken {
  address: string;
  symbol: string;
  name: string;
  logoURI?: string;
  ageMinutes?: number;
}

export function normalizeNewListings(rawData: any): CandidateToken[] {
  if (!rawData || typeof rawData !== "object" || !rawData.data || !Array.isArray(rawData.data.items)) {
    return [];
  }

  const tokens: CandidateToken[] = [];

  for (const item of rawData.data.items) {
    if (!item.address) continue;
    
    // Attempt to compute age if listing time available
    let ageMinutes: number | undefined;
    if (item.liquidityAddedAt) {
      const timestamp = new Date(item.liquidityAddedAt).getTime();
      if (!isNaN(timestamp)) {
        ageMinutes = Math.floor((Date.now() - timestamp) / 60000);
      }
    }

    tokens.push({
      address: item.address,
      symbol: item.symbol || "UNKNOWN",
      name: item.name || "Unknown Token",
      logoURI: item.logoURI,
      ageMinutes: Math.max(0, ageMinutes || 0)
    });
  }

  return tokens;
}
