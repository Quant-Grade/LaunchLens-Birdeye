# LaunchLens

[Quant-Grade](https://github.com/Quant-Grade)  /  [Field guide](https://github.com/Quant-Grade/Quant-Grade/blob/main/projects/README.md)  /  Listing research

LaunchLens is a Solana listing research interface. I built the evidence drawer around a basic screening problem. A busy market can have a thin or incomplete sample behind it.

[**Open the saved scan instructions**](#explore-the-saved-scan-first) · [Scoring cases](lib/scoring/scoringSmokeTest.ts) · [Evidence drawer](components/EvidenceDrawer.tsx)

## Activity and confidence can disagree

Start with the saved scan. Open one listing and read its warnings before you look at the verdict. A cached observation can help you review a previous scan even if a provider is unavailable today.

![In the scoring tests the cleaner candidate allows Watch or Caution, low confidence excludes Watch and the weak holder concentration case requires Avoid.](docs/decision.svg)

The [scoring smoke cases](lib/scoring/scoringSmokeTest.ts) give you a controlled comparison. **Cleaner watch candidate** allows WATCH or CAUTION. **Low confidence** rules out WATCH. The **Holder concentration weak** case requires AVOID.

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
