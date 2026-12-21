<p align="center">
  <img src="assets/logo.svg" width="128" alt="JanitorAI CORS and CSP Bypass logo">
</p>

# JanitorAI CORS & CSP Bypass

A userscript that lets custom AI provider connections work inside [janitorai.com](https://janitorai.com) without being blocked by the browser's CORS or CSP rules.

When JanitorAI talks directly to an AI provider (Literouter, OpenRouter, NVIDIA, Gemini, Ollama), the browser normally rejects the request because the provider does not send the cross-origin permissions that JanitorAI's Content Security Policy expects. This script reroutes exactly those requests through your userscript manager's privileged HTTP client, which is exempt from both CORS and CSP — while streaming responses token-by-token exactly like a native connection.

Everything else — JanitorAI's own API calls, Cloudflare checks, analytics, payments — is left completely untouched.

## Features

- **CORS bypass** for the whitelisted AI endpoints below
- **CSP bypass** — requests leave the page through the userscript manager, so JanitorAI's Content Security Policy never applies to them
- **Streaming preserved** — server-sent events are forwarded chunk-by-chunk, not buffered; the stop button works
- **Real error statuses** — 401/429/500 from the provider reach the page as-is, with the error body readable
- **Automatic retry** — one retry on transient transport failures
- **Debug logging** — toggle it from the userscript menu; the setting is remembered
- **Zero configuration** — install it and it works

## Supported endpoints

| Provider | Endpoint |
| --- | --- |
| Literouter | `api.literouter.com` |
| OpenRouter | `openrouter.ai` |
| NVIDIA NIM | `integrate.api.nvidia.com` |
| Google Gemini | `generativelanguage.googleapis.com` |
| Ollama | `ollama.com` |

Any other domain — including janitorai.com itself — is ignored by this script.

## Installation

1. Install a userscript manager:
   - [Tampermonkey](https://www.tampermonkey.net/) (Chrome, Edge, Firefox, Safari) — recommended
   - [Violentmonkey](https://violentmonkey.github.io/) (Chrome, Firefox)
2. Open the install link: **[janitorai-cors-csp-bypass.user.js](https://github.com/AmenTheRock/janitorai-cors-csp-bypass/raw/main/janitorai-cors-csp-bypass.user.js)**
3. Confirm the install prompt your userscript manager shows.
4. Hard-reload JanitorAI (Ctrl+Shift+R).

To update later, open the same link again — the manager offers an upgrade to the newer version.

## Using it

There is nothing to configure. The userscript menu (Tampermonkey icon while on janitorai.com) offers:

- **Toggle debug logging** — writes detailed request/response logs to the browser console (F12). The setting is remembered between sessions.
- **Show script logo** — opens the SVG logo.

## Troubleshooting

Open the browser console (F12) and look for lines starting with `[CORS/CSP Bypass v8.0.0]`.

| Symptom | Likely cause and fix |
| --- | --- |
| `A network error occurred...` in chat, console shows a transport failure with an empty payload | The userscript manager blocked the domain. Reinstall the script so the `@connect` grants are picked up, and allow the domain when asked. |
| Provider error in the chat UI (401, 429, invalid key, model not found) | That is the provider's real response passing through — fix the key, model or quota in JanitorAI's connection settings. |
| Nothing in the console at all | The script is not running. Check that it is enabled for `janitorai.com` and that the page was reloaded after install. |
| Site features (login, Cloudflare check, payments) breaking | Should not happen — those are explicitly excluded. If it does, please open an issue. |

## Adding an endpoint (advanced)

To route another provider, edit the script and add the domain in two places: the `@connect` block in the header and the whitelist inside `isTargetUrl`. Keep the entry as narrow as possible (a single domain, not a wildcard). After editing, reload the page.

## Privacy

- The script runs entirely in your browser. It collects nothing and sends nothing to anyone.
- Your API keys and tokens go only from your browser to the provider you configured in JanitorAI.
- All source is readable — no minification, no obfuscation, no external code.

## Disclaimer

This script changes how your own browser talks to third-party APIs on your own account. It does not attack, scrape or bypass JanitorAI's authentication. You are responsible for complying with JanitorAI's terms of service and your provider's usage rules.

## License

[MIT](LICENSE) © AmenTheRock
