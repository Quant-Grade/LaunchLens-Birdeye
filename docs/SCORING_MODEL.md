# LaunchLens Scoring Model

The LaunchLens deterministic scoring engine evaluates Solana tokens across four major categories using Birdeye data. It avoids predicting prices and is explicitly NOT financial advice.

## Score Formula

`LaunchLens Score = Security × 0.30 + Holder Context × 0.25 + Trade Flow × 0.25 + PumpClean × 0.20`

## Score Blocks
- **Security:** Evaluates mint authority, freeze authority, mutable metadata, and known risk flags.
- **Holder Context:** Evaluates holder concentration (Top 1%, 5%, 10%) and total holder count. High concentration lowers the score.
- **Trade Flow:** Analyzes the balance between buy/sell volume and count, and the overall sample size of recent trades.
- **PumpClean:** Assesses if price movement is supported by reasonable liquidity and positive volume. Flagged if the volume is loud but the price response is weak.

## Confidence
Confidence indicates data completeness, not certainty of future performance.
- **High:** All 4 categories have usable data.
- **Medium:** 3 categories have usable data.
- **Low:** 1-2 categories have usable data.

Low confidence caps the final verdict at `CAUTION`.

## Verdict Thresholds
- **80–100:** WATCH
- **55–79:** CAUTION
- **0–54:** AVOID

## Cap Rules
A cap is a strict ceiling applied to the final verdict regardless of the raw weighted score.
- **Security < 35:** Verdict cannot exceed `AVOID`.
- **Holder < 30:** Verdict cannot exceed `AVOID`.
- **Trade Flow < 30:** Verdict cannot exceed `AVOID`.
- **Low Confidence:** Verdict cannot exceed `CAUTION`.

## Reason Rules
Tokens present up to 3 primary reasons for their score, ranked in this priority:
1. Security caps / risk flags.
2. Holder concentration weakness.
3. Trade flow imbalance (sell-heavy).
4. Active-but-Fragile (loud volume, weak price response).
5. Data/confidence limitations.
6. Positive support if the token is otherwise clean.

## Active-but-Fragile
Defined as a token experiencing high short-term volume without proportional positive price action, especially when coupled with weak liquidity or concentrated holders. Flagged as `Active-but-Fragile`.

## Banned Language
The UI strictly forbids using:
- `safe token`
- `scam` / `rug`
- `buy` / `sell now`
- `moon` / `gem`
- `guaranteed` / `will pump` / `will dump`

## Limitations
- LaunchLens does not predict price.
- WATCH does not mean safe.
- AVOID does not mean scam.
- Missing data naturally lowers confidence.
