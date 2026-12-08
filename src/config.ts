export const SERVER_NAME = "beatapi-seedance-3-mcp";
export const SERVER_VERSION = '1.0.0';
export const DEFAULT_BASE_URL = 'https://api.beatapi.io';
export const DEFAULT_MODEL = "seedance-2.5";
export const MODEL_ENDPOINT = "/v1/videos/tasks";
export const LIVE_PAGE_URL = "https://beatapi.io/seedance-2.5-api";

export const MODEL_SPECS = {
  "displayName": "Seedance 3",
  "status": "watchlist",
  "watchlistNote": "ByteDance has not published a public Seedance 3.0 API yet. This repository does not fabricate Seedance 3 specs or pricing: it ships production-tested integrations targeting BeatAPI’s live **Seedance 2.5** (`seedance-2.5`) and **Seedance 2.5 Flash** (`seedance-2.5-flash`) endpoints today, with a configurable `BEATAPI_MODEL` override ready for Day-0 switching when Seedance 3 launches.",
  "maker": "ByteDance",
  "defaultModel": "seedance-2.5",
  "supportedLiveModels": [
    "seedance-2.5",
    "seedance-2.5-flash",
    "seedance-2",
    "seedance-2-fast"
  ],
  "endpoint": "POST /v1/videos/tasks",
  "pollEndpoint": "GET /v1/tasks/{task_id}",
  "uploadEndpoint": "POST /v1/files",
  "resolutions": [
    "480p",
    "720p",
    "1080p",
    "4K"
  ],
  "aspectRatios": [
    "adaptive",
    "21:9",
    "16:9",
    "4:3",
    "1:1",
    "3:4",
    "9:16"
  ],
  "duration": {
    "min": 4,
    "max": 30,
    "default": 5
  },
  "maxFrames": 2,
  "refs": {
    "images": 30,
    "videos": 10,
    "audios": 10,
    "audioRequiresVisual": false,
    "citationStyle": "@image1, @video1, @audio1"
  },
  "pricingSummary": "Live Seedance 2.5 on BeatAPI: 480p $0.0968/s ($0.77/8s) · 720p $0.1954/s ($1.56/8s); Flash 480p $0.0597/s ($0.48/8s)",
  "pricingTable": [
    {
      "tier": "480p (seedance-2.5)",
      "rate": 0.0968,
      "note": "$0.7745 per 8s clip (no video ref)"
    },
    {
      "tier": "720p (seedance-2.5)",
      "rate": 0.1954,
      "note": "$1.5633 per 8s clip (no video ref)"
    },
    {
      "tier": "480p (seedance-2.5-flash)",
      "rate": 0.0597,
      "note": "$0.4777 per 8s clip (fast tier)"
    },
    {
      "tier": "720p (seedance-2.5-flash)",
      "rate": 0.1284,
      "note": "$1.0273 per 8s clip (fast tier)"
    }
  ],
  "livePageUrl": "https://beatapi.io/seedance-2.5-api",
  "modelsDirectoryUrl": "https://beatapi.io/models",
  "apiKeysUrl": "https://beatapi.io/dashboard/api-keys"
} as const;

export function resolveBaseUrl(override?: string): string {
  return (override ?? process.env.BEATAPI_BASE_URL ?? DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
}

export function resolveApiKey(override?: string): string | undefined {
  const val = (override ?? process.env.BEATAPI_API_KEY ?? '').trim();
  return val.length > 0 ? val : undefined;
}

export function resolveModel(explicit?: string): string {
  const val = (explicit ?? process.env.BEATAPI_MODEL ?? DEFAULT_MODEL).trim();
  return val.length > 0 ? val : DEFAULT_MODEL;
}
