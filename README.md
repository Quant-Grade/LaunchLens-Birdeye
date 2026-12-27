# LaunchLens

[Quant-Grade](https://github.com/Quant-Grade)  /  [Field guide](https://github.com/Quant-Grade/Quant-Grade/blob/main/projects/README.md)  /  Listing research

LaunchLens is a Solana listing research interface. I built the evidence drawer around a basic screening problem. A busy market can have a thin or incomplete sample behind it.

[**Open the source**](components/EvidenceDrawer.tsx) · [Run locally](#explore-the-saved-scan-first)

## Activity and confidence can disagree

The data mode travels with the scan. A saved observation can help review yesterday’s result even if the provider cannot answer today. A fixture cannot stand in for a live scan.

![Provider → Scan mode → Evidence → Label. High activity. Thin evidence. Keep the warning.](docs/decision.svg)

**Public web app with saved-scan mode.** The examples below can be inspected independently of a live service.

**Check the boundary.** Compare the same card with and without a required response. The question is which limitation reaches the reader, even when the headline score still looks plausible.

## Read a card

A burst of activity can raise a score while a thin trade sample lowers confidence. Open the [evidence drawer](components/EvidenceDrawer.tsx) to see the warnings and the limits applied to the result.

| Label | How to read it |
| --- | --- |
| WATCH | The listing clears the current screening rules for further research. |
| CAUTION | An activity measure looks interesting, but another measure or a coverage gap limits the result. |
| AVOID | A screening rule or a low score removes the listing from the watch list. |

These labels describe a research filter. They cannot establish token safety, fraud or future price direction.

![Quant-Grade · LaunchLens · Listing → Score evidence → Review limits](docs/quant-grade.svg)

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

Visual Lab tackles the same presentation problem when records are missing from a paper ledger.

**Continue to [Visual Lab](https://github.com/Quant-Grade/QG-Visual-Lab-)** · [All studies](https://github.com/Quant-Grade/Quant-Grade/blob/main/projects/README.md) · [RaveBear](https://github.com/Quant-Grade)
