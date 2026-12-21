# Changelog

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
