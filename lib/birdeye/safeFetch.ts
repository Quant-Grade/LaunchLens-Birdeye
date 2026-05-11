import { throttleRequest } from "./throttle";
import { BIRDEYE_BASE_URL } from "./endpoints";

export interface SafeFetchResult<T = unknown> {
  ok: boolean;
  status: number | null;
  data?: T;
  error?: string;
  endpoint: string;
  url: string;
  cuEstimate?: number;
}

export async function safeFetch<T = unknown>(endpoint: string, options: RequestInit = {}): Promise<SafeFetchResult<T>> {
  await throttleRequest();
  
  console.log(`[Birdeye Fetch] ${endpoint.split('?')[0]}`); // Log endpoint name only without secrets/params
  
  const url = `${BIRDEYE_BASE_URL}${endpoint}`;
  const apiKey = process.env.BIRDEYE_API_KEY;

  if (!apiKey) {
    return {
      ok: false,
      status: null,
      error: "BIRDEYE_API_KEY is missing",
      endpoint,
      url,
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        "X-API-KEY": apiKey,
        "x-chain": "solana",
        "accept": "application/json",
        ...(options.headers || {}),
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const status = response.status;
    if (!response.ok) {
      let errorMsg = `HTTP Error ${status}`;
      if (status === 400) errorMsg = "Bad Request";
      else if (status === 401) errorMsg = "Missing/Invalid API Key";
      else if (status === 403) errorMsg = "Forbidden/Endpoint Unavailable";
      else if (status === 429) errorMsg = "Rate Limited";
      else if (status >= 500) errorMsg = "Server Error";

      return { ok: false, status, error: errorMsg, endpoint, url };
    }

    try {
      const data = await response.json();
      return { ok: true, status, data: data as T, endpoint, url };
    } catch (parseError) {
      return { ok: false, status, error: "Invalid JSON response", endpoint, url };
    }
  } catch (error: any) {
    clearTimeout(timeoutId);
    if (error.name === "AbortError") {
      return { ok: false, status: null, error: "Request Timeout", endpoint, url };
    }
    return { ok: false, status: null, error: `Network Failure: ${error.message}`, endpoint, url };
  }
}
