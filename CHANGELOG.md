# Changelog

## 10.12.2 — 2027-01-02

### Fixed
- The inline **Copy** button (which includes the message's saved thinking in
  `<think>…</think>` since 10.12.0) only found it when the "Saved Thinking"
  drawer was actually rendered in the message row. Copy now falls back to a
  direct Think Vault lookup at click time — same matching (message id, then
  normalized text) — so the reasoning is copied even when the drawer wasn't
  injected (vault loaded late, no match at render time).

## 10.12.1 — 2027-01-02

### Fixed
- **Broken mid-stream retries manufactured "No response from bot (pgshag2)"
  errors.** The transport retry re-sent the request from scratch even when the
  stream had already started delivering bytes — the site then held a partial
  SSE stream with a second one concatenated behind it, which JanitorAI parses
  as a truncated reply and reports as pgshag2. Retries now only happen before
  the first byte was pushed; mid-stream failures surface as a real stream
  error (with the transport reason in the console) instead of silent garbage.
  Free shared pools (e.g. Composite's free GLM route, ~80 req/day across all
  users) flap connections often enough that this hit regularly.
- Stream timeout raised 120s → 180s and pre-first-byte transport retries
  1 → 2: free-tier queues can take a while before the first byte, and a
  timeout mid-queue also presented to the user as "no response".

### Notes
- "pgshag2" is JanitorAI's generic no-response code, not a Lucidity error:
  the captured HAR shows Janitor's server-side prompt assembly succeeded and
  `z-ai/glm-5.3:free` is a valid Composite model. When pgshag2 still appears
  after this fix, the Composite free route itself is failing upstream — try
  `z-ai/glm-5.3-flash:free` (faster pool) or another :free model, and check
  the daily earned-request limit. Turning off "Thinking"/"Reasoning" in
  generation settings also reduces time-to-first-byte on free pools.

## 10.12.0 — 2027-01-01

### Fixed
- **Export status under-reported.** The export tab showed "1 msgs captured"
  even though exports themselves re-synced correctly: the captured payload
  can be a stub (greeting only) after a page load, and nothing refreshed it
  until an export ran. Now a full-history sync starts in the background on
  every chat page load, and opening the export tab triggers a sync + status
  refresh when the captured payload looks partial.
- **Pressing "API" hid the dialog/top bar.** The Plus-modal heuristic matched
  any dialog containing an "Upgrade" button — the site's own API settings
  dialog gains one when a message quota runs low, so the ad-blocker dismissed
  it on open. Functional dialogs (API settings, memory, anything with API
  markers) are now exempt; the text-only fallback also requires Janitor+
  branding before it acts.
- **Copy missed the reasoning.** The inline Copy button only grabbed the
  message body — the "Saved Thinking" drawer above it was skipped. Copy now
  includes it, wrapped in `<think>…</think>` before the message text (Clean
  keeps stripping it, as designed).
- **Copy/Clean bars snapped to the top of the chat and died after Edit.**
  Pressing Edit on a message let React detach the row a bar was anchored to,
  stranding it in the chat container while the scan guard kept new bars from
  being built. Orphaned bars are now removed on every scan, and both buttons
  resolve their message row (and its body) at click time instead of closing
  over a stale element.
- The Copy/Clean "Copied ✓" feedback always landed on the last message's
  buttons (shared `var` across the build loop) — now uses `ev.currentTarget`.
- The Auto-Summary per-chat/per-character override selector called a
  nonexistent `renderPanel()` — the helper now exists and re-renders the open
  panel in place.

### Changed
- `window.__JANAI_PLUS__.isPlusModal` exposed for debugging; harness test
  covers the functional-dialog exemption (25 tests).

## 10.11.2 — 2026-12-31

### Changed
- **Custom proxy hosts no longer require header edits.** The script now
  declares `@connect *`, so hosts added via "Add custom proxy host…" (or the
  API-tab field) work immediately and survive script updates — no more
  editing the userscript header and losing the change on the next update.
  The explicit per-provider `@connect` grants stay in the header for stricter
  managers. Safety model is unchanged: the bypass only routes requests to
  hosts whitelisted in the script (presets + your custom list), everything
  else JanitorAI does passes through untouched.
- The API-tab note, the "add host" toast and transport-failure error messages
  no longer instruct editing the header — a blocked domain now points at the
  userscript manager's own permission dialog/settings (Greasemonkey 4 keeps
  its separate cross-origin whitelist).

## 10.11.1 — 2026-12-31

### Removed
- The API tab's **"Show logo"** button (it just opened the mascot SVG in a
  blank tab — nothing useful). The Jan mascot lives on in the panel header,
  the FAB and the `@icon`.

## 10.11.0 — 2026-12-31

### Added
- **Anthropic (Claude) preset with full protocol translation.** Anthropic's
  Messages API doesn't speak the OpenAI chat format JanitorAI's proxy mode
  sends, so requests to `api.anthropic.com` are now adapted both ways:
  - URL rewritten to `/v1/messages` (whatever `/v1/...` path is configured);
  - `Authorization: Bearer …` mapped to `x-api-key`, `anthropic-version:
    2023-06-01` added (an existing value is kept);
  - OpenAI body → Anthropic body: system/developer messages fold into the
    `system` parameter, consecutive same-role turns merge (Anthropic requires
    strict user/assistant alternation and a user-first history), `max_tokens`
    enforced (Anthropic requires it; defaults 8192, clamped to 128000),
    `stop` → `stop_sequences`, temperature/top_p passthrough, unknown OpenAI
    fields dropped;
  - responses translated back: Anthropic JSON → OpenAI completion (usage
    mapped from input/output tokens) and Anthropic SSE → OpenAI SSE chunks
    (`text_delta` → `delta.content`), with `end_turn`/`max_tokens` mapped to
    OpenAI `finish_reason`s; error bodies pass through readable;
  - translation runs per transport attempt after key rotation, so the key
    pool works for `x-api-key` too; `thinking_delta` events surface as
    `delta.reasoning_content`, which the Think Vault captures.
- Works on both transports (fetch streaming and XHR) and on both streaming
  and non-streaming requests. Paste `https://api.anthropic.com/v1/chat/completions`
  and an `sk-ant-…` key into JanitorAI's proxy config and it just works.
- Explicit `@connect api.anthropic.com` grant.

### Changed
- Preset catalog is now 29 hosts; `@description` updated (still ≤ 500 chars
  for Greasy Fork).
- Test harness: three new end-to-end tests assert the request rewrite (URL,
  auth header, body shape) and both response translations — streaming SSE and
  non-streaming JSON — on fetch and XHR paths (24 tests).

## 10.10.0 — 2026-12-31

### Added
- **Proxy preset catalog (28 hosts).** The whitelist grew from 8 to 28 hosts,
  grounded in public guides/docs (Dec 2026): Composite by Lucidity
  (`composite.lucidity.sh`), Chutes (`llm.chutes.ai`), VoidAI (`api.voidai.app`),
  TokenReply (`api.tokenreply.com`), Nebula Block (`inference.nebulablock.com`),
  MegaNova AI (`api.meganova.ai`, `inference.meganova.ai`), Zukijourney
  (`api.zukijourney.com`), AIHubMix (`aihubmix.com`), DeepSeek (`api.deepseek.com`),
  Cerebras (`api.cerebras.ai`), Groq (`api.groq.com`), Mistral (`api.mistral.ai`),
  Together AI (`api.together.xyz`), xAI (`api.x.ai`), Moonshot/Kimi
  (`api.moonshot.ai`, `api.moonshot.cn`), Venice AI (`api.venice.ai`), Alibaba
  Qwen DashScope (`dashscope.aliyuncs.com`), OpenAI (`api.openai.com`) — plus
  the eight core built-ins (OpenRouter, Gemini, Literouter, z.ai, NanoGPT,
  Agnes AI, NVIDIA NIM, Ollama), now shown in the API tab too.
- **Every preset is toggleable** in the API tab (`cfg.disabledPresets`), so only
  hosts you actually use get routed through the bypass.
- **Userscript menu commands:** "Add custom proxy host…" and "Remove custom
  proxy host…" (validates hostnames, strips `https://` and paths, persists to
  `customHosts`), plus "Proxy presets & API settings" which opens the panel's
  API tab directly. Self-hosted proxies — e.g. GeminiForJanitors on Render or
  Colab tunnels — go here.
- Explicit `@connect` grants for all new preset hosts (no per-domain prompts);
  the previously missing `api.literouter.com` grant is now explicit too.

### Changed
- The eight core hosts moved from an internal constant into the visible preset
  catalog (`PROXY_PRESETS`, also exposed as `window.__JANAI_PLUS__.proxyPresets`).
- Test harness covers the full preset whitelist end to end: every preset host
  is asserted to route through the GM shim and unknown hosts to stay native
  (21 tests).

## 10.9.0 — 2026-12-31

### Deprecated
- **Auto-Summary is deprecated** now that JanitorAI ships its own **Automatic
  Memory** recap (chat Settings → Memory: "Update the recap every N messages").
  It is force-disabled once on update (flag `jai_sum_dep`), off by default for
  new installs, and kept behind the Tools-tab switch for anyone who still
  prefers the old Chat Memory flow. The panel shows a deprecation notice.

### Fixed
- **Think Vault: thinking is saved reliably now.** The `_localThinkingContent`
  capture lived only in the fetch wrapper, so save-message POSTs made through
  axios/XHR (`POST /hampter/chats/{id}/messages`) were silently skipped —
  whole chats could end up without thinking bubbles. The XHR shim now runs the
  same capture (plus chat-payload ingest) as fetch.
- **Think Vault: no more wrong-chat writes.** Reasoning extraction used the
  chat id from the URL at *response* time; switching chats mid-generation
  attributed thinking to the wrong chat or dropped it. The chat id is now
  snapshotted at request time on both the fetch and XHR paths.
- **Chat export: no more single-message exports.** Opening an existing chat or
  landing in a new one via SPA navigation could leave only a stub payload (e.g.
  the greeting) in memory, and the old DOM bridge compared raw strings — it
  failed whenever the greeting wasn't rendered in the virtualized list or the
  DOM markdown differed from the API text. Now:
  - switching chats drops the stale payload immediately and re-syncs the full
    history (`GET /hampter/chats/{id}`) in the background;
  - exports re-sync on demand when the captured payload looks partial;
  - history pages (`GET /chats/{id}/messages?page=N`) and saved-message
    responses (`POST .../messages`) merge into the log, deduped by message id;
  - the DOM bridge matches by message id (fiber ids share the API id space)
    with a normalized-text fallback.

### Changed
- The debug handle (`window.__JANAI_PLUS__`) is created at script start (not
  after boot) and now also exposes `chatLog` and `refreshChatLog` for
  troubleshooting.
- Test harness: runs against the v10 suite (DOM/location stubs) and covers the
  XHR thinking capture, payload ingest, history-page merges and the
  deprecation migration (19 tests).

## 10.8.3 — 2026-12-26

### Fixed
- `@description` shortened to 489 characters — Greasy Fork caps the script
  description at 500, which blocked relinking the listing to the canonical
  `janai-plus.user.js` after the repository rename.
- Header URLs (`@updateURL`, `@downloadURL`, `@homepageURL`, `@supportURL`)
  now point at the renamed `AmenTheRock/JanAI` repository.

## 10.8.2 — 2026-12-26

### Changed
- Version bump, no feature changes: Greasy Fork only pulls a listing forward
  when the version number rises above what it already serves.
- The legacy `janitorai-cors-csp-bypass.user.js` now mirrors
  `janai-plus.user.js` at the same version, so installs and the Greasy Fork
  listing that still track the old file name receive the v10 line.

## 10.8.1 — 2026-12-26

### Fixed
- The mascot's name is Jan. The logo's `aria-label`, the `@icon` data URI,
  `assets/mascot.svg` and the README all say Jan now (v10.8.0 shipped a
  placeholder name in the logo metadata).

## 10.8.0 — 2026-12-26 (JanAI+: the utility-belt upgrade)

The CORS/CSP bypass grew into the complete JanitorAI power suite, and the
script renamed to **JanAI+** (`janai-plus.user.js`). The bypass stays the
core; everything below is layered on top of it.

### Added
- **Providers:** z.ai, NanoGPT and Agnes AI join OpenRouter, Literouter,
  Gemini, NVIDIA NIM and Ollama on the reroute list; custom proxy hosts can
  be added from the API tab.
- **API key pool** with auto-swap on HTTP 429/401/402 (rotate through
  backup Bearer keys instead of hitting a quota wall).
- **React hydration guard & fiber bridge** so tools wait for the app to be
  ready and can drive real UI actions.
- **Auto-Summary** — automates the native Chat Memory prompt after you send,
  with per-chat and per-character overrides.
- **Bounded Auto-Retry** with exponential backoff (delay and attempt caps in
  the panel) and **F1 conditional reroll** for replies under a character floor.
- **Message recovery** (last 25 user + 25 bot messages, IndexedDB) and
  **auto-save drafts** for unsent text.
- **Think Vault** — preserves and restores `<think>` / reasoning blocks the
  site discards on reload.
- **Message cleaner** — strip XML, prompt leaks, `*---*` separators; four
  export styles (classic, bold narrative, bold dialogue, plain) plus an
  inline copy/clean bar under each message.
- **Lorebook injector** — SillyTavern World Info with character budget, scan
  depth, recursion passes and injection position; prompt linter and Prompt
  Inspector (Alt+I).
- **Character Card V2 export** — `.png` with embedded JSON (pure-JS tEXt +
  CRC32), `.json`, readable `.txt`; Character Viewer with token breakdown and
  hidden-definition recovery via `/generateAlpha`.
- **Chat export** — Markdown, JSON, SillyTavern `.jsonl`, TXT.
- **Per-chat Notes (Alt+N) and NPC cards**, stored in IndexedDB.
- **Site fixes:** ad/promo blocker, wide chat (1400px), OLED pure black,
  thin scrollbar, hide continue row / AI disclaimer / description media, real
  notification links (React fiber), tag blacklist (dim/hide), My Chats
  deleted/privated filter, mobile keyboard fix, FAB dims while typing.
- **Notification sounds** (Web Audio), token counter, empty send (`>`).
- **Tabbed settings panel** (chat / tools / lore / export / site / api) and a
  draggable mascot FAB (Alt+J). The logo is now the Jan mascot throughout.

### Changed
- Script renamed and rebranded to JanAI+; new file name `janai-plus.user.js`
  (the legacy `janitorai-cors-csp-bypass.user.js` remains in the repo for
  existing installs).

## 8.0.2 — 2026-12-22

### Changed
- Friendlier `@description` for the Greasy Fork listing; version bumped so the listing can sync it.
- README: Greasy Fork install option and badges, plainer prose, troubleshooting tag updated to v8.0.2.

## 8.0.1 — 2026-12-22

### Added
- Explicit `@updateURL` and `@downloadURL` pinned to the raw GitHub file, so installs made through redirects or non-raw links still auto-update from GitHub. (Greasy Fork strips these from its own installs; updates there are served by Greasy Fork.)

## 8.0.0 — 2026-12-21

First public release (continued from the private 7.x line).

### Added
- Streaming passthrough: SSE responses are forwarded chunk-by-chunk through a `ReadableStream`, preserving live token updates and the stop button.
- Real HTTP status passthrough — provider errors (401/429/500) surface as-is with readable error bodies.
- Automatic single retry on transient transport failures.
- `AbortSignal` support: cancelling the fetch or the stream aborts the underlying request.
- Body coercion: `URLSearchParams`, plain objects, `Blob`, `FormData` and `ArrayBuffer` bodies are converted appropriately before dispatch.
- Userscript menu: debug-logging toggle (persisted) and logo viewer.
- Embedded SVG logo (`@icon` data URI plus in-script constant, byte-identical).
- XHR shim: `statusText` and real `content-type` passthrough in `getAllResponseHeaders`.
- Explicit `@connect` grants for all whitelisted domains (no per-domain permission prompts).

### Fixed
- Cumulative response text is no longer re-enqueued on every progress event (previously duplicated stream output).
- The `data:[DONE]` marker without a space is now recognized (previously streams could hang until timeout).
- Error responses are no longer swallowed — bodies are readable on any status.
- The fetch shim is re-entrant safe and no longer forces `POST` as the default method.
- Late GM callbacks after abort/finish are suppressed.
- `window.fetch` interception no longer wraps non-target calls in an extra promise.

### Removed
- The private Moon worker proxy is no longer whitelisted.

### Compatibility
- Requires Tampermonkey or Violentmonkey on janitorai.com. `GM.xmlHttpRequest` (GM4) is supported.
