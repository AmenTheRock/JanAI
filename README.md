<div align="center">
  <img src="assets/mascot.svg" width="128" alt="JanAI+ Jan mascot" />
</div>

# JanAI+

[![Greasy Fork](https://img.shields.io/greasyfork/v/612265)](https://greasyfork.org/en/scripts/612265-janai)
[![Installs](https://img.shields.io/greasyfork/dt/612265)](https://greasyfork.org/en/scripts/612265-janai)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

The JanitorAI power suite. It started life as a CORS/CSP bypass for custom
AI-provider connections and grew into a full belt of tools for chatting,
writing, exporting and making the site behave. One script, one settings
panel, everything optional and local.

## What's inside

**Connections (the original bypass, still the core).** When JanitorAI talks
directly to an AI provider, the browser normally rejects the request because
the provider doesn't send the cross-origin permissions the site's Content
Security Policy expects. JanAI+ reroutes exactly those requests through your
userscript manager, which is exempt from both CORS and CSP. Streaming still
arrives token by token, the stop button works, and real error statuses
(401/429/500) reach the page with their bodies readable. JanitorAI's own
traffic, Cloudflare checks, analytics and payments are untouched.

| Provider | Endpoint |
| --- | --- |
| OpenRouter | `openrouter.ai` |
| Google Gemini | `generativelanguage.googleapis.com` |
| Literouter | `literouter.com`, `api.literouter.com` |
| Z.ai (GLM) | `api.z.ai` |
| NanoGPT | `api.nano-gpt.com` |
| Agnes AI | `apihub.agnes-ai.com` |
| NVIDIA NIM | `integrate.api.nvidia.com` |
| Ollama | `ollama.com` |
| Composite (Lucidity) | `composite.lucidity.sh` |
| Chutes | `llm.chutes.ai` |
| VoidAI | `api.voidai.app` |
| TokenReply | `api.tokenreply.com` |
| Nebula Block | `inference.nebulablock.com` |
| MegaNova AI | `api.meganova.ai`, `inference.meganova.ai` |
| Zukijourney | `api.zukijourney.com` |
| AIHubMix | `aihubmix.com` |
| DeepSeek | `api.deepseek.com` |
| **Anthropic (Claude)** | `api.anthropic.com` — JanAI+ auto-translates OpenAI ↔ Anthropic format |
| Cerebras | `api.cerebras.ai` |
| Groq | `api.groq.com` |
| Mistral | `api.mistral.ai` |
| Together AI | `api.together.xyz` |
| xAI (Grok) | `api.x.ai` |
| Moonshot (Kimi) | `api.moonshot.ai`, `api.moonshot.cn` |
| Venice AI | `api.venice.ai` |
| Alibaba Qwen | `dashscope.aliyuncs.com` |
| OpenAI | `api.openai.com` |

All 29 hosts ship as **presets you can toggle individually** in the API tab —
the community routers and direct providers above were verified against public
setup guides (December 2026). Self-hosted proxies (e.g. GeminiForJanitors on
Render, Colab tunnels, a local LLM server) don't have fixed domains, so add
them via the userscript menu ("Add custom proxy host…" / "Remove custom proxy
host…") or the custom-hosts field; the script validates the hostname and
strips `https://` automatically. **No header edits needed** — the script
declares `@connect *` up front, so custom hosts work across updates without
touching the file; your userscript manager may still ask once to allow a
brand-new domain. The bypass only ever routes requests to hosts whitelisted
in the script (presets + your custom list) — everything else JanitorAI does
stays untouched. An optional key pool rotates Bearer keys automatically on
429/401/402: paste backups into the API tab and quota walls stop interrupting
a session.

**Claude without a middleman.** Anthropic's Messages API doesn't speak the
OpenAI format JanitorAI sends — different endpoint, auth header, body and
streaming shapes. Paste `https://api.anthropic.com/v1/chat/completions` and
your `sk-ant-…` key into JanitorAI's proxy config anyway: JanAI+ detects the
host, rewrites the request to `/v1/messages` with `x-api-key` +
`anthropic-version`, folds system prompts into the `system` parameter, merges
turns into the alternating shape Anthropic requires, and translates both the
streaming deltas and the final response back to OpenAI format. Streaming, the
stop button, key-pool rotation (your pool keys become `x-api-key`s) and the
Think Vault all work — JanitorAI just sees a well-behaved OpenAI endpoint.

**Reliability.** A React hydration guard and fiber bridge keep the tools from
firing before the app is ready. Auto-retry backs off exponentially on API
errors (bounded, cancellable, with a delay and attempt cap you set). F1
conditionally rerolls replies that come back under a character floor you set.
Recovery keeps the last 25 user and 25 bot messages of every chat in IndexedDB,
drafts restore unsent text after a reload, and the Think Vault preserves
`<think>` reasoning blocks the site would otherwise discard on refresh —
captured from both streaming providers and JanitorAI's own save requests
(axios/XHR and fetch alike), matched to the right chat even if you switch
away mid-generation.

**Writing tools.** Auto-Summary is **deprecated**: JanitorAI now ships its own
**Automatic Memory** recap (chat Settings → Memory), so JanAI+ Auto-Summary is
off by default and only kept for the legacy Chat Memory flow — re-enable it in
the Tools tab if you prefer it. The message cleaner strips XML tags, prompt
leaks, `*---*` separators and `<system>` blocks on export or on demand, with
four styles (classic, bold narrative, bold dialogue, plain). Every message gets
an inline copy/clean bar — Copy includes the message's saved thinking wrapped
in `<think>` tags, Clean strips it — the composer counts tokens, and empty
send turns `>` into a blank user turn.

**Lorebooks.** SillyTavern World Info JSON files inject into the prompt when
their keys match the recent conversation, with a character budget, scan
depth, recursion passes and injection position (system prompt or before the
last message) you control. A prompt linter flags obvious formatting problems,
and the Prompt Inspector (Alt+I) shows exactly what gets sent.

**Export.** Character Cards export as V2 `.png` (JSON embedded in a tEXt
chunk, CRC32 computed in pure JS with no server and no library), V2 `.json`,
or a readable `.txt`. The Character Viewer shows real line breaks, the avatar,
tags, stats, a token breakdown, and recovers hidden definitions through
`/generateAlpha` when the proxy is enabled. Chats export as Markdown, JSON,
SillyTavern `.jsonl`, or plain text. Exports stay correct across SPA
navigation: switching chats re-syncs the full history in the background, and
newly saved messages are merged as they happen, so you no longer need a page
refresh before exporting a chat you just opened.

**Site & interface.** Ad and upsell blocker, wide chat column (up to 1400px),
OLED pure-black mode, thin purple scrollbar, hide the continue row, the AI
disclaimer, or media in bot bios. Notification links open for real (through
React's fiber, not the broken redirect), a tag blacklist dims or hides bots
you're not interested in, and the My Chats page gets a deleted/privated
filter. The floating button is draggable, dims while you type, and lifts
itself above the virtual keyboard on mobile. Notification sounds chime on
finish or error.

Per-chat scratchpad Notes (Alt+N) and NPC cards live in IndexedDB, so they
survive reloads.

## Installation

You need a userscript manager first: [Tampermonkey](https://www.tampermonkey.net/)
(recommended), [Violentmonkey](https://violentmonkey.github.io/), or Greasemonkey 4+.

- **GitHub** (always current):
  open [janai-plus.user.js](https://raw.githubusercontent.com/AmenTheRock/JanAI/main/janai-plus.user.js)
  and your manager offers the install. The script declares its raw GitHub
  location, so installs check for updates automatically.
- **Greasy Fork**: the
  [listing](https://greasyfork.org/en/scripts/612265-janai)
  syncs from this repo and can briefly lag a version behind while its check
  runs; GitHub is always current.

After installing, hard-reload JanitorAI (Ctrl+Shift+R). A small Jan button
appears in the corner; the panel opens with Alt+J or a click.

## The panel

Six tabs, everything remembered between visits:

| Tab | What lives there |
| --- | --- |
| **chat** | Auto-retry, recovery, drafts, notification sounds, token counter, inline copy/clean, F1 reroll |
| **tools** | Auto-Summary (deprecated, off by default) and its overrides, message cleaner style, Think Vault |
| **lore** | World Info options, scan depth, budget, recursion, injection position |
| **export** | Character Card V2 exports, Character Viewer, chat exports |
| **site** | Ad blocker, wide/OLED/scrollbar, hides, tag blacklist, mobile fixes |
| **api** | Proxy presets (29 toggleable hosts incl. Claude), key pool, custom proxy hosts, debug logging |

The userscript menu (Tampermonkey icon on janitorai.com) mirrors the quick
actions: open the panel (Alt+J), add or remove a custom proxy host, open the
proxy presets & API settings, summarize now (Alt+S), notes (Alt+N), NPC
cards, lorebooks, prompt inspector (Alt+I), think vault (Alt+T), export card
PNG or chat JSONL, and reset the FAB position.

## Troubleshooting

Open the console (F12) and look for lines starting with `[JanAI+]`.

| Symptom | Likely cause and fix |
| --- | --- |
| `A network error occurred...`, console shows a transport failure with an empty payload | The userscript manager blocked the domain. Allow it once when the manager asks, or check its per-script network permissions (Greasemonkey 4 keeps its own cross-origin whitelist — add the host there). |
| Provider error in the chat UI (401, 429, invalid key, model not found) | That's the provider's real response passing through. Fix the key, model or quota in JanitorAI's connection settings, or let the key pool rotate. |
| Nothing in the console at all | The script isn't running. Check it's enabled for `janitorai.com` and the page was reloaded after install. |
| Site features (login, Cloudflare, payments) breaking | Should not happen; they're explicitly excluded. If it does, open an issue. |

## Privacy

The script runs entirely in your browser. It collects nothing and sends
nothing to anyone: your keys and tokens travel only from your browser to the
providers you configured. The source is readable end to end: no
minification, no obfuscation, no external code.

## Disclaimer

This script changes how your own browser talks to third-party APIs on your
own account. It does not attack, scrape or bypass JanitorAI's authentication.
You are responsible for complying with JanitorAI's terms of service and your
provider's usage rules.

## License

[MIT](LICENSE) © AmenTheRock
