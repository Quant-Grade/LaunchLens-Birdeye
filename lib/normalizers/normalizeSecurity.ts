export interface NormalizedSecurity {
  available: boolean;
  mintAuthorityDisabled?: boolean | null;
  freezeAuthorityDisabled?: boolean | null;
  ownershipRenounced?: boolean | null;
  mutableMetadata?: boolean | null;
  rawRiskFlags?: string[];
  warnings: string[];
}

export function normalizeSecurity(rawData: any): NormalizedSecurity {
  const result: NormalizedSecurity = { available: false, warnings: [] };

  if (!rawData || typeof rawData !== "object" || !rawData.data) {
    result.warnings.push("Security data missing or invalid shape");
    result.warnings.push("Security evidence is incomplete.");
    return result;
  }

  result.available = true;
  const d = rawData.data;

  if (typeof d.mintable !== 'undefined') {
    result.mintAuthorityDisabled = d.mintable === false;
  } else if (d.metaplex && typeof d.metaplex.mintMutable !== 'undefined') {
    result.mintAuthorityDisabled = d.metaplex.mintMutable === false;
  }

  if (typeof d.freezable !== 'undefined') {
    result.freezeAuthorityDisabled = d.freezable === false;
  }

  if (d.metaplex && typeof d.metaplex.mutableMetadata !== 'undefined') {
    result.mutableMetadata = d.metaplex.mutableMetadata;
  }

  result.rawRiskFlags = [];
  if (d.isScam) result.rawRiskFlags.push("isScam flag true");
  if (d.sellRestricted) result.rawRiskFlags.push("Sell restricted");

  return result;
}
