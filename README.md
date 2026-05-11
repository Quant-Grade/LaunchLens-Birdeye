# LaunchLens — Birdeye-Powered Solana Launch Radar

Badges/stack line:
Next.js · TypeScript · Tailwind · Birdeye Data API · Solana

Tagline:
Receipts, not vibes.

LaunchLens is a Birdeye-powered Solana new-token watchability radar. It scans fresh Solana launches and converts available Birdeye data into explainable WATCH / CAUTION / AVOID cards with score breakdowns, confidence, warnings, and evidence receipts.

Important:
Do not claim tokens are safe.
Do not claim scams/rugs.
Do not predict price.
Do not give buy/sell advice.

## 1. Overview
New-token feeds are noisy. LaunchLens reduces that noise into cautious launch-quality triage. Each card is explainable and receipt-backed. It is not a generic token dashboard, nor is it a trading signal engine.

## 2. Why It Exists
Most new-token tools show raw listings, volume, and price movement. LaunchLens asks a more useful question:
“Is this launch worth watching, structurally fragile, or too weak/noisy to trust from the available evidence?”

## 3. Core Verdicts
| Verdict | Meaning |
|---|---|
| **WATCH** | Worth monitoring based on currently available evidence. |
| **CAUTION** | Interesting activity, but structural weaknesses or missing data exist. |
| **AVOID** | Major visible weakness, thin evidence, or poor launch-quality conditions. |

WATCH does not mean safe.
AVOID does not mean scam.
LaunchLens does not predict price.

## 4. Watchability Score
LaunchLens Score = Security × 0.30 + Holder Context × 0.25 + Trade Flow × 0.25 + PumpClean × 0.20

- **Security**: token security evidence and endpoint availability
- **Holder Context**: holder concentration and distribution quality
- **Trade Flow**: recent trade sample, buy/sell imbalance, thinness
- **PumpClean**: whether movement is supported or just loud/fragile

## 5. Verdict Law
Caps applied:
- Security score < 35 caps to AVOID
- Holder Context score < 30 caps to AVOID
- Trade Flow score < 30 caps to AVOID
- Low confidence cannot become WATCH
- Sell-heavy flow cannot remain WATCH; it caps to CAUTION
- Missing data lowers confidence and remains visible

## 6. Active-but-Fragile
Active-but-Fragile means a token has elevated activity, but liquidity, holder context, trade flow, or movement quality does not support a clean watch verdict.

Examples:
- loud volume, weak price response
- thin trade sample
- holder concentration weakness
- missing or plan-limited security endpoint
- sell-heavy recent flow

## 7. Evidence Drawer
Every card includes:
- endpoint status
- evidence receipts
- warnings
- confidence
- caps applied
- timestamp
- missing-data notes

## 8. Data Modes
- `live` = current Birdeye scan
- `cached-real` = saved output from a successful live Birdeye scan
- `empty-cache` = no real cached scan exists yet
- `error` = live scan failed or unavailable

`?demo=true` uses cached-real data and never calls Birdeye.

## 9. Birdeye Endpoints Used
- `/defi/v2/tokens/new_listing`
- `/defi/token_overview`
- `/defi/v3/token/holder`
- `/defi/v3/token/txs`
- `/defi/token_security` optional / may be plan-limited
- `/defi/ohlcv` optional fallback

LaunchLens is designed for Birdeye Standard/free constraints with a 1 request/second throttle and cached scan behavior.

## 10. Current Verified Status
- Live Birdeye key accepted locally
- 5 real Solana new listings scored
- cached-real payload captured
- `/?demo=true` renders cached real cards
- scoring smoke test passes
- production build passes
- final state: DEPLOY_READY_LIVE_AND_CACHED

## 11. Local Setup
```bash
npm install
```
create `.env.local`
add `BIRDEYE_API_KEY=your_key_here`
```bash
npm run dev
```
open `http://localhost:3000`

Routes:
- `/`
- `/?demo=true`
- `/api/scan`
- `/api/scan?demo=true`

## 12. Environment Variables
| Variable | Description |
|---|---|
| BIRDEYE_API_KEY | required for live scan — server-only |

Warnings:
- never use `NEXT_PUBLIC_BIRDEYE_API_KEY`
- never commit `.env.local`
- never print keys

## 13. Scripts
- `npm run dev`
- `npm run build`
- `npx tsx lib/scoring/scoringSmokeTest.ts`

## 14. Deployment
- deploy to Vercel
- add `BIRDEYE_API_KEY` in Vercel Environment Variables
- test `/api/scan`
- test `/?demo=true`

## 15. Screenshots
- [hero/feed]
- [token cards]
- [evidence drawer]
- [cached-real banner]
- [scoring explanation]
- [mobile view]

## 16. Limitations
- not financial advice
- not a price predictor
- not a buy/sell engine
- endpoint access can vary by Birdeye plan
- security endpoint may be unavailable on free/standard plan
- missing data lowers confidence
- new-token data can be incomplete/noisy

## 17. Tech Stack
- Next.js App Router
- TypeScript
- Tailwind CSS
- Birdeye API
- JSON cached-real demo mode
- Vercel-compatible server routes

## 18. Project Status
Production-ready for demo deployment after Vercel environment variable setup.

## 19. License
License pending.
