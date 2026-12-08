# Seedance 3 API MCP Server (by BeatAPI)

[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/seedance-2.5-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **Watchlist Notice:** ByteDance has not published a public Seedance 3.0 API yet. This repository does not fabricate Seedance 3 specs or pricing: it ships production-tested integrations targeting BeatAPI’s live **Seedance 2.5** (`seedance-2.5`) and **Seedance 2.5 Flash** (`seedance-2.5-flash`) endpoints today, with a configurable `BEATAPI_MODEL` override ready for Day-0 switching when Seedance 3 launches.

Connect Claude Desktop, Claude Code, Cursor, Windsurf, Cline, or any Model Context Protocol (MCP) client directly to **BeatAPI's Seedance 3 workflow** (`POST /v1/videos/tasks`, default live model `seedance-2.5`).

- **Live Model Page & Playground:** [beatapi.io/seedance-2.5-api](https://beatapi.io/seedance-2.5-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get an API Key:** [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys)

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `480p (seedance-2.5)` | **$0.0968** / second | $0.7745 per 8s clip (no video ref) |
| `720p (seedance-2.5)` | **$0.1954** / second | $1.5633 per 8s clip (no video ref) |
| `480p (seedance-2.5-flash)` | **$0.0597** / second | $0.4777 per 8s clip (fast tier) |
| `720p (seedance-2.5-flash)` | **$0.1284** / second | $1.0273 per 8s clip (fast tier) |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one API key across every video, image, and audio model.

## Quick Start

### Claude Desktop / Cursor / Windsurf (`mcp.json`)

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

### Claude Code

```bash
claude mcp add seedance-3 -e BEATAPI_API_KEY=sk-your-beatapi-key -- npx -y github:BeatAPI/seedance-3-mcp
```

### Local & Docker

```bash
git clone https://github.com/BeatAPI/seedance-3-mcp.git
cd seedance-3-mcp
npm install && npm test
BEATAPI_API_KEY=sk-your-key npm start       # stdio (default)
BEATAPI_API_KEY=sk-your-key npm run start:http  # Streamable HTTP at :8000/mcp
```

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys). `seedance3_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `seedance-2.5` | Override target model slug at runtime for instant Day-0 upgrades (supported live models: `seedance-2.5`, `seedance-2.5-flash`, `seedance-2`, `seedance-2-fast`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) for Streamable HTTP MCP. |

## Related BeatAPI Projects

- **Live BeatAPI Model Page:** [beatapi.io/seedance-2.5-api](https://beatapi.io/seedance-2.5-api)
- **Seedance 2.5 Flash API:** [beatapi.io/seedance-2.5-flash-api](https://beatapi.io/seedance-2.5-flash-api)
- **BeatAPI Model Directory:** [beatapi.io/models](https://beatapi.io/models)
- **BeatAPI/awesome-seedance-3-prompts:** [github.com/BeatAPI/awesome-seedance-3-prompts](https://github.com/BeatAPI/awesome-seedance-3-prompts)
- **ComfyUI Custom Nodes:** [BeatAPI/seedance-3-comfyui](https://github.com/BeatAPI/seedance-3-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-seedance-3](https://github.com/BeatAPI/n8n-nodes-seedance-3)
- **Python / Node / cURL Starter Kit:** [BeatAPI/seedance-3-api](https://github.com/BeatAPI/seedance-3-api)
- **BeatAPI CLI & SDK:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
