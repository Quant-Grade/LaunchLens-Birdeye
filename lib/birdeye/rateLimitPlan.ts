/**
 * Birdeye Standard/Free Plan Rate Limit Rules
 * 
 * - Treat Standard/free plan as 1 request per second.
 * - Do not auto-refresh on every page load.
 * - Use cached demo mode for judging.
 * - Future live scan should enrich only 5–10 tokens.
 * - One failed endpoint must not kill a token card.
 * - One failed token must not kill the scan.
 * - 401 = missing/invalid API key.
 * - 403 = endpoint unavailable/forbidden; mark endpoint incomplete.
 * - 429 = rate-limited; return readable error and prefer cached demo.
 * - Missing data lowers confidence and creates evidence warnings.
 * - Never replace failed endpoint data with fake data.
 */
export const RATE_LIMIT_PLAN = "1_REQ_PER_SEC";
