/**
 * HTTP fetch layer with anti-detection headers, retries, proxy support,
 * rate-limiting, and response-size guards.
 */

import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import {
  randomUserAgent,
  REQUEST_TIMEOUT_MS,
  MAX_RETRIES,
  RETRY_BASE_DELAY_MS,
  MAX_RESPONSE_SIZE,
  PROXY_URL,
  RATE_LIMIT_REQUESTS_PER_MINUTE,
  ALLOWED_PROTOCOLS,
  BLOCKED_DOMAINS,
} from "./config";

// ---------------------------------------------------------------------------
// Simple in-memory per-domain rate limiter (token-bucket style)
// ---------------------------------------------------------------------------
const domainTimestamps = new Map<string, number[]>();

function checkRateLimit(domain: string): void {
  const now = Date.now();
  const windowMs = 60_000;
  const timestamps = domainTimestamps.get(domain) ?? [];

  // Evict entries older than the window
  const recent = timestamps.filter((t) => now - t < windowMs);

  if (recent.length >= RATE_LIMIT_REQUESTS_PER_MINUTE) {
    throw new Error(
      `Rate limit exceeded for ${domain} (${RATE_LIMIT_REQUESTS_PER_MINUTE} req/min)`,
    );
  }

  recent.push(now);
  domainTimestamps.set(domain, recent);
}

// ---------------------------------------------------------------------------
// URL validation (SSRF prevention)
// ---------------------------------------------------------------------------
export function validateUrl(raw: string): URL {
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error("Invalid URL format");
  }

  if (
    !ALLOWED_PROTOCOLS.includes(
      parsed.protocol as (typeof ALLOWED_PROTOCOLS)[number],
    )
  ) {
    throw new Error(`Disallowed protocol: ${parsed.protocol}`);
  }

  if (
    BLOCKED_DOMAINS.some(
      (d) => parsed.hostname === d || parsed.hostname.endsWith(`.${d}`),
    )
  ) {
    throw new Error(`Blocked domain: ${parsed.hostname}`);
  }

  return parsed;
}

// ---------------------------------------------------------------------------
// Build realistic browser-like headers
// ---------------------------------------------------------------------------
function buildHeaders(referer?: string): Record<string, string> {
  return {
    "User-Agent": randomUserAgent(),
    Accept:
      "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Accept-Encoding": "gzip, deflate, br",
    "Cache-Control": "no-cache",
    Pragma: "no-cache",
    "Sec-Fetch-Dest": "document",
    "Sec-Fetch-Mode": "navigate",
    "Sec-Fetch-Site": referer ? "cross-site" : "none",
    "Sec-Fetch-User": "?1",
    "Upgrade-Insecure-Requests": "1",
    ...(referer ? { Referer: referer } : {}),
  };
}

// ---------------------------------------------------------------------------
// Retry-aware fetch
// ---------------------------------------------------------------------------
export interface FetchOptions {
  /** Override timeout (ms). */
  timeout?: number;
  /** Extra headers to merge. */
  headers?: Record<string, string>;
  /** Referer header value. */
  referer?: string;
  /** Accept JSON instead of HTML. */
  json?: boolean;
}

export async function fetchWithRetry(
  url: string,
  opts: FetchOptions = {},
): Promise<AxiosResponse> {
  const parsed = validateUrl(url);
  checkRateLimit(parsed.hostname);

  const config: AxiosRequestConfig = {
    url,
    method: "GET",
    timeout: opts.timeout ?? REQUEST_TIMEOUT_MS,
    maxContentLength: MAX_RESPONSE_SIZE,
    maxBodyLength: MAX_RESPONSE_SIZE,
    headers: {
      ...buildHeaders(opts.referer),
      ...(opts.headers ?? {}),
      ...(opts.json ? { Accept: "application/json" } : {}),
    },
    // Follow redirects (up to 5)
    maxRedirects: 5,
    // Decompress automatically
    decompress: true,
    // Validate status — only accept 2xx
    validateStatus: (status: number) => status >= 200 && status < 300,
    // Proxy support
    ...(PROXY_URL
      ? {
          proxy: false, // disable default proxy detection
          httpsAgent: undefined, // placeholder — see note below
        }
      : {}),
  };

  // If a proxy URL is configured, use axios-compatible proxy config
  if (PROXY_URL) {
    try {
      const proxyParsed = new URL(PROXY_URL);
      config.proxy = {
        protocol: proxyParsed.protocol,
        host: proxyParsed.hostname,
        port: Number(proxyParsed.port),
        ...(proxyParsed.username
          ? {
              auth: {
                username: decodeURIComponent(proxyParsed.username),
                password: decodeURIComponent(proxyParsed.password),
              },
            }
          : {}),
      };
    } catch {
      console.warn("[scraper] Invalid SCRAPER_PROXY_URL, ignoring proxy");
    }
  }

  let lastError: Error | undefined;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      // Rotate User-Agent on each retry
      if (attempt > 0 && config.headers) {
        (config.headers as Record<string, string>)["User-Agent"] =
          randomUserAgent();
      }

      return await axios(config);
    } catch (err: unknown) {
      lastError = err instanceof Error ? err : new Error(String(err));

      const status = (err as { response?: { status?: number } })?.response
        ?.status;

      // Don't retry on 4xx client errors (except 429 Too Many Requests)
      if (status && status >= 400 && status < 500 && status !== 429) {
        throw lastError;
      }

      if (attempt < MAX_RETRIES) {
        const delay =
          RETRY_BASE_DELAY_MS * Math.pow(2, attempt) +
          Math.random() * 500; // jitter
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }

  throw lastError ?? new Error("Fetch failed after retries");
}
