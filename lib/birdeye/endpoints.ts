export const BIRDEYE_BASE_URL = "https://public-api.birdeye.so";

export const ENDPOINTS = {
  NEW_LISTINGS: "/defi/v2/tokens/new_listing",
  TOKEN_OVERVIEW: "/defi/token_overview",
  TOKEN_HOLDERS: "/defi/v3/token/holder",
  TOKEN_TXS_V3: "/defi/v3/token/txs",
  TOKEN_SECURITY: "/defi/token_security",
  TOKEN_OHLCV: "/defi/ohlcv",
} as const;

// Required headers for future live mode:
// - X-API-KEY: process.env.BIRDEYE_API_KEY
// - x-chain: solana

/**
 * Future live scan plan:
 * 1. Fetch new listings:
 *    /defi/v2/tokens/new_listing?limit=10&meme_platform_enabled=true&time_to=<now>
 * 2. For each selected token, future enrichment:
 *    /defi/token_overview?address=<address>&frames=5m,15m,1h,24h
 *    /defi/v3/token/holder?address=<address>&offset=0&limit=20&ui_amount_mode=scaled
 *    /defi/v3/token/txs?address=<address>&limit=30&sort_type=desc&tx_type=swap&ui_amount_mode=scaled
 * 3. Optional:
 *    /defi/token_security?address=<address>
 * 4. Optional fallback:
 *    /defi/ohlcv?address=<address>&type=1m&time_from=<now-1800>&time_to=<now>&currency=usd&ui_amount_mode=scaled
 */
