# Maintainers

This document is for people who maintain or contribute to the script. If you just want to install and use it, read the [README](README.md).

## Repository layout

| Path | Purpose |
| --- | --- |
| `janitorai-cors-csp-bypass.user.js` | The entire userscript (single file, no build step) |
| `assets/logo.svg` | Project logo, referenced by the README and embedded in the script (`@icon` data URI + `LOGO_SVG` constant — they must stay identical) |
| `tests/test-harness.js` | Node test harness simulating the page environment and `GM_xmlhttpRequest` |
| `CHANGELOG.md` | Version history |

## Architecture

The script replaces `window.fetch` and `window.XMLHttpRequest` on `janitorai.com` at `document-start`.

1. **Routing** — `isTargetUrl()` decides. The absolute blacklist runs first (janitorai.com, Cloudflare, analytics, Stripe, relative URLs), then the provider whitelist. Everything unmatched stays native.
2. **Fetch shim** — whitelisted requests are re-issued through `GM_xmlhttpRequest`. The response is surfaced as a `Response` wrapping a `ReadableStream`; GM's `onprogress` delivers cumulative text, and the shim must enqueue only the delta (`text.slice(lastSent)`).
3. **XHR shim** — a `Proxy` around a native XHR. For whitelisted URLs it mocks `status`, `statusText`, `readyState`, `responseText`, `response` and `getAllResponseHeaders`, and shapes non-JSON bodies into an OpenAI-style JSON envelope (`ensureOpenAIJson`).
4. **Finalization** — the DONE marker (`data: [DONE]` and `data:[DONE]`) closes a stream early; `finalize` always flushes the remaining tail — including on 4xx/5xx — so error bodies stay readable, and real HTTP statuses pass through.

### Invariants (do not break these)

- The blacklist runs **before** the whitelist. JanitorAI's own traffic must never be intercepted.
- Streams receive **deltas only**. Re-enqueueing cumulative text duplicates the model output.
- Error bodies must be readable on any status; never gate the final flush on 2xx.
- Both DONE-marker spellings must be recognized.
- Abort paths must suppress late GM callbacks (shared `completed` flag in the XHR shim, `settled` flag in the fetch shim).

## Adding an endpoint

1. Add the domain to `@connect` in the header (explicit grants avoid Tampermonkey's per-domain permission prompt).
2. Add it to the whitelist in `isTargetUrl`.
3. Add a routing test in `tests/test-harness.js`.
4. Bump the version and update the README table.

Use the narrowest match that works (a domain, not a TLD wildcard).

## Testing

```bash
node tests/test-harness.js                  # tests the script in the repo root
node tests/test-harness.js <other.user.js>  # tests any copy
```

The harness mocks `window`, native XHR/fetch, `Headers`, `Response`, `ReadableStream` and a scriptable `GM_xmlhttpRequest` (progressive SSE streams, error/timeout plans, retry sequences). The 14 tests cover streaming delta correctness, routing (whitelist, blacklist, removed hosts), error-status passthrough, retries, aborts, body coercion and the XHR envelope.

Run the harness before every push. New behaviour needs a test.

## Release checklist

1. Bump `@version` and the `TAG` log prefix in the script (keep them in sync).
2. Update `CHANGELOG.md`.
3. `node tests/test-harness.js` — all green.
4. Push to `main`.
5. Publish or update on Greasyfork (paste the full script; Greasyfork hosts the code and handles updates itself).
6. Optionally tag the commit (`v8.0.0`) and add release notes.

## Code style

- Plain ES5-compatible JavaScript in one IIFE — no build step, no transpilation, nothing minified (Greasyfork rejects unreadable code).
- `var`, quoted strings and defensive `try/catch` around every GM/page boundary are intentional: the script must survive hostile page environments and older managers.
- GM4 `GM.xmlHttpRequest` is supported through the `GM_REQ` fallback.
- Keep the file self-contained: no external requires, no remote code loading.

## Security policy

- Never commit tokens, API keys or session JWTs — not in code, not in issues, not in test fixtures. Rotate any credential that has touched a public surface.
- Report vulnerabilities privately via a GitHub issue marked `security` (do not post exploit details publicly).
- The script must remain free of telemetry, remote code loading and data collection — changes that add any of these will be rejected.

## Compatibility targets

- Tampermonkey (Chrome/Edge/Firefox) and Violentmonkey, on `janitorai.com` and its subdomains.
- Current Chrome, Edge and Firefox. `@noframes` keeps the script out of iframes (OAuth popups, embeds).
