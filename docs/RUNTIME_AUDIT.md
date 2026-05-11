# Runtime Truth Audit

**Timestamp:** 2026-05-11T23:50:49.614Z

## Verification Checklist

1. **Packet B.1 Sell-Heavy Cap:** Verified. The scoring smoke tests confirmed that the fixture `sellHeavyFlow` successfully capped to a `CAUTION` verdict natively via the `"Sell-Heavy Flow"` flag while preserving the raw score of `87.5`.
2. **Missing Key Path:** Verified. Hitting `/api/scan` without a key correctly aborts and returns an error message: `"BIRDEYE_API_KEY is missing. Use ?demo=true."`
3. **API Key Security:** Verified. The `.gitignore` properly excludes `.env.local` and `*.env`. The API key is securely used server-side only inside `safeFetch.ts` and never leaks to the console or client payload.

## Live Scan Execution

- **Candidates Generated:** 5
- **Tokens Scored:** 5
- **Throttle:** Sequential `1s` promise chaining works effectively, preventing Promise burst firehoses. 

## Field-Shape Uncertainties Addressed in Packet C/F
- **Holders:** Birdeye V3 API does not natively output percentage concentration. Normalizer handles this by strictly computing it against total supply, failing to partial gracefully if the denominator is missing.
- **Trades:** Handled cases where the trade side is not strictly "buy" or "sell".
- **Security:** Verified mutable metadata shapes vary natively. Extracted via nested `metaplex` properties safely.

## Endpoint Failures / Degradation Behaviors Encountered
During authentic live capture, we verified exactly how LaunchLens reacts to network limits on the free plan:
- `TOKEN_SECURITY` returned `401 Missing/Invalid API Key` because the free tier lacks access. LaunchLens defensively degraded the token's confidence to `low` without throwing or crashing.
- `TOKEN_TXS_V3` occasionally encountered `429 Rate Limited`. LaunchLens captured the error gracefully, scored the trade flow block out of available data, and accurately listed `"Trade flow data unavailable"` within the token's evidence array.

## Final Status
- Build: Passed successfully.
- Fake Data check: Verified no hardcoded tokens or fake live responses exist. 
- Cache Load: Verified demo route `?demo=true` correctly mounts the genuine `cached-real` capture payload spanning 5 real Birdeye tokens.
- Ready for deployment classification: `DEPLOY_READY_LIVE_AND_CACHED`
