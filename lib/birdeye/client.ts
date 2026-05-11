import { safeFetch } from "./safeFetch";
import { ENDPOINTS } from "./endpoints";
import { normalizeNewListings, CandidateToken } from "../normalizers/normalizeNewListing";
import { normalizeOverview } from "../normalizers/normalizeOverview";
import { normalizeHolders } from "../normalizers/normalizeHolders";
import { normalizeTrades } from "../normalizers/normalizeTrades";
import { normalizeSecurity } from "../normalizers/normalizeSecurity";
import { toNormalizedTokenInput } from "../normalizers/toNormalizedTokenInput";
import { NormalizedTokenInput } from "../scoring/types";
import { EndpointStatus } from "../types";

export async function fetchLiveTokens(): Promise<{ tokens: NormalizedTokenInput[], warnings: string[] }> {
  const globalWarnings: string[] = [];
  
  // 1. Fetch new listings
  const timeTo = Math.floor(Date.now() / 1000);
  const listingsRes = await safeFetch(`${ENDPOINTS.NEW_LISTINGS}?limit=10&meme_platform_enabled=true&time_to=${timeTo}`);
  
  if (!listingsRes.ok) {
    globalWarnings.push(`Failed to fetch new listings: ${listingsRes.error}`);
    return { tokens: [], warnings: globalWarnings };
  }

  const candidates = normalizeNewListings(listingsRes.data);
  
  // Select 5 usable Solana token addresses max for first live implementation
  const selectedCandidates = candidates.slice(0, 5);
  const normalizedTokens: NormalizedTokenInput[] = [];

  // 2. Sequentially fetch context for each
  for (const candidate of selectedCandidates) {
    const endpointStatus: Record<string, EndpointStatus> = {
      NEW_LISTINGS: { ok: true, status: listingsRes.status, message: "OK" }
    };

    // Overview
    const overviewRes = await safeFetch(`${ENDPOINTS.TOKEN_OVERVIEW}?address=${candidate.address}&frames=5m,15m,1h,24h&ui_amount_mode=scaled`);
    endpointStatus.TOKEN_OVERVIEW = { ok: overviewRes.ok, status: overviewRes.status, message: overviewRes.error || "OK" };
    const overviewNorm = normalizeOverview(overviewRes.data);
    if (!overviewRes.ok) {
      globalWarnings.push(`Overview failed for ${candidate.symbol}: ${overviewRes.error}`);
    }

    // Holders
    const holdersRes = await safeFetch(`${ENDPOINTS.TOKEN_HOLDERS}?address=${candidate.address}&offset=0&limit=20&ui_amount_mode=scaled`);
    endpointStatus.TOKEN_HOLDERS = { ok: holdersRes.ok, status: holdersRes.status, message: holdersRes.error || "OK" };
    const holdersNorm = normalizeHolders(holdersRes.data, overviewNorm.totalSupply);
    if (!holdersRes.ok) {
      globalWarnings.push(`Holders failed for ${candidate.symbol}: ${holdersRes.error}`);
    }

    // Trades
    const txsRes = await safeFetch(`${ENDPOINTS.TOKEN_TXS_V3}?address=${candidate.address}&limit=30&sort_type=desc&tx_type=swap&ui_amount_mode=scaled`);
    endpointStatus.TOKEN_TXS_V3 = { ok: txsRes.ok, status: txsRes.status, message: txsRes.error || "OK" };
    const tradesNorm = normalizeTrades(txsRes.data);
    if (!txsRes.ok) {
      globalWarnings.push(`Trades failed for ${candidate.symbol}: ${txsRes.error}`);
    }

    // Security (Optional)
    const securityRes = await safeFetch(`${ENDPOINTS.TOKEN_SECURITY}?address=${candidate.address}`);
    endpointStatus.TOKEN_SECURITY = { ok: securityRes.ok, status: securityRes.status, message: securityRes.error || "OK" };
    const securityNorm = normalizeSecurity(securityRes.data);
    if (!securityRes.ok) {
      globalWarnings.push(`Security failed for ${candidate.symbol}: ${securityRes.error}`);
    }

    // Build the NormalizedTokenInput
    const input = toNormalizedTokenInput({
      address: candidate.address,
      symbol: candidate.symbol,
      name: candidate.name,
      chain: "solana",
      ageMinutes: candidate.ageMinutes,
      overview: overviewNorm,
      holders: holdersNorm,
      trades: tradesNorm,
      security: securityNorm,
      endpointStatus,
    });

    normalizedTokens.push(input);
  }

  return { tokens: normalizedTokens, warnings: globalWarnings };
}
