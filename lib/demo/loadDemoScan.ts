import fs from 'fs';
import path from 'path';
import { ScanResponse } from '../types';

export function loadDemoScan(): ScanResponse {
  try {
    const filePath = path.join(process.cwd(), 'data', 'demo', 'scan.latest.json');
    if (fs.existsSync(filePath)) {
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(fileContents);
      
      if (data && data.tokens && Array.isArray(data.tokens) && data.tokens.length > 0) {
        return {
          ...data,
          dataMode: "cached-real",
        };
      }
    }
  } catch (error) {
    // Fall back to empty cache
  }

  return {
    ok: false,
    dataMode: "empty-cache",
    capturedAt: null,
    source: "local-demo-cache",
    tokens: [],
    message: "No cached real-data scan has been captured yet.",
    warnings: ["Run a live scan after Birdeye wiring, then save it to data/demo/scan.latest.json."]
  };
}
