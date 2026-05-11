# Data Mode Rules

The `dataMode` property in `ScanResponse` dictates the exact UI rendering layer and banner context. LaunchLens enforces strict honesty around data origin.

## Core Modes
- **`live`**: Data retrieved directly from the current Birdeye API execution.
- **`cached-real`**: Saved output strictly captured from a previously successful live Birdeye scan.
- **`sample-demo`**: UI-only sample/fixture data (used only for development/review). Not real Birdeye data.
- **`empty-cache`**: The default fallback state when no real cached scan exists.
- **`error`**: Indicates the live scan failed, aborted, or was unavailable.

## Strict Rules
1. **Never present sample as `cached-real`.** If a file contains handcrafted/fixture data, its mode MUST be `sample-demo`.
2. **Never present a failed live scan as `cached-real`.**
3. **Never overwrite a real cached scan with an error payload.** `data/demo/scan.latest.json` is sacred and only written to when a live scan successfully scores >= 1 token.
4. **Never call Birdeye from `?demo=true`.** The demo flag explicitly cuts network fetching to preserve free-plan Compute Units (CUs).
