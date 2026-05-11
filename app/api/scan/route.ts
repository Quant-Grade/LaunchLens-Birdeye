import { NextResponse } from "next/server";
import fs from 'fs';
import path from 'path';
import { loadDemoScan } from "@/lib/demo/loadDemoScan";
import { ScanResponse, LaunchLensToken } from "@/lib/types";
import { fetchLiveTokens } from "@/lib/birdeye/client";
import { scoreToken } from "@/lib/scoring/scoreToken";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const demoMode = searchParams.get("demo") === "true";

  if (demoMode) {
    return NextResponse.json(loadDemoScan());
  }

  const apiKey = process.env.BIRDEYE_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      ok: false,
      dataMode: "error",
      capturedAt: null,
      source: "birdeye-live",
      tokens: [],
      message: "BIRDEYE_API_KEY is missing. Use ?demo=true.",
      warnings: ["Cannot execute live scan without API key."]
    } as ScanResponse);
  }

  // Live Birdeye mode
  try {
    const { tokens: rawTokens, warnings: globalWarnings } = await fetchLiveTokens();
    const scoredTokens: LaunchLensToken[] = [];

    for (const rawToken of rawTokens) {
      const scored = scoreToken(rawToken);
      scoredTokens.push(scored);
    }

    const scanOk = scoredTokens.length > 0;
    
    const response: ScanResponse = {
      ok: scanOk,
      dataMode: "live",
      capturedAt: new Date().toISOString(),
      source: "birdeye-live",
      tokens: scoredTokens,
      warnings: globalWarnings,
      message: scanOk ? undefined : "Live scan failed to retrieve and score any tokens.",
    };

    if (scanOk) {
      // Write to cache
      try {
        const cacheData = { ...response, dataMode: "cached-real" };
        const demoDir = path.join(process.cwd(), 'data', 'demo');
        if (!fs.existsSync(demoDir)) {
          fs.mkdirSync(demoDir, { recursive: true });
        }
        fs.writeFileSync(path.join(demoDir, 'scan.latest.json'), JSON.stringify(cacheData, null, 2));
      } catch (cacheError) {
        console.error("Failed to write demo cache", cacheError);
        response.warnings.push("Failed to write to demo cache.");
      }
    }

    return NextResponse.json(response);

  } catch (error: any) {
    return NextResponse.json({
      ok: false,
      dataMode: "error",
      capturedAt: null,
      source: "birdeye-live",
      tokens: [],
      message: `Critical Live Scan Error: ${error.message}`,
      warnings: []
    } as ScanResponse);
  }
}
