// ==UserScript==
// @name         JanitorAI CORS & CSP Bypass
// @namespace    bassline.corsfix.nim
// @version      8.0.2
// @description  Unblocks direct AI-provider connections on JanitorAI (OpenRouter, Literouter, Gemini, NVIDIA NIM, Ollama) by routing them through your userscript manager, where CORS and CSP don't apply. Streaming, retries and real error messages included. Zero setup.
// @author       AmenTheRock
// @license      MIT
// @updateURL    https://raw.githubusercontent.com/AmenTheRock/janitorai-cors-csp-bypass/main/janitorai-cors-csp-bypass.user.js
// @downloadURL  https://raw.githubusercontent.com/AmenTheRock/janitorai-cors-csp-bypass/main/janitorai-cors-csp-bypass.user.js
// @homepageURL  https://github.com/AmenTheRock/janitorai-cors-csp-bypass
// @supportURL   https://github.com/AmenTheRock/janitorai-cors-csp-bypass/issues
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgdmlld0JveD0iMCAwIDY0IDY0IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9Ikphbml0b3JBSSBDT1JTIGFuZCBDU1AgQnlwYXNzIGxvZ28iPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iamNiQmciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMxNzE1M2EiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMyYTFiNGQiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iamNiU2hpZWxkIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjOGY3YmZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNGY5Y2ZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3QgeD0iMiIgeT0iMiIgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiByeD0iMTQiIGZpbGw9InVybCgjamNiQmcpIiBzdHJva2U9IiM1YTRmZDgiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0zMiA5IEw1MSAxNi41IFYzMCBDNTEgNDIuNSA0MyA1MC44IDMyIDU2IEMyMSA1MC44IDEzIDQyLjUgMTMgMzAgVjE2LjUgWiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2pjYlNoaWVsZCkiIHN0cm9rZS13aWR0aD0iMy41IiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PHBhdGggZD0iTTM1LjUgMTcgTDIzLjUgMzQgSDMwLjUgTDI3LjUgNDcgTDQxLjUgMjguNSBIMzMuNSBaIiBmaWxsPSIjZmZkNzZhIiBzdHJva2U9IiMxNzE1M2EiIHN0cm9rZS13aWR0aD0iMSIvPjxwYXRoIGQ9Ik0xOC41IDIzIEwyMSAyNS41IE00NS41IDIzIEw0MyAyNS41IE0xOC41IDM3IEwyMS41IDM1LjUgTTQ1LjUgMzcgTDQyLjUgMzUuNSIgc3Ryb2tlPSIjOGY3YmZmIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgb3BhY2l0eT0iMC45Ii8+PC9zdmc+
// @match        https://janitorai.com/*
// @match        https://*.janitorai.com/*
// @connect      openrouter.ai
// @connect      integrate.api.nvidia.com
// @connect      generativelanguage.googleapis.com
// @connect      ollama.com
// @connect      literouter.com
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @grant        unsafeWindow
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @run-at       document-start
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  var GM_REQ = typeof GM_xmlhttpRequest !== 'undefined' ? GM_xmlhttpRequest : (typeof GM !== 'undefined' ? GM.xmlHttpRequest : null);
  if (!GM_REQ) return;

  var win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  var NativeXHR = win.XMLHttpRequest;
  var NativeFetch = win.fetch;

  var TAG = '[CORS/CSP Bypass v8.0.2]';

  // ------------------------------------------------------------------
  // Logo (also registered as the manager icon via @icon above).
  // ------------------------------------------------------------------
  var LOGO_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="JanitorAI CORS and CSP Bypass logo"><defs><linearGradient id="jcbBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#17153a"/><stop offset="1" stop-color="#2a1b4d"/></linearGradient><linearGradient id="jcbShield" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f7bff"/><stop offset="1" stop-color="#4f9cff"/></linearGradient></defs><rect x="2" y="2" width="60" height="60" rx="14" fill="url(#jcbBg)" stroke="#5a4fd8" stroke-width="2"/><path d="M32 9 L51 16.5 V30 C51 42.5 43 50.8 32 56 C21 50.8 13 42.5 13 30 V16.5 Z" fill="none" stroke="url(#jcbShield)" stroke-width="3.5" stroke-linejoin="round"/><path d="M35.5 17 L23.5 34 H30.5 L27.5 47 L41.5 28.5 H33.5 Z" fill="#ffd76a" stroke="#17153a" stroke-width="1"/><path d="M18.5 23 L21 25.5 M45.5 23 L43 25.5 M18.5 37 L21.5 35.5 M45.5 37 L42.5 35.5" stroke="#8f7bff" stroke-width="2" stroke-linecap="round" opacity="0.9"/></svg>';

  // ------------------------------------------------------------------
  // Settings
  // ------------------------------------------------------------------
  var DEBUG = false;
  try { DEBUG = (typeof GM_getValue === 'function') ? !!GM_getValue('jcb_debug', false) : false; } catch (e) {}

  var STREAM_TIMEOUT_MS = 120000; // hard cap for one provider request
  var RETRY_DELAY_MS = 1000;      // wait before a transport retry
  var MAX_RETRIES = 1;            // extra attempts after the first failure

  function dlog() {
    if (!DEBUG) return;
    try { console.log.apply(console, [TAG].concat([].slice.call(arguments))); } catch (e) {}
  }
  function derr() {
    try { console.error.apply(console, [TAG].concat([].slice.call(arguments))); } catch (e) {}
  }

  if (typeof GM_registerMenuCommand === 'function') {
    try {
      GM_registerMenuCommand('Toggle debug logging (' + (DEBUG ? 'on' : 'off') + ')', function () {
        DEBUG = !DEBUG;
        try { if (typeof GM_setValue === 'function') GM_setValue('jcb_debug', DEBUG); } catch (e) {}
        dlog('Debug logging ' + (DEBUG ? 'ENABLED' : 'disabled'));
      });
      GM_registerMenuCommand('Show script logo', function () {
        try {
          var b64 = win.btoa(unescape(encodeURIComponent(LOGO_SVG)));
          win.open('data:image/svg+xml;base64,' + b64, '_blank');
        } catch (e) { derr('Could not open logo window:', e && e.message); }
      });
    } catch (e) {}
  }

  // ------------------------------------------------------------------
  // URL routing
  // ------------------------------------------------------------------
  function isTargetUrl(url) {
    if (!url) return false;
    var str = typeof url === 'string' ? url : (url.url || url.href || String(url));

    // 1. ABSOLUTE BLACKLIST — janitorai.com's own traffic, Cloudflare Turnstile,
    //    analytics, payments and every relative URL must stay on the native stack.
    if (str.indexOf('janitorai.com') >= 0 ||
        str.indexOf('cloudflare') >= 0 ||
        str.indexOf('googletagmanager') >= 0 ||
        str.indexOf('stripe.com') >= 0 ||
        str.startsWith('/')) {
      return false;
    }

    // 2. WHITELIST — AI provider endpoints routed through GM_xmlhttpRequest.
    if (str.indexOf('openrouter.ai') >= 0 ||
        str.indexOf('integrate.api.nvidia.com') >= 0 ||
        str.indexOf('generativelanguage.googleapis.com') >= 0 ||
        str.indexOf('ollama.com') >= 0 ||
        str.indexOf('literouter.com') >= 0) {
      return true;
    }

    return false;
  }

  // ------------------------------------------------------------------
  // Response shaping
  // ------------------------------------------------------------------
  function ensureOpenAIJson(text) {
    if (!text || typeof text !== 'string') return JSON.stringify({ choices: [{ message: { role: 'assistant', content: '[No response]' } }] });
    var trimmed = text.trim();

    if (trimmed.startsWith('{')) {
      try { JSON.parse(trimmed); return trimmed; } catch (e) {}
    }

    if (trimmed.indexOf('data:') >= 0) {
      var lines = trimmed.split(/[\r\n]+/);
      var content = '';
      for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (!line.startsWith('data:')) continue;
        var dataStr = line.slice(5).trim();
        if (dataStr === '[DONE]') continue;
        try {
          var chunk = JSON.parse(dataStr);
          if (chunk.choices && chunk.choices[0] && chunk.choices[0].delta && chunk.choices[0].delta.content) {
            content += chunk.choices[0].delta.content;
          }
        } catch (err) {}
      }
      return JSON.stringify({ choices: [{ message: { role: 'assistant', content: content || '[Empty]' } }] });
    }
    return JSON.stringify({ choices: [{ message: { role: 'assistant', content: trimmed } }] });
  }

  function isDoneMarker(t) {
    return t.indexOf('data: [DONE]') >= 0 || t.indexOf('data:[DONE]') >= 0;
  }

  function describeGMError(res, url) {
    if (!res) return '(no response object)';
    var parts = [];
    if (res.error) parts.push('error=' + res.error);
    if (typeof res.status !== 'undefined' && res.status !== 0) parts.push('status=' + res.status);
    if (res.statusText) parts.push('statusText=' + res.statusText);
    if (res.responseHeaders) parts.push('headers=' + String(res.responseHeaders).replace(/[\r\n]+/g, ' | '));
    if (res.responseText) parts.push('body=' + String(res.responseText).slice(0, 300));
    if (!parts.length) {
      var host = '';
      try { host = String(url).split('/')[2] || url; } catch (e) { host = url; }
      parts.push('empty onerror payload (usually means the request never left the userscript manager — check the @connect permission for ' + host + ')');
    }
    return parts.join(' ');
  }

  function extractContentType(headers) {
    var m = /content-type:\s*([^\r\n]+)/i.exec(headers || '');
    return m ? m[1].trim() : '';
  }

  // Coerce fetch bodies into something GM_xmlhttpRequest can send.
  function coerceBody(body) {
    if (body === undefined || body === null) return undefined;
    if (typeof body === 'string') return body;
    try {
      if (typeof win.URLSearchParams !== 'undefined' && body instanceof win.URLSearchParams) return body.toString();
      if (typeof win.Blob !== 'undefined' && body instanceof win.Blob) return body;
      if (typeof win.FormData !== 'undefined' && body instanceof win.FormData) return body;
      if (typeof win.ArrayBuffer !== 'undefined' && body instanceof win.ArrayBuffer) return body;
      if (body && body.constructor === Object) return JSON.stringify(body);
      return String(body);
    } catch (e) { return undefined; }
  }

  // ------------------------------------------------------------------
  // XHR INTERCEPTOR
  // ------------------------------------------------------------------
  var CustomXMLHttpRequest = function () {
    var xhr = new NativeXHR();
    var isTarget = false;
    var targetMethod = 'GET';
    var targetUrl = '';
    var targetHeaders = {};
    var activeGM = null;
    var completed = false; // shared by send/abort so late GM callbacks are ignored
    var mockStatus = 0, mockStatusText = '', mockReadyState = 0, mockHeaders = '', mockResponseText = '', mockResponse = null;
    var proxyInstance = null;

    function dispatchEv(type) {
      try {
        var ev = new win.ProgressEvent(type);
        xhr.dispatchEvent(ev);
        if (typeof xhr['on' + type] === 'function') xhr['on' + type].call(proxyInstance || xhr, ev);
      } catch (e) {}
    }

    proxyInstance = new Proxy(xhr, {
      get: function (target, prop) {
        if (prop === 'open') {
          return function (method, url) {
            targetMethod = (method || 'GET').toUpperCase();
            targetUrl = url;
            isTarget = isTargetUrl(url);
            if (!isTarget) return xhr.open.apply(xhr, arguments);
            mockReadyState = 1;
            dispatchEv('readystatechange');
          };
        }
        if (prop === 'setRequestHeader') {
          return function (k, v) {
            if (isTarget) { targetHeaders[k] = v; return; }
            return xhr.setRequestHeader.apply(xhr, arguments);
          };
        }
        if (prop === 'send') {
          return function (body) {
            if (!isTarget) return xhr.send.apply(xhr, arguments);
            dispatchEv('loadstart');

            function finishXhr(res) {
              if (completed) return;
              completed = true;
              var raw = res && res.responseText ? res.responseText : '';
              var jsonText = ensureOpenAIJson(raw);
              mockStatus = (res && res.status) || 200;
              mockStatusText = (res && res.statusText) || 'OK';
              var ct = extractContentType(res && res.responseHeaders);
              mockHeaders = ct ? ('content-type: ' + ct + '\r\n') : 'content-type: application/json\r\n';
              mockReadyState = 4;
              mockResponseText = jsonText;
              try { mockResponse = JSON.parse(jsonText); } catch (e) { mockResponse = jsonText; }
              dispatchEv('readystatechange'); dispatchEv('load'); dispatchEv('loadend');
              if (activeGM && typeof activeGM.abort === 'function') try { activeGM.abort(); } catch (e) {}
            }

            function doSend(attempt) {
              activeGM = GM_REQ({
                method: targetMethod, url: targetUrl, headers: targetHeaders, data: coerceBody(body),
                responseType: 'text', timeout: STREAM_TIMEOUT_MS,
                onprogress: function (res) {
                  var t = res.responseText || '';
                  if (isDoneMarker(t)) finishXhr(res);
                },
                onload: finishXhr,
                onerror: function (res) {
                  derr('XHR transport failed for ' + targetUrl, describeGMError(res, targetUrl));
                  if (completed) return;
                  if (attempt < MAX_RETRIES) {
                    dlog('Retrying (' + (attempt + 1) + '/' + MAX_RETRIES + ')...');
                    setTimeout(function () { doSend(attempt + 1); }, RETRY_DELAY_MS);
                    return;
                  }
                  completed = true; mockStatus = 0; mockReadyState = 4; dispatchEv('error'); dispatchEv('loadend');
                },
                ontimeout: function () {
                  if (completed) return;
                  completed = true; mockStatus = 0; mockReadyState = 4; dispatchEv('timeout'); dispatchEv('loadend');
                }
              });
            }
            doSend(0);
          };
        }
        if (prop === 'abort') {
          return function () {
            if (isTarget) {
              completed = true; // stop finishXhr/onerror from firing afterwards
              if (activeGM && typeof activeGM.abort === 'function') try { activeGM.abort(); } catch (e) {}
              dispatchEv('abort'); dispatchEv('loadend');
              return;
            }
            return xhr.abort.apply(xhr, arguments);
          };
        }
        if (isTarget) {
          if (prop === 'status') return mockStatus;
          if (prop === 'statusText') return mockStatusText;
          if (prop === 'readyState') return mockReadyState;
          if (prop === 'responseText') return mockResponseText;
          if (prop === 'response') return mockResponse;
          if (prop === 'getAllResponseHeaders') return function () { return mockHeaders; };
        }
        var val = target[prop];
        return typeof val === 'function' ? val.bind(target) : val;
      },
      set: function (target, prop, value) { target[prop] = value; return true; }
    });

    return proxyInstance;
  };

  CustomXMLHttpRequest.prototype = NativeXHR.prototype;
  CustomXMLHttpRequest.UNSENT = 0; CustomXMLHttpRequest.OPENED = 1; CustomXMLHttpRequest.HEADERS_RECEIVED = 2; CustomXMLHttpRequest.LOADING = 3; CustomXMLHttpRequest.DONE = 4;
  win.XMLHttpRequest = CustomXMLHttpRequest;

  // ------------------------------------------------------------------
  // FETCH INTERCEPTOR
  // ------------------------------------------------------------------
  win.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && (input.url || input.href)) || '';
    if (!isTargetUrl(url)) return NativeFetch.apply(this, arguments);

    init = init || {};
    var method = (init.method || 'GET').toUpperCase();
    var headers = {};
    if (init.headers) {
      try { new win.Headers(init.headers).forEach(function (v, k) { headers[k] = v; }); } catch (e) {}
    }
    var bodyText = coerceBody(init.body);

    return new Promise(function (resolve, reject) {
      var settled = false;
      var controllerRef = null;
      var gmHandle = null;
      var lastSent = 0; // cumulative chars already pushed to the stream
      var encoder = new win.TextEncoder();

      function pushDelta(t) {
        if (!controllerRef || !t || t.length <= lastSent) return;
        var delta = t.slice(lastSent);
        lastSent = t.length;
        try { controllerRef.enqueue(encoder.encode(delta)); } catch (e) {}
      }

      function abortAll() {
        if (settled) return;
        settled = true;
        if (gmHandle && typeof gmHandle.abort === 'function') try { gmHandle.abort(); } catch (e) {}
        if (controllerRef) { try { controllerRef.error(new win.DOMException('Aborted', 'AbortError')); } catch (e) {} }
        reject(new win.DOMException('Aborted', 'AbortError'));
      }

      function finalize(res) {
        if (settled) return;
        settled = true;
        var status = (res && res.status) || 200;
        // Always flush the tail — error bodies (401/429/500) must stay readable.
        pushDelta((res && res.responseText) || '');
        if (controllerRef) { try { controllerRef.close(); } catch (e) {} }
        if (gmHandle && typeof gmHandle.abort === 'function') try { gmHandle.abort(); } catch (e) {}
        resolve(new win.Response(streamRef, {
          status: status,
          statusText: res && res.statusText ? res.statusText : 'OK',
          headers: new win.Headers({ 'content-type': extractContentType(res && res.responseHeaders) || 'text/event-stream' })
        }));
      }

      function doSend(attempt) {
        gmHandle = GM_REQ({
          method: method, url: url, headers: headers, data: bodyText,
          responseType: 'text', timeout: STREAM_TIMEOUT_MS,
          onprogress: function (res) {
            var t = res.responseText || '';
            pushDelta(t); // push ONLY the new delta, never the cumulative text
            if (isDoneMarker(t)) finalize(res);
          },
          onload: finalize,
          onerror: function (res) {
            derr('FETCH transport failed for ' + method + ' ' + url, describeGMError(res, url));
            if (settled) return;
            if (attempt < MAX_RETRIES) {
              dlog('Retrying (' + (attempt + 1) + '/' + MAX_RETRIES + ')...');
              setTimeout(function () { doSend(attempt + 1); }, RETRY_DELAY_MS);
              return;
            }
            settled = true;
            if (controllerRef) { try { controllerRef.error(new TypeError('Network error')); } catch (e) {} }
            reject(new TypeError('Network error'));
          },
          ontimeout: function () {
            if (settled) return;
            settled = true;
            if (controllerRef) { try { controllerRef.error(new TypeError('Timeout')); } catch (e) {} }
            reject(new TypeError('Timeout'));
          }
        });
      }

      var streamRef = new win.ReadableStream({
        start: function (c) {
          controllerRef = c;
          doSend(0);
        },
        cancel: function () {
          if (gmHandle && typeof gmHandle.abort === 'function') try { gmHandle.abort(); } catch (e) {}
        }
      });

      if (init.signal) {
        if (init.signal.aborted) abortAll();
        else init.signal.addEventListener('abort', abortAll);
      }
    });
  };

  dlog('Active. Whitelisted endpoints routed through GM; everything else untouched.');
})();
