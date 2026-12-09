<p align="center">
  <img src="assets/banner.svg" alt="Seedance 3.0 / Seedance 3 MCP Server by BeatAPI" width="100%" />
</p>

# Seedance 3.0 / Seedance 3 API MCP Server — Claude, Cursor & Windsurf (by BeatAPI)

[![CI](https://github.com/BeatAPI/seedance-3-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/seedance-3-mcp/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/seedance-3-mcp?style=flat-square&color=1258ff)](https://github.com/BeatAPI/seedance-3-mcp/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/seedance-2.5-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-Listed-6366f1?style=flat-square)](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.BeatAPI%2Fseedance-3-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**[Connect to Hosted MCP](https://beatapi.io/mcp)** in any Streamable HTTP client with a private Bearer credential, or run this local MCP server for model-specific tools and offline pricing inspection. [Client setup guide](https://docs.beatapi.io/integrations/mcp)

> **Watchlist Notice:** ByteDance has not published a public Seedance 3.0 API yet. This repository does not fabricate Seedance 3 specs or pricing: it ships production-tested integrations targeting BeatAPI’s live **Seedance 2.5** (`seedance-2.5`) and **Seedance 2.5 Flash** (`seedance-2.5-flash`) endpoints today, with a configurable `BEATAPI_MODEL` override ready for Day-0 switching when Seedance 3 launches.

Production-ready **TypeScript Model Context Protocol (MCP) server** for **Seedance 3.0 / Seedance 3** on BeatAPI (`POST /v1/videos/tasks`, default live route `seedance-2.5`). Supports both **stdio** (Claude Desktop, Claude Code, Cursor, Windsurf, Cline, Glama) and **Streamable HTTP** (`/mcp`) with built-in `Idempotency-Key` protection, local file uploads via `POST /v1/files`, and zero-key offline pricing inspection.

- **Live Model Page & Playground:** [beatapi.io/seedance-2.5-api](https://beatapi.io/seedance-2.5-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Claude / Cursor / Windsurf / Cline"] --> B["BeatAPI Seedance 3 MCP Server"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=seedance-2.5"| D["POST /v1/videos/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["MP4 Video URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Why Use BeatAPI for Seedance 3?

| Capability | BeatAPI (`seedance-2.5`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 480p (seedance-2.5): **$0.0968**/s · 720p (seedance-2.5): **$0.1954**/s · 480p (seedance-2.5-flash): **$0.0597**/s | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Direct ByteDance Seedance 2.5 & 2.5 Flash access with transparent per-second pay-as-you-go billing | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks video, image, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `480p (seedance-2.5)` | **$0.0968** / second | $0.7745 per 8s clip (no video ref) |
| `720p (seedance-2.5)` | **$0.1954** / second | $1.5633 per 8s clip (no video ref) |
| `480p (seedance-2.5-flash)` | **$0.0597** / second | $0.4777 per 8s clip (fast tier) |
| `720p (seedance-2.5-flash)` | **$0.1284** / second | $1.0273 per 8s clip (fast tier) |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one Bearer API key across all video, image, audio, and LLM endpoints.

## Available MCP Tools & Resources

| Tool | BeatAPI Endpoint | Description |
| --- | --- | --- |
| `seedance3_text_to_video` | `POST /v1/videos/tasks` | Generate 4–30s video (480p/720p/1080p/4K) from a text prompt. |
| `seedance3_image_to_video` | `POST /v1/videos/tasks` | Animate a `first_frame_url` (and optional `last_frame_url`) into smooth video. |
| `seedance3_reference_to_video` | `POST /v1/videos/tasks` | Multi-modal reference generation with up to 30 images, 10 videos, and 10 audio files (@image1, @video1, @audio1). |
| `seedance3_video_edit` | `POST /v1/videos/tasks` (`task_type: "edit"`) | Edit wardrobe, lighting, props, or style of an existing clip while keeping motion intact. |
| `seedance3_video_extend` | `POST /v1/videos/tasks` (`task_type: "extend"`) | Extend an existing clip by 4–30 new seconds with adaptive framing. |
| `seedance3_get_task` | `GET /v1/tasks/{task_id}` | Check status, usage receipt, and final MP4 URL (supports `wait_until_done: true`). |
| `seedance3_upload_file` | `POST /v1/files` | Upload local image/video/audio files directly and get back a public HTTPS URL. |
| `seedance3_pricing_and_specs` | *(offline, zero-key)* | Inspect live BeatAPI `seedance-2.5` specs, watchlist status, and verified per-second rates. |

- **MCP Resource:** `seedance-3://specs` — machine-readable JSON contract, live model list, and pricing tiers.

## Quick Start

### 1. Claude Desktop / Cursor / Windsurf / Cline (`mcp.json`)

```json
{
  "mcpServers": {
    "seedance-3": {
      "command": "npx",
      "args": ["-y", "github:BeatAPI/seedance-3-mcp"],
      "env": {
        "BEATAPI_API_KEY": "sk-your-beatapi-key"
      }
    }
  }
}
```

### 2. Claude Code CLI

```bash
claude mcp add seedance-3 -e BEATAPI_API_KEY=sk-your-beatapi-key -- npx -y github:BeatAPI/seedance-3-mcp
```

### 3. Run Locally from Source (stdio & Streamable HTTP)

```bash
git clone https://github.com/BeatAPI/seedance-3-mcp.git
cd seedance-3-mcp
npm install && npm test
BEATAPI_API_KEY=sk-your-key npm start            # stdio transport (default)
npm run start:http   # Streamable HTTP at http://localhost:8000/mcp
```

### 4. Docker (stdio & HTTP)

```bash
docker build -t beatapi-seedance-3-mcp .

# Stdio mode (Claude Desktop / Glama inspection)
docker run --rm -i -e BEATAPI_API_KEY="$BEATAPI_API_KEY" beatapi-seedance-3-mcp

# Streamable HTTP mode (remote gateways)
docker run --rm -p 127.0.0.1:8000:8000 -e MCP_TRANSPORT=http beatapi-seedance-3-mcp
```

## Example Agent Prompts

- *"Call `seedance3_pricing_and_specs` and estimate the exact cost of a 10-second 720p clip on BeatAPI."*
- *"Generate a 5-second 720p 16:9 video of a ceramicist shaping wet clay in warm morning studio light using `seedance3_text_to_video`."*
- *"Upload `./keyframe.png` with `seedance3_upload_file`, then animate it into a cinematic 5-second dolly-in shot via `seedance3_image_to_video`."*
- *"Poll task `tsk_12345` with `seedance3_get_task` (`wait_until_done: true`) and return the final MP4 URL."*

## Production Prompt & Workflow Cookbook (Seedance 2.5 / Seedance 3 Watchlist)

Take advantage of ByteDance Seedance 2.5's **two-tier cost workflow** (`seedance-2.5-flash` drafts → `seedance-2.5` final renders) and **audio-only reference support**:

### Recipe 1: Two-Stage Budget Workflow (Save ~38% During Storyboarding)
1. Iterate camera blocking and pacing with `model: "seedance-2.5-flash"`, `resolution: "480p"` (**$0.0597/sec**, ~$0.48 per 8s test).
2. Lock the winning seed and prompt, then promote to `model: "seedance-2.5"`, `resolution: "1080p"` or `"4K"` for final delivery.

### Recipe 2: Audio-Driven Music / Voiceover Video (No Visual Ref Required)
- Unlike models that reject audio-only references, live `seedance-2.5` allows `reference_audios` without an accompanying image or video:
  > *"Cut kinetic neon street choreography and raindrop macro ripples in sync with the percussion transients in `@audio1`. Anamorphic 21:9 framing."*

### Recipe 3: Same-Endpoint Edit & Extend for Long-Form Continuity
- Use `task_type: "edit"` to relight or swap props in an existing take, or `task_type: "extend"` with `aspect_ratio: "adaptive"` to push a 10s hero shot up to a cohesive 20–30s sequence.

## Raw BeatAPI REST Equivalent

```bash
curl -sS -X POST "https://api.beatapi.io/v1/videos/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "seedance-2.5",
    "prompt": "Slow tracking shot across misty cedar mountains at sunrise, crisp natural wind ambience.",
    "duration": 5,
    "resolution": "720p",
    "aspect_ratio": "16:9"
  }'
```

## Configuration

| Environment Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). `seedance3_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `seedance-2.5` | Runtime model override for Day-0 switching (live options: `seedance-2.5`, `seedance-2.5-flash`, `seedance-2`, `seedance-2-fast`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) to serve Streamable HTTP MCP at `/mcp`. |
| `PORT` | `8000` | HTTP port when running in Streamable HTTP mode. |

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/videos/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `seedance-2.5` (selectable live models: `seedance-2.5`, `seedance-2.5-flash`, `seedance-2`, `seedance-2-fast`)
- Supports up to 4K resolution, 4–30 second clips, and 50 omni-modal reference inputs (30 images + 10 videos + 10 audio tracks).
- Audio-only reference generation is supported (no visual reference required when passing `reference_audios`).
- Supports same-endpoint `task_type: "edit"` and `task_type: "extend"` alongside first/last frame interpolation.
- Switch to `seedance-2.5-flash` for faster drafts at roughly 35–38% lower per-second cost.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is Seedance 3.0 / Seedance 3 officially released yet?
No. ByteDance has not launched a confirmed public `seedance-3` API endpoint yet. Rather than shipping fake placeholders, this MCP server runs today against BeatAPI’s live **`seedance-2.5`** production route and lets you switch on Day 0 via `BEATAPI_MODEL`.

### 2. How much does it cost to run Seedance 3 via BeatAPI?
Live Seedance 2.5 on BeatAPI: 480p $0.0968/s ($0.77/8s) · 720p $0.1954/s ($1.56/8s); Flash 480p $0.0597/s ($0.48/8s). There is no monthly seat subscription—you only pay for succeeded output seconds.

### 3. How do I switch models when a new Seedance 3 model ID launches?
Set `BEATAPI_MODEL=<new-model-id>` (or pass the `model` parameter directly in your MCP server). Because BeatAPI normalizes `POST /v1/videos/tasks` and `GET /v1/tasks/{task_id}`, your integration keeps working without rewriting request or polling logic.

### 4. Does this support reference images, videos, audio, and watermark-free output?
Yes. Live `seedance-2.5` accepts up to **30 reference images**, **10 reference videos**, and **10 audio files** (@image1, @video1, @audio1) with resolutions up to **4K** and clean watermark-free MP4 output.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Can I inspect pricing and specs before adding a BeatAPI API key?
Yes. The MCP server starts cleanly with no API key configured (passing Glama and local MCP inspection), and the read-only `seedance3_pricing_and_specs` tool works offline without credentials.

## Testing

```bash
npm test
```

Runs strict TypeScript compilation (`tsc`) plus an end-to-end stdio JSON-RPC integration test (`initialize`, `tools/list`, and zero-key `seedance3_pricing_and_specs`).

## Related BeatAPI Projects

- **Using Seedance 2.5 in Claude (MCP Guide):** [beatapi.io/blog/how-to-use-seedance-2-5-in-claude](https://beatapi.io/blog/how-to-use-seedance-2-5-in-claude)
- **Seedance 2.5 n8n Video Automation Tutorial:** [beatapi.io/blog/seedance-2-5-n8n-video-automation](https://beatapi.io/blog/seedance-2-5-n8n-video-automation)
- **Seedance 2.5 API Pricing & Guide:** [beatapi.io/blog/seedance-2-5-api-pricing](https://beatapi.io/blog/seedance-2-5-api-pricing) · [beatapi.io/blog/seedance-2-5-guide](https://beatapi.io/blog/seedance-2-5-guide)
- **Live BeatAPI Model Page & Playground:** [beatapi.io/seedance-2.5-api](https://beatapi.io/seedance-2.5-api)
- **Seedance 2.5 Flash API:** [beatapi.io/seedance-2.5-flash-api](https://beatapi.io/seedance-2.5-flash-api)
- **BeatAPI Model Directory:** [beatapi.io/models](https://beatapi.io/models)
- **BeatAPI/awesome-seedance-3-prompts:** [github.com/BeatAPI/awesome-seedance-3-prompts](https://github.com/BeatAPI/awesome-seedance-3-prompts)
- **ComfyUI Custom Nodes:** [BeatAPI/seedance-3-comfyui](https://github.com/BeatAPI/seedance-3-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-seedance-3](https://github.com/BeatAPI/n8n-nodes-seedance-3)
- **Python / Node.js / cURL Starter Kit:** [BeatAPI/seedance-3-api](https://github.com/BeatAPI/seedance-3-api)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
