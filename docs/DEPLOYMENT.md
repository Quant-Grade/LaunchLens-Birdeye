# LaunchLens Deployment Guide

## Environment Variables
- `BIRDEYE_API_KEY`: A real Birdeye Standard/free API key.
- **WARNING**: NEVER use `NEXT_PUBLIC_BIRDEYE_API_KEY`. The key must remain strictly server-side.
- **WARNING**: NEVER commit `.env.local` or any `.env` file containing real secrets.

## Local Run Commands
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Add your key to a local `.env.local` file:
   ```
   BIRDEYE_API_KEY=<your_key_here>
   ```
4. Run `npm run dev`.
5. Visit `http://localhost:3000/api/scan` to populate the `cached-real` payload.
6. Visit `http://localhost:3000/?demo=true` to view the UI.

## Vercel Deployment Steps
1. Push the code to a GitHub repository (ensure `.env.local` is ignored!).
2. Log into Vercel and import the repository.
3. In the environment variables configuration, add:
   - Name: `BIRDEYE_API_KEY`
   - Value: `<your_real_key>`
4. Click Deploy.
5. The `npm run build` command will compile the application successfully.

## Routes
- `/`: The main user interface.
- `/?demo=true`: Renders the UI utilizing strictly cached data.
- `/api/scan`: Initiates a live Birdeye scan (requires `BIRDEYE_API_KEY`).
- `/api/scan?demo=true`: Returns the `cached-real` data payload without fetching.
