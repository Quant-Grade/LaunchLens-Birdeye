# Birdeye API Endpoints & Budget

LaunchLens utilizes the Birdeye Standard/Free Plan, restricted to exactly 1 request per second and 30,000 Compute Units (CUs) per month.

## Enforced Endpoints
1. `/defi/v2/tokens/new_listing`
   - **Purpose:** Candidate Generator.
   - **Limit:** 1 call per scan. Retrieves up to 10 tokens.

2. `/defi/token_overview`
   - **Purpose:** Market, volume, and liquidity context.
   - **Limit:** 5 calls per scan (1 for each candidate).

3. `/defi/v3/token/holder`
   - **Purpose:** Top holder concentration mapping.
   - **Limit:** 5 calls per scan.

4. `/defi/v3/token/txs`
   - **Purpose:** Trade flow balance and sample.
   - **Limit:** 5 calls per scan.

5. `/defi/token_security`
   - **Purpose:** Contract safety checks (mint/freeze authority, mutable metadata).
   - **Limit:** Up to 5 calls per scan (optional fallback behaviour).

6. `/defi/ohlcv`
   - **Purpose:** Fallback 1m context if `token_overview` fails or is insufficient.
   - **Limit:** Rarely used.

## Scan Budget Estimate
- Candidates: 5 tokens
- Endpoints per token: ~4
- Total API calls per scan: 1 + (5 * 4) = 21 requests.
- Given the 1 req/sec throttle, a full scan will execute sequentially and require ~21+ seconds to complete.

## Caching strategy
To safeguard the CU limits and prevent rate limit exhaustion on client-side renders, LaunchLens never auto-refreshes. A successful manual scan is aggressively written to `data/demo/scan.latest.json` which safely satisfies the demo route `/api/scan?demo=true` immediately for all further interactions.
