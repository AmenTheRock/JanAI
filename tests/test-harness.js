/**
 * Test harness for the JanitorAI CORS & CSP Bypass userscript.
 * Simulates the page environment (window, native XHR, fetch, Headers,
 * Response, ReadableStream) and a scriptable GM_xmlhttpRequest mock,
 * then exercises the intercepted fetch/XHR paths end to end.
 *
 * Run:  node scripts/test_userscript.js <path-to-user.js>
 */
'use strict';

const fs = require('fs');
const path = require('path');

const SCRIPT_PATH = process.argv[2] || path.join(__dirname, '..', 'download', 'janitor-cors-fix-v7.11.user.js');

/* ---------------------------------------------------------------- mocks */

class MockProgressEvent {
  constructor(type) { this.type = type; }
}

class MockXHR {
  constructor() {
    this.readyState = 0;
    this.status = 0;
    this.statusText = '';
    this._listeners = {};
  }
  open(m, u) { this._opened = { m, u }; this.readyState = 1; }
  setRequestHeader(k, v) { this._headers = Object.assign({}, this._headers, { [k]: v }); }
  send() { this._sent = true; }
  abort() { this._aborted = true; }
  addEventListener(t, f) { (this._listeners[t] = this._listeners[t] || []).push(f); }
  dispatchEvent(ev) { (this._listeners[ev.type] || []).forEach(f => f(ev)); return true; }
}

/**
 * Scriptable GM mock. cfg.plan is a list of invocations; each invocation is a
 * list of steps:
 *   { type: 'progress', text }            -> onprogress(cumulative text)
 *   { type: 'load', status, headers, textExtra, statusText } -> onload
 *   { type: 'error' }                     -> onerror({})
 *   { type: 'timeout' }                   -> ontimeout({})
 * Each GM_xmlhttpRequest call consumes the NEXT invocation from the plan
 * (repeating the last one if exhausted). Records calls into cfg.calls.
 */
function makeGM(cfg) {
  cfg.calls = [];
  let invocation = 0;
  return function GM_MOCK(opts) {
    const idx = Math.min(invocation, cfg.plan.length - 1);
    const steps = cfg.plan[idx];
    invocation++;
    cfg.calls.push(opts);
    const handle = {
      aborted: false,
      abort() { this.aborted = true; },
    };
    setTimeout(() => {
      if (handle.aborted) return;
      let cum = '';
      for (const step of steps) {
        if (handle.aborted) return;
        if (step.type === 'progress') {
          cum += step.text;
          if (opts.onprogress) opts.onprogress({ responseText: cum, ...step.extra });
        } else if (step.type === 'load') {
          cum += (step.textExtra || '');
          if (opts.onload) opts.onload({
            status: step.status === undefined ? 200 : step.status,
            statusText: step.statusText || 'OK',
            responseHeaders: step.headers || 'content-type: text/event-stream\r\n',
            responseText: cum,
          });
          return;
        } else if (step.type === 'error') {
          if (opts.onerror) opts.onerror(step.payload || {});
          return;
        } else if (step.type === 'timeout') {
          if (opts.ontimeout) opts.ontimeout({});
          return;
        }
      }
    }, cfg.delay || 5);
    return handle;
  };
}

function makeEnv(gmCfg) {
  const nativeFetchCalls = [];
  const nativeFetch = function (input, init) {
    nativeFetchCalls.push({ input, init });
    return Promise.resolve(gmCfg.nativeResponse || new Response('native'));
  };
  const win = {
    XMLHttpRequest: MockXHR,
    fetch: nativeFetch,
    Headers: Headers,
    Response: Response,
    ReadableStream: ReadableStream,
    TextEncoder: TextEncoder,
    DOMException: DOMException,
    ProgressEvent: MockProgressEvent,
    URLSearchParams: URLSearchParams,
    btoa: (s) => Buffer.from(s, 'binary').toString('base64'),
    open: () => {},
    location: { pathname: '/chats/999', origin: 'https://janitorai.com', search: '', href: '' },
  };
  const noop = () => {};
  const elStub = () => ({
    style: {}, classList: { add: noop, remove: noop, contains: () => false },
    setAttribute: noop, appendChild: noop, removeChild: noop, remove: noop,
    addEventListener: noop, querySelector: () => null, querySelectorAll: () => [],
  });
  const documentStub = {
    readyState: 'loading',
    cookie: '',
    addEventListener: noop,
    removeEventListener: noop,
    querySelector: () => null,
    querySelectorAll: () => [],
    documentElement: { classList: { add: noop, remove: noop, contains: () => false } },
    body: elStub(),
    createElement: elStub,
    getElementById: () => null,
  };
  const saved = {
    GM_xmlhttpRequest: global.GM_xmlhttpRequest,
    unsafeWindow: global.unsafeWindow,
    GM: global.GM,
    GM_getValue: global.GM_getValue,
    GM_setValue: global.GM_setValue,
    GM_registerMenuCommand: global.GM_registerMenuCommand,
    document: global.document,
    location: global.location,
    navigator: global.navigator,
  };
  global.GM_xmlhttpRequest = makeGM(gmCfg);
  global.unsafeWindow = win;
  global.GM = undefined;
  global.GM_getValue = () => false;
  gmCfg.gmSetValues = [];
  global.GM_setValue = (k, v) => { gmCfg.gmSetValues.push([k, v]); };
  global.GM_registerMenuCommand = () => {};
  global.document = documentStub;
  global.location = win.location;
  try {
    Object.defineProperty(global, 'navigator', { value: { userAgent: 'janai-test' }, configurable: true, writable: true });
  } catch (e) { /* navigator is getter-only in some Node builds; script only touches it lazily */ }

  const src = fs.readFileSync(SCRIPT_PATH, 'utf8');
  // eslint-disable-next-line no-eval
  (0, eval)(src);

  return {
    win,
    nativeFetchCalls,
    cleanup() {
      global.GM_xmlhttpRequest = saved.GM_xmlhttpRequest;
      global.unsafeWindow = saved.unsafeWindow;
      global.GM = saved.GM;
      global.GM_getValue = saved.GM_getValue;
      global.GM_setValue = saved.GM_setValue;
      global.GM_registerMenuCommand = saved.GM_registerMenuCommand;
      // document/location/navigator stubs stay installed: late script timers
      // (e.g. syncTokenBadge) can fire after cleanup and only need the stubs.
    },
  };
}

/* ---------------------------------------------------------------- tests */

const SSE_A = 'data: {"choices":[{"delta":{"content":"He"}}]}\n\n';
const SSE_B = 'data: {"choices":[{"delta":{"content":"llo"}}]}\n\n';
const SSE_DONE = 'data: [DONE]\n\n';

const tests = [];
function test(name, fn) { tests.push({ name, fn }); }

function assert(cond, msg) { if (!cond) throw new Error(msg); }

async function readStream(resp) {
  const reader = resp.body.getReader();
  const dec = new TextDecoder();
  let out = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    out += dec.decode(value, { stream: true });
  }
  return out;
}

// T1: streaming pushes each delta exactly once
test('T1 fetch streaming pushes deltas exactly once', async (env) => {
  const resp = await env.win.fetch('https://api.literouter.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer x', 'content-type': 'application/json' },
    body: '{"model":"m"}',
  });
  const text = await readStream(resp);
  const expected = SSE_A + SSE_B + SSE_DONE;
  assert(text === expected, `stream mismatch:\n got: ${JSON.stringify(text)}\n exp: ${JSON.stringify(expected)}`);
  assert(resp.status === 200, 'status should be 200');
  assert(resp.headers.get('content-type').includes('text/event-stream'), 'content-type passthrough');
});

// T2: non-target URL goes to native fetch untouched
test('T2 non-target URL uses native fetch', async (env) => {
  const resp = await env.win.fetch('https://example.com/api');
  assert(resp && env.nativeFetchCalls.length === 1, 'native fetch should be called once');
});

// T3: moon worker is removed from the whitelist
test('T3 moon worker removed', async (env) => {
  await env.win.fetch('https://moon.amentherock.workers.dev/v1/chat/completions', { method: 'POST', body: '{}' });
  assert(env.nativeFetchCalls.length === 1, 'moon should NOT be intercepted');
});

// T4: XHR path aggregates SSE into an OpenAI-style JSON message
test('T4 XHR path returns aggregated OpenAI JSON', async (env) => {
  const xhr = new env.win.XMLHttpRequest();
  const events = [];
  xhr.open('POST', 'https://api.literouter.com/v1/chat/completions');
  xhr.setRequestHeader('Authorization', 'Bearer x');
  xhr.onreadystatechange = () => events.push(xhr.readyState);
  const done = new Promise((res) => { xhr.onload = res; });
  xhr.send('{"model":"m"}');
  await done;
  assert(xhr.status === 200, 'mock status 200, got ' + xhr.status);
  const parsed = JSON.parse(xhr.responseText);
  assert(parsed.choices && parsed.choices[0].message.content === 'Hello', 'aggregated content should be Hello, got ' + JSON.stringify(parsed));
  assert(xhr.getAllResponseHeaders().includes('content-type'), 'getAllResponseHeaders exposes content-type');
  assert(events[events.length - 1] === 4, 'final readyState 4');
});

// T5: XHR non-target passes through native
test('T5 XHR non-target untouched', async (env) => {
  const xhr = new env.win.XMLHttpRequest();
  xhr.open('GET', 'https://example.com/api');
  xhr.send();
  assert(xhr._sent === true && xhr._opened.u === 'https://example.com/api', 'native XHR used');
});

// T6: error status passes through with readable body
test('T6 HTTP error status + error body passthrough', async (env) => {
  const resp = await env.win.fetch('https://api.literouter.com/v1/chat/completions', {
    method: 'POST', body: '{}',
  });
  assert(resp.status === 429, 'status 429 expected, got ' + resp.status);
  const text = await readStream(resp);
  assert(text === '{"error":{"message":"rate limited"}}', 'error body must be readable, got ' + JSON.stringify(text));
});

// T7: GM transport error retried once, then succeeds
test('T7 transport error -> retry -> success', async (env) => {
  const resp = await env.win.fetch('https://api.literouter.com/v1/chat/completions', { method: 'POST', body: '{}' });
  assert(resp.status === 200, 'should recover after retry');
  assert(env.win.__gmCfg.calls.length === 2, 'exactly 2 GM attempts, got ' + env.win.__gmCfg.calls.length);
});

// T8: GM transport always fails -> fetch rejects with TypeError
test('T8 persistent transport error -> TypeError', async (env) => {
  let caught = null;
  try { await env.win.fetch('https://api.literouter.com/v1/chat/completions', { method: 'POST', body: '{}' }); }
  catch (e) { caught = e; }
  assert(caught && caught.name === 'TypeError' && /Network error/.test(caught.message), 'expected TypeError Network error, got ' + caught);
});

// T9: pre-aborted signal rejects with AbortError
test('T9 abort signal honored', async (env) => {
  const ac = new AbortController();
  ac.abort();
  let caught = null;
  try { await env.win.fetch('https://api.literouter.com/v1/chat/completions', { method: 'POST', body: '{}', signal: ac.signal }); }
  catch (e) { caught = e; }
  assert(caught && caught.name === 'AbortError', 'expected AbortError, got ' + caught);
});

// T10: URLSearchParams body converted to string for GM
test('T10 URLSearchParams body coerced', async (env) => {
  await env.win.fetch('https://api.literouter.com/v1/chat/completions', {
    method: 'POST', body: new URLSearchParams({ a: '1', b: '2' }),
  });
  const opts = env.win.__gmCfg.calls[0];
  assert(opts.data === 'a=1&b=2', 'GM data should be a=1&b=2, got ' + JSON.stringify(opts.data));
});

// T11: janitorai.com itself stays on native fetch
test('T11 janitorai.com blacklisted', async (env) => {
  await env.win.fetch('https://janitorai.com/api/chats');
  assert(env.nativeFetchCalls.length === 1, 'janitorai.com must not be intercepted');
});

// T12: plain-text response wrapped into OpenAI JSON on XHR path
test('T12 plain text wrapped', async (env) => {
  const xhr = new env.win.XMLHttpRequest();
  const done = new Promise((res) => { xhr.onload = res; });
  xhr.open('POST', 'https://openrouter.ai/api/v1/chat/completions');
  xhr.send('{}');
  await done;
  const parsed = JSON.parse(xhr.responseText);
  assert(parsed.choices[0].message.content === 'just text', 'plain text should be wrapped, got ' + JSON.stringify(parsed));
});

// T13: valid JSON error object passed through untouched on XHR path
test('T13 JSON passthrough on XHR', async (env) => {
  const xhr = new env.win.XMLHttpRequest();
  const done = new Promise((res) => { xhr.onload = res; });
  xhr.open('POST', 'https://openrouter.ai/api/v1/chat/completions');
  xhr.send('{}');
  await done;
  const parsed = JSON.parse(xhr.responseText);
  assert(parsed.error && parsed.error.code === 401, 'JSON should pass through, got ' + JSON.stringify(parsed));
});

// T14: data:[DONE] without space is recognized
test('T14 DONE marker without space', async (env) => {
  const resp = await env.win.fetch('https://api.literouter.com/v1/chat/completions', { method: 'POST', body: '{}' });
  const text = await readStream(resp);
  const expected = 'data: {"choices":[{"delta":{"content":"x"}}]}\n\ndata:[DONE]\n\n';
  assert(text === expected, 'stream should end at space-less DONE, got ' + JSON.stringify(text));
});

// T15: XHR save-message POST with _localThinkingContent feeds the Think Vault
// (regression: capture previously lived only in the fetch wrapper, so axios/XHR
// calls skipped thinking entirely)
test('T15 XHR save-message POST captures thinking', async (env) => {
  const xhr = new env.win.XMLHttpRequest();
  xhr.open('POST', '/hampter/chats/456/messages');
  xhr.send(JSON.stringify({
    is_bot: true, chat_id: '456', message: 'the reply',
    _localThinkingContent: 'SECRET_THOUGHT alpha'
  }));
  xhr.dispatchEvent({ type: 'load' });
  await new Promise(r => setTimeout(r, 25));
  const vaultCall = env.win.__gmCfg.gmSetValues.find(([k]) => k === 'jai_idb_kv_think_vault');
  assert(vaultCall, 'think vault should be persisted via GM fallback');
  const vault = JSON.parse(vaultCall[1]);
  assert(vault['456'] && vault['456'].length === 1, 'vault should hold one record for chat 456');
  assert(vault['456'][0].think.includes('SECRET_THOUGHT alpha'), 'thinking text mismatch');
});

// T16: XHR full chat payload → chatLog ingest
test('T16 XHR chat payload ingest', async (env) => {
  const xhr = new env.win.XMLHttpRequest();
  xhr.open('GET', 'https://janitorai.com/hampter/chats/789');
  xhr.send(); // listener registration happens inside send()
  xhr.responseText = JSON.stringify({ chatMessages: [
    { id: 1, is_bot: false, message: 'hi' },
    { id: 2, is_bot: true, message: 'hello' }
  ], chat: { character_name: 'Testa' } });
  xhr.dispatchEvent({ type: 'load' });
  await new Promise(r => setTimeout(r, 10));
  const log = env.win.__JANAI_PLUS__.chatLog;
  assert(log.chatId === '789', 'chatLog.chatId should be 789, got ' + log.chatId);
  assert(log.messages.length === 2, 'two msgs expected, got ' + log.messages.length);
  assert(log.name === 'Testa', 'character name expected');
});

// T17: fetch GET history page (array) → merge into chatLog, ordered by id,
// and other-chat pages are rejected
test('T17 fetch history page merge', async (env) => {
  const log = env.win.__JANAI_PLUS__.chatLog;
  const mkResp = (arr) => new Response(JSON.stringify(arr), { status: 200, headers: { 'content-type': 'application/json' } });
  env.win.__gmCfg.nativeResponse = mkResp([{ id: 10, is_bot: true, message: 'p2' }]);
  await env.win.fetch('https://janitorai.com/hampter/chats/321/messages?page=2');
  await new Promise(r => setTimeout(r, 10));
  assert(log.chatId === '321', 'chatLog should adopt chat 321, got ' + log.chatId);
  assert(log.messages.length === 1, 'one msg after first page');
  env.win.__gmCfg.nativeResponse = mkResp([{ id: 11, is_bot: false, message: 'p3a' }, { id: 12, is_bot: true, message: 'p3b' }]);
  await env.win.fetch('/hampter/chats/321/messages?page=3');
  await new Promise(r => setTimeout(r, 10));
  assert(log.messages.length === 3, 'three msgs after merge, got ' + log.messages.length);
  assert(log.messages.map(m => m.id).join(',') === '10,11,12', 'sorted by id, got ' + log.messages.map(m => m.id).join(','));
  env.win.__gmCfg.nativeResponse = mkResp([{ id: 99, is_bot: true, message: 'other chat' }]);
  await env.win.fetch('https://janitorai.com/hampter/chats/999/messages?page=1');
  await new Promise(r => setTimeout(r, 10));
  assert(log.messages.length === 3, 'other-chat page must not merge');
});

// T18: single saved-message object (POST /messages response) merges via chat_id
test('T18 POST saved-message merge', async (env) => {
  const log = env.win.__JANAI_PLUS__.chatLog;
  const savedMsg = JSON.stringify({ id: 21, is_bot: true, message: 'saved reply', chat_id: '555' });
  env.win.__gmCfg.nativeResponse = new Response(savedMsg, { status: 200 });
  const xhr = new env.win.XMLHttpRequest();
  xhr.open('POST', '/hampter/chats/555/messages');
  xhr.responseText = savedMsg;
  xhr.send(JSON.stringify({ is_bot: true, chat_id: '555', message: 'saved reply', _localThinkingContent: 'x' }));
  xhr.dispatchEvent({ type: 'load' });
  await new Promise(r => setTimeout(r, 15));
  assert(log.chatId === '555', 'chatId should be 555, got ' + log.chatId);
  assert(log.messages.length === 1 && String(log.messages[0].id) === '21', 'saved message should merge');
});

// T19: one-time deprecation migration force-disables Auto-Summary
test('T19 auto-summary deprecation migration', async (env) => {
  const vals = env.win.__gmCfg.gmSetValues;
  assert(vals.some(([k]) => k === 'jai_sum_dep'), 'deprecation flag should be recorded once');
  const cfgCall = vals.find(([k]) => k === 'jai_cfg');
  assert(cfgCall, 'config should be re-persisted by the migration');
  assert(JSON.parse(cfgCall[1]).autoSummary === false, 'autoSummary should be forced off');
});

// T20: every proxy-preset host is whitelisted end to end through the shim
test('T20 proxy preset hosts intercepted', async (env) => {
  const presets = env.win.__JANAI_PLUS__.proxyPresets;
  assert(Array.isArray(presets) && presets.length >= 18, 'preset catalog should exist, got ' + (presets && presets.length));
  let totalHosts = 0;
  for (const pr of presets) {
    assert(pr.id && Array.isArray(pr.hosts) && pr.hosts.length, 'preset needs id + hosts: ' + JSON.stringify(pr));
    for (const host of pr.hosts) {
      totalHosts++;
      const before = env.nativeFetchCalls.length;
      const resp = await env.win.fetch('https://' + host + '/v1/chat/completions', { method: 'POST', body: '{}' });
      const text = await readStream(resp);
      assert(env.nativeFetchCalls.length === before, host + ' must be intercepted (preset whitelist)');
      assert(text.includes('data: [DONE]'), host + ' should stream through the GM shim');
    }
  }
  assert(totalHosts >= 25, 'at least 25 preset hosts expected, got ' + totalHosts);
});

// T21: unknown host stays on native fetch
test('T21 non-preset host stays native', async (env) => {
  await env.win.fetch('https://my-proxy.example.org/v1/chat/completions', { method: 'POST', body: '{}' });
  assert(env.nativeFetchCalls.length === 1, 'unknown host must not be intercepted');
});

// T22: Anthropic request translation — OpenAI body → /v1/messages with x-api-key
test('T22 anthropic request translation', async (env) => {
  const OPENAI_BODY = JSON.stringify({
    model: 'claude-sonnet-4-5',
    messages: [
      { role: 'system', content: 'You are a storyteller.' },
      { role: 'user', content: 'hi' },
      { role: 'assistant', content: 'hey' },
      { role: 'user', content: 'go on' },
      { role: 'user', content: 'and more' },
    ],
    stream: false, max_tokens: 1234, temperature: 0.8, stop: ['###'],
  });
  const resp = await env.win.fetch('https://api.anthropic.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer sk-ant-test123', 'content-type': 'application/json' },
    body: OPENAI_BODY,
  });
  const text = await readStream(resp);
  const call = env.win.__gmCfg.calls[0];
  assert(call.url === 'https://api.anthropic.com/v1/messages', 'URL rewritten to /v1/messages, got ' + call.url);
  assert(call.headers['x-api-key'] === 'sk-ant-test123', 'x-api-key set from Bearer token');
  assert(!call.headers.Authorization && !call.headers.authorization, 'authorization must not leak to Anthropic');
  assert(call.headers['anthropic-version'] === '2023-06-01', 'anthropic-version header set');
  const sent = JSON.parse(call.data);
  assert(sent.system === 'You are a storyteller.', 'system role folded into system param');
  assert(sent.messages.length === 3, 'consecutive user turns merged, got ' + JSON.stringify(sent.messages));
  assert(sent.messages[0].role === 'user' && sent.messages[2].content === 'go on\n\nand more', 'alternating roles + merged content');
  assert(sent.max_tokens === 1234 && sent.stop_sequences.join() === '###' && sent.temperature === 0.8, 'sampling params mapped');
  // response side: non-stream Anthropic JSON → OpenAI completion
  const out = JSON.parse(text);
  assert(out.choices[0].message.content === 'Hi there', 'Anthropic JSON translated to OpenAI completion');
  assert(out.usage && out.usage.total_tokens === 15, 'usage mapped');
});

// T23: Anthropic SSE stream → OpenAI SSE chunks (fetch path)
test('T23 anthropic stream translation', async (env) => {
  const resp = await env.win.fetch('https://api.anthropic.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer sk-ant-x', 'content-type': 'application/json' },
    body: JSON.stringify({ model: 'claude-sonnet-4-5', messages: [{ role: 'user', content: 'hi' }], stream: true }),
  });
  const text = await readStream(resp);
  assert(text.includes('"delta":{"content":"Hello"}'), 'text_delta became OpenAI delta, got ' + text);
  assert(text.includes('"delta":{"content":" there"}'), 'second delta streamed');
  assert(text.includes('"finish_reason":"stop"'), 'end_turn mapped to finish_reason stop');
  assert(text.trimEnd().endsWith('data: [DONE]'), 'stream terminated with [DONE]');
  // every emitted line parses as OpenAI chunk JSON
  for (const line of text.split('\n')) {
    if (!line.startsWith('data: ') || line === 'data: [DONE]') continue;
    const j = JSON.parse(line.slice(6));
    assert(j.choices && j.choices[0] && j.choices[0].delta, 'translated chunk shape');
  }
});

// T24: Anthropic via XHR — full response translated to OpenAI JSON
test('T24 anthropic XHR response translation', async (env) => {
  const xhr = new env.win.XMLHttpRequest();
  const done = new Promise((res) => { xhr.onload = res; });
  xhr.open('POST', 'https://api.anthropic.com/v1/chat/completions');
  xhr.send(JSON.stringify({ model: 'claude-sonnet-4-5', messages: [{ role: 'user', content: 'hi' }] }));
  await done;
  const parsed = JSON.parse(xhr.responseText);
  assert(parsed.choices[0].message.content === 'Hi there', 'XHR response translated, got ' + xhr.responseText);
  const call = env.win.__gmCfg.calls[0];
  assert(call.url.endsWith('/v1/messages'), 'XHR URL rewritten too, got ' + call.url);
});

// T26: a transport error AFTER the stream started must not retry — the site
// already holds a partial stream, and a retry would concatenate a fresh one
// (JanitorAI surfaces that as "No response from bot (pgshag2)")
test('T26 mid-stream error does not retry', async (env) => {
  let rejected = false;
  try {
    const resp = await env.win.fetch('https://composite.lucidity.sh/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer k', 'content-type': 'application/json' },
      body: '{"model":"z-ai/glm-5.3:free","stream":true}',
    });
    await readStream(resp); // should throw once the controller errors out
  } catch (e) { rejected = true; }
  assert(rejected, 'mid-stream failure should reject the stream');
  assert(env.win.__gmCfg.calls.length === 1, 'no retry after bytes were pushed, got ' + env.win.__gmCfg.calls.length + ' attempts');
});

// T25: the ad-blocker must never dismiss functional dialogs that merely
// contain an "Upgrade" button (this hid the site's API settings dialog)
test('T25 plus-modal heuristic spares functional dialogs', (env) => {
  const isPlus = env.win.__JANAI_PLUS__.isPlusModal;
  assert(typeof isPlus === 'function', 'isPlusModal should be exposed');
  const fake = (text, btnTexts, extra = {}) => Object.assign({
    textContent: text,
    className: '',
    querySelector: () => null,
    querySelectorAll: () => btnTexts.map(t => ({ textContent: t })),
  }, extra);
  // The exact regression: JanitorAI's API dialog with an Upgrade button
  const apiDialog = fake(
    'API Settings — Proxy API. Proxy URL https://api.deepseek.com/v1  API Key sk-or-v1-…',
    ['Upgrade', 'Save', 'Close'],
  );
  assert(isPlus(apiDialog) === false, 'API dialog with Upgrade button must NOT be dismissed');
  // Pure upsell without the surface class still gets caught
  const upsell = fake(
    'Tired of waiting? JanitorAI+ gives you faster generations. Get JanitorAI+ now!',
    ['Upgrade', 'Maybe later'],
  );
  assert(isPlus(upsell) === true, 'text-only Plus upsell should still be detected');
  // Surface-class Plus modal is detected regardless of text
  const surfaceModal = fake('New character drops!', ['Okay'], {
    querySelector: (sel) => (String(sel).includes('_plusSurface_') ? { dataset: {} } : null),
  });
  assert(isPlus(surfaceModal) === true, '_plusSurface_ marker still detected');
  // Memory dialog spared too
  const memoryDialog = fake('Chat Memory — Automatic Memory. Update the recap every 20 messages', ['Upgrade']);
  assert(isPlus(memoryDialog) === false, 'memory dialog must NOT be dismissed');
});

/* ------------------------------------------------------------- runner */

const scenarios = [
  {
    name: 'streaming-success',
    plan: [[
      { type: 'progress', text: SSE_A },
      { type: 'progress', text: SSE_B },
      { type: 'load', textExtra: SSE_DONE },
    ]],
  },
  {
    name: 'http-error',
    plan: [[
      { type: 'load', status: 429, headers: 'content-type: application/json\r\n', textExtra: '{"error":{"message":"rate limited"}}' },
    ]],
  },
  {
    name: 'retry-then-success',
    plan: [
      [{ type: 'error' }],
      [{ type: 'load' }],
    ],
  },
  {
    name: 'always-error',
    plan: [
      [{ type: 'error' }],
      [{ type: 'error' }],
    ],
  },
  {
    name: 'no-space-done',
    plan: [[
      { type: 'progress', text: 'data: {"choices":[{"delta":{"content":"x"}}]}\n\n' },
      { type: 'load', textExtra: 'data:[DONE]\n\n' },
    ]],
  },
  {
    name: 'plain-text',
    plan: [[
      { type: 'load', headers: 'content-type: text/plain\r\n', textExtra: 'just text' },
    ]],
  },
  {
    name: 'json-error-object',
    plan: [[
      { type: 'load', status: 401, headers: 'content-type: application/json\r\n', textExtra: '{"error":{"code":401}}' },
    ]],
  },
  {
    name: 'anthropic-stream',
    plan: [[
      { type: 'progress', text: 'event: message_start\ndata: {"type":"message_start","message":{"model":"claude-sonnet-4-5","usage":{"input_tokens":10}}}\n\n' },
      { type: 'progress', text: 'event: content_block_start\ndata: {"type":"content_block_start","index":0,"content_block":{"type":"text","text":""}}\n\n' },
      { type: 'progress', text: 'event: content_block_delta\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"Hello"}}\n\n' },
      { type: 'progress', text: 'event: content_block_delta\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":" there"}}\n\n' },
      { type: 'progress', text: 'event: message_delta\ndata: {"type":"message_delta","delta":{"stop_reason":"end_turn"},"usage":{"output_tokens":7}}\n\n' },
      { type: 'progress', text: 'event: message_stop\ndata: {"type":"message_stop"}\n\n' },
      { type: 'load', textExtra: '' },
    ]],
  },
  {
    name: 'progress-then-error',
    plan: [[
      { type: 'progress', text: SSE_A },
      { type: 'error' },
    ]],
  },
  {
    name: 'anthropic-nonstream',
    plan: [[
      { type: 'load', headers: 'content-type: application/json\r\n', textExtra: '{"id":"msg_1","type":"message","role":"assistant","model":"claude-sonnet-4-5","content":[{"type":"text","text":"Hi there"}],"stop_reason":"end_turn","usage":{"input_tokens":10,"output_tokens":5}}' },
    ]],
  },
];

function scenarioFor(testName) {
  switch (testName) {
    case 'T6 HTTP error status + error body passthrough': return 'http-error';
    case 'T7 transport error -> retry -> success': return 'retry-then-success';
    case 'T8 persistent transport error -> TypeError': return 'always-error';
    case 'T12 plain text wrapped': return 'plain-text';
    case 'T13 JSON passthrough on XHR': return 'json-error-object';
    case 'T14 DONE marker without space': return 'no-space-done';
    case 'T22 anthropic request translation': return 'anthropic-nonstream';
    case 'T23 anthropic stream translation': return 'anthropic-stream';
    case 'T24 anthropic XHR response translation': return 'anthropic-nonstream';
    case 'T26 mid-stream error does not retry': return 'progress-then-error';
    default: return 'streaming-success';
  }
}

(async () => {
  let pass = 0, fail = 0;
  for (const t of tests) {
    const gmCfg = { plan: scenarios.find(s => s.name === scenarioFor(t.name)).plan, delay: 5 };
    const env = makeEnv(gmCfg);
    env.win.__gmCfg = gmCfg;
    try {
      await t.fn(env);
      pass++;
      console.log('  PASS  ' + t.name);
    } catch (e) {
      fail++;
      console.log('  FAIL  ' + t.name + '\n        ' + e.message);
    }
    env.cleanup();
    await new Promise(r => setTimeout(r, 30)); // let stray timers settle
  }
  console.log(`\n${pass} passed, ${fail} failed  (${path.basename(SCRIPT_PATH)})`);
  process.exit(fail ? 1 : 0);
})();
