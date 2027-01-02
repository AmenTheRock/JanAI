// ==UserScript==
// @name         JanAI+
// @namespace    bassline.janai.plus
// @version      10.12.2
// @description  JanAI+ v10 — the JanitorAI power suite. CORS/CSP bypass for 29 proxies (Claude with auto format-translation, Composite/Lucidity, Chutes, VoidAI, Nebula Block, MegaNova, AIHubMix, OpenRouter, Gemini, DeepSeek, Groq, Cerebras, NIM, Ollama, z.ai, Agnes AI + custom hosts), key auto-swap, Auto-Retry, reroll, cleaner, drafts & recovery, Card V2 export, ST JSONL/MD/JSON/TXT, Think Vault, chat export, ad blocker, OLED mode. Auto-Summary deprecated — JanitorAI has native Automatic Memory now.
// @author       AmenTheRock
// @license      MIT
// @updateURL    https://raw.githubusercontent.com/AmenTheRock/JanAI/main/janai-plus.user.js
// @downloadURL  https://raw.githubusercontent.com/AmenTheRock/JanAI/main/janai-plus.user.js
// @homepageURL  https://github.com/AmenTheRock/JanAI
// @supportURL   https://github.com/AmenTheRock/JanAI/issues
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IkphbkFJKyBKYW4gbWFzY290IGxvZ28iPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iamFuLWJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMTcxNTNhIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMmExYjRkIi8+PC9saW5lYXJHcmFkaWVudD48Y2xpcFBhdGggaWQ9Imphbi1jbGlwIj48cmVjdCB4PSIyIiB5PSIyIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHJ4PSIxNCIvPjwvY2xpcFBhdGg+PC9kZWZzPjxyZWN0IHg9IjIiIHk9IjIiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcng9IjE0IiBmaWxsPSJ1cmwoI2phbi1iZykiLz48ZyBjbGlwLXBhdGg9InVybCgjamFuLWNsaXApIj48cGF0aCBkPSJNMTEgNDIgTDUzIDQyIEw1MyA2NCBMMTEgNjQgWiIgZmlsbD0iIzIxMTY0YSIvPjxwYXRoIGQ9Ik0wIDQwIFE0IDQ2IDggNTIgTDUgNjQgTDAgNjQgWiIgZmlsbD0iIzRlMzNiMCIvPjxwYXRoIGQ9Ik02NCA0MCBRNjAgNDYgNTYgNTIgTDU5IDY0IEw2NCA2NCBaIiBmaWxsPSIjNGUzM2IwIi8+PHBhdGggZD0iTTggNjQgTDcgNDMgUTYgMjMgMTIgMTQgTDUyIDE0IFE1OCAyMyA1NyA0MyBMNTYgNjQgWiIgZmlsbD0iI2Y3ZTJkZCIvPjxwYXRoIGQ9Ik0wIDEyIEw5LjUgMTIgUTcuNSAyOCA5LjUgNDYgUTQuNSA0NCAxLjUgMzYgTDAgMjQgWiIgZmlsbD0iIzZkNTJkNiIvPjxwYXRoIGQ9Ik02NCAxMiBMNTQuNSAxMiBRNTYuNSAyOCA1NC41IDQ2IFE1OS41IDQ0IDYyLjUgMzYgTDY0IDI0IFoiIGZpbGw9IiM2ZDUyZDYiLz48cGF0aCBkPSJNMCAwIEw2NCAwIEw2NCAyMyBRNTMgMjcgNDUgMjIgUTQwIDI4IDMzLjUgMjQgUTMyIDE3IDMyIDEyIFEzMC41IDE4IDI2IDI3IFExOCAyOCAxMyAyMiBRNiAyNiAwIDIzIFoiIGZpbGw9IiM4ZjdiZmYiLz48cGF0aCBkPSJNMTggMCBMMjQgMjIgTTQ2IDAgTDQxIDIxIiBzdHJva2U9IiMyYTFhNjYiIHN0cm9rZS13aWR0aD0iMC45IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMCAwIEwxNCAwIEwxMSAxMiBMMCAxNCBaIiBmaWxsPSIjNWE0ZmQ4Ii8+PHBhdGggZD0iTTU1IDAgTDY0IDAgTDY0IDEyIEw1NyAxMSBaIiBmaWxsPSIjZmZkNzZhIi8+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDUuNSwgMTYpIHJvdGF0ZSgxNSkiPjxwYXRoIGQ9Ik0tNy41IDMuMiBMNy41IDMuMiIgc3Ryb2tlPSIjZmZkNzZhIiBzdHJva2Utd2lkdGg9IjEuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTS00IC0yLjYgTC00LjggLTcgTC0xIC00LjUgQTUuMiA1LjIgMCAwIDEgMSAtNC41IEw0LjggLTcgTDQgLTIuNiBBNS4yIDUuMiAwIDEgMSAtNCAtMi42IFoiIGZpbGw9IiMxNzE1M2EiIHN0cm9rZT0iI2M0YjVmZCIgc3Ryb2tlLXdpZHRoPSIwLjk1IiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PHBhdGggZD0iTTAuMiAwLjIgQzEgMC4yIDEuMSAtMC45IDAuMiAtMS4xIEMtMS4xIC0xLjMgLTEuNyAwLjIgLTEuMiAxLjMgQy0wLjUgMi41IDEuNSAyLjcgMi4yIDEuMiBDMi45IC0wLjQgMS45IC0yLjQgLTAuMiAtMi42IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE5LCAzNS41KSByb3RhdGUoMTkpIj48cGF0aCBkPSJNLTYgMCBMNiAwIEM2IDcuNiwgLTYgNy42LCAtNiAwIFoiIGZpbGw9IiM4ZjdiZmYiIHN0cm9rZT0iIzI0MTY0ZCIgc3Ryb2tlLXdpZHRoPSIxLjQ1IiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ1LCAzNS41KSByb3RhdGUoLTE5KSI+PHBhdGggZD0iTS02IDAgTDYgMCBDNiA3LjYsIC02IDcuNiwgLTYgMCBaIiBmaWxsPSIjOGY3YmZmIiBzdHJva2U9IiMyNDE2NGQiIHN0cm9rZS13aWR0aD0iMS40NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvZz48ZyBzdHJva2U9IiNmZjVjOTMiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48cGF0aCBkPSJNMTMgNDcuNSBMMTQuNyA0NS40IE0xNS43IDQ3LjggTDE3LjQgNDUuNyBNMTguNCA0OC4xIEwyMC4xIDQ2Ii8+PHBhdGggZD0iTTQzLjkgNDguMSBMNDUuNiA0NiBNNDYuNiA0Ny44IEw0OC4zIDQ1LjcgTTQ5LjMgNDcuNSBMNTEgNDUuNCIvPjwvZz48cGF0aCBkPSJNMjcgNTIuMiBRMzIgNDguOCAzNyA1Mi4yIiBmaWxsPSJub25lIiBzdHJva2U9IiMyNDE2NGQiIHN0cm9rZS13aWR0aD0iMS42IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L2c+PHJlY3QgeD0iMiIgeT0iMiIgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiByeD0iMTQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzVhNGZkOCIgc3Ryb2tlLXdpZHRoPSIxLjUiLz48L3N2Zz4=
// @match        https://janitorai.com/*
// @match        https://*.janitorai.com/*
// @match        https://jani.com/*
// @match        https://*.jani.com/*
// @connect      *
// @connect      openrouter.ai
// @connect      integrate.api.nvidia.com
// @connect      generativelanguage.googleapis.com
// @connect      ollama.com
// @connect      literouter.com
// @connect      api.literouter.com
// @connect      api.z.ai
// @connect      api.nano-gpt.com
// @connect      apihub.agnes-ai.com
// @connect      composite.lucidity.sh
// @connect      llm.chutes.ai
// @connect      api.voidai.app
// @connect      api.tokenreply.com
// @connect      inference.nebulablock.com
// @connect      api.meganova.ai
// @connect      inference.meganova.ai
// @connect      api.zukijourney.com
// @connect      aihubmix.com
// @connect      api.deepseek.com
// @connect      api.anthropic.com
// @connect      api.cerebras.ai
// @connect      api.groq.com
// @connect      api.mistral.ai
// @connect      api.together.xyz
// @connect      api.x.ai
// @connect      api.moonshot.ai
// @connect      api.moonshot.cn
// @connect      api.venice.ai
// @connect      dashscope.aliyuncs.com
// @connect      api.openai.com
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @grant        unsafeWindow
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_addStyle
// @run-at       document-start
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  var GM_REQ = typeof GM_xmlhttpRequest !== 'undefined'
    ? GM_xmlhttpRequest
    : (typeof GM !== 'undefined' && GM.xmlHttpRequest ? GM.xmlHttpRequest : null);
  if (!GM_REQ) return;

  var win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  if (win.__JANAI_PLUS_LOADED__) return;
  win.__JANAI_PLUS_LOADED__ = true;

  var NativeXHR = win.XMLHttpRequest;
  var NativeFetch = win.fetch;

  var VER = '10.12.2';
  var TAG = '[JanAI+ v' + VER + ']';

  var LOGO_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="JanAI+ Jan mascot logo"><defs><linearGradient id="jan-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#17153a"/><stop offset="1" stop-color="#2a1b4d"/></linearGradient><clipPath id="jan-clip"><rect x="2" y="2" width="60" height="60" rx="14"/></clipPath></defs><rect x="2" y="2" width="60" height="60" rx="14" fill="url(#jan-bg)"/><g clip-path="url(#jan-clip)"><path d="M11 42 L53 42 L53 64 L11 64 Z" fill="#21164a"/><path d="M0 40 Q4 46 8 52 L5 64 L0 64 Z" fill="#4e33b0"/><path d="M64 40 Q60 46 56 52 L59 64 L64 64 Z" fill="#4e33b0"/><path d="M8 64 L7 43 Q6 23 12 14 L52 14 Q58 23 57 43 L56 64 Z" fill="#f7e2dd"/><path d="M0 12 L9.5 12 Q7.5 28 9.5 46 Q4.5 44 1.5 36 L0 24 Z" fill="#6d52d6"/><path d="M64 12 L54.5 12 Q56.5 28 54.5 46 Q59.5 44 62.5 36 L64 24 Z" fill="#6d52d6"/><path d="M0 0 L64 0 L64 23 Q53 27 45 22 Q40 28 33.5 24 Q32 17 32 12 Q30.5 18 26 27 Q18 28 13 22 Q6 26 0 23 Z" fill="#8f7bff"/><path d="M18 0 L24 22 M46 0 L41 21" stroke="#2a1a66" stroke-width="0.9" stroke-linecap="round"/><path d="M0 0 L14 0 L11 12 L0 14 Z" fill="#5a4fd8"/><path d="M55 0 L64 0 L64 12 L57 11 Z" fill="#ffd76a"/><g transform="translate(45.5, 16) rotate(15)"><path d="M-7.5 3.2 L7.5 3.2" stroke="#ffd76a" stroke-width="1.6" stroke-linecap="round"/><path d="M-4 -2.6 L-4.8 -7 L-1 -4.5 A5.2 5.2 0 0 1 1 -4.5 L4.8 -7 L4 -2.6 A5.2 5.2 0 1 1 -4 -2.6 Z" fill="#17153a" stroke="#c4b5fd" stroke-width="0.95" stroke-linejoin="round"/><path d="M0.2 0.2 C1 0.2 1.1 -0.9 0.2 -1.1 C-1.1 -1.3 -1.7 0.2 -1.2 1.3 C-0.5 2.5 1.5 2.7 2.2 1.2 C2.9 -0.4 1.9 -2.4 -0.2 -2.6" fill="none" stroke="#ffffff" stroke-width="1" stroke-linecap="round"/></g><g transform="translate(19, 35.5) rotate(19)"><path d="M-6 0 L6 0 C6 7.6, -6 7.6, -6 0 Z" fill="#8f7bff" stroke="#24164d" stroke-width="1.45" stroke-linejoin="round"/></g><g transform="translate(45, 35.5) rotate(-19)"><path d="M-6 0 L6 0 C6 7.6, -6 7.6, -6 0 Z" fill="#8f7bff" stroke="#24164d" stroke-width="1.45" stroke-linejoin="round"/></g><g stroke="#ff5c93" stroke-width="1" stroke-linecap="round"><path d="M13 47.5 L14.7 45.4 M15.7 47.8 L17.4 45.7 M18.4 48.1 L20.1 46"/><path d="M43.9 48.1 L45.6 46 M46.6 47.8 L48.3 45.7 M49.3 47.5 L51 45.4"/></g><path d="M27 52.2 Q32 48.8 37 52.2" fill="none" stroke="#24164d" stroke-width="1.6" stroke-linecap="round"/></g><rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="#5a4fd8" stroke-width="1.5"/></svg>';

  // ==================================================================
  // 1. SETTINGS & LOGGING
  // ==================================================================
  var DEFAULTS = {
    debug: false,
    // Memory
    // DEPRECATED (v10.9): JanitorAI ships its own "Automatic Memory" recap now.
    // Kept only for the legacy Chat Memory flow, off by default.
    autoSummary: false,
    summaryThreshold: 15,
    summaryAutoSave: true,
    // Chat QoL
    autoRetry: true,
    retryDelay: 3,
    retryMaxAttempts: 5,
    recoverMode: true,
    autoDrafts: true,
    emptySend: true,
    notifSound: true,
    notifVol: 40,
    tokenCounter: true,
    copyMsgBtn: true,
    rerollMinChars: 400,
    rerollMaxTries: 10,
    // Formatting / Cleaner
    cleanStyle: 'off',       // 'off' | 'classic' | 'boldNarr' | 'boldDial' | 'plain'
    stripThinkTags: true,
    stripXmlTags: false,
    fixPromptLeaks: true,
    fixSeparators: true,
    // Site / Appearance
    adBlock: true,
    hideContinue: false,
    hideDisclaimer: false,
    hideDescMedia: false,
    wideChat: false,
    oledBlack: false,
    thinScrollbar: true,
    realNotifLinks: true,
    hideFabWhileTyping: true,
    mobileKbFix: true,
    // API & Key Rotation
    keyRotation: true,
    apiKeyPool: '',          // newline-separated backup Bearer keys
    customHosts: '',         // comma-separated extra proxy hostnames
    disabledPresets: '',     // comma-separated proxy preset ids turned off
    // Tag Blacklist
    tagBlacklist: '',        // comma-separated tags to dim/hide
    blacklistMode: 'dim',    // 'dim' | 'hide'
    // Lorebook / World Info Engine
    lbEnabled: true,
    lbCharBudget: 4000,
    lbScanDepth: 6,
    lbRecursion: 2,
    lbPosition: 'system',    // 'system' | 'before_last'
    // Think-Block Vault (preserves <think> across reload & new messages)
    keepThinkBlocks: true,
    thinkDefaultOpen: false
  };

  var cfg = {};
  for (var dk in DEFAULTS) cfg[dk] = DEFAULTS[dk];
  try {
    var savedCfg = typeof GM_getValue === 'function' ? GM_getValue('jai_cfg', null) : null;
    if (savedCfg) {
      if (typeof savedCfg === 'string') savedCfg = JSON.parse(savedCfg);
      for (var dk2 in DEFAULTS) if (savedCfg && (dk2 in savedCfg)) cfg[dk2] = savedCfg[dk2];
    }
    if (typeof GM_getValue === 'function' && GM_getValue('jai_debug', false)) cfg.debug = true;
  } catch (e) {}

  // v10.9 one-time migration: JanitorAI now has native "Automatic Memory"
  // (Settings → Memory). Force-disable the deprecated JanAI+ Auto-Summary once
  // for existing installs; users can still re-enable it in Tools.
  try {
    if (typeof GM_getValue === 'function' && !GM_getValue('jai_sum_dep', false)) {
      cfg.autoSummary = false;
      if (typeof GM_setValue === 'function') {
        GM_setValue('jai_sum_dep', '1');
        GM_setValue('jai_cfg', JSON.stringify(cfg));
      }
    }
  } catch (e) {}

  var DEBUG = !!cfg.debug;
  function saveCfg() {
    try { if (typeof GM_setValue === 'function') GM_setValue('jai_cfg', JSON.stringify(cfg)); } catch (e) {}
  }
  function dlog() {
    if (!DEBUG) return;
    try { console.log.apply(console, [TAG].concat([].slice.call(arguments))); } catch (e) {}
  }
  function derr() {
    try { console.error.apply(console, [TAG].concat([].slice.call(arguments))); } catch (e) {}
  }

  // Free-tier pools (Composite etc.) can queue a while before the first byte,
  // and pre-first-byte transport hiccups are common — give them room to retry.
  var STREAM_TIMEOUT_MS = 180000;
  var TRANSPORT_RETRY_DELAY_MS = 1000;
  var TRANSPORT_MAX_RETRIES = 2;

  // ==================================================================
  // 2. INDEXEDDB STORAGE (Large data: recovery, drafts, notes, NPCs, pins)
  // ==================================================================
  var IDB = {
    db: null,
    ready: null,
    open: function () {
      if (this.ready) return this.ready;
      var self = this;
      this.ready = new Promise(function (resolve) {
        try {
          if (!win.indexedDB) { resolve(null); return; }
          var req = win.indexedDB.open('JanAIPlusDB', 1);
          req.onupgradeneeded = function (e) {
            var db = e.target.result;
            ['kv', 'drafts', 'notes', 'npcs', 'pins'].forEach(function (name) {
              if (!db.objectStoreNames.contains(name)) db.createObjectStore(name);
            });
          };
          req.onsuccess = function (e) { self.db = e.target.result; resolve(self.db); };
          req.onerror = function () { resolve(null); };
        } catch (err) { resolve(null); }
      });
      return this.ready;
    },
    get: async function (store, key, fallback) {
      var db = await this.open();
      if (!db) {
        try {
          var v = GM_getValue('jai_idb_' + store + '_' + key, null);
          return v != null ? (typeof v === 'string' ? JSON.parse(v) : v) : fallback;
        } catch (e) { return fallback; }
      }
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction(store, 'readonly');
          var r = tx.objectStore(store).get(key);
          r.onsuccess = function () { resolve(r.result !== undefined ? r.result : fallback); };
          r.onerror = function () { resolve(fallback); };
        } catch (e) { resolve(fallback); }
      });
    },
    set: async function (store, key, val) {
      var db = await this.open();
      if (!db) {
        try { GM_setValue('jai_idb_' + store + '_' + key, JSON.stringify(val)); } catch (e) {}
        return;
      }
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction(store, 'readwrite');
          tx.objectStore(store).put(val, key);
          tx.oncomplete = function () { resolve(true); };
          tx.onerror = function () { resolve(false); };
        } catch (e) { resolve(false); }
      });
    },
    del: async function (store, key) {
      var db = await this.open();
      if (!db) { try { GM_deleteValue('jai_idb_' + store + '_' + key); } catch (e) {} return; }
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction(store, 'readwrite');
          tx.objectStore(store).delete(key);
          tx.oncomplete = function () { resolve(true); };
          tx.onerror = function () { resolve(false); };
        } catch (e) { resolve(false); }
      });
    }
  };

  // ==================================================================
  // 3. HELPERS (Locale-safe routing, React value setter, multipart normalizer)
  // ==================================================================
  function jaiLocale() {
    var m = /^\/([a-z]{2})(?=\/|$)/.exec(win.location.pathname);
    return m ? m[1] : '';
  }
  function jaiPath() {
    var lc = jaiLocale();
    return (lc ? win.location.pathname.slice(lc.length + 1) : win.location.pathname) || '/';
  }
  function isOnChatPage() { return /^\/chats\/\d+/.test(jaiPath()); }
  function isOnMyChatsPage() { return /^\/my_chats/.test(jaiPath()); }
  function isOnCharPage() { return /^\/characters\/[0-9a-f-]{36}/i.test(jaiPath()); }
  function chatIdFromUrl() {
    var m = /\/chats\/(\d+)/.exec(win.location.pathname);
    return m ? m[1] : null;
  }
  function charIdFromUrl() {
    var m = /\/characters\/([0-9a-f-]{36})/i.exec(win.location.pathname);
    return m ? m[1] : null;
  }
  function normTxt(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  // Handles string OR OpenAI multipart content arrays (fixes rawContent.replace crash).
  function contentToText(c) {
    if (c == null) return '';
    if (typeof c === 'string') return c;
    if (Array.isArray(c)) {
      return c.map(function (part) {
        if (!part) return '';
        if (typeof part === 'string') return part;
        if (typeof part.text === 'string') return part.text;
        return '';
      }).join('\n');
    }
    return String(c);
  }
  function firePointerClick(el) {
    if (!el) return;
    var r = el.getBoundingClientRect();
    var opts = {
      bubbles: true, cancelable: true, composed: true, view: win,
      clientX: r.x + r.width / 2, clientY: r.y + r.height / 2, button: 0
    };
    try { el.dispatchEvent(new win.PointerEvent('pointerdown', opts)); } catch (e) {}
    try { el.dispatchEvent(new win.MouseEvent('mousedown', opts)); } catch (e) {}
    try { el.dispatchEvent(new win.PointerEvent('pointerup', opts)); } catch (e) {}
    try { el.dispatchEvent(new win.MouseEvent('mouseup', opts)); } catch (e) {}
    if (typeof el.click === 'function') el.click();
    else el.dispatchEvent(new win.MouseEvent('click', opts));
  }
  function setReactVal(el, value) {
    var proto = el.tagName === 'TEXTAREA' ? win.HTMLTextAreaElement.prototype : win.HTMLInputElement.prototype;
    var desc = Object.getOwnPropertyDescriptor(proto, 'value');
    if (desc && desc.set) desc.set.call(el, value);
    else el.value = value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function findClickable(root, re, exact) {
    if (!root) return null;
    var nodes = root.querySelectorAll('button, [role="button"], [role="menuitem"], [role="option"], [role="tab"], a, label, li');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.offsetParent && el.getClientRects().length === 0) continue;
      var t = normTxt((el.getAttribute('aria-label') || '') + ' ' + (el.textContent || ''));
      if (!t) continue;
      if (exact ? t === re.source : re.test(t)) return el;
    }
    return null;
  }
  function waitFor(predicate, timeoutMs) {
    return new Promise(function (resolve) {
      var waited = 0;
      var iv = setInterval(function () {
        var v = null;
        try { v = predicate(); } catch (e) {}
        if (v) { clearInterval(iv); resolve(v); return; }
        waited += 150;
        if (waited >= timeoutMs) { clearInterval(iv); resolve(null); }
      }, 150);
    });
  }
  function logoDataUri() {
    return 'data:image/svg+xml;base64,' + win.btoa(unescape(encodeURIComponent(LOGO_SVG)));
  }
  function download(name, textOrBlob, mime) {
    try {
      var blob = (textOrBlob instanceof win.Blob) ? textOrBlob : new win.Blob([textOrBlob], { type: mime || 'text/plain' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1200);
    } catch (e) { derr('Download failed:', e && e.message); }
  }

  var toastTimer = null;
  function toast(msg, ms) {
    var host = document.getElementById('jai-toast');
    if (!host) {
      host = document.createElement('div');
      host.id = 'jai-toast';
      host.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483647;' +
        'background:#17153a;color:#e6e0ff;border:1px solid #5a4fd8;border-radius:10px;padding:8px 14px;' +
        'font:13px/1.4 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.45);pointer-events:none;' +
        'max-width:88vw;text-align:center;opacity:0;transition:opacity .18s ease;';
      (document.body || document.documentElement).appendChild(host);
    }
    host.textContent = msg;
    host.style.opacity = '1';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { host.style.opacity = '0'; }, ms || 3600);
  }

  // ==================================================================
  // 4. REACT HYDRATION GUARD & FIBER BRIDGE (from HEAVENLY hvn-hydrate.js)
  // Prevents React #418/#422 hydration errors and reads internal props safely.
  // ==================================================================
  function isReactHydrated() {
    var root = document.getElementById('root');
    if (!root) return false;
    var key = Object.keys(root).find(function (k) { return k.indexOf('__reactContainer$') === 0; });
    var top = key && root[key] && root[key].stateNode && root[key].stateNode.current;
    if (!top || (top.memoizedState && top.memoizedState.isDehydrated !== false)) return false;
    var stack = [top.child];
    while (stack.length) {
      var f = stack.pop();
      if (!f) continue;
      if (f.tag === 13 && f.memoizedState && f.memoizedState.dehydrated) return false;
      stack.push(f.sibling, f.child);
    }
    return true;
  }
  function waitForHydration(timeoutMs) {
    return new Promise(function (resolve) {
      var left = Math.ceil((timeoutMs || 4500) / 50);
      (function poll() {
        if (isReactHydrated()) return resolve(true);
        if (--left <= 0) return resolve(false);
        setTimeout(poll, 50);
      })();
    });
  }
  function getFiber(el) {
    if (!el) return null;
    var k = Object.keys(el).find(function (x) { return x.indexOf('__reactFiber') === 0; });
    return k ? el[k] : null;
  }
  function getMsgInfoFromFiber(li) {
    for (var f = getFiber(li), i = 0; f && i < 20; f = f.return, i++) {
      var m = f.memoizedProps && f.memoizedProps.message;
      if (m && m.id != null) return { id: String(m.id), chatId: String(m.chat_id || ''), isBot: !!m.is_bot, raw: m };
    }
    return null;
  }
  function getNotifUrlFromFiber(el) {
    for (var f = getFiber(el), i = 0; f && i < 10; f = f.return, i++) {
      var u = f.memoizedProps && f.memoizedProps.notification &&
        f.memoizedProps.notification.redirect && f.memoizedProps.notification.redirect.url;
      if (typeof u === 'string' && u) return u;
    }
    return null;
  }
  function getCharInfoFromFiber(el) {
    var id = charIdFromUrl();
    if (!id) return null;
    for (var f = getFiber(el), i = 0; f && i < 12; f = f.return, i++) {
      var c = f.memoizedProps && f.memoizedProps.parentStore && f.memoizedProps.parentStore.character;
      if (c && c.id === id) return c;
    }
    return null;
  }
  // Supports both TanStack-style virtualizer (2026-11+) and react-virtuoso.
  function scrollToChatIndex(row, index) {
    var has = function (o) { return o && typeof o.scrollToIndex === 'function' ? o : null; };
    for (var f = getFiber(row), i = 0; f && i < 60; f = f.return, i++) {
      var hit = has(f.ref && f.ref.current) || has(f.stateNode);
      if (!hit) {
        for (var h = f.memoizedState, j = 0; h && typeof h === 'object' && 'next' in h && j < 80; h = h.next, j++) {
          hit = has(h.memoizedState) || has(h.memoizedState && h.memoizedState.current);
          if (hit) break;
        }
      }
      if (hit) {
        if (typeof hit.measureElement === 'function') hit.scrollToIndex(index, { align: 'center' });
        else hit.scrollToIndex({ index: index, align: 'center', behavior: 'smooth' });
        return true;
      }
    }
    return false;
  }

  // ==================================================================
  // 5. AUTH SNIFFER, CHAT PAYLOAD & CHARACTER CAPTURE STATE
  // Dual HttpOnly-safe capture: dynamic Supabase cookie scan + header sniffing.
  // NEVER sends captured JanitorAI session tokens to third-party AI hosts.
  // ==================================================================
  var authState = { bearer: null, appVersion: null };
  var chatLog = { chatId: null, raw: null, messages: [], name: '', personaName: '', character: null };
  var capturedPrompt = { system: '', firstMessage: '', rawMessages: null, ts: 0 };

  function noteJaiHeader(name, value) {
    if (!name || typeof value !== 'string') return;
    var n = name.toLowerCase();
    if (n === 'authorization') {
      var m = /^Bearer\s+(.+)$/i.exec(value);
      if (m && m[1].length > 80) authState.bearer = m[1];
    } else if (n === 'x-app-version' && /^\d+\.\d+\.\d+/.test(value)) {
      authState.appVersion = value;
    }
  }
  function scanHeadersForAuth(h) {
    try {
      if (!h) return;
      if (typeof win.Headers !== 'undefined' && h instanceof win.Headers) {
        h.forEach(function (v, k) { noteJaiHeader(k, v); });
      } else if (Array.isArray(h)) {
        for (var i = 0; i < h.length; i++) noteJaiHeader(h[i][0], h[i][1]);
      } else if (typeof h === 'object') {
        Object.keys(h).forEach(function (k) { noteJaiHeader(k, h[k]); });
      }
    } catch (e) {}
  }
  function getSupabaseCookieToken() {
    try {
      var parts = document.cookie.split(/;\s*/);
      var groups = {};
      for (var i = 0; i < parts.length; i++) {
        var eq = parts[i].indexOf('=');
        if (eq < 0) continue;
        var k = parts[i].slice(0, eq);
        var v = parts[i].slice(eq + 1);
        var m = /^(sb-[a-z0-9-]+-auth-token)(?:\.(\d+))?$/i.exec(k);
        if (!m) continue;
        if (!groups[m[1]]) groups[m[1]] = [];
        groups[m[1]][m[2] ? parseInt(m[2], 10) : 0] = decodeURIComponent(v);
      }
      var names = Object.keys(groups);
      for (var j = 0; j < names.length; j++) {
        var raw = groups[names[j]].join('').replace(/^base64-/, '');
        if (!raw) continue;
        try {
          var parsed = JSON.parse(raw[0] === '{' ? raw : atob(raw));
          if (parsed && parsed.access_token) return parsed.access_token;
        } catch (e) {}
      }
    } catch (e) {}
    return null;
  }
  function getJaiToken() { return authState.bearer || getSupabaseCookieToken(); }

  function isChatPayloadUrl(url) {
    if (typeof url !== 'string') return false;
    if (url.indexOf('janitorai.com') < 0 && url.indexOf('jani.com') < 0 && url[0] !== '/') return false;
    var path = url.split('?')[0];
    var last = path.split('/').pop();
    return /^\d+$/.test(last) && /\/chats\//.test(path);
  }
  // GET /chats/{id}/messages?page=N (history pages) and POST /chats/{id}/messages
  // (each saved message) — the SPA serves partial history through these, so
  // capturing them keeps chatLog complete without a page refresh.
  function isChatMessagesUrl(url) {
    if (typeof url !== 'string') return false;
    if (url.indexOf('janitorai.com') < 0 && url.indexOf('jani.com') < 0 && url[0] !== '/') return false;
    return /\/chats\/\d+\/messages(?:[/?#]|$)/i.test(url);
  }
  function chatIdFromMessagesUrl(url) {
    var m = /\/chats\/(\d+)\/messages/i.exec(String(url || ''));
    return m ? m[1] : null;
  }
  function ingestChatPayload(chatId, data) {
    try {
      if (!data || typeof data !== 'object') return false;
      var msgs = data.chatMessages || data.messages;
      if (!Array.isArray(msgs)) return false;
      var valid = msgs.filter(function (m) { return m && typeof m.message === 'string' && typeof m.is_bot === 'boolean'; });
      if (!valid.length) return false;
      chatLog.chatId = String(chatId || '');
      chatLog.raw = data;
      chatLog.messages = valid;
      if (data.chat) {
        chatLog.name = data.chat.character_name || data.chat.name || chatLog.name;
        chatLog.personaName = data.chat.persona_name || (data.persona && data.persona.name) || chatLog.personaName;
      }
      if (data.character) chatLog.character = data.character;
      dlog('Captured chat payload:', valid.length, 'msgs (chat', chatLog.chatId, ')');
      setTimeout(syncTokenBadge, 50);
      return true;
    } catch (e) { return false; }
  }
  function onChatPayload(url, text) {
    try {
      var data = typeof text === 'string' ? JSON.parse(text) : text;
      var idm = /\/chats\/(\d+)/.exec(String(url || ''));
      ingestChatPayload(idm ? idm[1] : chatIdFromUrl(), data);
    } catch (e) {}
  }
  function sortChatLogById() {
    var ms = chatLog.messages;
    var numeric = ms.length > 1 && ms.every(function (m) { return m.id != null && !isNaN(Number(m.id)); });
    if (numeric) ms.sort(function (a, b) { return Number(a.id) - Number(b.id); });
  }
  function mergeChatMessages(chatId, msgs) {
    try {
      if (!chatId || !Array.isArray(msgs)) return false;
      var valid = msgs.filter(function (m) { return m && typeof m.message === 'string' && typeof m.is_bot === 'boolean' && m.id != null; });
      if (!valid.length) return false;
      if (!chatLog.messages.length) {
        chatLog.chatId = String(chatId);
        chatLog.messages = valid;
        sortChatLogById();
        dlog('Merged chat page:', valid.length, 'msgs (chat', chatId, ')');
        return true;
      }
      if (String(chatLog.chatId) !== String(chatId)) return false;
      var byId = {};
      for (var i = 0; i < chatLog.messages.length; i++) {
        if (chatLog.messages[i].id != null) byId[String(chatLog.messages[i].id)] = i;
      }
      var added = false;
      for (var j = 0; j < valid.length; j++) {
        var m = valid[j];
        var k = byId[String(m.id)];
        if (k === undefined) { chatLog.messages.push(m); byId[String(m.id)] = chatLog.messages.length - 1; added = true; }
        else if (chatLog.messages[k].message !== m.message) { chatLog.messages[k] = m; added = true; }
      }
      if (added) { sortChatLogById(); dlog('Merged chat page: now', chatLog.messages.length, 'msgs (chat', chatId, ')'); }
      return added;
    } catch (e) { return false; }
  }
  // Single saved message object (POST /messages response) or a history page
  // (array) — routed to merge; full chat payloads go to ingest (replace).
  function handleCapturedChatApi(url, text) {
    try {
      var data = typeof text === 'string' ? JSON.parse(text) : text;
      if (!data) return;
      if (Array.isArray(data)) {
        mergeChatMessages(chatIdFromMessagesUrl(url) || chatIdFromUrl(), data);
        return;
      }
      if (data.chatMessages || data.messages) {
        var idm = /\/chats\/(\d+)/.exec(String(url || ''));
        ingestChatPayload(idm ? idm[1] : chatIdFromUrl(), data);
        return;
      }
      if (data.id != null && typeof data.message === 'string' && typeof data.is_bot === 'boolean') {
        var cid = String(data.chat_id || chatIdFromMessagesUrl(url) || chatIdFromUrl() || '');
        if (mergeChatMessages(cid, [data])) setTimeout(syncTokenBadge, 50);
      }
    } catch (e) {}
  }
  async function fetchChatPayload(chatId) {
    var id = String(chatId || '');
    if (!id || !/^\d+$/.test(id)) return null;
    try {
      var headers = { accept: 'application/json' };
      var tok = getJaiToken();
      if (tok) headers.authorization = 'Bearer ' + tok;
      var res = await win.fetch(win.location.origin + '/hampter/chats/' + id, {
        method: 'GET', headers: headers, credentials: 'include'
      });
      if (!res || !res.ok) return null;
      var txt = await res.text();
      return JSON.parse(txt);
    } catch (e) { return null; }
  }
  var CHATLOG_SYNC = { timer: null, pending: null, lastOkTs: 0, lastId: null, inFlight: false };
  function scheduleChatLogRefresh(chatId, delayMs) {
    if (!chatId) return;
    CHATLOG_SYNC.pending = String(chatId);
    clearTimeout(CHATLOG_SYNC.timer);
    CHATLOG_SYNC.timer = setTimeout(function () { refreshChatLog(CHATLOG_SYNC.pending); }, delayMs || 700);
  }
  async function refreshChatLog(chatId, force) {
    var id = String(chatId || chatIdFromUrl() || '');
    if (!id) return false;
    if (!force && CHATLOG_SYNC.lastId === id && chatLog.chatId === id &&
        chatLog.messages.length && Date.now() - CHATLOG_SYNC.lastOkTs < 10000) return true;
    if (CHATLOG_SYNC.inFlight) return false;
    CHATLOG_SYNC.inFlight = true;
    try {
      var data = await fetchChatPayload(id);
      if (data && Array.isArray(data.chatMessages || data.messages) && (data.chatMessages || data.messages).length) {
        ingestChatPayload(id, data);
        CHATLOG_SYNC.lastOkTs = Date.now();
        CHATLOG_SYNC.lastId = id;
        setTimeout(injectSavedThinkBlocks, 200);
        return true;
      }
      return false;
    } finally {
      CHATLOG_SYNC.inFlight = false;
    }
  }
  function captureOutgoingLlmPayload(bodyStr) {
    try {
      if (!bodyStr || typeof bodyStr !== 'string') return;
      var body = JSON.parse(bodyStr);
      if (!body || !Array.isArray(body.messages)) return;
      var sys = body.messages.find(function (m) { return m && m.role === 'system'; });
      var firstBot = body.messages.find(function (m) { return m && m.role === 'assistant'; });
      if (sys) capturedPrompt.system = contentToText(sys.content);
      if (firstBot) capturedPrompt.firstMessage = contentToText(firstBot.content);
      capturedPrompt.rawMessages = body.messages;
      capturedPrompt.ts = Date.now();
      dlog('Captured outgoing prompt payload (system chars:', capturedPrompt.system.length, ')');
    } catch (e) {}
  }

  // ==================================================================
  // 5B. SILLYTAVERN WORLD INFO LOREBOOK INJECTOR & PROMPT LINTER
  // Supports ST World Info JSON ({ entries: {...} | [...] }) and CCv2 character_book.
  // Implements: primary/secondary keys (regex or text), selectiveLogic (0-3),
  // constant entries, recursion passes, sticky/cooldown state, probability, char budget.
  // ==================================================================
  var LB = {
    books: [],          // [{ id, name, enabled, entries: [...] }]
    state: {},          // chatId -> { entryKey: { stickyLeft, cooldownLeft } }
    lastTrace: null,    // { ts, injected: [], dropped: [], cooldown: [], recursionPasses, charsAdded, totalBudget }
    lastPayload: null,  // full outgoing JSON object snapshot (sanitized: no API keys)
    loaded: false
  };

  function normalizeLbEntry(raw, bookId, idx) {
    if (!raw || typeof raw !== 'object') return null;
    var content = typeof raw.content === 'string' ? raw.content.trim() : '';
    if (!content) return null;
    var toArr = function (v) {
      if (Array.isArray(v)) return v.map(function (x) { return String(x || '').trim(); }).filter(Boolean);
      if (typeof v === 'string') return v.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
      return [];
    };
    var keys = toArr(raw.key || raw.keys);
    var secKeys = toArr(raw.keysecondary || raw.secondary_keys);
    var disabled = raw.disable === true || raw.enabled === false;
    var uid = raw.uid != null ? String(raw.uid) : String(idx);
    return {
      keyId: bookId + ':' + uid,
      name: String(raw.comment || raw.name || keys[0] || ('Entry ' + uid)).slice(0, 80),
      keys: keys,
      secondaryKeys: secKeys,
      selective: !!raw.selective && secKeys.length > 0,
      selectiveLogic: typeof raw.selectiveLogic === 'number' ? raw.selectiveLogic : 0, // 0:AND_ANY 1:NOT_ALL 2:NOT_ANY 3:AND_ALL
      content: content,
      constant: !!raw.constant,
      disabled: disabled,
      order: typeof raw.order === 'number' ? raw.order : (typeof raw.insertion_order === 'number' ? raw.insertion_order : 100),
      probability: typeof raw.probability === 'number' ? raw.probability : 100,
      useProbability: raw.useProbability !== false,
      sticky: Math.max(0, parseInt(raw.sticky, 10) || 0),
      cooldown: Math.max(0, parseInt(raw.cooldown, 10) || 0),
      excludeRecursion: !!raw.excludeRecursion,
      preventRecursion: !!raw.preventRecursion
    };
  }

  function parseLorebookJson(text, fallbackName) {
    var obj = typeof text === 'string' ? JSON.parse(text) : text;
    if (obj && obj.data && obj.data.character_book) obj = obj.data.character_book;
    var rawEntries = obj && obj.entries ? obj.entries : (Array.isArray(obj) ? obj : null);
    if (!rawEntries) throw new Error('No "entries" found in JSON.');
    var arr = Array.isArray(rawEntries) ? rawEntries : Object.keys(rawEntries).map(function (k) { return rawEntries[k]; });
    var bookId = 'lb_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    var entries = [];
    for (var i = 0; i < arr.length; i++) {
      var e = normalizeLbEntry(arr[i], bookId, i);
      if (e) entries.push(e);
    }
    if (!entries.length) throw new Error('No valid non-empty entries found.');
    return { id: bookId, name: String((obj && obj.name) || fallbackName || 'Lorebook'), enabled: true, entries: entries };
  }

  async function loadLorebooks() {
    var saved = await IDB.get('kv', 'lorebooks', []);
    if (Array.isArray(saved)) LB.books = saved;
    var st = await IDB.get('kv', 'lorebook_state', {});
    if (st && typeof st === 'object') LB.state = st;
    LB.loaded = true;
    dlog('Lorebooks loaded:', LB.books.length);
  }
  function saveLorebooks() { return IDB.set('kv', 'lorebooks', LB.books); }
  function saveLbState() { return IDB.set('kv', 'lorebook_state', LB.state); }
  loadLorebooks();

  function keyMatchesText(pattern, text, textLower) {
    if (!pattern) return false;
    if (pattern.charAt(0) === '/' && pattern.lastIndexOf('/') > 0) {
      var last = pattern.lastIndexOf('/');
      try {
        var rx = new RegExp(pattern.slice(1, last), pattern.slice(last + 1) || 'i');
        return rx.test(text);
      } catch (e) {}
    }
    return textLower.indexOf(pattern.toLowerCase()) >= 0;
  }

  function evalEntryMatch(entry, scanText, scanLower) {
    if (entry.constant) return 'constant';
    var primHit = entry.keys.some(function (k) { return keyMatchesText(k, scanText, scanLower); });
    if (!primHit) return null;
    if (!entry.selective || !entry.secondaryKeys.length) return 'primary';
    var hits = entry.secondaryKeys.map(function (k) { return keyMatchesText(k, scanText, scanLower); });
    var any = hits.some(Boolean), all = hits.every(Boolean);
    var logic = entry.selectiveLogic;
    if (logic === 0 && !any) return null;        // AND_ANY
    if (logic === 1 && all) return null;         // NOT_ALL
    if (logic === 2 && any) return null;         // NOT_ANY
    if (logic === 3 && !all) return null;        // AND_ALL
    return 'selective';
  }

  function applyLorebookToBody(bodyStr) {
    if (!bodyStr || typeof bodyStr !== 'string') return bodyStr;
    var body;
    try { body = JSON.parse(bodyStr); } catch (e) { return bodyStr; }
    if (!body || !Array.isArray(body.messages)) return bodyStr;

    // Save sanitized snapshot for Prompt Inspector
    LB.lastPayload = body;
    captureOutgoingLlmPayload(bodyStr);

    if (!cfg.lbEnabled || !LB.books.length) return bodyStr;
    var activeEntries = [];
    for (var b = 0; b < LB.books.length; b++) {
      if (!LB.books[b].enabled) continue;
      for (var j = 0; j < LB.books[b].entries.length; j++) {
        var en = LB.books[b].entries[j];
        if (!en.disabled) activeEntries.push(en);
      }
    }
    if (!activeEntries.length) return bodyStr;

    var chatId = chatIdFromUrl() || 'global';
    if (!LB.state[chatId]) LB.state[chatId] = {};
    var cState = LB.state[chatId];

    // Tick down existing sticky/cooldown timers from prior turn
    Object.keys(cState).forEach(function (k) {
      var st = cState[k];
      if (!st) return;
      if (st.stickyLeft > 0) st.stickyLeft -= 1;
      else if (st.cooldownLeft > 0) st.cooldownLeft -= 1;
      if (st.stickyLeft <= 0 && st.cooldownLeft <= 0) delete cState[k];
    });

    var depth = Math.max(1, cfg.lbScanDepth || 6);
    var recent = body.messages.slice(-depth);
    var baseScan = recent.map(function (m) { return contentToText(m && m.content); }).join('\n');
    var baseLower = baseScan.toLowerCase();

    var triggered = {}; // keyId -> { entry, reason }
    var cooldownSkipped = [];

    // Pass 0: constant, sticky, and direct matches
    for (var i = 0; i < activeEntries.length; i++) {
      var entry = activeEntries[i];
      var st = cState[entry.keyId];
      if (st && st.stickyLeft > 0) {
        triggered[entry.keyId] = { entry: entry, reason: 'sticky(' + st.stickyLeft + ')' };
        continue;
      }
      if (st && st.cooldownLeft > 0 && !entry.constant) {
        cooldownSkipped.push(entry.name + ' (' + st.cooldownLeft + ')');
        continue;
      }
      var hit = evalEntryMatch(entry, baseScan, baseLower);
      if (hit) {
        if (entry.useProbability && entry.probability < 100 && Math.random() * 100 > entry.probability) continue;
        triggered[entry.keyId] = { entry: entry, reason: hit };
      }
    }

    // Recursion passes: scan newly triggered entry contents
    var maxPasses = Math.max(0, Math.min(5, cfg.lbRecursion || 2));
    var passesDone = 0;
    for (var p = 1; p <= maxPasses; p++) {
      var recText = Object.keys(triggered)
        .filter(function (k) { return !triggered[k].entry.preventRecursion; })
        .map(function (k) { return triggered[k].entry.content; })
        .join('\n');
      if (!recText) break;
      var recLower = recText.toLowerCase();
      var addedAny = false;
      for (var r = 0; r < activeEntries.length; r++) {
        var re = activeEntries[r];
        if (triggered[re.keyId] || re.excludeRecursion || re.constant) continue;
        var rst = cState[re.keyId];
        if (rst && rst.cooldownLeft > 0) continue;
        if (evalEntryMatch(re, recText, recLower)) {
          if (re.useProbability && re.probability < 100 && Math.random() * 100 > re.probability) continue;
          triggered[re.keyId] = { entry: re, reason: 'recursive(p' + p + ')' };
          addedAny = true;
        }
      }
      if (addedAny) passesDone = p;
      else break;
    }

    // Sort: constant first, then higher order first
    var list = Object.keys(triggered).map(function (k) { return triggered[k]; });
    list.sort(function (a, b) {
      if (a.entry.constant !== b.entry.constant) return a.entry.constant ? -1 : 1;
      return b.entry.order - a.entry.order;
    });

    // Enforce char budget
    var budget = Math.max(200, cfg.lbCharBudget || 4000);
    var used = 0, injected = [], dropped = [];
    for (var x = 0; x < list.length; x++) {
      var item = list[x];
      var len = item.entry.content.length;
      if (used + len > budget) { dropped.push(item.entry.name + ' (' + len + 'c)'); continue; }
      used += len;
      injected.push({ name: item.entry.name, reason: item.reason, chars: len, content: item.entry.content });
      if (item.entry.sticky > 0 || item.entry.cooldown > 0) {
        cState[item.entry.keyId] = { stickyLeft: item.entry.sticky, cooldownLeft: item.entry.cooldown };
      }
    }
    saveLbState();

    LB.lastTrace = {
      ts: Date.now(),
      injected: injected.map(function (i) { return { name: i.name, reason: i.reason, chars: i.chars }; }),
      dropped: dropped,
      cooldown: cooldownSkipped,
      recursionPasses: passesDone,
      charsAdded: used,
      tokensAdded: injected.reduce(function (a, i) { return a + estTokens(i.content); }, 0),
      totalBudget: budget
    };

    if (!injected.length) return bodyStr;
    var block = '[World Info]\n' + injected.map(function (i) { return i.content; }).join('\n\n');

    // Inject at configured position
    if (cfg.lbPosition === 'before_last' && body.messages.length >= 1) {
      var ins = Math.max(0, body.messages.length - 1);
      body.messages.splice(ins, 0, { role: 'system', content: block });
    } else {
      var sysIdx = body.messages.findIndex(function (m) { return m && m.role === 'system'; });
      if (sysIdx >= 0) {
        var existing = body.messages[sysIdx].content;
        if (Array.isArray(existing)) body.messages[sysIdx].content = existing.concat([{ type: 'text', text: '\n\n' + block }]);
        else body.messages[sysIdx].content = contentToText(existing) + '\n\n' + block;
      } else {
        body.messages.unshift({ role: 'system', content: block });
      }
    }

    LB.lastPayload = body;
    dlog('Lorebook injected:', injected.length, 'entries,', used + '/' + budget, 'chars');
    return JSON.stringify(body);
  }

  function lintPayload(body) {
    var issues = [];
    if (!body || !Array.isArray(body.messages)) return [{ level: 'warn', msg: 'No outgoing payload captured yet — send a message first.' }];
    var sysChars = 0, totalChars = 0, hasMultipart = false;
    var lastRole = null;
    for (var i = 0; i < body.messages.length; i++) {
      var m = body.messages[i];
      if (!m) continue;
      if (Array.isArray(m.content)) hasMultipart = true;
      var txt = contentToText(m.content);
      totalChars += txt.length;
      if (m.role === 'system') sysChars += txt.length;
      if (/\{\{(?:char|user|random:[^}]+)\}\}/i.test(txt)) {
        issues.push({ level: 'warn', msg: 'Unreplaced {{macro}} found in msg #' + (i + 1) + ' (' + m.role + ').' });
      }
      if (lastRole && lastRole === m.role && m.role !== 'system') {
        issues.push({ level: 'info', msg: 'Consecutive "' + m.role + '" messages at #' + i + '/#' + (i + 1) + '.' });
      }
      lastRole = m.role;
    }
    if (sysChars === 0) issues.push({ level: 'warn', msg: 'System prompt is empty.' });
    if (sysChars > 16000) issues.push({ level: 'warn', msg: 'Large system prompt (' + sysChars + ' chars) may dilute recent context.' });
    if (totalChars > 48000) issues.push({ level: 'warn', msg: 'Very large total prompt (' + totalChars + ' chars ≈ ' + fmtNum(body.messages.reduce(function (a, x) { return a + estTokens(contentToText(x && x.content)); }, 0)) + ' tok).' });
    if (hasMultipart) issues.push({ level: 'info', msg: 'Multipart content array detected (safely normalized).' });
    if (LB.lastTrace && LB.lastTrace.dropped.length) {
      issues.push({ level: 'warn', msg: 'Lorebook dropped ' + LB.lastTrace.dropped.length + ' entry(s) due to char budget (' + LB.lastTrace.totalBudget + ').' });
    }
    if (!issues.length) issues.push({ level: 'ok', msg: 'All prompt health checks passed.' });
    return issues;
  }

  function openLorebookPanel() {
    var old = document.getElementById('jai-lb-panel');
    if (old) { old.remove(); return; }
    var h = document.createElement('div');
    h.id = 'jai-lb-panel'; h.className = 'jai-float';
    h.style.width = '370px';
    function render() {
      var listHtml = LB.books.map(function (b, idx) {
        return '<div style="display:flex;align-items:center;gap:6px;border:1px solid #2a1b4d;border-radius:8px;padding:6px 8px;margin-bottom:6px;">' +
          '<input type="checkbox" data-tog="' + idx + '"' + (b.enabled ? ' checked' : '') + '>' +
          '<div style="flex:1;min-width:0;"><b style="color:#c4b5fd;font-size:12px;">' + escHtml(b.name) + '</b>' +
          '<div style="font-size:11px;color:#9d8fd6;">' + b.entries.length + ' entries</div></div>' +
          '<button data-del="' + idx + '" style="background:none;border:none;color:#ff5c93;cursor:pointer;font-size:14px;">×</button></div>';
      }).join('') || '<div style="color:#9d8fd6;font-size:12px;margin-bottom:8px;">No lorebooks imported yet.</div>';
      h.innerHTML =
        '<div style="display:flex;align-items:center;margin-bottom:8px;"><b style="color:#ffd76a;">Lorebooks (World Info)</b>' +
        '<button data-x style="margin-left:auto;background:none;border:none;color:#8f7bff;font-size:16px;cursor:pointer;">×</button></div>' +
        listHtml +
        '<input type="file" data-file accept=".json" style="margin-bottom:6px;font-size:11px;">' +
        '<textarea data-paste rows="4" placeholder="Or paste SillyTavern World Info JSON here..." style="margin-bottom:6px;font-family:monospace;font-size:11px;"></textarea>' +
        '<div style="display:flex;gap:6px;">' +
        '<button data-import style="flex:1;background:#24164d;border:1px solid #5a4fd8;color:#ffd76a;border-radius:6px;padding:5px;cursor:pointer;font-size:12px;">Import JSON</button>' +
        '<button data-insp style="flex:1;background:#24164d;border:1px solid #3a2b6d;color:#e6e0ff;border-radius:6px;padding:5px;cursor:pointer;font-size:12px;">Prompt Inspector</button></div>';
      h.querySelector('[data-x]').addEventListener('click', function () { h.remove(); });
      h.querySelectorAll('[data-tog]').forEach(function (cb) {
        cb.addEventListener('change', function () {
          LB.books[parseInt(cb.dataset.tog, 10)].enabled = cb.checked; saveLorebooks();
        });
      });
      h.querySelectorAll('[data-del]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          LB.books.splice(parseInt(btn.dataset.del, 10), 1); saveLorebooks(); render();
        });
      });
      h.querySelector('[data-file]').addEventListener('change', function (e) {
        var f = e.target.files && e.target.files[0];
        if (!f) return;
        f.text().then(function (t) {
          var book = parseLorebookJson(t, f.name.replace(/\.json$/i, ''));
          LB.books.push(book); saveLorebooks(); render();
          toast('JanAI+: imported "' + book.name + '" (' + book.entries.length + ' entries) ✓');
        }).catch(function (err) { toast('JanAI+: import failed — ' + err.message); });
      });
      h.querySelector('[data-import]').addEventListener('click', function () {
        var txt = h.querySelector('[data-paste]').value.trim();
        if (!txt) return;
        try {
          var book = parseLorebookJson(txt, 'Pasted Lorebook');
          LB.books.push(book); saveLorebooks(); render();
          toast('JanAI+: imported "' + book.name + '" (' + book.entries.length + ' entries) ✓');
        } catch (err) { toast('JanAI+: invalid JSON — ' + err.message); }
      });
      h.querySelector('[data-insp]').addEventListener('click', openPromptInspector);
    }
    render();
    document.body.appendChild(h);
  }

  function openPromptInspector() {
    var old = document.getElementById('jai-inspector');
    if (old) { old.remove(); return; }
    var body = LB.lastPayload;
    var issues = lintPayload(body);
    var totalChars = body && Array.isArray(body.messages)
      ? body.messages.reduce(function (a, m) { return a + contentToText(m && m.content).length; }, 0)
      : 0;
    var issueColor = { ok: '#4ade80', info: '#8f7bff', warn: '#ffd76a' };
    var issuesHtml = issues.map(function (it) {
      return '<div style="font-size:11px;color:' + (issueColor[it.level] || '#e6e0ff') + ';margin-bottom:3px;">• ' + escHtml(it.msg) + '</div>';
    }).join('');
    var tr = LB.lastTrace;
    var traceHtml = tr
      ? '<div style="font-size:11px;color:#c4b5fd;margin:6px 0 4px;"><b>Last Lorebook Injection:</b> ' + tr.charsAdded + '/' + tr.totalBudget + ' chars (recursion: ' + tr.recursionPasses + ')</div>' +
        (tr.injected.map(function (i) { return '<div style="font-size:11px;color:#4ade80;">+ ' + escHtml(i.name) + ' [' + escHtml(i.reason) + ', ' + i.chars + 'c]</div>'; }).join('') || '<div style="font-size:11px;color:#9d8fd6;">No entries triggered.</div>') +
        (tr.dropped.length ? '<div style="font-size:11px;color:#ff5c93;">Dropped (budget): ' + escHtml(tr.dropped.join(', ')) + '</div>' : '') +
        (tr.cooldown.length ? '<div style="font-size:11px;color:#9d8fd6;">Cooldown: ' + escHtml(tr.cooldown.join(', ')) + '</div>' : '')
      : '<div style="font-size:11px;color:#9d8fd6;margin:6px 0;">No lorebook trace yet.</div>';
    var msgsHtml = body && Array.isArray(body.messages)
      ? body.messages.map(function (m, idx) {
          var t = contentToText(m && m.content);
          return '<details style="border:1px solid #2a1b4d;border-radius:6px;padding:4px 6px;margin-bottom:4px;">' +
            '<summary style="cursor:pointer;font-size:11px;color:#c4b5fd;">#' + (idx + 1) + ' <b>' + escHtml(m.role) + '</b> — ' + t.length + 'c (≈' + estTokens(t) + ' tok)</summary>' +
            '<div style="white-space:pre-wrap;word-break:break-word;font-size:11px;max-height:120px;overflow:auto;margin-top:4px;color:#e6e0ff;">' + escHtml(t.slice(0, 4000)) + (t.length > 4000 ? '…' : '') + '</div></details>';
        }).join('')
      : '<div style="font-size:12px;color:#9d8fd6;">Send a message through a bypassed provider to inspect the live payload.</div>';

    var h = document.createElement('div');
    h.id = 'jai-inspector'; h.className = 'jai-float';
    h.style.width = '420px'; h.style.maxHeight = '70vh';
    h.innerHTML =
      '<div style="display:flex;align-items:center;margin-bottom:8px;"><b style="color:#ffd76a;">Prompt Inspector & Linter</b>' +
      '<button data-x style="margin-left:auto;background:none;border:none;color:#8f7bff;font-size:16px;cursor:pointer;">×</button></div>' +
      '<div style="font-size:11px;color:#9d8fd6;margin-bottom:6px;">Model: ' + escHtml((body && body.model) || '—') + ' | Total: ' + totalChars + ' chars (≈' + fmtNum(body.messages.reduce(function (a, x) { return a + estTokens(contentToText(x && x.content)); }, 0)) + ' tok) | Msgs: ' + ((body && body.messages && body.messages.length) || 0) + '</div>' +
      '<div style="border:1px solid #2a1b4d;border-radius:8px;padding:7px;margin-bottom:8px;background:#131130;">' + issuesHtml + '</div>' +
      traceHtml +
      '<div style="margin:8px 0 6px;display:flex;gap:6px;"><button data-copy-json style="flex:1;background:#24164d;border:1px solid #3a2b6d;color:#e6e0ff;border-radius:6px;padding:4px;cursor:pointer;font-size:11px;">Copy Payload JSON</button></div>' +
      msgsHtml;
    h.querySelector('[data-x]').addEventListener('click', function () { h.remove(); });
    h.querySelector('[data-copy-json]').addEventListener('click', function () {
      if (!body) return;
      try { navigator.clipboard.writeText(JSON.stringify(body, null, 2)); toast('Payload JSON copied.'); } catch (e) {}
    });
    document.body.appendChild(h);
  }

  // ==================================================================
  // 6. API KEY AUTO-SWAP & URL ROUTING
  // ==================================================================
  var keyPoolState = { idx: 0 };
  function getKeyPool() {
    return String(cfg.apiKeyPool || '').split(/[\r\n,]+/).map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function applyPooledKey(headers) {
    if (!cfg.keyRotation) return;
    var pool = getKeyPool();
    if (!pool.length) return;
    var key = pool[keyPoolState.idx % pool.length];
    for (var h in headers) {
      if (h.toLowerCase() === 'authorization') {
        headers[h] = 'Bearer ' + key;
        return;
      }
    }
  }
  function rotateApiKey(reason) {
    var pool = getKeyPool();
    if (pool.length <= 1) return false;
    keyPoolState.idx = (keyPoolState.idx + 1) % pool.length;
    toast('JanAI+: rotated API key #' + (keyPoolState.idx + 1) + '/' + pool.length + ' (' + reason + ')');
    dlog('API key rotated to index', keyPoolState.idx, 'reason:', reason);
    return true;
  }

  // JanitorAI proxy whitelist. The first eight are the script's core built-ins
  // (always shipped since v8); the rest are community routers & direct providers
  // commonly used as JanitorAI proxies, verified against public guides/docs
  // Dec 2026. Every preset is toggleable in the API tab (disabledPresets), so
  // only hosts you actually use get routed. Self-hosted proxies (e.g.
  // GeminiForJanitors on Render, Colab tunnels, local LLM servers) are NOT
  // fixed hosts — add them via the userscript menu ("Add custom proxy host…")
  // or the custom hosts field in the API tab.
  var PROXY_PRESETS = [
    // Core built-ins (shipped since v8)
    { id: 'openrouter',  name: 'OpenRouter',                 hosts: ['openrouter.ai'],                            note: 'hundreds of models, 25+ free' },
    { id: 'gemini',      name: 'Gemini (AI Studio)',         hosts: ['generativelanguage.googleapis.com'],        note: 'free tier with Google key' },
    { id: 'literouter',  name: 'Literouter',                 hosts: ['literouter.com', 'api.literouter.com'],     note: 'free tier, 100 req/h' },
    { id: 'zai',         name: 'z.ai (GLM)',                 hosts: ['api.z.ai'],                                 note: 'GLM models' },
    { id: 'nanogpt',     name: 'NanoGPT',                    hosts: ['api.nano-gpt.com'],                         note: 'Pro: GLM/DeepSeek/Kimi/Qwen' },
    { id: 'agnes',       name: 'Agnes AI',                   hosts: ['apihub.agnes-ai.com'],                      note: 'community hub' },
    { id: 'nvidia',      name: 'NVIDIA NIM',                 hosts: ['integrate.api.nvidia.com'],                 note: 'free credits' },
    { id: 'ollama',      name: 'Ollama',                     hosts: ['ollama.com'],                               note: 'local models' },
    // Community routers & free-tier proxies
    { id: 'composite',   name: 'Composite (Lucidity)',       hosts: ['composite.lucidity.sh'],                    note: 'free Synth/GLM/DeepSeek, daily request pool' },
    { id: 'chutes',      name: 'Chutes',                     hosts: ['llm.chutes.ai'],                            note: 'free tier, community favourite' },
    { id: 'voidai',      name: 'VoidAI',                     hosts: ['api.voidai.app'],                           note: 'aggregator, credits-based' },
    { id: 'tokenreply',  name: 'TokenReply',                 hosts: ['api.tokenreply.com'],                       note: 'free models' },
    { id: 'nebula',      name: 'Nebula Block',               hosts: ['inference.nebulablock.com'],                note: 'serverless, free DeepSeek tier' },
    { id: 'meganova',    name: 'MegaNova AI',                hosts: ['api.meganova.ai', 'inference.meganova.ai'], note: 'Manta/Gemini, free tier' },
    { id: 'zukijourney', name: 'Zukijourney',                hosts: ['api.zukijourney.com'],                      note: 'free reverse proxy' },
    { id: 'aihubmix',    name: 'AIHubMix',                   hosts: ['aihubmix.com'],                             note: 'free models, zero-retention by default' },
    // Direct providers (OpenAI-compatible endpoints)
    { id: 'deepseek',    name: 'DeepSeek (official)',        hosts: ['api.deepseek.com'],                         note: 'paid, cheap' },
    { id: 'claude',      name: 'Anthropic (Claude)',         hosts: ['api.anthropic.com'],                        note: 'paid; JanAI+ auto-translates to the Messages API' },
    { id: 'cerebras',    name: 'Cerebras',                   hosts: ['api.cerebras.ai'],                          note: 'free tier, very fast' },
    { id: 'groq',        name: 'Groq',                       hosts: ['api.groq.com'],                             note: 'free tier, fast' },
    { id: 'mistral',     name: 'Mistral',                    hosts: ['api.mistral.ai'],                           note: 'free tier available' },
    { id: 'together',    name: 'Together AI',                hosts: ['api.together.xyz'],                         note: 'aggregator' },
    { id: 'xai',         name: 'xAI (Grok)',                 hosts: ['api.x.ai'],                                 note: 'paid' },
    { id: 'moonshot',    name: 'Moonshot (Kimi)',            hosts: ['api.moonshot.ai', 'api.moonshot.cn'],       note: 'Kimi models' },
    { id: 'venice',      name: 'Venice AI',                  hosts: ['api.venice.ai'],                            note: 'private, uncensored' },
    { id: 'qwen',        name: 'Alibaba Qwen (DashScope)',   hosts: ['dashscope.aliyuncs.com'],                   note: 'compatible-mode endpoint' },
    { id: 'openai',      name: 'OpenAI (official)',          hosts: ['api.openai.com'],                           note: 'paid API key' }
  ];
  function disabledPresetSet() {
    var set = {};
    try {
      (cfg.disabledPresets || '').split(',').forEach(function (id) { if (id) set[id.trim()] = true; });
    } catch (e) {}
    return set;
  }
  function presetHosts() {
    var off = disabledPresetSet();
    var hosts = [];
    for (var i = 0; i < PROXY_PRESETS.length; i++) {
      if (off[PROXY_PRESETS[i].id]) continue;
      for (var j = 0; j < PROXY_PRESETS[i].hosts.length; j++) hosts.push(PROXY_PRESETS[i].hosts[j]);
    }
    return hosts;
  }
  function isValidHostName(h) {
    return /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(String(h || ''));
  }
  function addCustomProxyHostMenu() {
    var promptFn = win.prompt || window.prompt;
    var cur = cfg.customHosts || '';
    var val = promptFn ? promptFn('Add a custom proxy hostname, e.g. my-proxy.onrender.com\n(self-hosted GeminiForJanitors, Colab tunnels, local LLM servers…)\nCurrently: ' + (cur || 'none'), '') : '';
    if (val == null) return;
    val = String(val).trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
    if (!val) return;
    if (!isValidHostName(val)) { toast('JanAI+: not a valid hostname — ' + val); return; }
    var parts = cur ? cur.split(',').map(function (s) { return s.trim(); }).filter(Boolean) : [];
    if (parts.indexOf(val) >= 0) { toast('JanAI+: already in the list — ' + val); return; }
    parts.push(val);
    cfg.customHosts = parts.join(',');
    saveCfg();
    dlog('Custom proxy host added:', val);
    toast('JanAI+: proxy host added — ' + val + '. If your userscript manager asks, allow the domain once.');
  }
  function removeCustomProxyHostMenu() {
    var promptFn = win.prompt || window.prompt;
    var parts = (cfg.customHosts || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (!parts.length) { toast('JanAI+: no custom proxy hosts saved. Add one via "Add custom proxy host…".'); return; }
    var val = promptFn ? promptFn('Custom proxy hosts:\n- ' + parts.join('\n- ') + '\n\nType the host to remove:', parts[0]) : '';
    if (val == null) return;
    val = String(val).trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
    var next = parts.filter(function (h) { return h !== val; });
    if (next.length === parts.length) { toast('JanAI+: not found — ' + val); return; }
    cfg.customHosts = next.join(',');
    saveCfg();
    toast('JanAI+: proxy host removed — ' + val);
  }
  // ---- Anthropic (Claude) protocol adapter -------------------------------
  // JanitorAI's proxy mode speaks OpenAI chat format; Anthropic's Messages API
  // does not (different URL, auth header, body and SSE shapes). Requests to
  // api.anthropic.com are rewritten and translated both ways, so a paid
  // Anthropic key can be pasted straight into JanitorAI's proxy config.
  // Applied per transport attempt, AFTER key rotation touches the original
  // headers, so pooled-key rotation works for x-api-key too.
  function isAnthropicUrl(url) {
    var m = /^(?:https?:)?\/\/([^/?#]+)/i.exec(String(url || ''));
    return !!m && m[1].toLowerCase() === 'api.anthropic.com';
  }
  function anthropicMessagesUrl(u) {
    var base = String(u || '').split('?')[0];
    base = base.replace(/\/v1\/(?:chat\/completions|messages|complete)\/?$/i, '');
    base = base.replace(/\/v1\/?$/i, '');
    return base.replace(/\/+$/, '') + '/v1/messages';
  }
  function anthropicStopToFinish(stop) {
    if (stop === 'max_tokens') return 'length';
    if (stop === 'tool_use') return 'tool_calls';
    if (stop === 'end_turn' || stop === 'stop_sequence') return 'stop';
    return stop || null;
  }
  function translateAnthropicRequest(url, headers, bodyStr) {
    if (!isAnthropicUrl(url)) return null;
    var body = null;
    try { body = typeof bodyStr === 'string' ? JSON.parse(bodyStr) : bodyStr; } catch (e) { body = null; }
    if (!body || !Array.isArray(body.messages)) return { url: url, headers: headers, body: bodyStr }; // unknown shape — pass through
    var outHeaders = {};
    for (var hk in headers) {
      var lk = hk.toLowerCase();
      if (lk === 'authorization' || lk === 'x-api-key' || lk === 'anthropic-version' || lk === 'content-type') continue;
      outHeaders[hk] = headers[hk];
    }
    var m = /^Bearer\s+(.+)$/i.exec(headers.authorization || '');
    var key = m ? m[1] : (headers['x-api-key'] || '');
    if (key) outHeaders['x-api-key'] = key;
    outHeaders['anthropic-version'] = headers['anthropic-version'] || '2023-06-01';
    outHeaders['content-type'] = 'application/json';

    // OpenAI messages → Anthropic messages: system/developer fold into `system`,
    // consecutive same-role turns merge (Anthropic wants strict alternation).
    var sysParts = [];
    var msgs = [];
    for (var i = 0; i < body.messages.length; i++) {
      var src = body.messages[i];
      if (!src) continue;
      var text = contentToText(src.content);
      if (src.role === 'system' || src.role === 'developer') { if (text) sysParts.push(text); continue; }
      var role = src.role === 'assistant' ? 'assistant' : 'user';
      if (msgs.length && msgs[msgs.length - 1].role === role) {
        if (text) msgs[msgs.length - 1].content += '\n\n' + text;
      } else {
        msgs.push({ role: role, content: text });
      }
    }
    for (var j = 0; j < msgs.length; j++) if (!msgs[j].content) msgs[j].content = '(empty message)';
    if (!msgs.length) msgs.push({ role: 'user', content: 'Start the roleplay.' });
    if (msgs[0].role !== 'user') msgs.unshift({ role: 'user', content: '(Begin.)' });

    var out = {
      model: (typeof body.model === 'string' && body.model) ? body.model : 'claude-sonnet-4-5',
      messages: msgs,
      // Anthropic requires max_tokens; JanitorAI sends it in proxy config,
      // but never leave it out — older models cap lower, clamp hard values.
      max_tokens: (typeof body.max_tokens === 'number' && body.max_tokens > 0) ? Math.min(body.max_tokens, 128000) : 8192,
      stream: !!body.stream
    };
    if (sysParts.length) out.system = sysParts.join('\n\n');
    if (typeof body.temperature === 'number') out.temperature = body.temperature;
    if (typeof body.top_p === 'number') out.top_p = body.top_p;
    if (body.stop) out.stop_sequences = Array.isArray(body.stop) ? body.stop.filter(Boolean) : [String(body.stop)];
    return { url: anthropicMessagesUrl(url), headers: outHeaders, body: JSON.stringify(out) };
  }
  function anthropicToOpenAI(obj) {
    var text = '', think = '';
    var blocks = Array.isArray(obj.content) ? obj.content : [];
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      if (!b) continue;
      if (b.type === 'text') text += b.text || '';
      else if (b.type === 'thinking') think += b.thinking || '';
    }
    var msg = { role: 'assistant', content: text };
    if (think) msg.reasoning_content = think;
    var out = {
      id: obj.id || 'chatcmpl-anthropic',
      object: 'chat.completion',
      created: Math.floor(Date.now() / 1000),
      model: obj.model || '',
      choices: [{ index: 0, message: msg, finish_reason: anthropicStopToFinish(obj.stop_reason) }]
    };
    if (obj.usage) {
      out.usage = {
        prompt_tokens: obj.usage.input_tokens || 0,
        completion_tokens: obj.usage.output_tokens || 0,
        total_tokens: (obj.usage.input_tokens || 0) + (obj.usage.output_tokens || 0)
      };
    }
    return out;
  }
  // Aggregates a buffered Anthropic SSE transcript into message blocks (used by
  // the XHR path, where the response only surfaces at load).
  function collectAnthropicSSE(sseText) {
    var agg = { content: [], model: '', usage: null };
    var byIndex = {};
    var lines = sseText.split(/[\r\n]+/);
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (line.indexOf('data:') !== 0) continue;
      var payload = line.slice(5).trim();
      if (!payload || payload === '[DONE]') continue;
      var j = null;
      try { j = JSON.parse(payload); } catch (e) { continue; }
      if (j.type === 'message_start' && j.message) {
        if (j.message.model) agg.model = j.message.model;
        if (j.message.usage) agg.usage = j.message.usage;
      } else if (j.type === 'content_block_start') {
        var bt = j.content_block && j.content_block.type;
        var block = bt === 'thinking' ? { type: 'thinking', thinking: '' } : (bt === 'text' ? { type: 'text', text: '' } : null);
        if (block) { agg.content.push(block); byIndex[j.index] = block; }
      } else if (j.type === 'content_block_delta') {
        var target = byIndex[j.index] || (j.delta && j.delta.type === 'thinking_delta' ? agg.content[0] : agg.content[agg.content.length - 1]);
        if (target && j.delta) {
          if (j.delta.type === 'thinking_delta') target.thinking = (target.thinking || '') + (j.delta.thinking || '');
          else if (j.delta.type === 'text_delta') target.text = (target.text || '') + (j.delta.text || '');
        }
      } else if (j.type === 'message_delta' && j.usage) {
        agg.usage = agg.usage || {};
        if (j.usage.output_tokens) agg.usage.output_tokens = j.usage.output_tokens;
      }
    }
    return agg.content.length ? agg : null;
  }
  // Full-response translation (XHR path + non-streaming): Anthropic JSON or
  // buffered SSE → OpenAI chat completion. Unknown shapes pass through.
  function translateAnthropicResponse(raw) {
    var trimmed = String(raw || '').trim();
    if (!trimmed) return raw;
    if (trimmed.charAt(0) === '{') {
      try {
        var obj = JSON.parse(trimmed);
        if (obj.choices) return raw;                                            // already OpenAI-compatible
        if (obj.type === 'error' || (obj.error && obj.error.type)) return raw;  // Anthropic error — status passthrough keeps it readable
        if (Array.isArray(obj.content)) return JSON.stringify(anthropicToOpenAI(obj));
        return raw;
      } catch (e) { return raw; }
    }
    if (trimmed.indexOf('event:') >= 0 || trimmed.indexOf('data:') >= 0) {
      var agg = collectAnthropicSSE(trimmed);
      if (agg) return JSON.stringify(anthropicToOpenAI(agg));
    }
    return raw;
  }
  // Streaming translation for the fetch path: consumes the CUMULATIVE raw
  // Anthropic SSE text and returns the cumulative translated OpenAI SSE text,
  // so the existing pushDelta/lastSent streaming mechanics work unchanged.
  // thinking_delta events surface as delta.reasoning_content, which the Think
  // Vault captures like any other reasoning stream.
  function createAnthropicStreamState() {
    var processed = 0;
    var out = '';
    function chunk(delta, finish) {
      out += 'data: ' + JSON.stringify({
        id: 'chatcmpl-anthropic', object: 'chat.completion.chunk',
        choices: [{ index: 0, delta: delta, finish_reason: finish || null }]
      }) + '\n\n';
    }
    return {
      translate: function (rawText) {
        var s = String(rawText || '');
        // Error responses arrive as plain Anthropic JSON, not SSE — pass them
        // through so the site sees a readable error body.
        if (s && s.trim().charAt(0) === '{' && s.indexOf('data:') < 0 && s.indexOf('event:') < 0) return s;
        var parts = s.split(/\r?\n\r?\n/);
        parts.pop(); // incomplete trailing event stays buffered until next progress
        while (processed < parts.length) {
          var lines = parts[processed++].split(/\r?\n/);
          var payload = '';
          for (var i = 0; i < lines.length; i++) {
            if (lines[i].indexOf('data:') === 0) payload = lines[i].slice(5).trim();
          }
          if (!payload || payload === '[DONE]') continue;
          var j = null;
          try { j = JSON.parse(payload); } catch (e) { continue; }
          if (j.type === 'content_block_delta' && j.delta) {
            if (j.delta.type === 'text_delta' && j.delta.text) chunk({ content: j.delta.text });
            else if (j.delta.type === 'thinking_delta' && j.delta.thinking) chunk({ reasoning_content: j.delta.thinking });
          } else if (j.type === 'message_delta' && j.delta && j.delta.stop_reason) {
            chunk({}, anthropicStopToFinish(j.delta.stop_reason));
          } else if (j.type === 'message_stop') {
            out += 'data: [DONE]\n\n';
          } else if (j.error) {
            out += 'data: ' + JSON.stringify({ error: j.error }) + '\n\n';
          }
        }
        return out;
      }
    };
  }
  function isTargetUrl(url) {
    if (!url) return false;
    var str = typeof url === 'string' ? url : (url.url || url.href || String(url));
    // Absolute blacklist: JanitorAI's own traffic, Cloudflare, analytics, payments, relative paths
    if (str.indexOf('janitorai.com') >= 0 ||
        str.indexOf('jani.com') >= 0 ||
        str.indexOf('cloudflare') >= 0 ||
        str.indexOf('googletagmanager') >= 0 ||
        str.indexOf('stripe.com') >= 0 ||
        str.charAt(0) === '/') {
      return false;
    }
    var hosts = presetHosts();
    if (cfg.customHosts) {
      cfg.customHosts.split(',').forEach(function (h) {
        h = h.trim().toLowerCase();
        if (h) hosts.push(h);
      });
    }
    for (var i = 0; i < hosts.length; i++) {
      if (str.indexOf(hosts[i]) >= 0) return true;
    }
    return false;
  }

  function ensureOpenAIJson(text) {
    if (!text || typeof text !== 'string') return JSON.stringify({ choices: [{ message: { role: 'assistant', content: '[No response]' } }] });
    var trimmed = text.trim();
    if (trimmed.charAt(0) === '{') {
      try { JSON.parse(trimmed); return trimmed; } catch (e) {}
    }
    if (trimmed.indexOf('data:') >= 0) {
      var lines = trimmed.split(/[\r\n]+/);
      var content = '';
      for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (line.indexOf('data:') !== 0) continue;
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
  function isDoneMarker(t) { return t.indexOf('data: [DONE]') >= 0 || t.indexOf('data:[DONE]') >= 0; }
  function describeGMError(res, url) {
    var host = '';
    try { host = String(url).split('/')[2] || url; } catch (e) { host = url; }
    if (!res) return 'no response (check the userscript manager permissions for ' + host + ')';
    var parts = [];
    if (res.error) parts.push('error=' + res.error);
    if (res.status) parts.push('status=' + res.status);
    if (res.statusText) parts.push('statusText=' + res.statusText);
    if (res.responseText) parts.push('body=' + String(res.responseText).slice(0, 260));
    if (!parts.length) parts.push('blocked before leaving manager — allow ' + host + ' in the userscript manager settings');
    return parts.join(' ');
  }
  function extractContentType(headers) {
    var m = /content-type:\s*([^\r\n]+)/i.exec(headers || '');
    return m ? m[1].trim() : '';
  }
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

  // ==================================================================
  // 7. UNIFIED NETWORK INTERCEPTOR (No double-wrapping!)
  // Handles BOTH: (a) GM_xmlhttpRequest CORS/CSP bypass + key rotation
  //               (b) Passive JanitorAI auth sniffing + chat payload capture
  // ==================================================================
  var CustomXMLHttpRequest = function () {
    var xhr = new NativeXHR();
    var isTarget = false;
    var targetMethod = 'GET';
    var targetUrl = '';
    var targetHeaders = {};
    var activeGM = null;
    var completed = false;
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
            targetUrl = String(url || '');
            isTarget = isTargetUrl(targetUrl);
            if (!isTarget) return xhr.open.apply(xhr, arguments);
            mockReadyState = 1;
            dispatchEv('readystatechange');
          };
        }
        if (prop === 'setRequestHeader') {
          return function (k, v) {
            if (isTarget) { targetHeaders[k] = v; return; }
            noteJaiHeader(k, v);
            return xhr.setRequestHeader.apply(xhr, arguments);
          };
        }
        if (prop === 'send') {
          return function (body) {
            if (!isTarget) {
              // Passive capture on JanitorAI's own API calls (fetch and XHR both
              // reach this — axios uses XHR, so thinking/chat history capture
              // must not live in the fetch wrapper only).
              var isMsgPost = (targetMethod === 'POST') && isChatMessagesUrl(targetUrl);
              var passBody = isMsgPost ? coerceBody(body) : undefined;
              if (typeof passBody === 'string' && passBody) {
                try {
                  var pb = JSON.parse(passBody);
                  if (pb && pb.is_bot === false) {
                    MEM.userSentPending = true;
                    MEM.userSentChatId = String(pb.chat_id || chatIdFromMessagesUrl(targetUrl) || chatIdFromUrl() || '');
                  }
                } catch (e) {}
              }
              if (isChatPayloadUrl(targetUrl) || isChatMessagesUrl(targetUrl)) {
                xhr.addEventListener('load', function () {
                  try { handleCapturedChatApi(targetUrl, xhr.responseText); } catch (e) {}
                });
              }
              if (isMsgPost && typeof passBody === 'string' && passBody) {
                xhr.addEventListener('load', function () {
                  try { captureLocalThinkingFromPost(chatIdFromMessagesUrl(targetUrl), passBody, xhr.responseText); } catch (e) {}
                });
              }
              return xhr.send.apply(xhr, arguments);
            }
            dispatchEv('loadstart');
            var bodyData = coerceBody(body);
            if (typeof bodyData === 'string') bodyData = applyLorebookToBody(bodyData);
            // Snapshot at request time (see fetch shim): completion may land
            // after the user switched chats.
            var reqChatId = chatIdFromUrl();

            function finishXhr(res) {
              if (completed) return;
              var st = (res && res.status) || 200;
              if ((st === 429 || st === 401 || st === 402) && rotateApiKey('HTTP ' + st)) {
                applyPooledKey(targetHeaders);
                doSend(TRANSPORT_MAX_RETRIES);
                return;
              }
              completed = true;
              var raw = res && res.responseText ? res.responseText : '';
              if (isAnthropicUrl(targetUrl)) raw = translateAnthropicResponse(raw);
              extractThinkFromRawResponse(raw, reqChatId);
              var jsonText = ensureOpenAIJson(raw);
              mockStatus = st;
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
              applyPooledKey(targetHeaders);
              var treq = translateAnthropicRequest(targetUrl, targetHeaders, bodyData);
              activeGM = GM_REQ({
                method: targetMethod, url: treq ? treq.url : targetUrl, headers: treq ? treq.headers : targetHeaders, data: treq ? treq.body : bodyData,
                responseType: 'text', timeout: STREAM_TIMEOUT_MS,
                onprogress: function (res) { if (isDoneMarker(res.responseText || '')) finishXhr(res); },
                onload: finishXhr,
                onerror: function (res) {
                  derr('XHR failed:', targetUrl, describeGMError(res, targetUrl));
                  if (completed) return;
                  if (attempt < TRANSPORT_MAX_RETRIES) {
                    setTimeout(function () { doSend(attempt + 1); }, TRANSPORT_RETRY_DELAY_MS);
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
              completed = true;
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
  CustomXMLHttpRequest.UNSENT = 0; CustomXMLHttpRequest.OPENED = 1;
  CustomXMLHttpRequest.HEADERS_RECEIVED = 2; CustomXMLHttpRequest.LOADING = 3;
  CustomXMLHttpRequest.DONE = 4;
  win.XMLHttpRequest = CustomXMLHttpRequest;

  win.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && (input.url || input.href)) || '';
    init = init || {};

    // Non-target URLs stay completely on native fetch — passive capture only.
    if (!isTargetUrl(url)) {
      if (input && typeof input === 'object' && input.headers) scanHeadersForAuth(input.headers);
      if (init.headers) scanHeadersForAuth(init.headers);
      var reqMethod = (init.method || (input && typeof input === 'object' && input.method) || 'GET').toUpperCase();
      var thinkPostMatch = (reqMethod === 'POST')
        ? String(url).match(/\/hampter\/chats\/(\d+)\/messages(?:[/?#]|$)/i)
        : null;
      var pendingThinkReqPromise = null;
      if (thinkPostMatch) {
        if (init.body !== undefined) {
          pendingThinkReqPromise = Promise.resolve(coerceBody(init.body));
        } else if (input && typeof input === 'object' && typeof input.clone === 'function') {
          try { pendingThinkReqPromise = input.clone().text().catch(function () { return ''; }); } catch (e) {}
        }
      }
      var p = NativeFetch.apply(this, arguments);
      if (isChatPayloadUrl(url) || isChatMessagesUrl(url)) {
        p.then(function (res) {
          try { res.clone().text().then(function (t) { handleCapturedChatApi(url, t); }).catch(function () {}); } catch (e) {}
        }).catch(function () {});
      }
      if (reqMethod === 'POST' && /\/generateAlpha(?:[/?#]|$)/i.test(String(url))) {
        MEM.userSentPending = true;
        MEM.userSentChatId = chatIdFromUrl();
      }
      if (thinkPostMatch && pendingThinkReqPromise) {
        var postChatId = thinkPostMatch[1];
        pendingThinkReqPromise.then(function (reqTxt) {
          try {
            var ro = JSON.parse(reqTxt);
            if (ro && ro.is_bot === false) {
              MEM.userSentPending = true;
              MEM.userSentChatId = String(ro.chat_id || postChatId || chatIdFromUrl() || '');
            }
          } catch (e) {}
        }).catch(function () {});
        Promise.all([
          pendingThinkReqPromise,
          p.then(function (res) {
            try { return res.ok ? res.clone().text() : ''; } catch (e) { return ''; }
          }).catch(function () { return ''; })
        ]).then(function (pair) {
          captureLocalThinkingFromPost(postChatId, pair[0], pair[1]);
        }).catch(function () {});
      }
      return p;
    }

    var method = (init.method || 'GET').toUpperCase();
    var headers = {};
    if (init.headers) {
      try { new win.Headers(init.headers).forEach(function (v, k) { headers[k] = v; }); } catch (e) {}
    }
    var bodyText = coerceBody(init.body);
    if (typeof bodyText === 'string') bodyText = applyLorebookToBody(bodyText);
    // Snapshot the chat id at REQUEST time — reading it at completion time saved
    // thinking into whatever chat the user had navigated to meanwhile.
    var reqChatId = chatIdFromUrl();
    // Anthropic (Claude) streams need SSE-shape translation before pushDelta.
    // Non-streaming Anthropic JSON is translated once in finalize instead.
    var antState = null;
    if (isAnthropicUrl(url) && typeof bodyText === 'string') {
      try { if (JSON.parse(bodyText).stream) antState = createAnthropicStreamState(); } catch (e) {}
    }

    return new Promise(function (resolve, reject) {
      var settled = false, controllerRef = null, gmHandle = null, lastSent = 0;
      var encoder = new win.TextEncoder();
      var swappedOnce = false;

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
        if (controllerRef) try { controllerRef.error(new win.DOMException('Aborted', 'AbortError')); } catch (e) {}
        reject(new win.DOMException('Aborted', 'AbortError'));
      }
      function finalize(res) {
        if (settled) return;
        var status = (res && res.status) || 200;
        if (!swappedOnce && lastSent === 0 && (status === 429 || status === 401 || status === 402) && rotateApiKey('HTTP ' + status)) {
          swappedOnce = true;
          doSend(TRANSPORT_MAX_RETRIES);
          return;
        }
        settled = true;
        var _finalRaw = (res && res.responseText) || '';
        if (antState) _finalRaw = antState.translate(_finalRaw);
        else if (isAnthropicUrl(url)) _finalRaw = translateAnthropicResponse(_finalRaw);
        extractThinkFromRawResponse(_finalRaw, reqChatId);
        pushDelta(_finalRaw);
        setTimeout(injectSavedThinkBlocks, 350);
        if (controllerRef) try { controllerRef.close(); } catch (e) {}
        if (gmHandle && typeof gmHandle.abort === 'function') try { gmHandle.abort(); } catch (e) {}
        resolve(new win.Response(streamRef, {
          status: status,
          statusText: (res && res.statusText) || 'OK',
          headers: new win.Headers({ 'content-type': extractContentType(res && res.responseHeaders) || 'text/event-stream' })
        }));
      }
      function doSend(attempt) {
        applyPooledKey(headers);
        var treq = translateAnthropicRequest(url, headers, bodyText);
        gmHandle = GM_REQ({
          method: method, url: treq ? treq.url : url, headers: treq ? treq.headers : headers, data: treq ? treq.body : bodyText,
          responseType: 'text', timeout: STREAM_TIMEOUT_MS,
          onprogress: function (res) {
            var t = antState ? antState.translate(res.responseText || '') : (res.responseText || '');
            pushDelta(t);
            if (isDoneMarker(t)) finalize(res);
          },
          onload: finalize,
          onerror: function (res) {
            derr('FETCH failed:', method, url, describeGMError(res, url));
            if (settled) return;
            // Only retry BEFORE the first byte was pushed. A mid-stream retry
            // starts the response from scratch while the site already received
            // a partial one — the concatenated result is truncated garbage and
            // surfaces as JanitorAI's "No response from bot (pgshag2)".
            if (lastSent === 0 && attempt < TRANSPORT_MAX_RETRIES) {
              setTimeout(function () { doSend(attempt + 1); }, TRANSPORT_RETRY_DELAY_MS);
              return;
            }
            settled = true;
            if (controllerRef) try { controllerRef.error(new TypeError('Network error: ' + describeGMError(res, url))); } catch (e) {}
            reject(new TypeError('Network error'));
          },
          ontimeout: function () {
            if (settled) return;
            settled = true;
            if (controllerRef) try { controllerRef.error(new TypeError('Timeout')); } catch (e) {}
            reject(new TypeError('Timeout'));
          }
        });
      }
      var streamRef = new win.ReadableStream({
        start: function (c) { controllerRef = c; doSend(0); },
        cancel: function () { if (gmHandle && typeof gmHandle.abort === 'function') try { gmHandle.abort(); } catch (e) {} }
      });
      if (init.signal) {
        if (init.signal.aborted) abortAll();
        else init.signal.addEventListener('abort', abortAll);
      }
    });
  };

  // ==================================================================
  // 8. NOTIFICATION SOUNDS
  // ==================================================================
  var _audioCtx = null;
  function getAudioCtx() { if (!_audioCtx) _audioCtx = new win.AudioContext(); return _audioCtx; }
  function unlockAudio() { try { if (_audioCtx && _audioCtx.state === 'suspended') _audioCtx.resume(); } catch (e) {} }
  function playTones(notes, dur, attack) {
    if (!cfg.notifSound) return;
    try {
      var vol = Math.max(0, Math.min(1, (cfg.notifVol || 40) / 100));
      var ctx = getAudioCtx();
      ctx.resume().then(function () {
        notes.forEach(function (pair) {
          var osc = ctx.createOscillator(), gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = pair[0];
          attack(gain.gain, ctx.currentTime + pair[1], vol);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + pair[1] + dur);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(ctx.currentTime + pair[1]);
          osc.stop(ctx.currentTime + pair[1] + dur);
        });
      });
    } catch (e) {}
  }
  function playNotifSound() { playTones([[466.16, 0], [698.46, 0.15]], 0.26, function (g, t, v) { g.setValueAtTime(v, t); }); }
  function playErrorSound() { playTones([[370, 0], [277.18, 0.28]], 0.38, function (g, t, v) { g.setValueAtTime(0, t); g.linearRampToValueAtTime(v * 0.45, t + 0.025); }); }

  // ==================================================================
  // 8B. THINK-BLOCK VAULT (Preserves <think> & reasoning_content forever)
  // Captures from live SSE stream OR non-streaming JSON before JanitorAI strips it,
  // stores per-chat in IndexedDB, and re-attaches collapsible drawers on reload.
  // ==================================================================
  var THINK_VAULT = { data: {}, loaded: false };
  (async function loadThinkVault() {
    var saved = await IDB.get('kv', 'think_vault', {});
    if (saved && typeof saved === 'object') THINK_VAULT.data = saved;
    THINK_VAULT.loaded = true;
    dlog('Think Vault loaded:', Object.keys(THINK_VAULT.data).length, 'chats');
  })();
  function saveThinkVault() { return IDB.set('kv', 'think_vault', THINK_VAULT.data); }

  function normMatchKey(s) {
    return String(s || '')
      .replace(/<(think|thinking|reasoning)[^>]*>[\s\S]*?<\/\1>/gi, '')
      .replace(/[*_`~>\n\r\t]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function extractThinkFromRawResponse(rawText, chatId) {
    if (!cfg.keepThinkBlocks || !rawText || typeof rawText !== 'string') return;
    var thinkParts = [];
    var contentParts = [];
    var trimmed = rawText.trim();
    if (trimmed.indexOf('data:') >= 0) {
      var lines = trimmed.split(/[\r\n]+/);
      for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (line.indexOf('data:') !== 0) continue;
        var payload = line.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;
        try {
          var chunk = JSON.parse(payload);
          var ch = chunk.choices && chunk.choices[0];
          var d = ch && (ch.delta || ch.message);
          if (!d) continue;
          if (typeof d.reasoning_content === 'string') thinkParts.push(d.reasoning_content);
          else if (typeof d.reasoning === 'string') thinkParts.push(d.reasoning);
          if (typeof d.content === 'string') contentParts.push(d.content);
        } catch (e) {}
      }
    } else if (trimmed.charAt(0) === '{') {
      try {
        var obj = JSON.parse(trimmed);
        var msg = obj.choices && obj.choices[0] && obj.choices[0].message;
        if (msg) {
          if (typeof msg.reasoning_content === 'string') thinkParts.push(msg.reasoning_content);
          else if (typeof msg.reasoning === 'string') thinkParts.push(msg.reasoning);
          if (typeof msg.content === 'string') contentParts.push(msg.content);
        }
      } catch (e) {}
    }

    var fullContent = contentParts.join('');
    var inlineThink = [];
    fullContent = fullContent.replace(/<(think|thinking|reasoning)[^>]*>([\s\S]*?)<\/\1>/gi, function (_, __, inner) {
      if (inner && inner.trim()) inlineThink.push(inner.trim());
      return '';
    });

    var thinkText = (thinkParts.join('') + (thinkParts.length && inlineThink.length ? '\n\n' : '') + inlineThink.join('\n\n')).trim();
    if (!thinkText) return;

    var replyNorm = normMatchKey(fullContent);
    var preview = replyNorm.slice(0, 140);
    var cid = chatId || chatIdFromUrl() || 'global';
    if (!THINK_VAULT.data[cid]) THINK_VAULT.data[cid] = [];
    var list = THINK_VAULT.data[cid];

    upsertThinkRecord(cid, {
      id: 'tk_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5),
      chatId: cid,
      msgId: null,
      genReqId: '',
      source: 'stream',
      ts: Date.now(),
      think: thinkText,
      replyPrefix: preview,
      replyTail: replyNorm.slice(-120),
      words: thinkText.split(/\s+/).filter(Boolean).length
    });
  }

  function upsertThinkRecord(cid, rec) {
    if (!cid || !rec || !rec.think) return;
    if (!THINK_VAULT.data[cid]) THINK_VAULT.data[cid] = [];
    var list = THINK_VAULT.data[cid];
    var existing = null;
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      if (rec.msgId != null && item.msgId != null && String(item.msgId) === String(rec.msgId)) { existing = item; break; }
      if (rec.genReqId && item.genReqId && rec.genReqId === item.genReqId) { existing = item; break; }
      if (item.think === rec.think && (!rec.msgId || !item.msgId)) { existing = item; break; }
    }
    if (existing) {
      if (rec.msgId != null) existing.msgId = String(rec.msgId);
      if (rec.genReqId) existing.genReqId = rec.genReqId;
      if (rec.localKey) existing.localKey = rec.localKey;
      if (rec.source) existing.source = rec.source;
      if (rec.think.length >= (existing.think || '').length) {
        existing.think = rec.think;
        existing.words = rec.words;
      }
      if (rec.replyPrefix && !existing.replyPrefix) existing.replyPrefix = rec.replyPrefix;
      if (rec.replyTail && !existing.replyTail) existing.replyTail = rec.replyTail;
      saveThinkVault();
      dlog('Think Vault updated record for chat', cid, 'msgId:', existing.msgId || 'none');
      return;
    }
    list.unshift(rec);
    if (list.length > 250) list.length = 250; // cap per chat
    saveThinkVault();
    dlog('Think Vault saved block for chat', cid, 'msgId:', rec.msgId || 'none', '(' + rec.words + ' words)');
  }

  function captureLocalThinkingFromPost(fallbackChatId, reqBodyText, resBodyText) {
    if (!cfg.keepThinkBlocks || !reqBodyText) return;
    var reqObj;
    try { reqObj = JSON.parse(reqBodyText); } catch (e) { return; }
    if (!reqObj || reqObj.is_bot === false) return;
    var thinkRaw = reqObj._localThinkingContent;
    if (typeof thinkRaw !== 'string' || !thinkRaw.trim()) return;
    var thinkText = thinkRaw.trim();

    var saved = null;
    if (resBodyText) {
      try {
        var parsedRes = JSON.parse(resBodyText);
        saved = Array.isArray(parsedRes) ? parsedRes[0] : parsedRes;
      } catch (e) {}
    }

    var cid = String((saved && saved.chat_id) || reqObj.chat_id || fallbackChatId || chatIdFromUrl() || 'global');
    var msgId = (saved && saved.id != null) ? String(saved.id) : null;
    var genReqId = (saved && saved.metadata && saved.metadata.generation_request_ids && saved.metadata.generation_request_ids[0])
      || (reqObj.metadata && reqObj.metadata.generation_request_ids && reqObj.metadata.generation_request_ids[0])
      || '';
    var replyRaw = (saved && saved.message) || reqObj.message || '';
    var replyNorm = normMatchKey(replyRaw);

    upsertThinkRecord(cid, {
      id: 'tk_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5),
      chatId: cid,
      msgId: msgId,
      genReqId: genReqId,
      localKey: reqObj._localThinkingKey || '',
      source: 'post_messages',
      ts: Date.now(),
      think: thinkText,
      replyPrefix: replyNorm.slice(0, 140),
      replyTail: replyNorm.slice(-120),
      words: thinkText.split(/\s+/).filter(Boolean).length
    });
    setTimeout(injectSavedThinkBlocks, 250);
  }

  function findThinkForMessage(cid, visibleText, msgId) {
    var list = THINK_VAULT.data[cid];
    if (!list || !list.length) return null;
    if (msgId != null && msgId !== '') {
      var idStr = String(msgId);
      for (var m = 0; m < list.length; m++) {
        if (list[m].msgId != null && String(list[m].msgId) === idStr) return list[m];
      }
    }
    var norm = normMatchKey(visibleText);
    if (norm.length < 18) return null;
    var head = norm.slice(0, 80);
    var tail = norm.slice(-70);
    for (var i = 0; i < list.length; i++) {
      var rec = list[i];
      if (!rec.replyPrefix) continue;
      if (rec.replyPrefix.slice(0, 80) === head) return rec;
      if (norm.indexOf(rec.replyPrefix.slice(0, 55)) === 0) return rec;
      if (rec.replyTail && rec.replyTail.length >= 40 && tail.indexOf(rec.replyTail.slice(-45)) >= 0) return rec;
    }
    return null;
  }

  function injectSavedThinkBlocks() {
    if (!cfg.keepThinkBlocks || !isOnChatPage() || !THINK_VAULT.loaded) return;
    var cid = chatIdFromUrl();
    if (!cid || !THINK_VAULT.data[cid] || !THINK_VAULT.data[cid].length) return;
    var lis = document.querySelectorAll('li[class*="_messageDisplayWrapper_"]');
    for (var i = 0; i < lis.length; i++) {
      var li = lis[i];
      if (li.querySelector('.jai-think-drawer')) continue;
      var body = li.querySelector('[class*="_messageBody_"]');
      if (!body) continue;
      var visText = body.innerText || body.textContent || '';
      if (/<(?:think|thinking|reasoning)>/i.test(visText)) continue;
      var info = getMsgInfoFromFiber(li);
      var rec = findThinkForMessage(cid, visText, info && info.id);
      if (!rec) continue;
      var det = document.createElement('details');
      det.className = 'jai-think-drawer';
      if (cfg.thinkDefaultOpen) det.open = true;
      det.innerHTML =
        '<summary><span>&#129504; Saved Thinking</span><span class="jai-tk-meta">' + fmtNum(rec.words) + ' words • ' + fmtNum(estTokens(rec.think)) + ' tok</span>' +
        '<button type="button" class="jai-tk-copy" title="Copy thinking block">Copy</button></summary>' +
        '<div class="jai-tk-body">' + escHtml(rec.think) + '</div>';
      det.querySelector('.jai-tk-copy').addEventListener('click', (function (t) {
        return function (e) {
          e.preventDefault(); e.stopPropagation();
          try { navigator.clipboard.writeText(t); e.target.textContent = 'Copied ✓'; setTimeout(function () { e.target.textContent = 'Copy'; }, 1000); } catch (err) {}
        };
      })(rec.think));
      var nameBox = body.querySelector('[class*="_messageNameContainer"]');
      if (nameBox && nameBox.parentElement === body) {
        if (nameBox.nextSibling) body.insertBefore(det, nameBox.nextSibling);
        else body.appendChild(det);
      } else {
        body.insertBefore(det, body.firstChild);
      }
    }
  }

  function openThinkVaultPanel() {
    var old = document.getElementById('jai-think-panel');
    if (old) { old.remove(); return; }
    var cid = chatIdFromUrl() || 'global';
    var h = document.createElement('div');
    h.id = 'jai-think-panel'; h.className = 'jai-float';
    h.style.width = '400px'; h.style.maxHeight = '68vh';
    var q = '';
    function render() {
      var list = THINK_VAULT.data[cid] || [];
      var filtered = q ? list.filter(function (r) { return r.think.toLowerCase().indexOf(q.toLowerCase()) >= 0 || (r.replyPrefix || '').indexOf(q.toLowerCase()) >= 0; }) : list;
      var items = filtered.map(function (r, idx) {
        var dt = new Date(r.ts).toLocaleString();
        return '<details style="border:1px solid #2a1b4d;border-radius:8px;padding:6px 8px;margin-bottom:6px;background:#131130;">' +
          '<summary style="cursor:pointer;font-size:11px;color:#c4b5fd;">' + escHtml(dt) + ' — ' + fmtNum(r.words) + ' words (≈' + fmtNum(estTokens(r.think)) + ' tok)</summary>' +
          '<div style="white-space:pre-wrap;word-break:break-word;font-size:11px;max-height:180px;overflow:auto;margin-top:6px;color:#d6ceff;">' + escHtml(r.think) + '</div>' +
          '<div style="display:flex;gap:6px;margin-top:6px;"><button data-copy="' + idx + '" style="background:#24164d;border:1px solid #3a2b6d;color:#e6e0ff;border-radius:6px;padding:2px 8px;font-size:11px;cursor:pointer;">Copy</button>' +
          '<button data-del="' + escHtml(r.id) + '" style="background:#24164d;border:1px solid #5c2a42;color:#ff5c93;border-radius:6px;padding:2px 8px;font-size:11px;cursor:pointer;">Delete</button></div></details>';
      }).join('') || '<div style="color:#9d8fd6;font-size:12px;">No saved thinking blocks for this chat yet.</div>';
      h.innerHTML =
        '<div style="display:flex;align-items:center;margin-bottom:8px;"><b style="color:#ffd76a;">&#129504; Think Vault (' + list.length + ')</b>' +
        '<button data-x style="margin-left:auto;background:none;border:none;color:#8f7bff;font-size:16px;cursor:pointer;">×</button></div>' +
        '<input data-q placeholder="Search saved thinking blocks..." value="' + escHtml(q) + '" style="margin-bottom:8px;">' +
        '<div style="display:flex;gap:6px;margin-bottom:8px;">' +
        '<button data-exp-md style="flex:1;background:#24164d;border:1px solid #3a2b6d;color:#e6e0ff;border-radius:6px;padding:4px;font-size:11px;cursor:pointer;">Export .md</button>' +
        '<button data-exp-json style="flex:1;background:#24164d;border:1px solid #3a2b6d;color:#e6e0ff;border-radius:6px;padding:4px;font-size:11px;cursor:pointer;">Export .json</button></div>' +
        items;
      h.querySelector('[data-x]').addEventListener('click', function () { h.remove(); });
      var qi = h.querySelector('[data-q]');
      qi.addEventListener('input', function () { q = qi.value; render(); });
      h.querySelector('[data-exp-md]').addEventListener('click', function () {
        var md = '# Think Vault — Chat ' + cid + '\n\n' + list.map(function (r) {
          return '## ' + new Date(r.ts).toISOString() + ' (' + r.words + ' words)\n\n' + r.think;
        }).join('\n\n---\n\n');
        download('janai_thinks_' + cid + '.md', md, 'text/markdown');
      });
      h.querySelector('[data-exp-json]').addEventListener('click', function () {
        download('janai_thinks_' + cid + '.json', JSON.stringify(list, null, 2), 'application/json');
      });
      h.querySelectorAll('[data-copy]').forEach(function (b) {
        b.addEventListener('click', function () {
          var rec = filtered[parseInt(b.dataset.copy, 10)];
          if (!rec) return;
          try { navigator.clipboard.writeText(rec.think); b.textContent = 'Copied ✓'; setTimeout(function () { b.textContent = 'Copy'; }, 1000); } catch (e) {}
        });
      });
      h.querySelectorAll('[data-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.dataset.del;
          THINK_VAULT.data[cid] = (THINK_VAULT.data[cid] || []).filter(function (r) { return r.id !== id; });
          saveThinkVault(); render();
        });
      });
    }
    render();
    document.body.appendChild(h);
  }

  // ==================================================================
  // 9. MARKDOWN EXTRACTION & DETERMINISTIC MESSAGE CLEANER
  // ==================================================================
  function paraMd(node) {
    var s = '';
    for (var i = 0; i < node.childNodes.length; i++) {
      var n = node.childNodes[i];
      if (n.nodeType === 3) { s += n.nodeValue; continue; }
      if (n.nodeType !== 1) continue;
      var t = n.tagName, inner = paraMd(n);
      if (t === 'EM' || t === 'I') s += '*' + inner + '*';
      else if (t === 'STRONG' || t === 'B') s += '**' + inner + '**';
      else if (t === 'CODE') s += '`' + inner + '`';
      else if (t === 'BR') s += '\n';
      else if (t !== 'OL' && t !== 'UL') s += inner;
    }
    return s;
  }
  function bodyMd(body) {
    var out = [];
    var els = body.querySelectorAll('p, li');
    if (!els.length) return normTxt(body.innerText || body.textContent || '');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.tagName === 'P') {
        var li = el.closest('li');
        if (li && body.contains(li)) continue;
        out.push(paraMd(el));
        continue;
      }
      var list = el.parentElement;
      var mark = '-';
      if (list && list.tagName === 'OL') {
        var start = parseInt(list.getAttribute('start'), 10) || 1;
        mark = (start + Array.prototype.indexOf.call(list.children, el)) + '.';
      }
      var depth = 0;
      for (var a = list && list.parentElement && list.parentElement.closest('li'); a && body.contains(a); a = a.parentElement.closest('li')) depth++;
      out.push(new Array(depth + 1).join('  ') + mark + ' ' + paraMd(el).trim());
    }
    return out.join('\n').trim();
  }

  function cleanMessageText(text) {
    var s = String(text || '');
    if (cfg.stripThinkTags) {
      s = s.replace(/<(think|thinking|reasoning|system|ooc)[^>]*>[\s\S]*?<\/\1>/gi, '');
    }
    if (cfg.stripXmlTags) {
      s = s.replace(/<\/?[a-zA-Z][\w-]*(\s+[^>]*)?>/g, '');
    }
    if (cfg.fixPromptLeaks) {
      s = s.replace(/^(?:the user said|response:|assistant:|system note:)[^\n]*\n+/i, '');
    }
    if (cfg.fixSeparators) {
      s = s.replace(/\*?\s*-{3,}\s*\*?/g, '\n---\n');
    }
    if (cfg.cleanStyle === 'plain') {
      s = s.replace(/\*{1,3}([^*\n]+)\*{1,3}/g, '$1');
    } else if (cfg.cleanStyle === 'classic') {
      // Normalize dialogue quotes and keep narration italicized
      s = s.split('\n').map(function (line) {
        var t = line.trim();
        if (!t || t === '---' || /^["“]/.test(t) || /^\*/.test(t)) return line;
        return '*' + t.replace(/([“"][^”"]+[”"])/g, '*$1*') + '*';
      }).join('\n');
    } else if (cfg.cleanStyle === 'boldNarr') {
      s = s.replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g, '**$1**');
    } else if (cfg.cleanStyle === 'boldDial') {
      s = s.replace(/("([^"\n]{2,})")/g, '**$1**');
    }
    return s.replace(/\n{3,}/g, '\n\n').trim();
  }

  // ==================================================================
  // 10. MESSAGE RECOVERY (Last 25 user + 25 bot in IndexedDB) & AUTO-DRAFTS
  // ==================================================================
  var recoverMsgs = [], recoverBotMsgs = [];
  (async function loadRecovery() {
    recoverMsgs = await IDB.get('kv', 'recover_user', []);
    recoverBotMsgs = await IDB.get('kv', 'recover_bot', []);
    if (!recoverMsgs.length) {
      try {
        var oldU = GM_getValue('jai_recover_user', null);
        if (oldU) recoverMsgs = typeof oldU === 'string' ? JSON.parse(oldU) : oldU;
      } catch (e) {}
    }
    if (!recoverBotMsgs.length) {
      try {
        var oldB = GM_getValue('jai_recover_bot', null);
        if (oldB) recoverBotMsgs = typeof oldB === 'string' ? JSON.parse(oldB) : oldB;
      } catch (e) {}
    }
  })();

  function captureMsg(text) {
    var t = (text || '').trim();
    if (!t || t === '>' || !cfg.recoverMode) return;
    if (recoverMsgs[0] === t) return;
    recoverMsgs.unshift(t);
    if (recoverMsgs.length > 25) recoverMsgs.length = 25;
    IDB.set('kv', 'recover_user', recoverMsgs);
  }
  function captureBot(text) {
    var t = (text || '').trim();
    if (!t || !cfg.recoverMode) return;
    if (recoverBotMsgs[0] === t) return;
    recoverBotMsgs.unshift(t);
    if (recoverBotMsgs.length > 25) recoverBotMsgs.length = 25;
    IDB.set('kv', 'recover_bot', recoverBotMsgs);
  }

  var _draftTimer = null;
  function saveDraft(val) {
    if (!cfg.autoDrafts || !isOnChatPage()) return;
    var id = chatIdFromUrl();
    if (!id) return;
    clearTimeout(_draftTimer);
    _draftTimer = setTimeout(function () {
      if (val && val.trim() && val !== '>') IDB.set('drafts', id, { text: val, ts: Date.now() });
      else IDB.del('drafts', id);
    }, 600);
  }
  async function restoreDraftIfEmpty() {
    if (!cfg.autoDrafts || !isOnChatPage()) return;
    var id = chatIdFromUrl();
    var box = chatBox();
    if (!id || !box || box.value.trim()) return;
    var d = await IDB.get('drafts', id, null);
    if (d && d.text && box && !box.value.trim()) {
      setReactVal(box, d.text);
      toast('JanAI+: restored saved draft.');
      syncTokenBadge();
    }
  }

  // ==================================================================
  // 11. AUTO-SUMMARY (Native Chat Memory automation)
  // ==================================================================
  var MEM = { state: {}, busy: false, lastTriggerTs: 0 };
  try {
    var memSaved = typeof GM_getValue === 'function' ? GM_getValue('jai_mem', null) : null;
    if (memSaved) MEM.state = typeof memSaved === 'string' ? JSON.parse(memSaved) : memSaved;
  } catch (e) {}
  function saveMemState() {
    try { if (typeof GM_setValue === 'function') GM_setValue('jai_mem', JSON.stringify(MEM.state)); } catch (e) {}
  }

  var JAI_RATED_SEL = '[class*="_starRatingContainer_"], [class*="_messageFooterWithRating_"]';
  function countChatMessages() { return document.querySelectorAll('li[class*="_messageDisplayWrapper_"]').length; }
  function currentMessageCount() {
    var id = chatIdFromUrl();
    if (id && chatLog.chatId === id && chatLog.messages.length) return chatLog.messages.length;
    return countChatMessages();
  }
  function findMemoryTab() {
    var tabs = document.querySelectorAll('button[class*="_docsSectionTab_"]');
    for (var i = 0; i < tabs.length; i++) {
      if (/^memory$/i.test(normTxt(tabs[i].textContent))) return tabs[i];
    }
    return findClickable(document, /^memory$|^chat memory$/i);
  }
  function findMemoryPanelRoot() {
    return document.querySelector('[class*="_docs_"][class*="_panel_"]') ||
      document.querySelector('[data-section="memory"]') || document;
  }
  function memoryTextarea(root) {
    return (root || document).querySelector('textarea[aria-label*="Summary" i]') ||
      (function () {
        var tas = (root || document).querySelectorAll('textarea');
        for (var i = 0; i < tas.length; i++) {
          if (tas[i].matches('textarea[class*="_chatTextarea_"]')) continue;
          if (tas[i].offsetParent || tas[i].getClientRects().length) return tas[i];
        }
        return null;
      })();
  }
  function findAutoSummaryBtn(root) {
    var btns = (root || document).querySelectorAll('button');
    for (var i = 0; i < btns.length; i++) {
      if (/auto\s*summary\s*\(\s*as far as possible\s*\)/i.test(normTxt(btns[i].textContent))) return btns[i];
    }
    for (var j = 0; j < btns.length; j++) {
      if (/auto\s*summary/i.test(normTxt(btns[j].textContent))) return btns[j];
    }
    return null;
  }
  async function triggerSummary(manual) {
    if (!isOnChatPage()) { if (manual) toast('Open a chat first.'); return; }
    var id = chatIdFromUrl();
    if (!id || MEM.busy) return;
    if (!manual && Date.now() - MEM.lastTriggerTs < 60000) return;
    MEM.busy = true;
    MEM.lastTriggerTs = Date.now();
    try {
      // Step 1: Open the Settings/Memory/Customize drawer if not already open
      var memTab = findMemoryTab();
      if (!memTab) {
        var proxyTag = document.querySelector('button[class*="_apiTag_"]') ||
          findClickable(document, /using proxy|api settings/i);
        if (proxyTag) firePointerClick(proxyTag);
        memTab = await waitFor(findMemoryTab, 3000);
      }
      if (!memTab) {
        var menuBtn = document.querySelector('button[class*="_menuButton_"]') ||
          findClickable(document, /\boptions\b|\bmenu\b/i);
        if (menuBtn) {
          firePointerClick(menuBtn);
          await new Promise(function (r) { setTimeout(r, 300); });
          var memItem = findClickable(document, /chat memory|memory/i);
          if (memItem) firePointerClick(memItem);
        }
        memTab = await waitFor(findMemoryTab, 2500);
      }
      if (memTab && memTab.getAttribute('aria-current') !== 'true') {
        firePointerClick(memTab);
        await new Promise(function (r) { setTimeout(r, 300); });
      }
      // Step 2: Locate "Auto summary (as far as possible)"
      var root = findMemoryPanelRoot();
      var autoBtn = await waitFor(function () { return findAutoSummaryBtn(findMemoryPanelRoot()); }, 4000);
      if (!autoBtn) { toast('JanAI+: Memory panel opened, but Auto summary button not found.'); return; }
      var ta = memoryTextarea(findMemoryPanelRoot());
      var hadMemory = !!(ta && ta.value.trim());
      var beforeLen = ta ? ta.value.length : 0;
      firePointerClick(autoBtn);
      toast('JanAI+: running Auto summary (as far as possible)...', 4000);

      // Step 3: Wait for the summary textarea to change & stabilize
      ta = ta || memoryTextarea(findMemoryPanelRoot());
      if (!ta) { toast('JanAI+: summary triggered — check Memory panel.'); return; }
      var lastLen = beforeLen, stable = 0, changed = false, deadline = Date.now() + 120000;
      while (Date.now() < deadline) {
        await new Promise(function (r) { setTimeout(r, 900); });
        var len = ta.value.length;
        if (len !== beforeLen && len > 0) changed = true;
        if (changed && len === lastLen) { stable++; if (stable >= 3) break; }
        else stable = 0;
        lastLen = len;
      }
      // Step 4: Save if enabled
      if (cfg.summaryAutoSave) {
        var saveBtn = await waitFor(function () {
          var b = findMemoryPanelRoot().querySelector('button[class*="_saveButton_"]');
          return (b && !b.disabled) ? b : null;
        }, 4000);
        if (saveBtn) firePointerClick(saveBtn);
        else toast('JanAI+: summary generated — click Save in the Memory panel.');
      } else {
        toast('JanAI+: summary ready — review and click Save.');
      }
      MEM.state[id] = { savedAtCount: currentMessageCount(), ts: Date.now() };
      saveMemState();
      toast('JanAI+: memory ' + (hadMemory ? 'updated' : 'created') + ' ✓');
      playNotifSound();
    } catch (e) {
      derr('Auto-summary failed:', e && e.message);
      toast('JanAI+: auto-summary failed.');
    } finally {
      MEM.busy = false;
    }
  }
  var SUM_OV = {};
  try {
    var ovSaved = typeof GM_getValue === 'function' ? GM_getValue('jai_sum_ov', '') : '';
    if (ovSaved) SUM_OV = typeof ovSaved === 'string' ? JSON.parse(ovSaved) : ovSaved;
  } catch (e) {}
  function saveSumOverrides() {
    try { if (typeof GM_setValue === 'function') GM_setValue('jai_sum_ov', JSON.stringify(SUM_OV)); } catch (e) {}
  }
  function currentCharKey() {
    var cid = charIdFromUrl() || (chatLog.raw && chatLog.raw.chat && chatLog.raw.chat.character_id) ||
      (chatLog.character && chatLog.character.id) || '';
    return cid ? ('char:' + cid) : '';
  }
  function currentChatKey() {
    var id = chatIdFromUrl();
    return id ? ('chat:' + id) : '';
  }
  function getEffectiveAutoSummary() {
    var chatK = currentChatKey();
    var charK = currentCharKey();
    if (chatK && (SUM_OV[chatK] === 'on' || SUM_OV[chatK] === 'off')) {
      return { enabled: SUM_OV[chatK] === 'on', source: 'This chat override' };
    }
    if (charK && (SUM_OV[charK] === 'on' || SUM_OV[charK] === 'off')) {
      return { enabled: SUM_OV[charK] === 'on', source: 'This character override' };
    }
    return { enabled: !!cfg.autoSummary, source: 'Global setting' };
  }
  function maybeAutoSummarize() {
    if (!isOnChatPage() || MEM.busy) return;
    var id = chatIdFromUrl();
    if (!id) return;
    // Never trigger on page load or hydration — only after the user sent a message in this chat!
    if (!MEM.userSentPending || (MEM.userSentChatId && String(MEM.userSentChatId) !== String(id))) return;
    MEM.userSentPending = false;
    MEM.userSentChatId = null;
    var eff = getEffectiveAutoSummary();
    if (!eff.enabled) {
      dlog('Auto-summary skipped (' + eff.source + ')');
      return;
    }
    var st = MEM.state[id] || { savedAtCount: 0 };
    if (currentMessageCount() - st.savedAtCount >= cfg.summaryThreshold) triggerSummary(false);
  }

  // ==================================================================
  // 12. BOUNDED AUTO-RETRY (Exponential backoff + cancel) & CONDITIONAL REROLL (F1)
  // ==================================================================
  var NOTIFICATION_REGION_SEL = 'section[aria-label^="Notifications"][aria-live="polite"]';
  var ERROR_PATTERNS = [
    /you are sending messages too quickly/i,
    /resource exhausted/i,
    /provider returned error/i,
    /unknown error/i,
    /proxy error \d+/i,
    /connection_reset/i,
    /rate_limit_exceeded/i,
    /proxy error 429/i
  ];
  var SEL_SEND_BTN = 'button[class*="_sendButton_"]';
  var SEL_STOP = '[class*="_stopButton_"]';

  var retryState = { waiting: false, attempts: 0, timer: null };
  var rerollState = { active: false, tries: 0, prevText: '', timer: null };

  function ensureBadge() {
    var b = document.getElementById('jai-badge');
    if (!b) {
      b = document.createElement('div');
      b.id = 'jai-badge';
      b.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483646;' +
        'background:#2a1b4d;color:#ffd76a;border:1px solid #8f7bff;border-radius:999px;padding:6px 14px;' +
        'font:13px/1 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.5);display:flex;gap:8px;align-items:center;';
      b.innerHTML = '<span style="width:7px;height:7px;border-radius:50%;background:#ffd76a;display:inline-block;animation:jai-pulse 1.2s ease-in-out infinite;"></span>' +
        '<span class="jai-badge-text"></span>' +
        '<button class="jai-badge-x" title="Cancel" style="background:none;border:none;color:#e6e0ff;cursor:pointer;font-size:14px;padding:0 2px;">×</button>';
      b.querySelector('.jai-badge-x').addEventListener('click', cancelAllRetries);
      (document.body || document.documentElement).appendChild(b);
    }
    return b;
  }
  function setBadge(text) { ensureBadge().querySelector('.jai-badge-text').textContent = text; }
  function removeBadge() { var b = document.getElementById('jai-badge'); if (b) b.remove(); }
  function cancelAllRetries() {
    clearInterval(retryState.timer); retryState.waiting = false; retryState.attempts = 0;
    clearTimeout(rerollState.timer); rerollState.active = false; rerollState.tries = 0;
    removeBadge();
  }
  function clickRegenerate() {
    var btn = findClickable(document, /re-?generate last answer/i);
    if (btn) { firePointerClick(btn); return true; }
    var botBtns = document.querySelectorAll('button[class*="_botChoiceButton_"][class*="_right_"]');
    var lastBotBtn = botBtns[botBtns.length - 1];
    if (lastBotBtn) { firePointerClick(lastBotBtn); return true; }
    var next = findClickable(document, /^next\b/i);
    if (next) { firePointerClick(next); return true; }
    return false;
  }
  function scheduleRegen() {
    if (retryState.waiting) return;
    if (retryState.attempts >= (cfg.retryMaxAttempts || 5)) {
      toast('JanAI+: max auto-retries (' + cfg.retryMaxAttempts + ') reached — stopped.');
      retryState.attempts = 0;
      removeBadge();
      return;
    }
    retryState.waiting = true;
    retryState.attempts++;
    var base = cfg.retryDelay || 3;
    var backoff = Math.min(60, Math.round(base * Math.pow(1.5, retryState.attempts - 1) + Math.random() * 1.5));
    var remaining = backoff;
    setBadge('Retry ' + retryState.attempts + '/' + cfg.retryMaxAttempts + ' in ' + remaining + 's');
    retryState.timer = setInterval(function () {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(retryState.timer);
        retryState.waiting = false;
        removeBadge();
        clickRegenerate();
      } else {
        setBadge('Retry ' + retryState.attempts + '/' + cfg.retryMaxAttempts + ' in ' + remaining + 's');
      }
    }, 1000);
  }
  function latestBotBodyText() {
    var all = document.querySelectorAll('li[class*="_messageDisplayWrapper_"]');
    for (var i = all.length - 1; i >= 0; i--) {
      var body = all[i].querySelector('[class*="_messageBody_"]');
      if (body) return bodyMd(body);
    }
    return '';
  }
  function toggleConditionalReroll() {
    if (!isOnChatPage()) return;
    if (rerollState.active) { cancelAllRetries(); toast('JanAI+: reroll stopped.'); return; }
    rerollState.active = true;
    rerollState.tries = 1;
    rerollState.prevText = latestBotBodyText();
    setBadge('Reroll 1/' + cfg.rerollMaxTries + ' (target ≥' + cfg.rerollMinChars + ' chars)');
    clickRegenerate();
  }
  function onReplyCompletedForReroll(text) {
    if (!rerollState.active) return;
    if (text !== rerollState.prevText && text.length >= (cfg.rerollMinChars || 400)) {
      toast('JanAI+: reroll done (' + rerollState.tries + ' tries, ' + text.length + ' chars) ✓');
      playNotifSound();
      cancelAllRetries();
      return;
    }
    if (rerollState.tries >= (cfg.rerollMaxTries || 10)) {
      toast('JanAI+: reroll limit reached.');
      cancelAllRetries();
      return;
    }
    rerollState.tries++;
    setBadge('Reroll ' + rerollState.tries + '/' + cfg.rerollMaxTries + ' (got ' + text.length + ' chars)');
    rerollState.timer = setTimeout(clickRegenerate, 1200);
  }
  function checkToastError(node) {
    var el = node.nodeType === 1 ? node : node.parentElement;
    if (!(el instanceof Element) || !el.closest(NOTIFICATION_REGION_SEL)) return;
    var text = el.textContent || '';
    if (ERROR_PATTERNS.some(function (re) { return re.test(text); })) {
      playErrorSound();
      if (cfg.autoRetry) scheduleRegen();
    }
  }

  // ==================================================================
  // 13. PURE-JS CHARACTER CARD V2 PNG (tEXt + CRC32) & CHAT EXPORTERS
  // ==================================================================
  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(bytes) {
    var c = 0xffffffff;
    for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  function u32be(v) { return new Uint8Array([(v >>> 24) & 0xff, (v >>> 16) & 0xff, (v >>> 8) & 0xff, v & 0xff]); }
  function injectPngTextChunk(pngBytes, key, valueB64) {
    var enc = new TextEncoder();
    var kw = enc.encode(key), val = enc.encode(valueB64);
    var data = new Uint8Array(kw.length + 1 + val.length);
    data.set(kw, 0); data[kw.length] = 0; data.set(val, kw.length + 1);
    var type = enc.encode('tEXt');
    var crcInput = new Uint8Array(type.length + data.length);
    crcInput.set(type, 0); crcInput.set(data, type.length);
    var chunk = new Uint8Array(12 + data.length);
    chunk.set(u32be(data.length), 0);
    chunk.set(type, 4);
    chunk.set(data, 8);
    chunk.set(u32be(crc32(crcInput)), 8 + data.length);
    // Insert right before IEND chunk (last 12 bytes in standard PNG)
    var iendPos = pngBytes.length - 12;
    for (var i = pngBytes.length - 8; i >= 8; i--) {
      if (pngBytes[i] === 0x49 && pngBytes[i + 1] === 0x45 && pngBytes[i + 2] === 0x4e && pngBytes[i + 3] === 0x44) {
        iendPos = i - 4; break;
      }
    }
    var out = new Uint8Array(pngBytes.length + chunk.length);
    out.set(pngBytes.subarray(0, iendPos), 0);
    out.set(chunk, iendPos);
    out.set(pngBytes.subarray(iendPos), iendPos + chunk.length);
    return out;
  }
  function makePlaceholderPng() {
    // 1x1 dark purple PNG fallback if no avatar is reachable
    var b64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
    var bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }
  function normalizeUserMacro(text, personaName) {
    var s = String(text || '');
    if (personaName && personaName.length >= 2) {
      var esc = personaName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      s = s.replace(new RegExp('\\b' + esc + '\\b', 'g'), '{{user}}');
    }
    return s;
  }
  function stripJaiAttribution(s) {
    if (!s || typeof s !== 'string') return '';
    return s
      .replace(/\r\n?/g, '\n')
      .replace(/\n?\s*\(?created by [^\n)]*janitorai\.com[^\n)]*\)?\s*$/i, '')
      .trim();
  }
  function stripHtmlToPlain(html) {
    if (!html || typeof html !== 'string') return '';
    if (html.indexOf('<') < 0) return html.trim();
    var tmp = document.createElement('div');
    tmp.innerHTML = html.replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n\n').replace(/<\/div>/gi, '\n').replace(/<hr\s*\/?>/gi, '\n---\n');
    return (tmp.textContent || tmp.innerText || '').replace(/\n{3,}/g, '\n\n').trim();
  }
  function fmtCompactStat(n) {
    var v = Number(n);
    if (!isFinite(v) || v <= 0) return '0';
    if (v >= 1000000) return (v / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (v >= 1000) return (v / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(Math.round(v));
  }
  function resolveCharAvatarUrl(c) {
    if (c && typeof c.avatar === 'string' && c.avatar.trim()) {
      var av = c.avatar.trim();
      if (/^https?:\/\//i.test(av)) return av;
      if (av.charAt(0) === '/') return 'https://ella.janitorai.com' + av;
      return 'https://ella.janitorai.com/bot-avatars/' + av;
    }
    var domImg = document.querySelector('img[src*="bot-avatars"], img[class*="avatar" i], li[class*="_messageDisplayWrapper_"] img');
    return (domImg && domImg.src) || '';
  }
  function buildCardV2Object() {
    var c = chatLog.character || getCharInfoFromFiber(document.querySelector('h1') || document.body) || {};
    var persona = chatLog.personaName || '';
    var rawAlts = Array.isArray(c.alternate_greetings) ? c.alternate_greetings : [];
    var alts = rawAlts.filter(function (g) { return typeof g === 'string' && g.trim() && g.trim() !== '...'; })
      .map(function (g) { return stripJaiAttribution(normalizeUserMacro(g, persona)); });
    var origBio = (typeof c.description === 'string' && c.description.trim()) ? c.description.trim() : '';
    var hasAlpha = typeof c._alphaPersona === 'string' && c._alphaPersona.trim().length > 0;
    var rawDef = stripJaiAttribution(hasAlpha ? c._alphaPersona : (c.personality || c.description || capturedPrompt.system || ''));
    // Avoid duplicating the full prompt in both description and personality (prevents 2x tokens on ST import)
    var persField = '';
    if (c.personality && c.personality.trim() && c.personality.trim() !== rawDef && stripJaiAttribution(c.personality) !== rawDef) {
      persField = stripJaiAttribution(c.personality);
    }
    var first = stripJaiAttribution(c.first_message || capturedPrompt.firstMessage || (chatLog.messages[0] && chatLog.messages[0].is_bot ? chatLog.messages[0].message : '') || '');
    var scen = stripJaiAttribution(c.scenario || '');
    var ex = stripJaiAttribution(c.example_dialogs || '');
    var creatorName = c.creator_name || c.creator || '';
    var notesParts = ['Exported by JanAI+ v' + VER];
    if (creatorName) notesParts.push('Creator: ' + creatorName);
    if (hasAlpha) notesParts.push('Definition recovered via /generateAlpha');
    var ext = {};
    if (origBio && origBio !== rawDef) ext.janitorai_bio = stripHtmlToPlain(origBio);
    if (c._extractedViaAlpha) ext.extracted_via = 'generateAlpha';
    if (Array.isArray(c._publicLorebooks) && c._publicLorebooks.length) ext.janitorai_public_lorebooks = c._publicLorebooks;
    var rawTags = Array.isArray(c.tags) ? c.tags : (Array.isArray(c.character_tags) ? c.character_tags : []);
    return {
      spec: 'chara_card_v2',
      spec_version: '2.0',
      data: {
        name: c.name || chatLog.name || ('Character ' + (charIdFromUrl() || chatIdFromUrl() || 'unknown')),
        description: normalizeUserMacro(rawDef, persona),
        personality: normalizeUserMacro(persField, persona),
        scenario: normalizeUserMacro(scen, persona),
        first_mes: normalizeUserMacro(first, persona),
        mes_example: normalizeUserMacro(ex, persona),
        creator_notes: notesParts.join(' | '),
        system_prompt: '',
        post_history_instructions: '',
        alternate_greetings: alts,
        tags: rawTags.map(function (t) { return typeof t === 'string' ? t : (t.name || ''); }).filter(Boolean),
        creator: creatorName,
        character_version: '1.0',
        extensions: ext
      }
    };
  }
  function buildCharacterReadableTxt(card) {
    var d = card.data || {};
    var parts = [
      '=== ' + (d.name || 'Character') + ' ===',
      d.creator ? ('Creator: ' + d.creator) : '',
      (d.tags && d.tags.length) ? ('Tags: ' + d.tags.join(', ')) : '',
      '',
      '--- DESCRIPTION ---',
      d.description || '(empty)',
      ''
    ];
    if (d.personality) { parts.push('--- PERSONALITY ---', d.personality, ''); }
    if (d.scenario) { parts.push('--- SCENARIO ---', d.scenario, ''); }
    if (d.first_mes) { parts.push('--- FIRST MESSAGE ---', d.first_mes, ''); }
    if (d.mes_example) { parts.push('--- EXAMPLE DIALOGS ---', d.mes_example, ''); }
    if (d.alternate_greetings && d.alternate_greetings.length) {
      parts.push('--- ALTERNATE GREETINGS (' + d.alternate_greetings.length + ') ---', d.alternate_greetings.join('\n\n---\n\n'), '');
    }
    if (d.extensions && d.extensions.janitorai_bio) {
      parts.push('--- CREATOR BIO / NOTES ---', d.extensions.janitorai_bio, '');
    }
    return parts.filter(function (line, idx, arr) {
      return !(line === '' && idx > 0 && arr[idx - 1] === '');
    }).join('\n');
  }
  function hasPublicJanitorDefinition(c) {
    if (!c || typeof c !== 'object') return false;
    // Only check true character definition fields (first_message & HTML bio are public even when definition is hidden)
    var fields = ['personality', 'scenario', 'example_dialogs'];
    for (var i = 0; i < fields.length; i++) {
      if (Object.prototype.hasOwnProperty.call(c, fields[i]) && typeof c[fields[i]] === 'string' && c[fields[i]].trim()) {
        return true;
      }
    }
    return false;
  }

  function makeJaiApiHeaders(hasJsonBody) {
    var headers = { 'Accept': 'application/json' };
    if (hasJsonBody) headers['Content-Type'] = 'application/json';
    var tok = getJaiToken();
    if (tok) headers['Authorization'] = 'Bearer ' + tok;
    if (authState.appVersion) headers['x-app-version'] = authState.appVersion;
    return headers;
  }

  function parseAlphaSystemPrompt(sysContent, charName, probeUserName) {
    var out = { description: '', personality: '', scenario: '', example_dialogs: '' };
    if (!sysContent || typeof sysContent !== 'string') return out;
    var text = sysContent.replace(/\r\n?/g, '\n');

    // Strip user persona block so private user notes never leak into the card
    text = text.replace(/<UserPersona>[\s\S]*?<\/UserPersona>/gi, '').trim();

    // Extract explicit Scenario / ExampleDialogue blocks if wrapped
    var scenMatch = text.match(/<Scenario>([\s\S]*?)<\/Scenario>/i);
    if (scenMatch && scenMatch[1].trim()) {
      out.scenario = scenMatch[1].trim();
      text = text.replace(scenMatch[0], '').trim();
    }
    var exMatch = text.match(/<ExampleDialogue>([\s\S]*?)<\/ExampleDialogue>/i);
    if (exMatch && exMatch[1].trim()) {
      out.example_dialogs = exMatch[1].trim();
      text = text.replace(exMatch[0], '').trim();
    }

    // Extract outer <{charName}'s Persona>...</{charName}'s Persona> (or any paired outer tag)
    var personaBlock = '';
    if (charName) {
      var escName = charName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      var reCharPersona = new RegExp('<' + escName + "'s Persona>([\\s\\S]*?)<\\/" + escName + "'s Persona>", 'i');
      var pm = text.match(reCharPersona);
      if (pm && pm[1].trim()) personaBlock = pm[1].trim();
    }
    if (!personaBlock) {
      var reAnyPersona = /<([^<>\n]+'s Persona)>([\s\S]*?)<\/\1>/i;
      var am = text.match(reAnyPersona);
      if (am && am[2].trim()) personaBlock = am[2].trim();
    }
    if (!personaBlock) {
      // Fallback: strip remaining system wrapper tags and use body
      personaBlock = text.trim();
    }

    // Strip JanitorAI attribution footer if present
    personaBlock = personaBlock.replace(/\n?\s*\(?created by [^)\n]*janitorai\.com[^)\n]*\)?\s*$/i, '').trim();

    // Normalize probe user marker back to {{user}}
    function normProbe(s) {
      if (!s) return '';
      if (probeUserName && probeUserName.length >= 4) {
        var escP = probeUserName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        s = s.replace(new RegExp(escP, 'g'), '{{user}}');
      }
      return s.trim();
    }

    out.description = normProbe(personaBlock);
    out.personality = out.description;
    out.scenario = normProbe(out.scenario);
    out.example_dialogs = normProbe(out.example_dialogs);
    return out;
  }

  async function extractHiddenCharacterViaGenerateAlpha(charData) {
    if (!charData || !charData.id) return null;
    if (charData.allow_proxy === false) {
      toast('JanAI+: definition is hidden & proxy is disabled — exporting public fields only.');
      return null;
    }
    var origin = win.location.origin;
    var hex = Math.random().toString(16).slice(2, 10) + Date.now().toString(16).slice(-4);
    var runMarker = 'janai_card_probe_' + hex;
    var probeUserName = 'UserProbe_' + hex.slice(0, 8);
    var probeUserAppearance = 'ProbeAppearance_' + hex.slice(0, 8);
    var tempChatId = null;

    try {
      toast('JanAI+: extracting hidden definition via /generateAlpha...');
      // 1. Create temporary chat
      var createRes = await NativeFetch(origin + '/hampter/chats', {
        method: 'POST',
        headers: makeJaiApiHeaders(true),
        credentials: 'include',
        body: JSON.stringify({ character_id: charData.id })
      });
      if (!createRes.ok) throw new Error('Temp chat create HTTP ' + createRes.status);
      var createJson = await createRes.json();
      tempChatId = (createJson && (createJson.id || (createJson.chat && createJson.chat.id))) || null;
      if (!tempChatId) throw new Error('Temp chat ID missing');

      // 2. Send "." probe message with runMarker
      var msgRes = await NativeFetch(origin + '/hampter/chats/' + encodeURIComponent(tempChatId) + '/messages', {
        method: 'POST',
        headers: makeJaiApiHeaders(true),
        credentials: 'include',
        body: JSON.stringify({
          is_bot: false,
          is_main: true,
          message: '.\n' + runMarker,
          chat_id: tempChatId,
          character_id: charData.id,
          metadata: { persona_id: null }
        })
      });
      if (!msgRes.ok) throw new Error('Probe message HTTP ' + msgRes.status);

      // 3. Fetch full temp chat payload
      var chatRes = await NativeFetch(origin + '/hampter/chats/' + encodeURIComponent(tempChatId), {
        method: 'GET',
        headers: makeJaiApiHeaders(false),
        credentials: 'include'
      });
      if (!chatRes.ok) throw new Error('Temp chat fetch HTTP ' + chatRes.status);
      var chatPayload = await chatRes.json();
      var chatObj = (chatPayload && chatPayload.chat) || chatPayload;
      var chatMsgs = (chatPayload && chatPayload.chatMessages) || [];

      // 4. Call /generateAlpha with dummy proxy config (returns assembled prompt JSON directly)
      var alphaPayload = {
        chat: chatObj,
        chatMessages: chatMsgs,
        clientPlatform: 'web',
        forcedPromptGenerationCacheRefetch: { character: false, chat: false, profile: false, script: false },
        generateMode: 'NEW',
        generateType: 'CHAT',
        profile: {
          id: null,
          name: probeUserName,
          user_appearance: probeUserAppearance,
          user_name: probeUserName
        },
        profiles: [{
          id: null,
          name: probeUserName,
          type: 'profile',
          appearance: probeUserAppearance,
          user_name: probeUserName
        }],
        userConfig: {
          api: 'openai',
          open_ai_mode: 'proxy',
          open_ai_reverse_proxy: 'https://proxy.invalid',
          openAiModel: 'TEST',
          reverseProxyKey: 'TEST',
          llm_prompt: '',
          open_ai_jailbreak_prompt: '',
          proxy_global_prompt: '',
          claude_jailbreak_prompt: '',
          text_streaming: false
        }
      };

      var alphaRes = await NativeFetch(origin + '/generateAlpha', {
        method: 'POST',
        headers: makeJaiApiHeaders(true),
        credentials: 'include',
        body: JSON.stringify(alphaPayload)
      });
      if (!alphaRes.ok) throw new Error('/generateAlpha HTTP ' + alphaRes.status);
      var alphaJson = await alphaRes.json();
      var msgs = (alphaJson && Array.isArray(alphaJson.messages)) ? alphaJson.messages : [];
      var sysMsg = null;
      for (var i = 0; i < msgs.length; i++) {
        if (msgs[i] && msgs[i].role === 'system' && typeof msgs[i].content === 'string') {
          sysMsg = msgs[i].content;
          break;
        }
      }
      if (!sysMsg) throw new Error('No system message returned by /generateAlpha');

      var parsed = parseAlphaSystemPrompt(sysMsg, charData.name || '', probeUserName);
      if (parsed.description) charData._alphaPersona = parsed.description;
      if (parsed.personality && !charData.personality) charData.personality = parsed.personality;
      if (parsed.scenario && !charData.scenario) charData.scenario = parsed.scenario;
      if (parsed.example_dialogs && !charData.example_dialogs) charData.example_dialogs = parsed.example_dialogs;
      charData._extractedViaAlpha = true;
      dlog('Extracted hidden definition via /generateAlpha for', charData.name || charData.id, '(' + (parsed.description || '').length + ' chars)');
      return parsed;
    } catch (e) {
      derr('Hidden card /generateAlpha extraction failed:', e && e.message);
      toast('JanAI+: /generateAlpha extraction failed (' + ((e && e.message) || 'error') + ').');
      return null;
    } finally {
      if (tempChatId) {
        try {
          await NativeFetch(origin + '/hampter/chats/' + encodeURIComponent(tempChatId), {
            method: 'DELETE',
            headers: makeJaiApiHeaders(false),
            credentials: 'include'
          });
          dlog('Cleaned up temp probe chat:', tempChatId);
        } catch (cleanupErr) {
          dlog('Temp probe chat cleanup failed:', cleanupErr && cleanupErr.message);
        }
      }
    }
  }

  async function fetchPublicLorebooksForChar(charData) {
    if (!charData || !Array.isArray(charData.scripts) || !charData.scripts.length) return [];
    var books = [];
    for (var i = 0; i < charData.scripts.length; i++) {
      var s = charData.scripts[i];
      if (!s || !s.id || s.type !== 'lorebook' || !s.is_public) continue;
      try {
        var r = await NativeFetch(win.location.origin + '/hampter/script/' + encodeURIComponent(s.id), {
          method: 'GET',
          headers: makeJaiApiHeaders(false),
          credentials: 'include'
        });
        if (!r.ok) continue;
        var detail = await r.json();
        if (detail && detail.is_public && detail.is_code_public) books.push(detail);
      } catch (e) {}
    }
    return books;
  }

  async function fetchFullCharacterData(allowAlphaFallback) {
    var id = charIdFromUrl() || (chatLog.raw && chatLog.raw.chat && chatLog.raw.chat.character_id) ||
      (chatLog.character && chatLog.character.id);
    if (!id) return null;
    try {
      var res = await NativeFetch(win.location.origin + '/hampter/characters/' + id, {
        headers: makeJaiApiHeaders(false),
        credentials: 'include'
      });
      if (!res.ok) return null;
      var data = await res.json();
      if (data && data.id) {
        data._fetchedFull = true;
        if (allowAlphaFallback && !hasPublicJanitorDefinition(data)) {
          await extractHiddenCharacterViaGenerateAlpha(data);
        }
        if (allowAlphaFallback && Array.isArray(data.scripts) && data.scripts.length) {
          var books = await fetchPublicLorebooksForChar(data);
          if (books.length) data._publicLorebooks = books;
        }
        chatLog.character = data;
        return data;
      }
    } catch (e) { dlog('Character fetch failed:', e && e.message); }
    return null;
  }
  async function exportCharacterCard(fmt) {
    var needFetch = !chatLog.character || !chatLog.character._fetchedFull ||
      (!hasPublicJanitorDefinition(chatLog.character) && !chatLog.character._extractedViaAlpha);
    if (needFetch) {
      await fetchFullCharacterData(true);
    }
    // Fallback: if /hampter/characters/{id} failed or returned partial chat object without running alpha, run alpha directly
    if (chatLog.character && !hasPublicJanitorDefinition(chatLog.character) && !chatLog.character._extractedViaAlpha) {
      await extractHiddenCharacterViaGenerateAlpha(chatLog.character);
    }
    var card = buildCardV2Object();
    if (chatLog.character && Array.isArray(chatLog.character._publicLorebooks) && chatLog.character._publicLorebooks.length) {
      card.data.extensions = card.data.extensions || {};
      card.data.extensions.janitorai_public_lorebooks = chatLog.character._publicLorebooks;
    }
    var slug = (card.data.name || 'character').replace(/[^\w\-]+/g, '_').slice(0, 50);
    if (fmt === 'txt') {
      download('janai_card_' + slug + '.txt', buildCharacterReadableTxt(card), 'text/plain');
      toast('JanAI+: exported readable Character .txt (real newlines).');
      return;
    }
    if (fmt === 'json') {
      download('janai_card_' + slug + '.json', JSON.stringify(card, null, 2), 'application/json');
      toast('JanAI+: exported Character Card V2 JSON.');
      return;
    }
    var jsonStr = JSON.stringify(card);
    var utf8Bytes = new TextEncoder().encode(jsonStr);
    var bin = '';
    for (var i = 0; i < utf8Bytes.length; i++) bin += String.fromCharCode(utf8Bytes[i]);
    var b64 = btoa(bin);
    var pngBytes = makePlaceholderPng();
    var finalBytes = injectPngTextChunk(pngBytes, 'chara', b64);
    download('janai_card_' + slug + '.png', new win.Blob([finalBytes], { type: 'image/png' }));
    toast('JanAI+: exported Character Card V2 PNG ✓');
  }

  function normalizeImgUrl(raw) {
    if (!raw || typeof raw !== 'string') return '';
    var u = raw.trim().replace(/&amp;/g, '&').replace(/^['"]|['"]$/g, '');
    if (!u || /^javascript:/i.test(u)) return '';
    if (u.indexOf('//') === 0) u = 'https:' + u;
    else if (u.charAt(0) === '/') u = 'https://ella.janitorai.com' + u;
    if (!/^https?:\/\//i.test(u) && !/^data:image\//i.test(u)) return '';
    return u;
  }
  function imgDedupKey(u) {
    return String(u || '').split('#')[0].split('?')[0].toLowerCase().trim();
  }
  function extractImagesFromText(raw, sourceLabel, seen, out, pfpKey, pfpFile) {
    if (!raw || typeof raw !== 'string') return;
    var addUrl = function (u, alt) {
      var clean = normalizeImgUrl(u);
      if (!clean) return;
      var k = imgDedupKey(clean);
      if (pfpKey && k === pfpKey) return;
      if (pfpFile && pfpFile.length >= 8 && k.indexOf(pfpFile) >= 0) return;
      if (seen[k]) return;
      seen[k] = true;
      out.push({ url: clean, alt: (alt || '').trim(), source: sourceLabel });
    };
    // HTML <img ...> / <source ...> (src, data-src, data-original, data-lazy-src, srcset)
    var reTag = /<(?:img|source)\b[^>]*>/gi, m;
    while ((m = reTag.exec(raw)) !== null) {
      var tag = m[0];
      var am = tag.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
      var alt = am ? (am[1] || am[2] || '') : '';
      var reAttr = /\b(?:data-original|data-lazy-src|data-src|src)\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/gi, a;
      while ((a = reAttr.exec(tag)) !== null) {
        addUrl(a[1] || a[2] || a[3], alt);
      }
      var ssm = tag.match(/\bsrcset\s*=\s*(?:"([^"]+)"|'([^']+)')/i);
      if (ssm) {
        var parts = (ssm[1] || ssm[2] || '').split(',');
        var best = parts[parts.length - 1];
        if (best) addUrl(best.trim().split(/\s+/)[0], alt);
      }
    }
    // CSS background-image: url(...)
    var reBg = /url\(\s*['"]?([^'")]+\.(?:png|jpe?g|webp|gif|avif)(?:\?[^'")\s]*)?)['"]?\s*\)/gi;
    while ((m = reBg.exec(raw)) !== null) addUrl(m[1], '');
    // Markdown ![alt](url)
    var reMd = /!\[([^\]]*)\]\(\s*([^)\s]+)(?:\s+"[^"]*")?\s*\)/gi;
    while ((m = reMd.exec(raw)) !== null) addUrl(m[2], m[1]);
    // Raw bare image URLs in text
    var reBare = /https?:\/\/[^\s<>"')\]]+\.(?:png|jpe?g|webp|gif|avif)(?:\?[^\s<>"')\]]*)?/gi;
    while ((m = reBare.exec(raw)) !== null) addUrl(m[0], '');
  }
  function collectAltGreetingStrings(c, d) {
    var sources = [
      c && c.alternate_greetings,
      c && c.alt_greetings,
      c && c.alternateGreetings,
      c && c.first_messages,
      c && c.starters,
      d && d.alternate_greetings
    ];
    var out = [], seenTxt = {};
    for (var s = 0; s < sources.length; s++) {
      var arr = sources[s];
      if (!Array.isArray(arr)) continue;
      for (var i = 0; i < arr.length; i++) {
        var item = arr[i];
        var str = typeof item === 'string' ? item : (item && (item.message || item.text || item.content || '')) || '';
        if (!str || !str.trim() || str.trim() === '...') continue;
        var key = str.trim().slice(0, 120);
        if (seenTxt[key]) continue;
        seenTxt[key] = true;
        out.push(str);
      }
    }
    return out;
  }
  function extractCharacterImages(c, d) {
    var seen = {}, out = [];
    var pfpKey = '', pfpFile = '';
    var pfpRaw = resolveCharAvatarUrl(c);
    if (pfpRaw) {
      var pfpClean = normalizeImgUrl(pfpRaw);
      if (pfpClean) {
        seen[imgDedupKey(pfpClean)] = true;
        out.push({ url: pfpClean, alt: (c && c.name) ? (c.name + ' Profile Picture') : 'Profile Picture', source: 'Profile Picture' });
      }
    }
    extractImagesFromText(c && c.description, 'Description / Bio', seen, out, pfpKey, pfpFile);
    extractImagesFromText(c && c.creator_notes, 'Creator Notes', seen, out, pfpKey, pfpFile);
    // Also scan live rendered character description/bio DOM (catches images loaded separately from API JSON)
    try {
      var descNodes = document.querySelectorAll('[class*="description" i] img, [class*="bio" i] img');
      for (var di = 0; di < descNodes.length; di++) {
        var el = descNodes[di];
        if (el.closest('#jai-char-viewer-bg') || el.closest('li[class*="_messageDisplayWrapper_"]')) continue;
        var srcUrl = el.currentSrc || el.getAttribute('src') || el.getAttribute('data-src') || '';
        var clean = normalizeImgUrl(srcUrl);
        if (!clean) continue;
        var k = imgDedupKey(clean);
        if (pfpKey && k === pfpKey) continue;
        if (pfpFile && pfpFile.length >= 8 && k.indexOf(pfpFile) >= 0) continue;
        if (seen[k]) continue;
        seen[k] = true;
        out.push({ url: clean, alt: (el.alt || '').trim(), source: 'Description / Bio' });
      }
    } catch (e) {}
    extractImagesFromText(c && c._alphaPersona, 'Definition', seen, out, pfpKey, pfpFile);
    extractImagesFromText(c && c.personality, 'Personality', seen, out, pfpKey, pfpFile);
    extractImagesFromText(c && c.scenario, 'Scenario', seen, out, pfpKey, pfpFile);
    extractImagesFromText((c && c.first_message) || (d && d.first_mes), 'Starter #1', seen, out, pfpKey, pfpFile);
    var alts = collectAltGreetingStrings(c, d);
    for (var i = 0; i < alts.length; i++) {
      extractImagesFromText(alts[i], 'Starter #' + (i + 2), seen, out, pfpKey, pfpFile);
    }
    extractImagesFromText((c && c.example_dialogs) || (d && d.mes_example), 'Example Dialogs', seen, out, pfpKey, pfpFile);
    return out;
  }
  function openImageLightbox(images, startIndex) {
    if (!images || !images.length) return;
    var old = document.getElementById('jai-img-lightbox');
    if (old) old.remove();
    var idx = Math.max(0, Math.min(images.length - 1, startIndex || 0));
    var lb = document.createElement('div');
    lb.id = 'jai-img-lightbox';
    lb.innerHTML =
      '<div class="jil-bar">' +
        '<div class="jil-info"><span class="jil-count"></span><span class="jil-src"></span><span class="jil-alt"></span></div>' +
        '<div class="jil-btns">' +
          '<button type="button" class="jil-copy">Copy URL</button>' +
          '<a class="jil-open" target="_blank" rel="noopener noreferrer">New Tab</a>' +
          '<button type="button" class="jil-close" title="Close (Esc)">×</button>' +
        '</div>' +
      '</div>' +
      '<div class="jil-stage">' +
        (images.length > 1 ? '<button type="button" class="jil-nav prev" title="Previous (←)">‹</button>' : '') +
        '<img class="jil-img" alt="">' +
        (images.length > 1 ? '<button type="button" class="jil-nav next" title="Next (→)">›</button>' : '') +
      '</div>';
    document.body.appendChild(lb);
    var imgEl = lb.querySelector('.jil-img');
    var cntEl = lb.querySelector('.jil-count');
    var srcEl = lb.querySelector('.jil-src');
    var altEl = lb.querySelector('.jil-alt');
    var openEl = lb.querySelector('.jil-open');
    function render() {
      var item = images[idx];
      imgEl.src = item.url;
      imgEl.alt = item.alt || '';
      cntEl.textContent = (idx + 1) + ' / ' + images.length;
      srcEl.textContent = item.source || '';
      altEl.textContent = item.alt || '';
      altEl.style.display = item.alt ? '' : 'none';
      openEl.href = item.url;
    }
    function closeLb() { document.removeEventListener('keydown', onKey); lb.remove(); }
    function step(delta) { idx = (idx + delta + images.length) % images.length; render(); }
    function onKey(e) {
      if (e.key === 'Escape') { e.stopPropagation(); closeLb(); }
      else if (e.key === 'ArrowLeft' && images.length > 1) step(-1);
      else if (e.key === 'ArrowRight' && images.length > 1) step(1);
    }
    document.addEventListener('keydown', onKey);
    lb.querySelector('.jil-close').addEventListener('click', closeLb);
    lb.querySelector('.jil-stage').addEventListener('click', function (e) { if (e.target === e.currentTarget) closeLb(); });
    lb.querySelector('.jil-copy').addEventListener('click', function (e) {
      try { navigator.clipboard.writeText(images[idx].url); e.target.textContent = 'Copied ✓'; setTimeout(function () { e.target.textContent = 'Copy URL'; }, 900); } catch (err) {}
    });
    var prevBtn = lb.querySelector('.jil-nav.prev');
    var nextBtn = lb.querySelector('.jil-nav.next');
    if (prevBtn) prevBtn.addEventListener('click', function (e) { e.stopPropagation(); step(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function (e) { e.stopPropagation(); step(1); });
    render();
  }
  async function openCharacterViewer() {
    var old = document.getElementById('jai-char-viewer-bg');
    if (old) { old.remove(); return; }
    var needFetch = !chatLog.character || !chatLog.character._fetchedFull ||
      (!hasPublicJanitorDefinition(chatLog.character) && !chatLog.character._extractedViaAlpha);
    if (needFetch) await fetchFullCharacterData(true);
    if (chatLog.character && !hasPublicJanitorDefinition(chatLog.character) && !chatLog.character._extractedViaAlpha) {
      await extractHiddenCharacterViaGenerateAlpha(chatLog.character);
    }
    var c = chatLog.character || {};
    var card = buildCardV2Object();
    var d = card.data || {};
    var avatarUrl = resolveCharAvatarUrl(c);
    var descTok = estTokens(d.description || '');
    var persTok = estTokens(d.personality || '');
    var firstTok = estTokens(d.first_mes || '');
    var scenTok = estTokens(d.scenario || '');
    var exTok = estTokens(d.mes_example || '');
    var loreBooks = Array.isArray(c._publicLorebooks) ? c._publicLorebooks : [];
    var loreText = loreBooks.map(function (b) { return (b.name || 'Lorebook') + '\n' + (typeof b.code === 'string' ? b.code : JSON.stringify(b, null, 2)); }).join('\n\n');
    var loreTok = estTokens(loreText);
    var totalTok = Math.max(1, descTok + persTok + firstTok + scenTok + exTok + loreTok);
    var displayTotal = descTok + persTok + firstTok + scenTok + exTok + loreTok;
    var bioText = (d.extensions && d.extensions.janitorai_bio) ? d.extensions.janitorai_bio : (d.creator_notes || '');

    var defStatus = hasPublicJanitorDefinition(c) ? 'Public'
      : (c._extractedViaAlpha ? 'Hidden · Extracted' : (c.allow_proxy === false ? 'Hidden · Proxy Off' : 'Hidden'));
    var defClass = hasPublicJanitorDefinition(c) ? 'pub' : (c._extractedViaAlpha ? 'alpha' : 'hid');

    var chatsStat = (c.stats && c.stats.chat != null) ? c.stats.chat : (c.total_chats != null ? c.total_chats : null);
    var msgsStat = (c.stats && c.stats.message != null) ? c.stats.message : (c.total_messages != null ? c.total_messages : null);

    var charImages = extractCharacterImages(c, d);
    var tabs = [
      { id: 'desc', label: 'Description', tok: descTok, text: d.description || '' },
      { id: 'first', label: 'First Message', tok: firstTok, text: d.first_mes || '' },
      { id: 'scen', label: 'Scenario', tok: scenTok, text: d.scenario || '' },
      { id: 'ex', label: 'Example Dialogs', tok: exTok, text: d.mes_example || '' },
      { id: 'lore', label: 'Lorebook', tok: loreBooks.length, isCount: true, text: loreText || '' },
      { id: 'notes', label: 'Creator Notes', tok: 0, text: bioText || '' },
      { id: 'images', label: 'Images', tok: charImages.length, isCount: true, isGallery: true, text: charImages.map(function (im) { return im.url; }).join('\n') }
    ];
    if (d.personality) tabs.splice(1, 0, { id: 'pers', label: 'Personality', tok: persTok, text: d.personality });

    var bg = document.createElement('div');
    bg.id = 'jai-char-viewer-bg';
    var tagHtml = (d.tags || []).slice(0, 18).map(function (t) { return '<span class="jcv-tag">' + escHtml(t) + '</span>'; }).join('');
    var statsHtml = (chatsStat != null || msgsStat != null)
      ? '<div class="jcv-sec-lbl">STATS</div><div class="jcv-stats">' +
        '<div><b>' + fmtCompactStat(chatsStat || 0) + '</b><small>Chats</small></div>' +
        '<div><b>' + fmtCompactStat(msgsStat || 0) + '</b><small>Messages</small></div>' +
        '</div>'
      : '';
    var pct = function (v) { return ((v / totalTok) * 100).toFixed(1) + '%'; };
    var tabsHtml = tabs.map(function (t, i) {
      var badge = t.isCount ? (' <span class="jcv-cnt">' + t.tok + '</span>') : (t.tok > 0 ? (' <span class="jcv-cnt">' + fmtNum(t.tok) + '</span>') : ' <span class="jcv-cnt">—</span>');
      return '<button type="button" class="jcv-tab' + (i === 0 ? ' active' : '') + '" data-jcv-tab="' + t.id + '">' + escHtml(t.label) + badge + '</button>';
    }).join('');

    var statsInline = (chatsStat != null || msgsStat != null)
      ? '<div class="jcv-kpi-row">' +
          '<div class="jcv-kpi"><b>' + fmtCompactStat(chatsStat || 0) + '</b><span>Chats</span></div>' +
          '<div class="jcv-kpi"><b>' + fmtCompactStat(msgsStat || 0) + '</b><span>Messages</span></div>' +
        '</div>'
      : '';
    var legInline =
      (descTok ? '<span><i style="background:#8b7cff;"></i>Desc <b>' + fmtNum(descTok) + '</b></span>' : '') +
      (persTok ? '<span><i style="background:#6366f1;"></i>Pers <b>' + fmtNum(persTok) + '</b></span>' : '') +
      (firstTok ? '<span><i style="background:#2dd4bf;"></i>First <b>' + fmtNum(firstTok) + '</b></span>' : '') +
      (scenTok ? '<span><i style="background:#fbbf24;"></i>Scen <b>' + fmtNum(scenTok) + '</b></span>' : '') +
      (exTok ? '<span><i style="background:#f472b6;"></i>Ex <b>' + fmtNum(exTok) + '</b></span>' : '');

    bg.innerHTML =
      '<div class="jcv-modal" role="dialog" aria-label="JanAI+ Character Sheet">' +
        '<div class="jcv-accent-bar"></div>' +
        '<header class="jcv-hero">' +
          '<div class="jcv-avatar">' + (avatarUrl ? '<img src="' + escHtml(avatarUrl) + '" alt="">' : '<div class="jcv-av-ph">' + escHtml((d.name || '?').slice(0, 1)) + '</div>') + '</div>' +
          '<div class="jcv-hero-info">' +
            '<div class="jcv-title-line">' +
              '<h2>' + escHtml(d.name || 'Character') + '</h2>' +
              '<span class="jcv-badge ' + defClass + '">' + escHtml(defStatus) + '</span>' +
            '</div>' +
            '<div class="jcv-sub">by <b>' + escHtml(d.creator || 'Unknown') + '</b></div>' +
            (tagHtml ? '<div class="jcv-tags">' + tagHtml + '</div>' : '') +
          '</div>' +
          '<div class="jcv-hero-right">' +
            '<div class="jcv-actions">' +
              '<button type="button" data-jcv-act="png" class="pri">PNG</button>' +
              '<button type="button" data-jcv-act="json">JSON</button>' +
              '<button type="button" data-jcv-act="txt">TXT</button>' +
              '<button type="button" data-jcv-act="copy">Copy</button>' +
            '</div>' +
            '<button type="button" class="jcv-close" title="Close (Esc)">×</button>' +
          '</div>' +
        '</header>' +
        '<div class="jcv-metrics">' +
          '<div class="jcv-tok-wrap">' +
            '<div class="jcv-tok-head"><span>Token Footprint</span><b>' + fmtNum(displayTotal) + ' tok</b></div>' +
            '<div class="jcv-tok-bar">' +
              '<i style="width:' + pct(descTok) + ';background:#8b7cff;"></i>' +
              '<i style="width:' + pct(persTok) + ';background:#6366f1;"></i>' +
              '<i style="width:' + pct(firstTok) + ';background:#2dd4bf;"></i>' +
              '<i style="width:' + pct(scenTok) + ';background:#fbbf24;"></i>' +
              '<i style="width:' + pct(exTok) + ';background:#f472b6;"></i>' +
            '</div>' +
            '<div class="jcv-tok-leg">' + legInline + '</div>' +
          '</div>' +
          statsInline +
        '</div>' +
        '<section class="jcv-main">' +
          '<nav class="jcv-tabs">' + tabsHtml + '</nav>' +
          '<pre class="jcv-content"></pre>' +
          '<div class="jcv-gallery" style="display:none;"></div>' +
        '</section>' +
      '</div>';

    document.body.appendChild(bg);
    var activeTabObj = tabs[0];
    var contentEl = bg.querySelector('.jcv-content');
    var galleryEl = bg.querySelector('.jcv-gallery');
    var galleryBuilt = false;
    function showTab(tabId) {
      for (var i = 0; i < tabs.length; i++) {
        if (tabs[i].id === tabId) { activeTabObj = tabs[i]; break; }
      }
      bg.querySelectorAll('.jcv-tab').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-jcv-tab') === activeTabObj.id); });
      if (activeTabObj.isGallery) {
        contentEl.style.display = 'none';
        galleryEl.style.display = '';
        if (!galleryBuilt) {
          galleryBuilt = true;
          if (!charImages.length) {
            galleryEl.innerHTML = '<div class="jcv-gal-empty">No embedded images found in this character\'s description or starter prompts.</div>';
          } else {
            galleryEl.innerHTML = '<div class="jcv-img-grid">' + charImages.map(function (im, idx) {
              return '<figure class="jcv-img-card">' +
                '<button type="button" class="jcv-img-link" data-jcv-openimg="' + idx + '" title="View full image">' +
                  '<img src="' + escHtml(im.url) + '" alt="' + escHtml(im.alt || ('Image ' + (idx + 1))) + '" loading="lazy">' +
                '</button>' +
                '<figcaption>' +
                  '<span class="jcv-img-src">' + escHtml(im.source) + '</span>' +
                  '<button type="button" class="jcv-img-copy" data-jcv-imgurl="' + escHtml(im.url) + '">Copy URL</button>' +
                '</figcaption>' +
              '</figure>';
            }).join('') + '</div>';
          }
        }
        galleryEl.scrollTop = 0;
        return;
      }
      galleryEl.style.display = 'none';
      contentEl.style.display = '';
      var val = (activeTabObj.text || '').trim();
      contentEl.textContent = val || ('No ' + activeTabObj.label.toLowerCase() + ' found for this character.');
      contentEl.classList.toggle('empty', !val);
      contentEl.scrollTop = 0;
    }
    showTab(tabs[0].id);

    function closeViewer() { document.removeEventListener('keydown', onEsc); bg.remove(); }
    function onEsc(e) { if (e.key === 'Escape') { if (document.getElementById('jai-img-lightbox')) return; closeViewer(); } }
    document.addEventListener('keydown', onEsc);
    bg.addEventListener('click', function (e) { if (e.target === bg) closeViewer(); });
    bg.querySelector('.jcv-close').addEventListener('click', closeViewer);
    bg.addEventListener('click', function (e) {
      var openImgBtn = e.target.closest('[data-jcv-openimg]');
      if (openImgBtn) {
        openImageLightbox(charImages, parseInt(openImgBtn.getAttribute('data-jcv-openimg'), 10) || 0);
        return;
      }
      var cpImg = e.target.closest('[data-jcv-imgurl]');
      if (cpImg) {
        try { navigator.clipboard.writeText(cpImg.getAttribute('data-jcv-imgurl') || ''); cpImg.textContent = 'Copied ✓'; setTimeout(function () { cpImg.textContent = 'Copy URL'; }, 1000); } catch (err) {}
        return;
      }
      var tb = e.target.closest('[data-jcv-tab]');
      if (tb) { showTab(tb.getAttribute('data-jcv-tab')); return; }
      var ab = e.target.closest('[data-jcv-act]');
      if (!ab) return;
      var act = ab.getAttribute('data-jcv-act');
      if (act === 'png') exportCharacterCard('png');
      else if (act === 'json') exportCharacterCard('json');
      else if (act === 'txt') exportCharacterCard('txt');
      else if (act === 'copy') {
        try { navigator.clipboard.writeText(activeTabObj.text || ''); ab.textContent = '✓'; setTimeout(function () { ab.textContent = 'Copy'; }, 900); } catch (err) {}
      }
    });
  }

  function collectChatMsgsForExport() {
    var id = chatIdFromUrl();
    var msgs = (id && chatLog.chatId === id && chatLog.messages.length) ? chatLog.messages.slice() : [];
    // Bridge virtualized DOM tail (pattern from Janitor Tools 2 appendVisibleTailToPayloadSnapshot)
    var lis = document.querySelectorAll('li[class*="_messageDisplayWrapper_"]');
    var domMsgs = [];
    for (var i = 0; i < lis.length; i++) {
      var info = getMsgInfoFromFiber(lis[i]);
      var body = lis[i].querySelector('[class*="_messageBody_"]');
      if (!body) continue;
      var text = bodyMd(body);
      var isBot = info ? info.isBot : !lis[i].querySelector('[class*="_userMessage_"]');
      domMsgs.push({ id: info ? info.id : null, is_bot: isBot, message: text, created_at: null });
    }
    if (!msgs.length) return domMsgs;
    // Find where the captured payload ends inside the DOM window.
    // 1) Exact message-id overlap (fiber ids share the API id space) — robust
    //    even when the DOM text was re-rendered through markdown.
    // 2) Normalized text overlap fallback (old code compared raw strings and
    //    silently failed whenever DOM markdown differed from the API text).
    var capturedIds = {};
    for (var c = 0; c < msgs.length; c++) if (msgs[c] && msgs[c].id != null) capturedIds[String(msgs[c].id)] = true;
    var splitIdx = -1;
    for (var d = domMsgs.length - 1; d >= 0; d--) {
      if (domMsgs[d].id != null && capturedIds[String(domMsgs[d].id)]) { splitIdx = d; break; }
    }
    if (splitIdx < 0) {
      function normForMatch(s) {
        var k = normMatchKey(s);
        return k || normTxt(s).toLowerCase();
      }
      var lastKnown = normForMatch(msgs[msgs.length - 1] && msgs[msgs.length - 1].message);
      if (lastKnown && lastKnown.length >= 18) {
        for (var j = 0; j < domMsgs.length; j++) {
          var dn = normForMatch(domMsgs[j].message);
          if (!dn) continue;
          if (dn === lastKnown ||
              (dn.length >= 40 && lastKnown.indexOf(dn.slice(0, 60)) === 0) ||
              (lastKnown.length >= 40 && dn.indexOf(lastKnown.slice(0, 60)) === 0)) {
            splitIdx = j;
          }
        }
      }
    }
    if (splitIdx >= 0 && splitIdx < domMsgs.length - 1) msgs = msgs.concat(domMsgs.slice(splitIdx + 1));
    // Sort chronologically ascending (oldest first, newest last)
    var hasDates = msgs.length >= 2 && msgs[0].created_at && msgs[msgs.length - 1].created_at;
    if (hasDates) {
      msgs.sort(function (a, b) { return Date.parse(a.created_at || 0) - Date.parse(b.created_at || 0); });
    } else if (msgs.length >= 2 && msgs[0].id != null && msgs[msgs.length - 1].id != null &&
               !isNaN(Number(msgs[0].id)) && !isNaN(Number(msgs[msgs.length - 1].id))) {
      msgs.sort(function (a, b) { return Number(a.id) - Number(b.id); });
    }
    return msgs;
  }
  async function exportChat(fmt) {
    var id = chatIdFromUrl();
    // Opening an existing chat or landing in a new chat via SPA navigation can
    // deliver only a stub payload (e.g. just the greeting) — exports then showed
    // a single message until a manual refresh. Re-pull the full history first.
    var domCount = document.querySelectorAll('li[class*="_messageDisplayWrapper_"]').length;
    var suspicious = !id || !chatLog.messages.length || chatLog.chatId !== id ||
      (chatLog.messages.length < 2 && domCount > chatLog.messages.length) ||
      (domCount > chatLog.messages.length + 2);
    if (suspicious && id) {
      toast('JanAI+: syncing full chat history…', 2500);
      await refreshChatLog(id, true);
    }
    var msgs = collectChatMsgsForExport();
    if (!msgs.length) { toast('JanAI+: no messages captured yet — open a chat first.'); return; }
    var stamp = new Date().toISOString().slice(0, 10);
    var title = (chatLog.name || 'janitorai-chat-' + (id || 'unknown')).replace(/[^\w\-]+/g, '_').slice(0, 60);
    if (fmt === 'json') {
      download('janai_' + title + '_' + stamp + '.json', JSON.stringify({ chatId: id, character: chatLog.name, persona: chatLog.personaName, exportedAt: new Date().toISOString(), messages: msgs }, null, 2), 'application/json');
    } else if (fmt === 'jsonl') {
      var meta = { user_name: chatLog.personaName || 'You', character_name: chatLog.name || 'Bot', create_date: new Date().toISOString() };
      var lines = [JSON.stringify(meta)].concat(msgs.map(function (m) {
        return JSON.stringify({
          name: m.is_bot ? (chatLog.name || 'Bot') : (chatLog.personaName || 'You'),
          is_user: !m.is_bot,
          is_system: false,
          send_date: m.created_at || new Date().toISOString(),
          mes: m.message,
          swipes: Array.isArray(m.swipes) ? m.swipes : [m.message],
          swipe_id: typeof m.swipe_id === 'number' ? m.swipe_id : 0
        });
      }));
      download('janai_' + title + '_' + stamp + '.jsonl', lines.join('\n'), 'application/x-ndjson');
    } else if (fmt === 'txt') {
      download('janai_' + title + '_' + stamp + '.txt', msgs.map(function (m) { return (m.is_bot ? 'Bot: ' : 'You: ') + m.message; }).join('\n\n---\n\n'), 'text/plain');
    } else {
      var md = '# ' + (chatLog.name || 'Chat ' + id) + '\n\n_Exported by JanAI+ v' + VER + ' — ' + msgs.length + ' messages_\n\n' +
        msgs.map(function (m) { return '**' + (m.is_bot ? 'Bot' : 'You') + ':**\n\n' + m.message; }).join('\n\n---\n\n');
      download('janai_' + title + '_' + stamp + '.md', md, 'text/markdown');
    }
    toast('JanAI+: exported ' + msgs.length + ' msgs as .' + fmt + ' ✓');
  }

  // ==================================================================
  // 14. EMPTY SEND, TOKEN COUNTER, INLINE COPY/CLEAN, REAL LINKS & TAG BLACKLIST
  // ==================================================================
  var _emptySendBtns = new WeakSet();
  var _hookedBoxes = new WeakSet();
  var _msgActionsAdded = new WeakSet();
  var _linkedNotifs = new WeakSet();
  function chatBox() { return document.querySelector('textarea[class*="_chatTextarea_"]'); }

  function unlockSendBtn(btn) {
    if (!cfg.emptySend || !btn || !btn.disabled || !btn.matches(SEL_SEND_BTN)) return;
    if (chatBox() && chatBox().value.trim()) return;
    btn.disabled = false;
  }
  function hookEmptySend() {
    var btn = document.querySelector(SEL_SEND_BTN);
    if (!btn || _emptySendBtns.has(btn)) return;
    _emptySendBtns.add(btn);
    new MutationObserver(function () { unlockSendBtn(btn); }).observe(btn, { attributes: true, attributeFilter: ['disabled'] });
    unlockSendBtn(btn);
  }
  function onEmptySendClick(e) {
    if (!cfg.emptySend || !isOnChatPage()) return;
    var btn = e.target && e.target.closest ? e.target.closest(SEL_SEND_BTN) : null;
    var box = btn && chatBox();
    if (!box || box.value.trim()) return;
    e.preventDefault(); e.stopImmediatePropagation();
    setReactVal(box, '>');
    requestAnimationFrame(function () {
      var b = document.querySelector(SEL_SEND_BTN);
      if (b) firePointerClick(b);
    });
  }
  function hookChatSend() {
    var textarea = chatBox(), sendBtn = document.querySelector(SEL_SEND_BTN);
    if (!textarea) return;
    if (!_hookedBoxes.has(textarea)) {
      _hookedBoxes.add(textarea);
      textarea.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) { unlockAudio(); captureMsg(textarea.value); }
      }, true);
      textarea.addEventListener('input', function () { saveDraft(textarea.value); syncTokenBadge(); });
      textarea.addEventListener('keyup', function () { syncTokenBadge(); });
      textarea.addEventListener('paste', function () { setTimeout(syncTokenBadge, 20); });
      textarea.addEventListener('change', function () { syncTokenBadge(); });
      textarea.addEventListener('focus', function () { if (cfg.hideFabWhileTyping) { var f = document.getElementById('jai-fab'); if (f) f.classList.add('jai-fab-dim'); } });
      textarea.addEventListener('blur', function () { var f = document.getElementById('jai-fab'); if (f) f.classList.remove('jai-fab-dim'); });
      restoreDraftIfEmpty();
    }
    if (sendBtn && !_hookedBoxes.has(sendBtn)) {
      _hookedBoxes.add(sendBtn);
      sendBtn.addEventListener('click', function () { unlockAudio(); captureMsg(chatBox() ? chatBox().value : ''); }, true);
    }
  }
  function fmtNum(n) {
    try { return Number(n || 0).toLocaleString('en-US'); } catch (e) { return String(n || 0); }
  }
  // cl100k-style BPE approximation: contractions, words (subword splits >6 chars),
  // 1-3 digit number chunks, punctuation runs, CJK/non-ASCII chars, and newlines.
  function estTokens(text) {
    if (!text) return 0;
    var s = String(text);
    var total = 0;
    var re = /(?:'[sStTdDmM]|'[rR][eE]|'[vV][eE]|'[lL][lL])|[A-Za-z]+|[0-9]{1,3}|[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]|\n+|[^\sA-Za-z0-9\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]+/g;
    var m;
    while ((m = re.exec(s)) !== null) {
      var tok = m[0];
      var c0 = tok.charCodeAt(0);
      if ((c0 >= 65 && c0 <= 90) || (c0 >= 97 && c0 <= 122)) {
        // Common English words <= 6 chars are usually 1 token; longer words split
        total += tok.length <= 6 ? 1 : Math.ceil(tok.length / 4.2);
      } else if (c0 >= 48 && c0 <= 57) {
        total += 1;
      } else if (c0 === 10) {
        total += tok.length > 2 ? 2 : 1;
      } else if (c0 > 127) {
        total += 1.3;
      } else {
        total += Math.ceil(tok.length / 2);
      }
    }
    return Math.max(1, Math.round(total));
  }
  var _tokTimer = null;
  function computeChatContextTokens() {
    var id = chatIdFromUrl();
    var sysTok = 0, histTok = 0, srcLabel = 'DOM';
    if (LB.lastPayload && Array.isArray(LB.lastPayload.messages) && LB.lastPayload.messages.length) {
      srcLabel = 'API payload';
      for (var i = 0; i < LB.lastPayload.messages.length; i++) {
        var m = LB.lastPayload.messages[i];
        var t = estTokens(contentToText(m && m.content));
        if (m && m.role === 'system') sysTok += t;
        else histTok += t;
      }
      return { total: sysTok + histTok, sys: sysTok, hist: histTok, source: srcLabel };
    }
    if (id && chatLog.chatId === id && chatLog.messages.length) {
      srcLabel = 'chat log';
      for (var j = 0; j < chatLog.messages.length; j++) {
        histTok += estTokens(chatLog.messages[j].message);
      }
      return { total: histTok, sys: 0, hist: histTok, source: srcLabel };
    }
    var bodies = document.querySelectorAll('li[class*="_messageDisplayWrapper_"] [class*="_messageBody_"]');
    for (var k = 0; k < bodies.length; k++) {
      histTok += estTokens(bodies[k].innerText || bodies[k].textContent || '');
    }
    return { total: histTok, sys: 0, hist: histTok, source: srcLabel };
  }
  function syncTokenBadge() {
    if (!cfg.tokenCounter) { var old = document.getElementById('jai-tokens'); if (old) old.remove(); return; }
    var box = chatBox();
    if (!box || !isOnChatPage()) return;
    var badge = document.getElementById('jai-tokens');
    var controlsRow = document.querySelector('[class*="_controlsRow_"]');
    var controlsRight = controlsRow && controlsRow.querySelector('[class*="_controlsRight_"]');
    if (!badge) {
      badge = document.createElement('button');
      badge.type = 'button';
      badge.id = 'jai-tokens';
      badge.style.cssText = 'flex:0 0 auto;background:rgba(23,21,58,.85);border:1px solid rgba(143,123,255,.4);border-radius:6px;padding:3px 8px;color:#c4b5fd;font:11px/1.2 system-ui,sans-serif;cursor:pointer;white-space:nowrap;align-self:center;margin:0 6px;';
      badge.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openPromptInspector(); });
    }
    if (controlsRow && controlsRight && badge.parentElement !== controlsRow) {
      controlsRow.insertBefore(badge, controlsRight);
    } else if (!controlsRow && !badge.isConnected && box.parentElement) {
      badge.style.position = 'static';
      box.parentElement.appendChild(badge);
    }
    var draftTok = estTokens(box.value);
    var ctx = computeChatContextTokens();
    var lbTok = (LB.lastTrace && LB.lastTrace.tokensAdded) ? LB.lastTrace.tokensAdded : 0;
    badge.textContent = draftTok > 0
      ? ('Chat ≈' + fmtNum(ctx.total) + ' | Draft ≈' + fmtNum(draftTok) + ' tok')
      : ('Chat ≈' + fmtNum(ctx.total) + ' tok');
    badge.title = 'Click for Prompt Inspector • Source: ' + ctx.source +
      ' | System ≈' + fmtNum(ctx.sys) + ' tok | History ≈' + fmtNum(ctx.hist) + ' tok' +
      (lbTok ? (' | Lorebook ≈' + fmtNum(lbTok) + ' tok') : '') +
      ' | Draft ≈' + fmtNum(draftTok) + ' tok';
  }
  function enhanceMessageRows() {
    if (!cfg.copyMsgBtn && cfg.cleanStyle === 'off' && !cfg.stripThinkTags) return;
    // React re-renders (e.g. pressing Edit on a message) can detach the row a
    // bar was anchored to, leaving it stranded elsewhere in the chat container.
    // Clean up orphans first, then (re)build bars inside actual message rows.
    var bars = document.querySelectorAll('.jai-msg-bar');
    for (var b = 0; b < bars.length; b++) {
      if (!bars[b].closest('li[class*="_messageDisplayWrapper_"]')) bars[b].remove();
    }
    // Resolve the row and its body AT CLICK TIME — the row that existed when
    // the bar was created can be replaced (edit mode, virtualizer windowing),
    // which left the old closures reading stale/empty text.
    function rowFromEvent(ev) {
      return ev.target.closest('li[class*="_messageDisplayWrapper_"]');
    }
    function rowText(ev) {
      var row = rowFromEvent(ev);
      var body = row && row.querySelector('[class*="_messageBody_"]');
      return body ? bodyMd(body) : '';
    }
    function rowThink(ev) {
      var row = rowFromEvent(ev);
      var drawer = row && row.querySelector('.jai-think-drawer .jai-tk-body');
      if (drawer && String(drawer.textContent || '').trim()) return String(drawer.textContent || '').trim();
      // Drawer not rendered (vault loaded late, or no match at injection time)
      // — fall back to looking the reasoning up in the Think Vault directly.
      var body = row && row.querySelector('[class*="_messageBody_"]');
      var cid = chatIdFromUrl();
      if (!body || !cid) return '';
      var info = getMsgInfoFromFiber(row);
      var rec = findThinkForMessage(cid, bodyMd(body), info && info.id);
      return rec && rec.think ? String(rec.think).trim() : '';
    }
    var lis = document.querySelectorAll('li[class*="_messageDisplayWrapper_"]');
    for (var i = 0; i < lis.length; i++) {
      var li = lis[i];
      if (li.querySelector('.jai-msg-bar')) continue;
      var body = li.querySelector('[class*="_messageBody_"]');
      if (!body) continue;
      var bar = document.createElement('div');
      bar.className = 'jai-msg-bar';
      if (cfg.copyMsgBtn) {
        var cp = document.createElement('button');
        cp.textContent = 'Copy';
        cp.title = 'Copy raw markdown (includes saved thinking)';
        cp.addEventListener('click', function (ev) {
          ev.stopPropagation();
          var btn = ev.currentTarget;
          var think = rowThink(ev);
          var txt = (think ? '<think>\n' + think + '\n</think>\n\n' : '') + cleanMessageText(rowText(ev));
          try { navigator.clipboard.writeText(txt); btn.textContent = 'Copied ✓'; setTimeout(function () { btn.textContent = 'Copy'; }, 1100); } catch (e) {}
        });
        bar.appendChild(cp);
      }
      var cl = document.createElement('button');
      cl.textContent = 'Clean';
      cl.title = 'Copy cleaned text (strip <think>/XML/format)';
      cl.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var btn = ev.currentTarget;
        var cleaned = cleanMessageText(rowText(ev));
        try { navigator.clipboard.writeText(cleaned); btn.textContent = 'Cleaned ✓'; setTimeout(function () { btn.textContent = 'Clean'; }, 1100); } catch (e) {}
      });
      bar.appendChild(cl);
      var contentHost = li.querySelector('[class*="_messageContent_"]') || body.parentElement || li;
      var footer = contentHost.querySelector('[class*="_messageFooter"], [class*="_starRatingContainer_"]');
      if (footer && footer.parentElement === contentHost) contentHost.insertBefore(bar, footer);
      else if (win.getComputedStyle(contentHost).display.indexOf('flex') >= 0 && win.getComputedStyle(contentHost).flexDirection === 'row') body.appendChild(bar);
      else contentHost.appendChild(bar);
    }
  }
  function enhanceRealNotifLinks() {
    if (!cfg.realNotifLinks) return;
    var items = document.querySelectorAll('[class*="_notificationItem_"], [data-notification-id]');
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      if (_linkedNotifs.has(el)) continue;
      var url = getNotifUrlFromFiber(el);
      if (!url) continue;
      _linkedNotifs.add(el);
      el.title = url;
      el.addEventListener('auxclick', (function (u) {
        return function (e) { if (e.button === 1) { e.preventDefault(); win.open(u, '_blank'); } };
      })(url));
    }
  }
  function applyTagBlacklist() {
    var tags = String(cfg.tagBlacklist || '').split(',').map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean);
    if (!tags.length) return;
    var cards = document.querySelectorAll('[class*="_characterCard_"], [class*="_cardContainer_"], article');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var txt = (card.textContent || '').toLowerCase();
      var hit = tags.some(function (t) { return txt.indexOf(t) >= 0; });
      card.classList.toggle('jai-bl-dim', hit && cfg.blacklistMode === 'dim');
      card.classList.toggle('jai-bl-hide', hit && cfg.blacklistMode === 'hide');
    }
  }

  // My Chats: deleted/privated filter
  var onlyDeletedFilter = false;
  function toggleMyChatsDeletedFilter() {
    if (!isOnMyChatsPage()) { toast('Open /my_chats to use the deleted filter.'); return; }
    onlyDeletedFilter = !onlyDeletedFilter;
    document.documentElement.classList.toggle('jai-only-deleted', onlyDeletedFilter);
    var rows = document.querySelectorAll('a[href*="/chats/"], [class*="_chatItem_"], li');
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var isDel = /deleted|privated/i.test(r.textContent || '');
      r.classList.toggle('jai-is-del', isDel);
    }
    toast('JanAI+: Deleted/Privated filter ' + (onlyDeletedFilter ? 'ON' : 'OFF'));
  }

  // ==================================================================
  // 15. CSS: AD-BLOCK, OLED, WIDE CHAT, SCROLLBAR, MOBILE KB FIX, PANEL
  // ==================================================================
  function applySiteClasses() {
    var r = document.documentElement;
    r.classList.toggle('jai-adblock', !!cfg.adBlock);
    r.classList.toggle('jai-hide-continue', !!cfg.hideContinue);
    r.classList.toggle('jai-hide-disclaimer', !!cfg.hideDisclaimer);
    r.classList.toggle('jai-hide-desc-media', !!cfg.hideDescMedia);
    r.classList.toggle('jai-wide-chat', !!cfg.wideChat);
    r.classList.toggle('jai-oled', !!cfg.oledBlack);
    r.classList.toggle('jai-thin-scroll', !!cfg.thinScrollbar);
    syncWideChat();
  }
  // Dynamically marks any narrow max-width ancestor inside _chatLayoutContainer_
  // so Wide Chat actually expands the message text, header, and composer even if
  // JanitorAI renames CSS-module class hashes.
  function syncWideChat() {
    if (!cfg.wideChat) {
      document.documentElement.classList.remove('jai-wide-chat');
      document.querySelectorAll('[data-jai-widen],[data-jai-widen-full]').forEach(function (el) {
        el.removeAttribute('data-jai-widen');
        el.removeAttribute('data-jai-widen-full');
      });
      return;
    }
    if (!isOnChatPage()) return;
    document.documentElement.classList.add('jai-wide-chat');
    if (false) {
      document.querySelectorAll('[data-jai-widen],[data-jai-widen-full]').forEach(function (el) {
        el.removeAttribute('data-jai-widen');
        el.removeAttribute('data-jai-widen-full');
      });
      return;
    }
    var container = document.querySelector('[class*="_chatLayoutContainer_"]') || document.querySelector('[class*="_chatLayoutWrapper_"]') || document.getElementById('root');
    if (!container) return;
    var anchors = [
      document.querySelector('li[class*="_messageDisplayWrapper_"]'),
      chatBox(),
      document.querySelector('header')
    ];
    anchors.forEach(function (el) {
      for (var cur = el; cur && cur !== container && cur !== document.body; cur = cur.parentElement) {
        if (cur.getAttribute('data-jai-widen') || cur.getAttribute('data-jai-widen-full')) continue;
        try {
          var cs = win.getComputedStyle(cur);
          var mw = cs.maxWidth;
          if (mw && mw !== 'none' && mw !== '100%') {
            var px = parseFloat(mw);
            if (!isNaN(px) && px >= 400 && px <= 1150) {
              cur.setAttribute('data-jai-widen', '1');
            }
          }
          var w = cs.width;
          if (cur.tagName === 'LI' || (cur.matches && cur.matches('[class*="_messageDisplayWrapper_"], [class*="_messageContent_"], [class*="_messageBody_"]'))) {
            cur.setAttribute('data-jai-widen-full', '1');
          } else if (w && w.indexOf('px') > 0) {
            var wpx = parseFloat(w);
            if (!isNaN(wpx) && wpx >= 500 && wpx <= 1050 && cur.clientWidth < win.innerWidth * 0.85) {
              cur.setAttribute('data-jai-widen', '1');
            }
          }
        } catch (e) {}
      }
    });
  }
  function injectAllCss() {
    if (document.getElementById('jai-master-style')) return;
    var s = document.createElement('style');
    s.id = 'jai-master-style';
    s.textContent = [
      '@keyframes jai-pulse{0%,100%{opacity:.3}50%{opacity:1}}',
      // Ad / Nag blocker
      'html.jai-adblock [data-jai-api-ad],html.jai-adblock .hp-plus-grid-card,html.jai-adblock section[aria-label="janitor+" i],html.jai-adblock [class*="_modalOverlay_"]:has([class*="_plusSurface_"]),html.jai-adblock [class*="_modalContainer_"]:has([class*="_plusSurface_"]),html.jai-adblock [role="dialog"][class*="_plusSurface_"],html.jai-adblock aside[class*="_nudge_"]:has([class*="_nebula_"]),html.jai-adblock aside:has(img[src*="premium-nebula"]){display:none!important;}',
      'html.jai-hide-continue [class*="_continueCarousel_"],html.jai-hide-continue .hp-chats-container{display:none!important;}',
      'html.jai-hide-disclaimer [class*="_disclaimer_"],html.jai-hide-disclaimer [class*="_aiWarning_"]{display:none!important;}',
      'html.jai-hide-desc-media [class*="_characterDescription_"] img,html.jai-hide-desc-media [class*="_characterDescription_"] video{display:none!important;}',
      // Wide chat & OLED
      'html.jai-wide-chat [class*="_chatLayoutWrapper_"],html.jai-wide-chat [class*="_chatLayoutContainer_"]{max-width:100%!important;width:100%!important;}',
      'html.jai-wide-chat [data-jai-widen="1"],html.jai-wide-chat [class*="_chatContainer_"],html.jai-wide-chat [class*="_messagesContainer_"],html.jai-wide-chat [class*="_messageList_"],html.jai-wide-chat [class*="_chatBoxContainer_"],html.jai-wide-chat [class*="_chatInputWrapper_"],html.jai-wide-chat [class*="_chatInputContainer_"],html.jai-wide-chat [class*="_headerContent_"]{max-width:min(1400px,94vw)!important;width:100%!important;margin-left:auto!important;margin-right:auto!important;}',
      'html.jai-wide-chat [data-jai-widen-full="1"],html.jai-wide-chat li[class*="_messageDisplayWrapper_"],html.jai-wide-chat [class*="_messageWrapper_"],html.jai-wide-chat [class*="_messageContent_"],html.jai-wide-chat [class*="_messageBody_"],html.jai-wide-chat [class*="_messageContainer_"]{max-width:100%!important;width:100%!important;}',
      'html.jai-wide-chat [class*="_messageBody_"] p,html.jai-wide-chat [class*="_messageBody_"] ul,html.jai-wide-chat [class*="_messageBody_"] ol{max-width:none!important;}',
      'html.jai-oled,html.jai-oled body,html.jai-oled main,html.jai-oled #root{background:#000!important;}',
      // Thin scrollbar
      'html.jai-thin-scroll *{scrollbar-width:thin;scrollbar-color:rgba(143,123,255,.35) transparent;}',
      'html.jai-thin-scroll ::-webkit-scrollbar{width:5px;height:5px;}',
      'html.jai-thin-scroll ::-webkit-scrollbar-thumb{background:rgba(143,123,255,.35);border-radius:99px;}',
      // Blacklist & deleted filter
      '.jai-bl-dim{opacity:.22!important;filter:grayscale(1)!important;transition:opacity .15s;}',
      '.jai-bl-dim:hover{opacity:1!important;filter:none!important;}',
      '.jai-bl-hide{display:none!important;}',
      'html.jai-only-deleted li:has(a[href*="/chats/"]):not(.jai-is-del){display:none!important;}',
      // Inline message bar
      '.jai-msg-bar{display:inline-flex;flex-direction:row;align-items:center;align-self:flex-start;flex:0 0 auto;gap:6px;margin:6px 0 2px;height:24px;max-height:24px;width:fit-content;opacity:.68;transition:opacity .15s;}',
      '.jai-msg-bar:hover{opacity:1;}',
      '.jai-msg-bar button{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;height:24px;max-height:24px;background:#17153a;color:#c4b5fd;border:1px solid #3a2b6d;border-radius:6px;padding:0 9px;font:11px/1 system-ui,sans-serif;white-space:nowrap;cursor:pointer;}',
      '.jai-msg-bar button:hover{border-color:#8f7bff;color:#ffd76a;}',
      '.jai-think-drawer{display:block;width:100%;height:auto;flex:0 0 auto;margin:6px 0 10px;border:1px solid rgba(143,123,255,.38);border-radius:10px;background:rgba(23,21,58,.78);overflow:hidden;font:12px/1.45 system-ui,sans-serif;}',
      '#jai-char-viewer-bg{position:fixed;inset:0;z-index:2147483645;background:rgba(12,8,28,.72);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;} .jcv-modal{position:relative;width:min(980px,96vw);height:min(740px,90vh);background:linear-gradient(180deg,#181230 0%,#120e24 100%);border:1px solid #4c3b8f;border-radius:18px;box-shadow:0 28px 80px rgba(0,0,0,.65),0 0 0 1px rgba(143,123,255,.15) inset;color:#efeaff;display:flex;flex-direction:column;overflow:hidden;} .jcv-accent-bar{height:3px;width:100%;background:linear-gradient(90deg,#8f7bff 0%,#c084fc 45%,#ffd76a 100%);flex-shrink:0;} .jcv-hero{display:flex;align-items:flex-start;gap:16px;padding:18px 20px 14px;background:rgba(28,20,56,.65);border-bottom:1px solid rgba(143,123,255,.18);flex-shrink:0;} .jcv-avatar{width:84px;height:84px;border-radius:16px;overflow:hidden;border:2px solid #7c67e8;box-shadow:0 6px 20px rgba(124,103,232,.3);background:#221944;flex-shrink:0;} .jcv-avatar img{width:100%;height:100%;object-fit:cover;display:block;} .jcv-av-ph{width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:800;color:#c4b5fd;} .jcv-hero-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;} .jcv-title-line{display:flex;align-items:center;gap:10px;flex-wrap:wrap;} .jcv-title-line h2{margin:0;font-size:20px;font-weight:800;color:#fff;letter-spacing:-.01em;} .jcv-sub{font-size:12.5px;color:#b2a3e8;} .jcv-sub b{color:#ffd76a;font-weight:600;} .jcv-badge{font-size:10.5px;font-weight:700;padding:3px 9px;border-radius:999px;text-transform:uppercase;letter-spacing:.05em;} .jcv-badge.pub{background:rgba(45,212,191,.16);color:#5eead4;border:1px solid rgba(45,212,191,.35);} .jcv-badge.alpha{background:rgba(255,215,106,.14);color:#ffd76a;border:1px solid rgba(255,215,106,.38);} .jcv-badge.hid{background:rgba(248,113,113,.15);color:#fca5a5;border:1px solid rgba(248,113,113,.35);} .jcv-tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:2px;} .jcv-tag{font-size:10.5px;padding:2px 8px;border-radius:6px;background:rgba(143,123,255,.14);border:1px solid rgba(143,123,255,.26);color:#dcd3ff;} .jcv-hero-right{display:flex;align-items:center;gap:8px;flex-shrink:0;} .jcv-actions{display:flex;gap:6px;} .jcv-actions button{background:#241c45;border:1px solid #4e3d91;color:#efeaff;border-radius:9px;padding:7px 11px;font-size:11.5px;font-weight:700;cursor:pointer;transition:transform .1s,filter .12s;} .jcv-actions button.pri{background:linear-gradient(135deg,#7c63f0,#a855f7);border-color:#a78bfa;color:#fff;} .jcv-actions button:hover{filter:brightness(1.15);transform:translateY(-1px);} .jcv-close{width:32px;height:32px;border-radius:9px;border:1px solid #4c3b8f;background:#20183d;color:#d6cbff;font-size:19px;line-height:1;cursor:pointer;} .jcv-close:hover{background:#352866;color:#fff;} .jcv-metrics{display:flex;align-items:center;gap:18px;padding:12px 20px;background:#16102b;border-bottom:1px solid rgba(143,123,255,.15);flex-shrink:0;flex-wrap:wrap;} .jcv-tok-wrap{flex:1;min-width:220px;display:flex;flex-direction:column;gap:6px;} .jcv-tok-head{display:flex;justify-content:space-between;font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#a596de;} .jcv-tok-head b{color:#fff;font-size:12px;letter-spacing:0;text-transform:none;} .jcv-tok-bar{height:8px;border-radius:999px;background:#251d47;display:flex;overflow:hidden;gap:2px;} .jcv-tok-bar i{display:block;height:100%;border-radius:999px;} .jcv-tok-leg{display:flex;flex-wrap:wrap;gap:12px;font-size:11px;color:#b8ace8;} .jcv-tok-leg span{display:inline-flex;align-items:center;gap:5px;} .jcv-tok-leg i{width:7px;height:7px;border-radius:50%;display:inline-block;} .jcv-tok-leg b{color:#fff;font-weight:600;} .jcv-kpi-row{display:flex;gap:8px;flex-shrink:0;} .jcv-kpi{background:#211941;border:1px solid #3c2f70;border-radius:10px;padding:7px 14px;display:flex;flex-direction:column;align-items:center;min-width:74px;} .jcv-kpi b{font-size:15px;color:#fff;font-weight:800;} .jcv-kpi span{font-size:10px;color:#a596de;text-transform:uppercase;letter-spacing:.06em;} .jcv-main{display:flex;flex-direction:column;flex:1;min-height:0;} .jcv-tabs{display:flex;gap:6px;padding:12px 20px;border-bottom:1px solid rgba(143,123,255,.15);overflow-x:auto;flex-shrink:0;background:#140f28;} .jcv-tab{background:#1f173c;border:1px solid #352966;border-radius:999px;color:#b8ace8;padding:6px 13px;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap;transition:background .15s,color .15s;} .jcv-tab:hover{color:#fff;border-color:#5b47a8;} .jcv-tab.active{background:linear-gradient(135deg,#6f58dc,#8b5cf6);border-color:#a78bfa;color:#fff;} .jcv-cnt{font-size:10px;opacity:.8;margin-left:4px;} .jcv-content{margin:0;padding:20px 24px;flex:1;overflow-y:auto;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:13.8px;line-height:1.68;color:#f1ecff;background:#120d22;} .jcv-content.empty{color:#8677c2;font-style:italic;} .jcv-gallery{flex:1;overflow-y:auto;padding:18px 22px;background:#120d22;} .jcv-gal-empty{color:#8677c2;font-style:italic;font-size:13.5px;} .jcv-img-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px;} .jcv-img-card{margin:0;background:#1b1535;border:1px solid #3c2f70;border-radius:12px;overflow:hidden;display:flex;flex-direction:column;transition:border-color .15s,transform .12s;} .jcv-img-card:hover{border-color:#8f7bff;transform:translateY(-2px);} .jcv-img-link{display:block;aspect-ratio:4/3;background:#0e0a1d;overflow:hidden;} .jcv-img-link img{width:100%;height:100%;object-fit:cover;display:block;} .jcv-img-card figcaption{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px 9px;background:#16112c;border-top:1px solid #2b2250;} .jcv-img-src{font-size:10px;font-weight:700;color:#c4b5fd;background:rgba(143,123,255,.16);padding:2px 7px;border-radius:999px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} .jcv-img-copy{background:#251c47;border:1px solid #4c3b8f;color:#efeaff;border-radius:6px;padding:2px 7px;font-size:10px;font-weight:600;cursor:pointer;flex-shrink:0;} .jcv-img-copy:hover{background:#372a68;} button.jcv-img-link{border:none;padding:0;width:100%;cursor:zoom-in;} #jai-img-lightbox{position:fixed;inset:0;z-index:2147483647;background:rgba(6,4,14,.92);backdrop-filter:blur(10px);display:flex;flex-direction:column;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;} .jil-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px;background:rgba(20,14,40,.9);border-bottom:1px solid rgba(143,123,255,.25);color:#efeaff;flex-shrink:0;} .jil-info{display:flex;align-items:center;gap:10px;min-width:0;} .jil-count{font-size:12px;font-weight:800;color:#ffd76a;white-space:nowrap;} .jil-src{font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(143,123,255,.2);color:#d8ceff;white-space:nowrap;} .jil-alt{font-size:12px;color:#b2a3e8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;} .jil-btns{display:flex;align-items:center;gap:8px;flex-shrink:0;} .jil-btns button,.jil-btns a{background:#241c45;border:1px solid #4e3d91;color:#efeaff;border-radius:8px;padding:5px 10px;font-size:11.5px;font-weight:700;cursor:pointer;text-decoration:none;} .jil-btns button:hover,.jil-btns a:hover{background:#372a68;color:#fff;} .jil-close{font-size:18px;line-height:1;padding:3px 9px;} .jil-stage{position:relative;flex:1;display:flex;align-items:center;justify-content:center;padding:20px 64px;min-height:0;overflow:hidden;} .jil-img{max-width:100%;max-height:100%;object-fit:contain;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.75);} .jil-nav{position:absolute;top:50%;transform:translateY(-50%);width:42px;height:42px;border-radius:50%;border:1px solid rgba(143,123,255,.4);background:rgba(24,18,48,.8);color:#fff;font-size:26px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;} .jil-nav:hover{background:#6f58dc;} .jil-nav.prev{left:14px;}.jil-nav.next{right:14px;} @media (max-width:720px){.jcv-hero{flex-wrap:wrap;}.jcv-hero-right{width:100%;justify-content:space-between;}.jcv-avatar{width:64px;height:64px;}}.jai-think-drawer summary{display:flex;align-items:center;gap:8px;padding:6px 10px;min-height:30px;cursor:pointer;color:#c4b5fd;font-weight:600;user-select:none;list-style:none;}',
      '.jai-think-drawer summary:before{content:"▸";color:#8f7bff;font-size:11px;transition:transform .15s;}',
      '.jai-think-drawer[open] summary:before{transform:rotate(90deg);}',
      '.jai-think-drawer summary::-webkit-details-marker{display:none;}',
      '.jai-think-drawer .jai-tk-meta{color:#9d8fd6;font-weight:400;font-size:11px;margin-left:auto;}',
      '.jai-think-drawer .jai-tk-copy{background:#24164d;border:1px solid #3a2b6d;color:#e6e0ff;border-radius:5px;padding:1px 7px;font-size:10px;cursor:pointer;}',
      '.jai-think-drawer .jai-tk-body{padding:8px 10px;border-top:1px solid rgba(90,79,216,.3);color:#d6ceff;white-space:pre-wrap;word-break:break-word;max-height:340px;overflow:auto;font-size:12px;}',
      // FAB & Panel
      '#jai-fab{position:fixed;bottom:18px;left:18px;right:auto;z-index:2147483644;width:48px;height:48px;padding:0;margin:0;border:none;border-radius:12px;background:transparent;cursor:pointer;display:block;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.5);transition:opacity .18s,transform .12s;touch-action:none;}',
      '#jai-fab:hover{transform:translateY(-2px) scale(1.04);}',
      '#jai-fab.jai-fab-dim{opacity:.25;pointer-events:auto;}',
      '#jai-fab img{width:100%;height:100%;display:block;object-fit:cover;border-radius:0;pointer-events:none;}',
      '#jai-panel{position:fixed;top:60px;left:16px;right:auto;width:340px;max-width:94vw;max-height:min(78vh,680px);display:flex;flex-direction:column;z-index:2147483645;background:#17153a;color:#e6e0ff;border:1px solid #5a4fd8;border-radius:14px;box-shadow:0 16px 56px rgba(0,0,0,.6);font:13px/1.45 system-ui,sans-serif;overflow:hidden;}',
      '#jai-panel header{display:flex;align-items:center;gap:8px;padding:11px 14px;border-bottom:1px solid #2a1b4d;background:#17153a;}',
      '#jai-panel header img{width:26px;height:26px;display:block;border-radius:6px;flex-shrink:0;}',
      '#jai-panel header .ver{color:#8f7bff;font-size:11px;}',
      '#jai-panel header button{margin-left:auto;background:none;border:none;color:#8f7bff;font-size:18px;cursor:pointer;padding:2px 6px;}',
      '#jai-panel .tabs{display:flex;border-bottom:1px solid #2a1b4d;background:#131130;overflow-x:auto;}',
      '#jai-panel .tabs button{flex:1;background:none;border:none;color:#9d8fd6;padding:8px 6px;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap;}',
      '#jai-panel .tabs button.act{color:#ffd76a;border-bottom-color:#8f7bff;}',
      '#jai-panel .body{overflow:auto;padding:4px 0 8px;}',
      '#jai-panel .row{display:flex;align-items:center;gap:8px;padding:7px 14px;}',
      '#jai-panel .row > label:first-child{flex:1;min-width:0;cursor:pointer;}',
      '#jai-panel .row small{display:block;color:#9d8fd6;font-size:11px;margin-top:1px;}',
      '#jai-panel .row input[type=range]{width:96px;accent-color:#8f7bff;}',
      '#jai-panel .row input[type=number],#jai-panel .row select{background:#24164d;color:#e6e0ff;border:1px solid #3a2b6d;border-radius:6px;padding:3px 6px;font-size:12px;}',
      '#jai-panel .row input[type=number]{width:66px;}',
      '#jai-panel .ta-wrap{padding:4px 14px 8px;}',
      '#jai-panel .ta-wrap textarea,#jai-panel .ta-wrap input[type=text]{width:100%;box-sizing:border-box;background:#24164d;color:#e6e0ff;border:1px solid #3a2b6d;border-radius:8px;padding:6px 8px;font:12px/1.4 monospace;}',
      '#jai-panel .sw{position:relative;display:inline-block;width:38px;height:20px;flex:0 0 38px;cursor:pointer;}',
      '#jai-panel .sw input{opacity:0;width:100%;height:100%;margin:0;cursor:pointer;}',
      '#jai-panel .sw i{position:absolute;inset:0;background:#3a2b6d;border-radius:999px;transition:background .15s;pointer-events:none;}',
      '#jai-panel .sw i:after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;background:#e6e0ff;border-radius:50%;transition:transform .15s;}',
      '#jai-panel .sw input:checked + i{background:#8f7bff;}',
      '#jai-panel .sw input:checked + i:after{transform:translateX(18px);}',
      '#jai-panel .btns{display:flex;gap:6px;padding:6px 14px 8px;flex-wrap:wrap;}',
      '#jai-panel .btns button{flex:1;min-width:86px;background:#24164d;color:#e6e0ff;border:1px solid #3a2b6d;border-radius:8px;padding:6px 8px;cursor:pointer;font-size:12px;}',
      '#jai-panel .btns button:hover{border-color:#8f7bff;color:#ffd76a;}',
      '.jai-float{position:fixed;bottom:72px;left:16px;right:auto;width:330px;max-width:92vw;max-height:60vh;overflow:auto;z-index:2147483645;background:#17153a;color:#e6e0ff;border:1px solid #5a4fd8;border-radius:12px;padding:12px;font:13px/1.45 system-ui,sans-serif;box-shadow:0 14px 48px rgba(0,0,0,.55);}',
      '.jai-float textarea,.jai-float input{width:100%;box-sizing:border-box;background:#24164d;color:#e6e0ff;border:1px solid #3a2b6d;border-radius:8px;padding:6px 8px;font:12px/1.4 system-ui,sans-serif;}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(s);
  }

  // Plus modal auto-dismiss
  var PLUS_CTA = /^get janitor\+|^subscribe now|^upgrade/i;
  function isPlusModal(dialog) {
    if (dialog.querySelector('[class*="_plusSurface_"], [class*="_launchSurface_"]')) return true;
    if (typeof dialog.className === 'string' && dialog.className.indexOf('_plusSurface_') >= 0) return true;
    // Functional dialogs can legitimately contain an "Upgrade" button — the
    // site's own API settings dialog does when a message quota runs low — and
    // dismissing them hid the whole dialog. Only treat a dialog as a Plus
    // upsell when it also carries the Janitor+ marketing to match.
    var dtext = normTxt(dialog.textContent).slice(0, 8000);
    if (/api key|proxy url|proxy api|api type|openrouter|automatic memory|memory document|chat memory/i.test(dtext)) return false;
    if (dialog.querySelector('textarea, [class*="_apiTag_"], [class*="_docsSectionTab_"]')) return false;
    var btns = dialog.querySelectorAll('button');
    var cta = false;
    for (var i = 0; i < btns.length; i++) {
      if (PLUS_CTA.test(normTxt(btns[i].textContent))) { cta = true; break; }
    }
    return cta && /janitor\s*\+|janitorai\s*\+|\bplus\b/i.test(dtext);
  }
  function dismissPlusModal(dialog) {
    if (dialog.dataset.jaiAdDismissed) return;
    dialog.dataset.jaiAdDismissed = '1';
    var btn = dialog.querySelector('[class*="_actions_"] [class*="_cancel_"]') ||
      dialog.querySelector('button[aria-label="Close" i], button[class*="_close_"]');
    if (btn) firePointerClick(btn);
    setTimeout(function () {
      if (dialog.isConnected) (dialog.closest('[class*="_modalOverlay_"]') || dialog).remove();
      [document.body, document.documentElement].forEach(function (el) {
        if (!el) return; el.style.removeProperty('overflow'); el.style.removeProperty('padding-right');
      });
    }, 400);
  }
  function killPlusModalsWithin(root) {
    if (!cfg.adBlock || !(root instanceof Element)) return;
    var ds = root.matches('[role="dialog"]') ? [root] : [];
    var f = root.querySelectorAll('[role="dialog"]');
    for (var i = 0; i < f.length; i++) ds.push(f[i]);
    for (var j = 0; j < ds.length; j++) if (isPlusModal(ds[j])) dismissPlusModal(ds[j]);
  }

  // Mobile visualViewport keyboard fix (pattern from Janitor Tools 2 mobilefix.js)
  function initMobileKeyboardFix() {
    if (!cfg.mobileKbFix || !win.visualViewport || win.top !== win) return;
    if (!win.matchMedia || !win.matchMedia('(pointer: coarse)').matches) return;
    var vv = win.visualViewport;
    function sync() {
      var offset = Math.max(0, win.innerHeight - vv.height - vv.offsetTop);
      var fab = document.getElementById('jai-fab');
      if (fab && !fab.dataset.dragged) fab.style.bottom = (18 + offset) + 'px';
    }
    vv.addEventListener('resize', sync);
    vv.addEventListener('scroll', sync);
  }

  // ==================================================================
  // 16. FLOATING PANELS: NOTES, NPC CARDS, RECOVERY & TABBED SETTINGS
  // ==================================================================
  async function openNotesPanel() {
    var old = document.getElementById('jai-notes');
    if (old) { old.remove(); return; }
    var id = chatIdFromUrl() || 'global';
    var val = await IDB.get('notes', id, '');
    var h = document.createElement('div');
    h.id = 'jai-notes'; h.className = 'jai-float';
    h.innerHTML = '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;"><b style="color:#ffd76a;">Scratchpad Notes (' + escHtml(id) + ')</b>' +
      '<button data-x style="margin-left:auto;background:none;border:none;color:#8f7bff;font-size:16px;cursor:pointer;">×</button></div>' +
      '<textarea rows="10" placeholder="Plot threads, NPC traits, continuity notes..."></textarea>' +
      '<div style="font-size:11px;color:#9d8fd6;margin-top:4px;">Auto-saved locally to IndexedDB.</div>';
    var ta = h.querySelector('textarea');
    ta.value = val;
    var tm = null;
    ta.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { IDB.set('notes', id, ta.value); }, 350); });
    h.querySelector('[data-x]').addEventListener('click', function () { h.remove(); });
    document.body.appendChild(h);
  }

  async function openNpcPanel() {
    var old = document.getElementById('jai-npcs');
    if (old) { old.remove(); return; }
    var id = chatIdFromUrl() || 'global';
    var list = await IDB.get('npcs', id, []);
    var h = document.createElement('div');
    h.id = 'jai-npcs'; h.className = 'jai-float';
    function render() {
      var rows = list.map(function (n, idx) {
        return '<div style="border:1px solid #2a1b4d;border-radius:8px;padding:6px 8px;margin-bottom:6px;">' +
          '<div style="display:flex;align-items:center;gap:6px;"><b style="color:#c4b5fd;">' + escHtml(n.name) + '</b>' +
          '<button data-del="' + idx + '" style="margin-left:auto;background:none;border:none;color:#ff5c93;cursor:pointer;">×</button></div>' +
          '<div style="font-size:12px;color:#e6e0ff;white-space:pre-wrap;">' + escHtml(n.notes || '') + '</div></div>';
      }).join('') || '<div style="color:#9d8fd6;font-size:12px;margin-bottom:8px;">No NPCs yet.</div>';
      h.innerHTML = '<div style="display:flex;align-items:center;margin-bottom:8px;"><b style="color:#ffd76a;">NPC Cards (' + escHtml(id) + ')</b>' +
        '<button data-x style="margin-left:auto;background:none;border:none;color:#8f7bff;font-size:16px;cursor:pointer;">×</button></div>' +
        rows +
        '<input data-name placeholder="NPC Name" style="margin-bottom:6px;">' +
        '<textarea data-notes rows="2" placeholder="Role, appearance, relationship..."></textarea>' +
        '<div style="display:flex;gap:6px;margin-top:6px;">' +
        '<button data-add style="flex:1;background:#24164d;border:1px solid #5a4fd8;color:#ffd76a;border-radius:6px;padding:5px;cursor:pointer;">Add NPC</button>' +
        '<button data-exp style="flex:1;background:#24164d;border:1px solid #3a2b6d;color:#e6e0ff;border-radius:6px;padding:5px;cursor:pointer;">Export JSON</button></div>';
      h.querySelector('[data-x]').addEventListener('click', function () { h.remove(); });
      h.querySelectorAll('[data-del]').forEach(function (b) {
        b.addEventListener('click', function () { list.splice(parseInt(b.dataset.del, 10), 1); IDB.set('npcs', id, list); render(); });
      });
      h.querySelector('[data-add]').addEventListener('click', function () {
        var name = h.querySelector('[data-name]').value.trim();
        var notes = h.querySelector('[data-notes]').value.trim();
        if (!name) return;
        var existing = list.find(function (x) { return x.name.toLowerCase() === name.toLowerCase(); });
        if (existing) { if (notes) existing.notes = notes; }
        else list.push({ name: name, notes: notes });
        IDB.set('npcs', id, list); render();
      });
      h.querySelector('[data-exp]').addEventListener('click', function () {
        download('janai_npcs_' + id + '.json', JSON.stringify(list, null, 2), 'application/json');
      });
    }
    render();
    document.body.appendChild(h);
  }

  function openRecoverPanel() {
    var old = document.getElementById('jai-recover');
    if (old) { old.remove(); return; }
    var h = document.createElement('div');
    h.id = 'jai-recover'; h.className = 'jai-float';
    var q = '';
    function render() {
      var filter = function (arr) {
        if (!q) return arr;
        var ql = q.toLowerCase();
        return arr.filter(function (s) { return s.toLowerCase().indexOf(ql) >= 0; });
      };
      function block(title, list, side) {
        var out = '<div style="margin:6px 0;color:#9d8fd6;font-size:11px;text-transform:uppercase;letter-spacing:.08em;">' + title + ' (' + list.length + ')</div>';
        if (!list.length) return out + '<div style="color:#9d8fd6;font-size:12px;">(empty)</div>';
        return out + list.map(function (txt, i) {
          return '<div style="border:1px solid #2a1b4d;border-radius:8px;padding:7px;margin-bottom:6px;">' +
            '<div style="white-space:pre-wrap;word-break:break-word;max-height:86px;overflow:auto;font-size:12px;">' + escHtml(txt) + '</div>' +
            '<button data-copy="' + i + '" data-side="' + side + '" style="margin-top:5px;background:#24164d;border:1px solid #3a2b6d;color:#e6e0ff;border-radius:6px;padding:2px 9px;cursor:pointer;font-size:11px;">Copy</button></div>';
        }).join('');
      }
      var u = filter(recoverMsgs), b = filter(recoverBotMsgs);
      h.innerHTML = '<div style="display:flex;align-items:center;margin-bottom:8px;"><b style="color:#ffd76a;">Recovered Messages</b>' +
        '<button data-x style="margin-left:auto;background:none;border:none;color:#8f7bff;font-size:16px;cursor:pointer;">×</button></div>' +
        '<input data-q placeholder="Search recovered messages..." value="' + escHtml(q) + '" style="margin-bottom:8px;">' +
        block('You', u, 'u') + block('Bot', b, 'b');
      h.querySelector('[data-x]').addEventListener('click', function () { h.remove(); });
      var qi = h.querySelector('[data-q]');
      qi.addEventListener('input', function () { q = qi.value; render(); });
      h.querySelectorAll('[data-copy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var arr = btn.dataset.side === 'u' ? u : b;
          try { navigator.clipboard.writeText(arr[parseInt(btn.dataset.copy, 10)] || ''); btn.textContent = 'Copied ✓'; setTimeout(function () { btn.textContent = 'Copy'; }, 1000); } catch (e) {}
        });
      });
    }
    render();
    document.body.appendChild(h);
  }

  // Tabbed Settings Panel
  var _panelOpen = false, _activeTab = 'chat';
  function sw(key, on) { return '<label class="sw"><input type="checkbox" data-key="' + key + '"' + (on ? ' checked' : '') + '><i></i></label>'; }
  function swPreset(id, on) { return '<label class="sw"><input type="checkbox" data-preset="' + id + '"' + (on ? ' checked' : '') + '><i></i></label>'; }
  function row(lbl, hint, ctrl) { return '<div class="row"><label>' + lbl + (hint ? '<small>' + hint + '</small>' : '') + '</label>' + ctrl + '</div>'; }

  function openPanel(tab) {
    var ex = document.getElementById('jai-panel');
    if (tab) _activeTab = tab;
    if (_panelOpen && ex && !tab) { ex.remove(); _panelOpen = false; return; }
    if (ex) ex.remove();
    _panelOpen = true;
    var p = document.createElement('div');
    p.id = 'jai-panel';

    function renderTab() {
      var bodyHtml = '';
      if (_activeTab === 'chat') {
        bodyHtml =
          row('Auto-Retry', 'Exponential backoff on API error toasts', sw('autoRetry', cfg.autoRetry)) +
          row('Retry delay (s)', '', '<input type="range" min="2" max="30" data-key="retryDelay" value="' + cfg.retryDelay + '">') +
          row('Max retry attempts', '', '<input type="number" min="1" max="20" data-key="retryMaxAttempts" value="' + cfg.retryMaxAttempts + '">') +
          row('Recover Mode', 'Saves last 25 user + 25 bot msgs (IndexedDB)', sw('recoverMode', cfg.recoverMode)) +
          row('Auto-save Drafts', 'Restores unsent text on reload', sw('autoDrafts', cfg.autoDrafts)) +
          row('Empty Send', 'Send ">" from an empty composer', sw('emptySend', cfg.emptySend)) +
          row('Notification Sounds', 'Chime on finish / error', sw('notifSound', cfg.notifSound)) +
          row('Volume', '', '<input type="range" min="0" max="100" data-key="notifVol" value="' + cfg.notifVol + '">') +
          row('Token Counter', 'Heuristic count on composer', sw('tokenCounter', cfg.tokenCounter)) +
          row('Inline Copy/Clean bar', 'Quick buttons under each message', sw('copyMsgBtn', cfg.copyMsgBtn)) +
          row('Reroll min chars (F1)', '', '<input type="number" min="50" max="5000" data-key="rerollMinChars" value="' + cfg.rerollMinChars + '">') +
          '<div class="btns"><button data-act="reroll">Reroll (F1)</button><button data-act="recover">Recovery</button></div>';
      } else if (_activeTab === 'tools') {
        bodyHtml =
          (function () {
            var ck = currentChatKey(), chK = currentCharKey();
            var cv = (ck && SUM_OV[ck]) || 'default';
            var chv = (chK && SUM_OV[chK]) || 'default';
            var eff = getEffectiveAutoSummary();
            return '<div class="row" style="border:1px solid #5c2a42;background:#1d1030;border-radius:8px;"><small><b style="color:#ff5c93;">Deprecated:</b> JanitorAI now has a native <b>Automatic Memory</b> recap (chat Settings → Memory, "Update the recap every N messages"). JanAI+ Auto-Summary is off by default — re-enable it below only if you prefer the old Chat Memory flow.</small></div>' +
              row('Auto Summary (Global)', 'Deprecated — off by default', sw('autoSummary', cfg.autoSummary)) +
              row('This Chat', ck ? ('Override for chat #' + chatIdFromUrl()) : 'Open a chat to set',
                '<select data-sum-ov="chat"' + (ck ? '' : ' disabled') + '>' +
                  '<option value="default"' + (cv === 'default' ? ' selected' : '') + '>Default (global)</option>' +
                  '<option value="on"' + (cv === 'on' ? ' selected' : '') + '>Always ON</option>' +
                  '<option value="off"' + (cv === 'off' ? ' selected' : '') + '>Always OFF</option>' +
                '</select>') +
              row('This Character', chK ? 'Applies to all chats with this bot' : 'Open a chat/bot to set',
                '<select data-sum-ov="char"' + (chK ? '' : ' disabled') + '>' +
                  '<option value="default"' + (chv === 'default' ? ' selected' : '') + '>Default (global)</option>' +
                  '<option value="on"' + (chv === 'on' ? ' selected' : '') + '>Always ON</option>' +
                  '<option value="off"' + (chv === 'off' ? ' selected' : '') + '>Always OFF</option>' +
                '</select>') +
              '<div class="row"><small>Effective now: <b style="color:' + (eff.enabled ? '#5eead4' : '#fca5a5') + ';">' + (eff.enabled ? 'ON' : 'OFF') + '</b> (' + eff.source + ')</small></div>';
          })() +
          row('Summary threshold', 'Default: 15', '<input type="number" min="2" max="200" data-key="summaryThreshold" value="' + cfg.summaryThreshold + '">') +
          row('Auto-save Summary', 'Off = leave for manual review', sw('summaryAutoSave', cfg.summaryAutoSave)) +
          '<div class="btns"><button data-act="summary">Summarize now</button><button data-act="notes">Notes (Alt+N)</button><button data-act="npcs">NPC Cards</button></div>' +
          row('Clean Style', 'Used by Clean button', '<select data-key="cleanStyle"><option value="off"' + (cfg.cleanStyle === 'off' ? ' selected' : '') + '>Off</option><option value="classic"' + (cfg.cleanStyle === 'classic' ? ' selected' : '') + '>Classic</option><option value="boldNarr"' + (cfg.cleanStyle === 'boldNarr' ? ' selected' : '') + '>Bold Narr</option><option value="boldDial"' + (cfg.cleanStyle === 'boldDial' ? ' selected' : '') + '>Bold Dial</option><option value="plain"' + (cfg.cleanStyle === 'plain' ? ' selected' : '') + '>Plain</option></select>') +
          row('Keep &lt;think&gt; Vault', 'Saves &amp; restores thinking blocks on reload', sw('keepThinkBlocks', cfg.keepThinkBlocks)) +
          row('Auto-expand Thinking', 'Off = collapsed drawer above reply', sw('thinkDefaultOpen', cfg.thinkDefaultOpen)) +
          '<div class="btns"><button data-act="think-vault">Think Vault (Alt+T)</button></div>' +
          row('Strip &lt;think&gt;/&lt;system&gt;', '', sw('stripThinkTags', cfg.stripThinkTags)) +
          row('Strip XML tags', '', sw('stripXmlTags', cfg.stripXmlTags)) +
          row('Fix prompt leaks', '', sw('fixPromptLeaks', cfg.fixPromptLeaks)) +
          row('Fix *---* separators', '', sw('fixSeparators', cfg.fixSeparators)) +
          '<div class="btns"><button data-act="del-filter">Deleted Filter (Alt+P)</button></div>';
      } else if (_activeTab === 'lore') {
        bodyHtml =
          row('Enable World Info', 'Injects matching ST JSON entries', sw('lbEnabled', cfg.lbEnabled)) +
          row('Char budget', 'Stops injecting once reached', '<input type="number" min="200" max="50000" data-key="lbCharBudget" value="' + cfg.lbCharBudget + '">') +
          row('Scan depth (msgs)', '', '<input type="number" min="1" max="50" data-key="lbScanDepth" value="' + cfg.lbScanDepth + '">') +
          row('Recursion passes', '0 = off, max 5', '<input type="number" min="0" max="5" data-key="lbRecursion" value="' + cfg.lbRecursion + '">') +
          row('Injection position', '', '<select data-key="lbPosition"><option value="system"' + (cfg.lbPosition === 'system' ? ' selected' : '') + '>System prompt</option><option value="before_last"' + (cfg.lbPosition === 'before_last' ? ' selected' : '') + '>Before last msg</option></select>') +
          '<div class="btns"><button data-act="lorebooks">Manage Lorebooks</button><button data-act="inspector">Prompt Inspector (Alt+I)</button></div>' +
          '<div class="row"><small>Loaded: ' + LB.books.length + ' book(s), ' + LB.books.reduce(function (a, b) { return a + (b.enabled ? b.entries.length : 0); }, 0) + ' active entries.' + (LB.lastTrace ? ' Last run: ' + LB.lastTrace.injected.length + ' injected (' + LB.lastTrace.charsAdded + 'c).' : '') + '</small></div>';
      } else if (_activeTab === 'export') {
        // The captured payload can be a stub (e.g. only the greeting) after a
        // page load — kick a background full-history sync and refresh the
        // status when it lands, so the count matches what export would get.
        var expId = chatIdFromUrl();
        var expSyncing = false;
        if (expId && (chatLog.chatId !== expId || chatLog.messages.length < 2)) {
          expSyncing = true;
          scheduleChatLogRefresh(expId, 50);
          setTimeout(function () {
            if (_panelOpen && document.getElementById('jai-panel') && _activeTab === 'export') renderPanel();
          }, 1800);
        }
        bodyHtml =
          '<div class="row"><small style="color:#b8ace8;font-weight:700;">CHARACTER CARD</small></div>' +
          '<div class="btns"><button data-act="char-viewer" style="background:#5a46b8;border-color:#7c6be3;color:#fff;font-weight:700;">Open Character Viewer</button></div>' +
          '<div class="btns"><button data-act="card-png">Card V2 .png</button><button data-act="card-json">Card V2 .json</button><button data-act="card-txt">Readable .txt</button></div>' +
          '<div class="row"><small>Viewer shows real line breaks, avatar, tags, stats, token breakdown, and auto-recovers hidden definitions via /generateAlpha when proxy is enabled.</small></div>' +
          '<div class="row" style="margin-top:6px;"><small style="color:#b8ace8;font-weight:700;">CHAT EXPORT</small></div>' +
          '<div class="btns"><button data-act="exp-md">Chat .md</button><button data-act="exp-json">Chat .json</button><button data-act="exp-jsonl">ST .jsonl</button><button data-act="exp-txt">Chat .txt</button></div>' +
          '<div class="row"><small>Status: ' + (chatLog.messages.length ? chatLog.messages.length + ' msgs captured (chat ' + chatLog.chatId + ')' : 'No API payload captured yet (DOM tail used)') + (expSyncing ? ' — syncing full history…' : '') + ' | Auth sniff: ' + (getJaiToken() ? 'Active' : 'Waiting') + '</small></div>';
      } else if (_activeTab === 'site') {
        bodyHtml =
          row('Ad/Nag Blocker', 'Hides janitor+ upsells & nudges', sw('adBlock', cfg.adBlock)) +
          row('Wide Chat Column', 'Expands chat up to 1400px', sw('wideChat', cfg.wideChat)) +
          row('OLED Pure Black', 'Sets page background to #000', sw('oledBlack', cfg.oledBlack)) +
          row('Thin Scrollbar', 'Compact purple-tinted scrollbar', sw('thinScrollbar', cfg.thinScrollbar)) +
          row('Hide Continue Row', '', sw('hideContinue', cfg.hideContinue)) +
          row('Hide AI Disclaimer', '', sw('hideDisclaimer', cfg.hideDisclaimer)) +
          row('Hide Desc Media', 'Hides GIFs/images in bot bios', sw('hideDescMedia', cfg.hideDescMedia)) +
          row('Middle-click Notif Links', 'Uses React fiber redirect URL', sw('realNotifLinks', cfg.realNotifLinks)) +
          row('Dim FAB while typing', '', sw('hideFabWhileTyping', cfg.hideFabWhileTyping)) +
          row('Mobile Keyboard Fix', 'Lifts FAB above virtual keyboard', sw('mobileKbFix', cfg.mobileKbFix)) +
          row('Tag Blacklist mode', '', '<select data-key="blacklistMode"><option value="dim"' + (cfg.blacklistMode === 'dim' ? ' selected' : '') + '>Dim</option><option value="hide"' + (cfg.blacklistMode === 'hide' ? ' selected' : '') + '>Hide</option></select>') +
          '<div class="ta-wrap"><input type="text" data-key="tagBlacklist" placeholder="Blocked tags (comma separated)" value="' + escHtml(cfg.tagBlacklist) + '"></div>';
      } else if (_activeTab === 'api') {
        var offPresets = disabledPresetSet();
        bodyHtml =
          row('API Key Auto-Swap', 'Rotates keys on HTTP 429/401/402', sw('keyRotation', cfg.keyRotation)) +
          '<div class="ta-wrap"><small style="color:#9d8fd6;display:block;margin-bottom:4px;">Backup Bearer keys (1 per line, optional):</small><textarea rows="3" data-key="apiKeyPool" placeholder="sk-or-v1-...\nsk-or-v1-...">' + escHtml(cfg.apiKeyPool) + '</textarea></div>' +
          '<div class="row" style="margin-top:6px;"><small style="color:#b8ace8;font-weight:700;">PROXY PRESETS</small></div>' +
          '<div class="row"><small>Hosts the CORS bypass routes through GM. Popular community proxies &amp; direct providers — toggle off anything you do not use. Self-hosted proxies (e.g. GeminiForJanitors on Render, Colab tunnels) go in the custom hosts field below or via the userscript menu.</small></div>' +
          PROXY_PRESETS.map(function (pr) {
            return row(pr.name, pr.hosts.join(', ') + ' — ' + pr.note, swPreset(pr.id, !offPresets[pr.id]));
          }).join('') +
          '<div class="ta-wrap"><small style="color:#9d8fd6;display:block;margin-bottom:4px;">Extra custom proxy hosts (comma-separated):</small><input type="text" data-key="customHosts" placeholder="my-proxy.example.com" value="' + escHtml(cfg.customHosts) + '"></div>' +
          '<div class="row"><small>Note: custom hosts work right away — no header edits needed. The script declares <code>@connect *</code>, and the bypass only ever routes requests to hosts whitelisted here (presets + custom).</small></div>' +
          row('Debug logging', 'Verbose console output', sw('debug', DEBUG)) +
          '<div class="btns"><button data-act="memreset">Reset summary counter</button></div>';
      }

      p.innerHTML =
        '<header><img alt=""> <b>JanAI+</b> <span class="ver">v' + VER + '</span> <button data-act="close" title="Close">×</button></header>' +
        '<div class="tabs">' +
        ['chat', 'tools', 'lore', 'export', 'site', 'api'].map(function (t) {
          return '<button data-tab="' + t + '" class="' + (_activeTab === t ? 'act' : '') + '">' + t + '</button>';
        }).join('') +
        '</div><div class="body">' + bodyHtml + '</div>';
      var img = p.querySelector('header img');
      if (img) img.src = logoDataUri();
    }
    function renderPanel() {
      // Re-render the open panel in place (keeps element + handlers).
      var ex = document.getElementById('jai-panel');
      if (!ex || !_panelOpen) return;
      renderTab();
    }

    renderTab();
    document.body.appendChild(p);

    p.addEventListener('change', function (e) {
      var pid = e.target.getAttribute && e.target.getAttribute('data-preset');
      if (pid) {
        var off = disabledPresetSet();
        if (e.target.checked) delete off[pid];
        else off[pid] = true;
        cfg.disabledPresets = Object.keys(off).join(',');
        saveCfg();
        var pr = PROXY_PRESETS.filter(function (x) { return x.id === pid; })[0];
        toast('JanAI+: ' + (pr ? pr.name : pid) + ' ' + (e.target.checked ? 'enabled' : 'disabled') + '.');
        return;
      }
      var ovType = e.target.getAttribute && e.target.getAttribute('data-sum-ov');
      if (ovType) {
        var ovKey = ovType === 'chat' ? currentChatKey() : currentCharKey();
        if (ovKey) {
          var ovVal = e.target.value;
          if (ovVal === 'default') delete SUM_OV[ovKey];
          else SUM_OV[ovKey] = ovVal;
          saveSumOverrides();
          toast('Auto Summary (' + ovType + '): ' + (ovVal === 'default' ? 'using global setting' : ovVal.toUpperCase()));
          renderPanel();
        }
        return;
      }
      var key = e.target.getAttribute && e.target.getAttribute('data-key');
      if (!key) return;
      if (e.target.type === 'checkbox') cfg[key] = e.target.checked;
      else if (e.target.type === 'number' || e.target.type === 'range') cfg[key] = parseInt(e.target.value, 10) || DEFAULTS[key];
      else cfg[key] = e.target.value;
      saveCfg();
      applySiteClasses();
      if (key === 'tagBlacklist' || key === 'blacklistMode') applyTagBlacklist();
      if (key === 'debug') { DEBUG = !!cfg.debug; try { GM_setValue('jai_debug', DEBUG); } catch (err) {} }
    });
    p.addEventListener('click', function (e) {
      var tab = e.target.getAttribute && e.target.getAttribute('data-tab');
      if (tab) { _activeTab = tab; renderTab(); return; }
      var act = e.target.getAttribute && e.target.getAttribute('data-act');
      if (!act) return;
      if (act === 'close') { p.remove(); _panelOpen = false; }
      else if (act === 'summary') { p.remove(); _panelOpen = false; triggerSummary(true); }
      else if (act === 'memreset') { var id = chatIdFromUrl(); if (id) { delete MEM.state[id]; saveMemState(); toast('Summary counter reset.'); } }
      else if (act === 'reroll') toggleConditionalReroll();
      else if (act === 'recover') openRecoverPanel();
      else if (act === 'notes') openNotesPanel();
      else if (act === 'npcs') openNpcPanel();
      else if (act === 'lorebooks') openLorebookPanel();
      else if (act === 'inspector') openPromptInspector();
      else if (act === 'think-vault') openThinkVaultPanel();
      else if (act === 'del-filter') toggleMyChatsDeletedFilter();
      else if (act === 'exp-md') exportChat('md');
      else if (act === 'exp-json') exportChat('json');
      else if (act === 'exp-jsonl') exportChat('jsonl');
      else if (act === 'exp-txt') exportChat('txt');
      else if (act === 'char-viewer') openCharacterViewer();
      else if (act === 'card-png') exportCharacterCard('png');
      else if (act === 'card-json') exportCharacterCard('json');
      else if (act === 'card-txt') exportCharacterCard('txt');
    });
  }

  // Draggable FAB with persisted position
  function ensureFab() {
    if (document.getElementById('jai-fab')) return;
    var fab = document.createElement('button');
    fab.id = 'jai-fab'; fab.title = 'JanAI+ v' + VER + ' (Alt+J)';
    fab.innerHTML = '<img alt="JanAI+">';
    var img = fab.querySelector('img');
    if (img) img.src = logoDataUri();
    try {
      var pos = GM_getValue('jai_fab_pos', null);
      if (pos) {
        pos = typeof pos === 'string' ? JSON.parse(pos) : pos;
        fab.style.right = 'auto'; fab.style.bottom = 'auto';
        fab.style.left = Math.max(4, Math.min(win.innerWidth - 48, pos.x)) + 'px';
        fab.style.top = Math.max(4, Math.min(win.innerHeight - 48, pos.y)) + 'px';
        fab.dataset.dragged = '1';
      }
    } catch (e) {}
    var sx = 0, sy = 0, ox = 0, oy = 0, moved = false;
    fab.addEventListener('pointerdown', function (e) {
      sx = e.clientX; sy = e.clientY; moved = false;
      var r = fab.getBoundingClientRect(); ox = r.left; oy = r.top;
      fab.setPointerCapture(e.pointerId);
    });
    fab.addEventListener('pointermove', function (e) {
      if (!e.buttons) return;
      if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 6) moved = true;
      if (!moved) return;
      var nx = Math.max(4, Math.min(win.innerWidth - 48, ox + (e.clientX - sx)));
      var ny = Math.max(4, Math.min(win.innerHeight - 48, oy + (e.clientY - sy)));
      fab.style.right = 'auto'; fab.style.bottom = 'auto';
      fab.style.left = nx + 'px'; fab.style.top = ny + 'px';
      fab.dataset.dragged = '1';
    });
    fab.addEventListener('pointerup', function () {
      if (moved) {
        var r = fab.getBoundingClientRect();
        try { GM_setValue('jai_fab_pos', JSON.stringify({ x: r.left, y: r.top })); } catch (e) {}
      } else {
        unlockAudio(); openPanel();
      }
    });
    document.body.appendChild(fab);
  }

  // Menu commands & hotkeys
  if (typeof GM_registerMenuCommand === 'function') {
    try {
      GM_registerMenuCommand('Open JanAI+ panel (Alt+J)', openPanel);
      GM_registerMenuCommand('Add custom proxy host…', addCustomProxyHostMenu);
      GM_registerMenuCommand('Remove custom proxy host…', removeCustomProxyHostMenu);
      GM_registerMenuCommand('Proxy presets & API settings', function () { openPanel('api'); });
      GM_registerMenuCommand('Summarize chat now (Alt+S)', function () { triggerSummary(true); });
      GM_registerMenuCommand('Scratchpad Notes (Alt+N)', openNotesPanel);
      GM_registerMenuCommand('NPC Cards', openNpcPanel);
      GM_registerMenuCommand('Manage Lorebooks', openLorebookPanel);
      GM_registerMenuCommand('Prompt Inspector (Alt+I)', openPromptInspector);
      GM_registerMenuCommand('Think Vault (Alt+T)', openThinkVaultPanel);
      GM_registerMenuCommand('Export Character Card V2 PNG', function () { exportCharacterCard('png'); });
      GM_registerMenuCommand('Export Chat (SillyTavern JSONL)', function () { exportChat('jsonl'); });
      GM_registerMenuCommand('Reset FAB position', function () {
        try { GM_deleteValue('jai_fab_pos'); } catch (e) {}
        var f = document.getElementById('jai-fab'); if (f) f.remove(); ensureFab();
      });
    } catch (e) {}
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'F1') { e.preventDefault(); toggleConditionalReroll(); return; }
    if (!e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key.toLowerCase();
    if (k === 'j') { e.preventDefault(); openPanel(); }
    else if (k === 's') { e.preventDefault(); triggerSummary(true); }
    else if (k === 'r') { e.preventDefault(); openRecoverPanel(); }
    else if (k === 'n') { e.preventDefault(); openNotesPanel(); }
    else if (k === 'p') { e.preventDefault(); toggleMyChatsDeletedFilter(); }
    else if (k === 'i') { e.preventDefault(); openPromptInspector(); }
    else if (k === 't') { e.preventDefault(); openThinkVaultPanel(); }
  });

  // Expose tiny debug handle (top-level so it exists before boot completes)
  win.__JANAI_PLUS__ = {
    version: VER,
    scrollToChatIndex: scrollToChatIndex,
    getCharInfoFromFiber: getCharInfoFromFiber,
    getMsgInfoFromFiber: getMsgInfoFromFiber,
    isReactHydrated: isReactHydrated,
    exportChat: exportChat,
    exportCharacterCard: exportCharacterCard,
    openLorebookPanel: openLorebookPanel,
    openPromptInspector: openPromptInspector,
    lorebook: LB,
    chatLog: chatLog,
    refreshChatLog: refreshChatLog,
    proxyPresets: PROXY_PRESETS,
    isPlusModal: isPlusModal
  };

  // ==================================================================
  // 17. BOOTSTRAP (Hydration-safe mount!)
  // ==================================================================
  function onDomReady(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  }

  onDomReady(async function () {
    injectAllCss();
    applySiteClasses();
    document.addEventListener('click', onEmptySendClick, true);
    initMobileKeyboardFix();

    // Wait for React hydration before mutating DOM inside/near #root (prevents #418/#422).
    await waitForHydration(4500);
    applySiteClasses();
    ensureFab();
    killPlusModalsWithin(document.body);
    applyTagBlacklist();
    // The initial chat payload can be a stub (greeting only) — pull the full
    // history in the background so the export status/exports are complete
    // even before the first export re-sync.
    if (isOnChatPage() && chatIdFromUrl()) scheduleChatLogRefresh(chatIdFromUrl(), 1500);
    // Staged retries catch late-mounted chat lists & async stylesheets on reload
    [350, 900, 1800, 3200, 5000].forEach(function (ms) {
      setTimeout(function () { if (cfg.wideChat && isOnChatPage()) { document.documentElement.classList.add('jai-wide-chat'); syncWideChat(); } }, ms);
    });
    win.addEventListener('resize', function () { if (cfg.wideChat && isOnChatPage()) syncWideChat(); });

    var lastPath = win.location.pathname;
    var _scanTimer = null;

    var obs = new MutationObserver(function (muts) {
      var onChat = isOnChatPage();
      for (var i = 0; i < muts.length; i++) {
        var mut = muts[i];
        if (mut.type === 'characterData') { if (onChat) checkToastError(mut.target); continue; }
        for (var j = 0; j < mut.addedNodes.length; j++) {
          var node = mut.addedNodes[j];
          if (node.nodeType !== 1 && node.nodeType !== 3) continue;
          if (onChat) checkToastError(node);
          if (node.nodeType !== 1) continue;
          killPlusModalsWithin(node);
          if (onChat) {
            var rated = node.matches && node.matches(JAI_RATED_SEL) ? node : (node.querySelector ? node.querySelector(JAI_RATED_SEL) : null);
            if (rated) {
              var li = rated.closest('li[class*="_messageDisplayWrapper_"]');
              var all = document.querySelectorAll('li[class*="_messageDisplayWrapper_"]');
              if (!all.length || li === all[all.length - 1]) {
                var body = rated.closest('[class*="_messageContent_"]');
                body = body && body.querySelector('[class*="_messageBody_"]');
                if (body) {
                  var txt = bodyMd(body);
                  if (txt.length > 2) {
                    retryState.attempts = 0;
                    captureBot(txt);
                    onReplyCompletedForReroll(txt);
                    maybeAutoSummarize();
                  }
                }
              }
            }
          }
        }
      }

      if (win.location.pathname !== lastPath) {
        lastPath = win.location.pathname;
        MEM.userSentPending = false;
        MEM.userSentChatId = null;
        cancelAllRetries();
        onlyDeletedFilter = false;
        document.documentElement.classList.remove('jai-only-deleted');
        var tk = document.getElementById('jai-tokens'); if (tk) tk.remove();
        dlog('Route ->', jaiPath());
        if (isOnChatPage()) {
          var navChatId = chatIdFromUrl();
          if (navChatId && String(navChatId) !== String(chatLog.chatId || '')) {
            // SPA navigation into another chat: drop the stale payload right away
            // (prevents wrong-chat exports) and pull the full history in the
            // background, so export works without a manual page refresh.
            chatLog.chatId = null;
            chatLog.messages = [];
            scheduleChatLogRefresh(navChatId);
          }
        }
        if (cfg.wideChat && isOnChatPage()) {
          [200, 700, 1600].forEach(function (ms) { setTimeout(function () { document.documentElement.classList.add('jai-wide-chat'); syncWideChat(); }, ms); });
        }
      }

      clearTimeout(_scanTimer);
      _scanTimer = setTimeout(function () {
        ensureFab();
        applyTagBlacklist();
        enhanceRealNotifLinks();
        if (isOnChatPage()) {
          hookChatSend();
          hookEmptySend();
          enhanceMessageRows();
          injectSavedThinkBlocks();
          syncWideChat();
          clearTimeout(_tokTimer);
          _tokTimer = setTimeout(syncTokenBadge, 200);
        }
      }, 220);
    });
    obs.observe(document.body, { childList: true, characterData: true, subtree: true });

    dlog('JanAI+ v' + VER + ' ready.');
  });
})();