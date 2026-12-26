![Quant-Grade · LaunchLens · Listing → Score evidence → Review limits](docs/quant-grade.svg)

# Quant-Grade · LaunchLens

The busiest new listing can also be the hardest to judge. LaunchLens shows what drove a Solana token’s screening label, which Birdeye responses arrived and where evidence is thin.

## Read a card

A burst of activity can raise a score while a thin trade sample lowers confidence. Open the [evidence drawer](components/EvidenceDrawer.tsx) to see the warnings and the limits applied to the result.

| Label | How to read it |
| --- | --- |
| WATCH | The listing clears the current screening rules for further research. |
| CAUTION | An activity measure looks interesting, but another measure or a coverage gap limits the result. |
| AVOID | A screening rule or a low score removes the listing from the watch list. |

These labels describe a research filter. They cannot establish token safety, fraud or future price direction.

## Explore the saved scan first

Use Node.js and npm from the repository root.

```sh
npm ci
npm run dev
```

Open `/?demo=true` on the local development server. The [scan route](app/api/scan/route.ts) reads the saved example without calling Birdeye. A missing cache should produce an empty state. For a live scan, provide `BIRDEYE_API_KEY` on the server through an untracked local environment file. Keep it out of browser code.

## Inspect the decision

- [Scoring model](docs/SCORING_MODEL.md) and [verdict rules](lib/scoring/verdictLaw.ts) explain why an aggregate score can be capped.
- [Data modes](docs/DATA_MODE_RULES.md) distinguish a cached result from a fresh scan.
- [Smoke cases](lib/scoring/scoringSmokeTest.ts) illustrate edge conditions. Run `npx tsx lib/scoring/scoringSmokeTest.ts` after installing the development tools.
- [Deployment notes](docs/DEPLOYMENT.md) cover the server configuration. Provider availability and plan limits can change.

---

[RaveBear · Quant-Grade](https://github.com/Quant-Grade) · [Illustrated field guide](https://github.com/Quant-Grade/Quant-Grade/blob/main/projects/README.md)
