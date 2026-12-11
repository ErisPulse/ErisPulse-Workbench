// ErisPulse Workbench 前端离线冒烟：node tests/smoke.mjs
// DOM 为手工 stub（无 jsdom / 无网络）；覆盖路由深链、详情类型隔离、错误/加载/空态、
// 密钥模态、marked 离线、五语键齐全、命令面板键盘链路、375px 布局断言。
import { readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appSrc = readFileSync(path.join(ROOT, 'public/app.js'), 'utf8');
const cssSrc = readFileSync(path.join(ROOT, 'public/style.css'), 'utf8');
const htmlSrc = readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
const markedSrc = readFileSync(path.join(ROOT, 'public/vendor/marked.min.js'), 'utf8');

// ═══ mini DOM ═══
const VOID = new Set(['input', 'img', 'br', 'hr', 'meta', 'link', 'source', 'area', 'base', 'col', 'embed', 'track', 'wbr']);
const decodeEnt = s => s.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, e) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ' }[e]));
const encodeText = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

class Ev {
    constructor(type, opts = {}) { this.type = type; this.bubbles = !!opts.bubbles; this.target = null; this.defaultPrevented = false; this._stopped = false; Object.assign(this, opts); }
    preventDefault() { this.defaultPrevented = true; }
    stopPropagation() { this._stopped = true; }
}

class EventTargetStub {
    constructor() { this._listeners = {}; this._on = {}; }
    addEventListener(type, fn, opts) {
        const l = this._listeners[type] || (this._listeners[type] = []);
        if (l.some(x => x.fn === fn)) return;
        l.push({ fn, once: !!(opts && opts.once), capture: opts === true || !!(opts && opts.capture) });
    }
    removeEventListener(type, fn) {
        const l = this._listeners[type];
        if (l) this._listeners[type] = l.filter(x => x.fn !== fn);
    }
    dispatchEvent(e) {
        if (!e.target) e.target = this;
        const path = [];
        let cur = this;
        while (cur) { path.push(cur); cur = cur.parentNode; }
        for (let i = path.length - 1; i >= 0; i--) {
            for (const l of (path[i]._listeners[e.type] || []).slice()) {
                if (!l.capture) continue;
                if (l.once) path[i].removeEventListener(e.type, l.fn);
                l.fn.call(path[i], e);
            }
        }
        const on = this._on[e.type];
        if (on) on.call(this, e);
        for (const node of path) {
            if (e._stopped) break;
            for (const l of (node._listeners[e.type] || []).slice()) {
                if (l.capture) continue;
                if (l.once) node.removeEventListener(e.type, l.fn);
                l.fn.call(node, e);
            }
            if (!e.bubbles) break;
        }
        return true;
    }
    listenerCount(type) { return (this._listeners[type] || []).length; }
}

function parseHTML(html, doc) {
    const root = new Element('fragment', doc);
    const stack = [root];
    const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^"'>])*)>|([^<]+)/g;
    let m;
    while ((m = re.exec(html))) {
        if (m[0].startsWith('<!--')) continue;
        if (m[4] !== undefined) {
            const t = decodeEnt(m[4]);
            if (t) stack[stack.length - 1].appendChild(new TextNode(t, doc));
            continue;
        }
        const tag = m[2].toLowerCase();
        if (m[1]) {
            for (let i = stack.length - 1; i > 0; i--) {
                if (stack[i].tagName === tag.toUpperCase()) { stack.length = i; break; }
            }
            continue;
        }
        const el = new Element(tag, doc);
        const are = /([^\s=/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
        let a;
        while ((a = are.exec(m[3]))) {
            const val = a[2] !== undefined ? a[2] : a[3] !== undefined ? a[3] : a[4] !== undefined ? a[4] : '';
            el.setAttribute(a[1], decodeEnt(val));
        }
        stack[stack.length - 1].appendChild(el);
        if (!/\/\s*$/.test(m[3]) && !VOID.has(tag)) stack.push(el);
    }
    return root.childNodes.slice();
}

function serialize(n) {
    if (n.nodeType === 3) return encodeText(n.data);
    const attrs = Object.entries(n._attrs).map(([k, v]) => ` ${k}="${v}"`).join('');
    const tag = n.tagName.toLowerCase();
    if (VOID.has(tag)) return `<${tag}${attrs}>`;
    return `<${tag}${attrs}>${n.childNodes.map(serialize).join('')}</${tag}>`;
}

function matchSimple(el, sel) {
    sel = sel.trim();
    if (el.nodeType !== 1) return false;
    if (sel === '*') return true;
    const re = /([a-zA-Z][\w-]*|\*)|([#.][\w-]+)|(\[[^\]]+\])/gy;
    let pos = 0, ok = true;
    while (pos < sel.length) {
        re.lastIndex = pos;
        const m = re.exec(sel);
        if (!m) { ok = false; break; }
        pos = re.lastIndex;
        if (m[1]) { if (m[1] !== '*' && el.tagName !== m[1].toUpperCase()) ok = false; }
        else if (m[2]) {
            if (m[2][0] === '#') { if (el.id !== m[2].slice(1)) ok = false; }
            else if (!el.classList.contains(m[2].slice(1))) ok = false;
        } else {
            const inner = m[3].slice(1, -1);
            const eq = inner.indexOf('=');
            if (eq < 0) { if (!el.hasAttribute(inner.trim())) ok = false; }
            else {
                const name = inner.slice(0, eq).trim();
                const val = inner.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
                if (el.getAttribute(name) !== val) ok = false;
            }
        }
    }
    return ok;
}

// 后代选择器：按空白拆分（应用与用例的选择器属性值内不含空格）
function matchSelector(el, sel) {
    const parts = sel.trim().split(/\s+/);
    if (!matchSimple(el, parts[parts.length - 1])) return false;
    let idx = parts.length - 2;
    let cur = el.parentNode;
    while (idx >= 0 && cur && cur.nodeType === 1) {
        if (matchSimple(cur, parts[idx])) idx--;
        cur = cur.parentNode;
    }
    return idx < 0;
}

function qsa(root, selector) {
    const parts = selector.split(',').map(s => s.trim()).filter(Boolean);
    const out = [];
    const walk = n => {
        for (const c of n.childNodes) {
            if (c.nodeType === 1) {
                if (parts.some(p => matchSelector(c, p))) out.push(c);
                walk(c);
            }
        }
    };
    walk(root);
    return out;
}

class TextNode {
    constructor(text, doc) { this.nodeType = 3; this.data = text; this.parentNode = null; this.ownerDocument = doc; }
    get textContent() { return this.data; }
    set textContent(v) { this.data = String(v); }
    remove() { if (this.parentNode) this.parentNode.removeChild(this); }
}

const kebab = k => k.replace(/[A-Z]/g, c => '-' + c.toLowerCase());

class Element extends EventTargetStub {
    constructor(tag, doc) {
        super();
        this.nodeType = 1;
        this.tagName = tag.toUpperCase();
        this.ownerDocument = doc;
        this._attrs = {};
        this.childNodes = [];
        this.parentNode = null;
        this.style = { setProperty(k, v) { this[k] = v; } };
        this._value = undefined;
        this.checked = false;
        this.disabled = false;
        this.hidden = false;
        this.files = [];
        this.scrollTop = 0;
        this.scrollHeight = 0;
        this.offsetWidth = 0;
        this.offsetHeight = 0;
        const self = this;
        this.classList = {
            contains: c => (self._attrs.class || '').split(/\s+/).includes(c),
            add: (...cs) => { const s = new Set((self._attrs.class || '').split(/\s+/).filter(Boolean)); cs.forEach(c => s.add(c)); self._attrs.class = [...s].join(' '); },
            remove: (...cs) => { const s = new Set((self._attrs.class || '').split(/\s+/).filter(Boolean)); cs.forEach(c => s.delete(c)); self._attrs.class = [...s].join(' '); },
            toggle: (c, force) => {
                const has = self.classList.contains(c);
                const want = force === undefined ? !has : !!force;
                if (want) self.classList.add(c); else self.classList.remove(c);
                return want;
            },
        };
        this.dataset = new Proxy({}, {
            get: (_, k) => self._attrs['data-' + kebab(String(k))],
            set: (_, k, v) => { self._attrs['data-' + kebab(String(k))] = String(v); return true; },
            has: (_, k) => ('data-' + kebab(String(k))) in self._attrs,
        });
        for (const ev of ['click', 'input', 'keydown', 'change', 'blur', 'focus', 'load', 'error', 'submit', 'scroll']) {
            Object.defineProperty(this, 'on' + ev, {
                get: () => this._on[ev] || null,
                set: fn => { this._on[ev] = fn; },
                configurable: true,
            });
        }
    }
    get children() { return this.childNodes.filter(n => n.nodeType === 1); }
    get attributes() { return Object.entries(this._attrs).map(([name, value]) => ({ name, value })); }
    get id() { return this._attrs.id || ''; }
    set id(v) { this._attrs.id = String(v); }
    get className() { return this._attrs.class || ''; }
    set className(v) { this._attrs.class = String(v); }
    getAttribute(n) { return n in this._attrs ? this._attrs[n] : null; }
    setAttribute(n, v) {
        this._attrs[n] = String(v);
        if (n === 'value') this._value = String(v);
        if (n === 'checked') this.checked = true;
        if (n === 'disabled') this.disabled = true;
        if (n === 'hidden') this.hidden = true;
        if (n === 'selected') this._selected = true;
    }
    removeAttribute(n) { delete this._attrs[n]; }
    hasAttribute(n) { return n in this._attrs; }
    appendChild(n) { if (n.parentNode) n.parentNode.removeChild(n); n.parentNode = this; this.childNodes.push(n); return n; }
    prepend(n) { if (n.parentNode) n.parentNode.removeChild(n); n.parentNode = this; this.childNodes.unshift(n); }
    removeChild(n) { const i = this.childNodes.indexOf(n); if (i >= 0) this.childNodes.splice(i, 1); n.parentNode = null; return n; }
    remove() { if (this.parentNode) this.parentNode.removeChild(this); }
    after(n) {
        if (!this.parentNode) return;
        const p = this.parentNode;
        const i = p.childNodes.indexOf(this);
        if (n.parentNode) n.parentNode.removeChild(n);
        n.parentNode = p;
        p.childNodes.splice(i + 1, 0, n);
    }
    contains(n) { let cur = n; while (cur) { if (cur === this) return true; cur = cur.parentNode; } return false; }
    get textContent() { return this.childNodes.map(n => n.textContent).join(''); }
    set textContent(v) { this.childNodes = []; if (v !== '') this.appendChild(new TextNode(String(v), this.ownerDocument)); }
    get innerHTML() { return this.childNodes.map(serialize).join(''); }
    set innerHTML(html) {
        this.childNodes = [];
        for (const n of parseHTML(String(html), this.ownerDocument)) this.appendChild(n);
        if (this.tagName === 'TEXTAREA' && this._value === undefined) this._value = this.textContent;
    }
    get outerHTML() { return serialize(this); }
    get value() {
        if (this.tagName === 'SELECT') {
            if (this._value !== undefined) return this._value;
            const opts = this.options;
            const sel = opts.find(o => o._selected || o.hasAttribute('selected'));
            if (sel) return sel.value;
            return opts.length ? opts[0].value : '';
        }
        if (this.tagName === 'OPTION') {
            if (this._value !== undefined) return this._value;
            return this._attrs.value !== undefined ? this._attrs.value : this.textContent;
        }
        if (this._value !== undefined) return this._value;
        if (this.tagName === 'TEXTAREA') return this.textContent;
        return this._attrs.value || '';
    }
    set value(v) {
        this._value = String(v);
        if (this.tagName === 'SELECT') this.options.forEach(o => { o._selected = o.value === this._value; });
    }
    get options() { return this.tagName === 'SELECT' ? qsa(this, 'option') : []; }
    get selectedIndex() {
        const opts = this.options;
        let i = opts.findIndex(o => o._selected || o.hasAttribute('selected'));
        if (i < 0) i = opts.findIndex(o => o.value === this.value);
        return i < 0 ? (opts.length ? 0 : -1) : i;
    }
    set selectedIndex(i) { const o = this.options[i]; if (o) this.value = o.value; }
    querySelector(sel) { return qsa(this, sel)[0] || null; }
    querySelectorAll(sel) { return qsa(this, sel); }
    matches(sel) { return sel.split(',').some(p => matchSelector(this, p)); }
    closest(sel) { let cur = this; while (cur && cur.nodeType === 1) { if (cur.matches(sel)) return cur; cur = cur.parentNode; } return null; }
    click() { this.dispatchEvent(new Ev('click', { bubbles: true })); }
    focus() { if (this.ownerDocument) this.ownerDocument.activeElement = this; this.dispatchEvent(new Ev('focus')); }
    blur() { this.dispatchEvent(new Ev('blur')); }
    select() {}
    setSelectionRange() {}
    scrollIntoView() {}
    scrollTo() {}
    getBoundingClientRect() { return { top: 0, left: 0, right: 100, bottom: 30, width: 100, height: 30 }; }
}

class Document extends Element {
    constructor() {
        super('#document', null);
        this.ownerDocument = this;
        this.documentElement = new Element('html', this);
        this.head = new Element('head', this);
        this.body = new Element('body', this);
        this.appendChild(this.documentElement);
        this.documentElement.appendChild(this.head);
        this.documentElement.appendChild(this.body);
        this.activeElement = this.body;
    }
    createElement(t) { return new Element(t, this); }
    createTextNode(t) { return new TextNode(t, this); }
    getElementById(id) { return this.querySelector('#' + id); }
    execCommand() { return true; }
}

// ═══ 环境工厂 ═══
const MODULES = [
    { name: 'Foo', type: 'module', package: 'P-module', description: '模块形态的描述文本', submitted_by: 'alice', verified: true, mine: true, official: false, category: 1, tags: [], i18n: ['zh'], repository: 'https://github.com/alice/foo', author: 'alice', logo: '', min_sdk_version: '' },
    { name: 'Foo', type: 'adapter', package: 'P-adapter', description: '适配器形态的描述文本', submitted_by: 'bob', verified: false, mine: false, official: false, category: 6, tags: [], i18n: [], repository: 'https://github.com/bob/foo', author: 'bob', logo: '', min_sdk_version: '' },
    { name: 'Foo', type: 'driver', package: 'P-driver', description: '驱动形态的描述文本', submitted_by: 'carol', verified: false, mine: false, official: false, category: 1, tags: [], i18n: [], repository: '', author: 'carol', logo: '', min_sdk_version: '' },
    { name: 'Foo', type: 'cli', package: 'P-cli', description: 'CLI 形态的描述文本', submitted_by: 'dave', verified: false, mine: false, official: false, category: 1, tags: [], i18n: [], repository: '', author: 'dave', logo: '', min_sdk_version: '' },
    { name: 'Bar', type: 'module', package: 'P-bar', description: '另一个模块的描述', submitted_by: 'alice', verified: true, mine: true, official: true, category: 3, tags: [], i18n: [], repository: '', author: 'alice', logo: '', min_sdk_version: '' },
];

function defaultRoutes() {
    return {
        '/api/config': { oauth: { github: true, codeberg: false, yunhu: false }, oauthClientIds: { github: 'cid' }, smtp: false },
        '/api/me': { user: { uid: 'u_1', username: 'alice', display_name: 'Alice', role: 'admin', totp_enabled: false, email: 'a@b.c', email_verified: true }, identities: [] },
        '/api/modules': { modules: MODULES },
        '/api/modules/stats': { total: 5, verified: 2, unverified: 3, by_type: { module: 2, adapter: 1, driver: 1, cli: 1 }, by_category: {}, top_tags: [] },
        '/api/modules/ops': { ops: [] },
        '/api/modules/claims': { claims: [] },
        '/api/modules/manage': { ok: true },
        '/api/modules/batch': { ok: true, count: 1 },
        '/api/release': { release: { tag: 'v2.12.1', name: 'rel', url: 'https://example.com/r', date: '2026-12-01' } },
        '/api/domains': { domains: [], limits: { per_module: 3, per_user: 10 } },
        '/api/tokens': { tokens: [] },
        '/api/clients': { clients: [] },
        '/api/admin/users': { users: [] },
        '/api/admin/audit': { log: [] },
        '/api/admin/claims': { claims: [] },
        '/api/ecosystem': { releases: [], issues: [], changelog: [] },
        'docs/index.json': [],
    };
}

function makeStorage() {
    const m = new Map();
    return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k), clear: () => m.clear() };
}

function makeEnv({ hash = '', routes = {}, lang = 'zh-CN', token = 'tok' } = {}) {
    const doc = new Document();
    doc.body.innerHTML = '<div id="app"></div>';
    const win = new EventTargetStub();
    win.innerHeight = 800;
    win.innerWidth = 1280;
    win.scrollTo = () => {};
    const env = { calls: [], alerts: [], confirms: [], copied: [], redirects: [] };
    const allRoutes = { ...defaultRoutes(), ...routes };
    env.routes = allRoutes;
    const loc = {
        _hash: hash,
        origin: 'https://wb.test',
        get href() { return 'https://wb.test/' + this._hash; },
        set href(v) { env.redirects.push(v); },
        get hash() { return this._hash; },
        set hash(v) { if (v === this._hash) return; this._hash = v; win.dispatchEvent(new Ev('hashchange')); },
    };
    const fetchStub = async (url, opts = {}) => {
        const p = String(url).split('?')[0];
        env.calls.push({ url: String(url), path: p, method: opts.method || 'GET', body: opts.body });
        const h = allRoutes[p];
        let data = h === undefined ? { error: 'NOT_FOUND' } : h;
        if (typeof data === 'function') data = await data(String(url), opts);
        return { ok: true, status: 200, json: async () => data, text: async () => (typeof data === 'string' ? data : JSON.stringify(data)) };
    };
    const ls = makeStorage();
    if (token) ls.setItem('wb-token', token);
    ls.setItem('wb-lang', lang);
    const sandbox = {
        console, setTimeout, clearTimeout, setInterval, clearInterval,
        URL, URLSearchParams, Event: Ev, CustomEvent: Ev,
        document: doc, window: win, location: loc,
        history: { replaceState() {}, back() {}, pushState() {} },
        navigator: { language: lang, clipboard: { writeText: async v => { env.copied.push(v); } } },
        localStorage: ls, sessionStorage: makeStorage(),
        matchMedia: () => ({ matches: false }),
        fetch: fetchStub,
        Image: class { set src(v) {} },
        FileReader: class { readAsDataURL() {} },
        DOMParser: class { parseFromString(html) { const d = new Document(); d.body.innerHTML = html; return d; } },
        crypto: globalThis.crypto,
        alert: m => env.alerts.push(m),
        confirm: m => { env.confirms.push(m); return true; },
        qrcode: () => ({ addData() {}, make() {}, createSvgTag: () => '<svg></svg>' }),
        Math, JSON, Object, Array, String, Number, Boolean, Date, RegExp, Promise, Set, Map, Error, parseInt, parseFloat, encodeURIComponent, decodeURIComponent, isNaN,
        FormData: globalThis.FormData, Blob: globalThis.Blob, File: globalThis.File,
    };
    sandbox.window = win;
    const ctx = vm.createContext(sandbox);
    vm.runInContext(markedSrc, ctx, { filename: 'marked.min.js' });
    vm.runInContext(appSrc, ctx, { filename: 'app.js' });
    env.ctx = ctx;
    env.doc = doc;
    env.win = win;
    env.loc = loc;
    env.get = expr => vm.runInContext(expr, ctx);
    env.run = code => vm.runInContext(code, ctx);
    return env;
}

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, timeout = 3000) {
    const t0 = Date.now();
    while (Date.now() - t0 < timeout) {
        if (fn()) return true;
        await sleep(10);
    }
    return false;
}
async function bootEnv(opts) {
    const env = makeEnv(opts);
    const ok = await waitFor(() => env.doc.querySelector('.shell') || env.doc.querySelector('.login-panel') || env.redirects.length);
    if (!ok) throw new Error('boot timeout');
    await sleep(20);
    return env;
}

// ═══ 断言 ═══
let passed = 0, failed = 0;
const failures = [];
function check(name, cond, extra) {
    if (cond) { passed++; console.log('  ok ' + name); }
    else { failed++; failures.push(name + (extra ? ' — ' + extra : '')); console.log('  FAIL ' + name + (extra ? ' — ' + extra : '')); }
}
function section(name) { console.log('\n== ' + name + ' =='); }

// ═══ 用例 ═══
async function testI18nParity() {
    section('五语键齐全');
    const env = makeEnv();
    const T = env.get('T');
    const keys = (obj, prefix = '') => Object.entries(obj).flatMap(([k, v]) => {
        const p = prefix ? prefix + '.' + k : k;
        return v && typeof v === 'object' ? keys(v, p) : [p];
    });
    const locales = Object.keys(T);
    check('五种语言存在', locales.length === 5 && ['zh-CN', 'zh-TW', 'en', 'ja', 'ru'].every(l => locales.includes(l)));
    const base = new Set(keys(T['zh-CN']));
    for (const l of locales) {
        const s = new Set(keys(T[l]));
        const missing = [...base].filter(k => !s.has(k));
        const extra = [...s].filter(k => !base.has(k));
        check(l + ' 键与 zh-CN 一致', missing.length === 0 && extra.length === 0, 'missing=' + missing.join(',') + ' extra=' + extra.join(','));
    }
    check('死键 next/nextBody 已清除', !base.has('next') && !base.has('nextBody'));
    for (const l of locales) {
        check(l + ' logo 文案为 256KB', String(T[l].fLogoHint).includes('256') && String(T[l].imgTooLarge).includes('256'));
    }
    for (const l of locales) {
        check(l + ' clSubmitted 不承诺邮件通知', !/邮件|郵件|mail|メール|почт/i.test(String(T[l].clSubmitted)));
    }
}

async function testRouting() {
    section('hash 路由：深链 / 回退');
    const env = await bootEnv({ hash: '#/tokens' });
    check('深链 #/tokens 直达', env.get('S.view') === 'tokens' && !!env.doc.querySelector('#tk-table'));
    env.loc.hash = '#/users';
    await waitFor(() => env.doc.querySelector('#u-table'));
    check('切换 #/users', env.get('S.view') === 'users' && !!env.doc.querySelector('#u-table'));
    env.loc.hash = '#/tokens';
    await waitFor(() => env.doc.querySelector('#tk-table'));
    check('回退 #/tokens 恢复视图', env.get('S.view') === 'tokens');
    env.loc.hash = '#/nonexistent';
    await sleep(30);
    check('未知路由回落 dash', env.get('S.view') === 'dash');
    env.loc.hash = '#/modules';
    await waitFor(() => env.doc.querySelectorAll('.mod-row').length > 0);
    check('模块列表渲染', env.doc.querySelectorAll('.mod-row').length === 5);
}

async function testDetailTypes() {
    section('四类型详情不串');
    const env = await bootEnv({ hash: '#/modules/adapter/Foo' });
    await waitFor(() => env.get('S.modDetail'));
    check('adapter 深链命中 adapter', env.get('S.modDetail.type') === 'adapter' && env.get('S.modDetail.package') === 'P-adapter');
    for (const ty of ['driver', 'cli', 'module']) {
        env.loc.hash = '#/modules/' + ty + '/Foo';
        await waitFor(() => env.get('S.modDetail') && env.get('S.modDetail.type') === ty);
        check(ty + ' 深链命中 ' + ty, env.get('S.modDetail.package') === 'P-' + ty);
    }
    env.loc.hash = '#/modules';
    await waitFor(() => env.get('S.modDetail') === null && !env.doc.querySelector('#mod-drawer') && env.doc.querySelectorAll('.mod-row').length === 5);
    check('返回列表', env.get('S.modDetail') === null && env.doc.querySelectorAll('.mod-row').length === 5);
    env.loc.hash = '#/modules/module/NoSuch';
    await waitFor(() => env.doc.querySelectorAll('.mod-row').length > 0);
    check('不存在条目回落列表', env.get('S.modDetail') === null);
}

async function testStates() {
    section('错误态 / 加载态 / 空态');
    const env = await bootEnv({ hash: '#/clients', routes: { '/api/clients': { error: 'BOOM', message: 'boom' } } });
    await waitFor(() => env.doc.querySelector('[data-retry]'));
    check('clients 错误态含重试', !!env.doc.querySelector('#cl-table [data-retry]'));
    env.routes['/api/clients'] = { clients: [] };
    env.doc.querySelector('[data-retry]').click();
    await waitFor(() => env.doc.querySelector('#cl-table') && env.doc.querySelector('#cl-table').textContent.includes(env.get("t('noClients')")));
    check('重试后渲染空态', !env.doc.querySelector('[data-retry]'));

    let resolveTk;
    const pending = new Promise(r => { resolveTk = r; });
    const env2 = await bootEnv({ hash: '#/dash', routes: { '/api/tokens': () => pending } });
    env2.loc.hash = '#/tokens';
    await waitFor(() => env2.doc.querySelector('#tk-table .skel'));
    check('tokens 首屏骨架行', !!env2.doc.querySelector('#tk-table .skel'));
    resolveTk({ tokens: [] });
    await waitFor(() => env2.doc.querySelector('#tk-table') && env2.doc.querySelector('#tk-table').textContent.includes(env2.get("t('tkNone')")));
    check('空态统一组件', !env2.doc.querySelector('#tk-table .skel'));

    const env3 = await bootEnv({ hash: '#/audit', routes: { '/api/admin/audit': { error: 'X' } } });
    await waitFor(() => env3.doc.querySelector('#a-table [data-retry]'));
    check('audit 错误态', true);
    const env4 = await bootEnv({ hash: '#/claims', routes: { '/api/admin/claims': { error: 'X' } } });
    await waitFor(() => env4.doc.querySelector('#cl-table [data-retry]'));
    check('claims 错误态', true);
    const env5 = await bootEnv({ hash: '#/modules', routes: { '/api/modules': { error: 'X' } } });
    await waitFor(() => env5.doc.querySelector('#mod-table [data-retry]'));
    check('modules 错误态', true);
}

async function testSecretModal() {
    section('client_secret 模态（无原生 alert）');
    const env = await bootEnv({
        hash: '#/clients',
        routes: {
            '/api/clients': { clients: [{ name: 'App', client_id: 'c_1', redirect_uris: '["https://x.test/cb"]' }] },
            '/api/clients/c_1/secret': { client_secret: 'sec_123' },
        },
    });
    await waitFor(() => env.doc.querySelector('[data-secret]'));
    env.doc.querySelector('[data-secret]').click();
    await waitFor(() => env.doc.querySelector('[data-a="ok"]'));
    env.doc.querySelector('[data-a="ok"]').click();
    await waitFor(() => env.doc.querySelector('.secret-card'));
    check('重置后弹出密钥模态', !!env.doc.querySelector('.secret-card'));
    check('模态 role=dialog', env.doc.querySelector('.secret-card').getAttribute('role') === 'dialog');
    check('密钥值可见', env.doc.querySelector('.secret-val').value === 'sec_123');
    check('未调用原生 alert', env.alerts.length === 0);
    env.doc.querySelector('.secret-card [data-copy]').click();
    await sleep(10);
    check('复制按钮写入剪贴板', env.copied.includes('sec_123'));
}

async function testDomains() {
    section('域名视图修正');
    const env = await bootEnv({
        hash: '#/domains',
        routes: {
            '/api/domains': {
                domains: [{ label: 'x', fqdn: 'plugin-x.erisdev.com', mode: 'upload', status: 'active', public: 1, module_name: 'Foo', module_type: 'module', r2_bytes: 2048 }],
                limits: { per_module: 3, per_user: 10 },
            },
        },
    });
    await waitFor(() => env.doc.querySelector('.dm-item'));
    const txt = env.doc.querySelector('.dm-item').textContent;
    check('upload 模式标签正确', txt.includes(env.get("t('dm.modeUpload')")) && !txt.includes(env.get("t('dm.modeDns')")));
    const reason = env.get("dmErr({reason:'label_taken'}, 'fb')");
    check('前缀检查 reason 走 DM_REASON_MAP', reason === env.get("t('dm.rLabelTaken')"));
}

async function testMarkedOffline() {
    section('marked 本地化');
    check('app.js 无 CDN 引用', !appSrc.includes('cdnjs') && !appSrc.includes('https://cdn'));
    check('index.html 引用本地 vendor', htmlSrc.includes('vendor/marked.min.js'));
    const env = makeEnv();
    const html = await env.get("renderMarkdown('# 标题\\n\\n**粗体**')");
    check('离线渲染 markdown', html.includes('<h1') && html.includes('<strong>'));
}

async function testLoginNext() {
    section('#login?next 兼容');
    const env = await bootEnv({ hash: '#login?next=%2Foauth%2Fauthorize%3Fx%3D1' });
    check('登录后跳转 next', env.redirects.includes('/oauth/authorize?x=1'));
}

async function testTokensCss() {
    section('样式令牌');
    check('--bg-t-solid 亮色定义', /:root\s*{[^}]*--bg-t-solid:\s*#ffffff/s.test(cssSrc));
    check('--bg-t-solid 暗色定义', /\[data-theme="dark"\]\s*{[^}]*--bg-t-solid:\s*#1c2027/s.test(cssSrc));
    check('app.js 无未定义 --line', !appSrc.includes('var(--line'));
    check('app.js 无硬编码色', !appSrc.includes('#3a94d0') && !appSrc.includes('#d9534f') && !appSrc.includes('rgba(58,148,208'));
}

async function testDrawer() {
    section('P1 详情抽屉');
    const env = await bootEnv({ hash: '#/modules/adapter/Foo' });
    await waitFor(() => env.doc.querySelector('#mod-drawer'));
    check('抽屉打开', !!env.doc.querySelector('#mod-drawer'));
    check('列表保持上下文', !!env.doc.querySelector('#view #mod-table') && env.doc.querySelectorAll('.mod-row').length === 5);
    check('抽屉 role=dialog', env.doc.querySelector('#mod-drawer').getAttribute('role') === 'dialog');
    check('抽屉内命中 adapter', env.doc.querySelector('#mod-drawer #md-package').value === 'P-adapter');
    env.loc.hash = '#/modules';
    await sleep(30);
    check('关闭抽屉回列表', !env.doc.querySelector('#mod-drawer') && !!env.doc.querySelector('#view #mod-table'));

    // 非 staff 非所有者：认领表单在抽屉内独立卡片，不嵌在 mod-head flex 容器
    const env2 = await bootEnv({
        hash: '#/modules/adapter/Foo',
        routes: { '/api/me': { user: { uid: 'u_2', username: 'bob', display_name: 'Bob', role: 'user', totp_enabled: false }, identities: [] } },
    });
    await waitFor(() => env2.doc.querySelector('#mod-drawer #md-claim'));
    const drawer = env2.doc.querySelector('#mod-drawer');
    check('认领入口存在', !!drawer.querySelector('#md-claim'));
    check('认领卡不嵌在 mod-head', !drawer.querySelector('.mod-head #md-claim-box') && !!drawer.querySelector('#md-claim-box'));
    drawer.querySelector('#md-claim').click();
    check('认领表单可展开', drawer.querySelector('#md-claim-box').hidden === false);
}

async function testSidebarGroups() {
    section('P1 侧栏五组');
    const env = await bootEnv({ hash: '#/dash' });
    const titles = env.doc.querySelectorAll('.nav-group-title').map(x => x.textContent);
    check('admin 见五组', titles.length === 5, titles.join('|'));
    check('商店运营组存在', titles.includes(env.get("t('navGroupStore')")));
    check('站点与域名组存在', titles.includes(env.get("t('navGroupSite')")));
    const claimsNav = env.doc.querySelectorAll('.nav-item').find(b => b.dataset.view === 'claims');
    check('认领入口对所有用户可见', !!claimsNav);
}

async function testDashStatus() {
    section('P1 状态首页');
    const env = await bootEnv({
        hash: '#/dash',
        routes: {
            '/api/modules/ops': { ops: [{ id: 1, name: 'Foo', type: 'adapter', action: 'verify', status: 'pending', created_at: '2026-12-09T00:00:00' }] },
            '/api/domains': { domains: [{ label: 'x', fqdn: 'plugin-x.erisdev.com', mode: 'git', status: 'verifying', module_name: 'Foo' }], limits: { per_module: 3, per_user: 10 } },
            '/api/modules/claims': { claims: [{ id: 1, module_name: 'Foo', module_type: 'adapter', reason: 'r', status: 'pending', created_at: '2026-12-09' }] },
        },
    });
    await waitFor(() => env.doc.querySelector('.stat'));
    check('统计瓦片消费 stats', env.doc.querySelectorAll('.stat').length >= 3);
    check('待验证瓦片存在', env.doc.querySelector('.stats-row').textContent.includes(env.get("t('stat.unverified')")));
    await waitFor(() => env.doc.querySelector('[data-op-name]'));
    check('pending 操作卡', env.doc.querySelector('[data-op-name]').dataset.opName === 'Foo');
    check('域名待验证卡', env.doc.querySelector('[data-dom-go]') && env.doc.querySelector('#dash-cards').textContent.includes('plugin-x.erisdev.com'));
    check('我的认领卡', env.doc.querySelector('[data-claim-name]') && env.doc.querySelector('#dash-cards').textContent.includes(env.get("t('clPending')")));
    check('最新发布卡', env.doc.querySelector('.dash-release') && env.doc.querySelector('.dash-release').textContent.includes('v2.12.1'));
    env.doc.querySelector('[data-op-name]').click();
    await waitFor(() => env.doc.querySelector('#mod-drawer'));
    check('操作行直达模块抽屉', env.get('S.modDetail.type') === 'adapter');
}

async function testAuditFilter() {
    section('P1 审计检索与分页');
    const log = Array.from({ length: 30 }, (_, i) => ({ created_at: '2026-12-0' + (i % 9 + 1) + 'T00:00:00', action: i < 5 ? 'module.verify' : 'token.create', target: 't' + i, detail: 'd' + i }));
    const env = await bootEnv({ hash: '#/audit', routes: { '/api/admin/audit': { log } } });
    await waitFor(() => env.doc.querySelector('#a-table tbody tr'));
    check('首页 20 行', env.doc.querySelectorAll('#a-table tbody tr').length === 20);
    check('分页条可见', env.doc.querySelector('#audit-pager').hidden === false);
    env.doc.querySelector('#audit-pager [data-pg="next"]').click();
    check('翻页 10 行', env.doc.querySelectorAll('#a-table tbody tr').length === 10);
    const q = env.doc.querySelector('#audit-q');
    q.value = 'module.verify';
    q.dispatchEvent(new (env.get('Event'))('input', { bubbles: true }));
    await sleep(10);
    check('客户端检索 5 行', env.doc.querySelectorAll('#a-table tbody tr').length === 5);
}

async function testDePill() {
    section('P1 徽章去 pill');
    check('badge 小圆角', /\.badge\s*{[^}]*border-radius:\s*var\(--radius-xs\)/.test(cssSrc));
    check('pill 小圆角', /\.pill\s*{[^}]*border-radius:\s*var\(--radius-sm\)/.test(cssSrc));
    check('eclog-dev 小圆角', /\.eclog-dev\s*{[^}]*border-radius:\s*var\(--radius-xs\)/.test(cssSrc));
}

async function testPaletteChain() {
    section('P2 命令面板键盘链路：搜索→打开→转正');
    const env = await bootEnv({ hash: '#/dash' });
    const EvCtor = env.get('Event');
    env.doc.dispatchEvent(new EvCtor('keydown', { key: 'k', ctrlKey: true, bubbles: true }));
    await waitFor(() => env.doc.querySelector('#cmd-palette'));
    check('Ctrl+K 打开面板', !!env.doc.querySelector('#cmd-palette'));
    check('面板 role=dialog', env.doc.querySelector('.cmd-card').getAttribute('role') === 'dialog');
    const input = env.doc.querySelector('#cmd-q');
    await waitFor(() => env.doc.activeElement === input);
    check('面板输入框获焦', env.doc.activeElement === input);
    input.value = 'Foo';
    input.dispatchEvent(new EvCtor('input', { bubbles: true }));
    await sleep(10);
    const modItems = env.doc.querySelectorAll('.cmd-item').filter(b => b.textContent.includes('Foo'));
    check('模块搜索结果出现', modItems.length === 4, String(modItems.length));
    // 选中 adapter 条目（键盘 ArrowDown 到对应项后 Enter）
    const all = env.doc.querySelectorAll('.cmd-item');
    const idx = all.findIndex(b => b.textContent.includes('P-adapter'));
    check('adapter 结果在列', idx >= 0);
    for (let i = 0; i < idx; i++) input.dispatchEvent(new EvCtor('keydown', { key: 'ArrowDown', bubbles: true }));
    input.dispatchEvent(new EvCtor('keydown', { key: 'Enter', bubbles: true }));
    await waitFor(() => env.doc.querySelector('#mod-drawer'));
    check('Enter 打开模块抽屉', !env.doc.querySelector('#cmd-palette') && env.get('S.modDetail.type') === 'adapter');
    await waitFor(() => env.doc.activeElement === env.doc.querySelector('#md-verify'));
    check('焦点落在转正按钮', env.doc.activeElement === env.doc.querySelector('#md-verify'));
    env.doc.querySelector('#md-verify').click();
    await waitFor(() => env.calls.some(c => c.path === '/api/modules/manage'));
    const call = env.calls.find(c => c.path === '/api/modules/manage');
    const body = JSON.parse(call.body);
    check('转正请求 type+name 正确', body.action === 'verify' && body.name === 'Foo' && body.type === 'adapter' && body.verified === true);
    // Esc 关闭面板
    env.doc.dispatchEvent(new EvCtor('keydown', { key: 'k', ctrlKey: true, bubbles: true }));
    await waitFor(() => env.doc.querySelector('#cmd-palette'));
    env.doc.querySelector('#cmd-q').dispatchEvent(new EvCtor('keydown', { key: 'Escape', bubbles: true }));
    check('Esc 关闭面板', !env.doc.querySelector('#cmd-palette'));
}

async function testServerSearchPagination() {
    section('P2 服务端检索 + 客户端分页');
    const many = Array.from({ length: 60 }, (_, i) => ({ ...MODULES[0], name: 'Mod' + i, package: 'P' + i, verified: i % 2 === 0 }));
    const env = await bootEnv({
        hash: '#/modules',
        routes: {
            '/api/modules': (url) => {
                const q = new URL('https://x.test' + url.replace(/^\//, '/')).searchParams.get('q') || '';
                return { modules: q ? many.filter(m => m.name.toLowerCase().includes(q.toLowerCase())) : many };
            },
        },
    });
    await waitFor(() => env.doc.querySelectorAll('.mod-row').length > 0);
    check('首页 25 行', env.doc.querySelectorAll('.mod-row').length === 25);
    check('分页条可见', env.doc.querySelector('#mod-pager').hidden === false);
    env.doc.querySelector('#mod-pager [data-pg="next"]').click();
    check('第二页 25 行', env.doc.querySelectorAll('.mod-row').length === 25 && env.get('S.modPage') === 1);
    const q = env.doc.querySelector('#mod-q');
    q.focus();
    q.value = 'Mod5';
    q.dispatchEvent(new (env.get('Event'))('input', { bubbles: true }));
    await waitFor(() => env.calls.some(c => c.url.includes('/api/modules?q=Mod5')));
    check('检索走服务端 ?q=', true);
    await waitFor(() => env.doc.querySelectorAll('.mod-row').length === 11);
    check('Mod5x 共 11 条', env.doc.querySelectorAll('.mod-row').length === 11);
    check('重绘后搜索框保持焦点', env.doc.activeElement === env.doc.querySelector('#mod-q'));
    // 筛选不重建工具栏
    env.doc.querySelector('[data-filter="unverified"]').click();
    check('筛选后输入框仍在', !!env.doc.querySelector('#mod-q') && env.doc.activeElement === env.doc.querySelector('#mod-q'));
}

async function testDashOrchestration() {
    section('P2 首页可编排');
    const env = await bootEnv({ hash: '#/dash' });
    await waitFor(() => env.doc.querySelector('.stat'));
    env.doc.querySelector('#dash-customize').click();
    check('编辑模式出现控制条', env.doc.querySelectorAll('.dash-ctl').length === 6);
    env.doc.querySelector('[data-card="release"] [data-ctl="hide"]').click();
    const saved = JSON.parse(env.get("localStorage.getItem('wb-dash-layout')"));
    check('隐藏持久化', saved.hidden.includes('release') && env.doc.querySelector('[data-card="release"]').hidden === true);
    check('隐藏卡片可恢复芯片', !!env.doc.querySelector('[data-show="release"]'));
    env.doc.querySelector('[data-card="ops"] [data-ctl="up"]').click();
    const saved2 = JSON.parse(env.get("localStorage.getItem('wb-dash-layout')"));
    check('排序持久化', saved2.order.indexOf('ops') < saved2.order.indexOf('stats'));
    env.doc.querySelector('[data-show="release"]').click();
    const saved3 = JSON.parse(env.get("localStorage.getItem('wb-dash-layout')"));
    check('恢复显示持久化', !saved3.hidden.includes('release'));
    // 重新进入首页沿用布局
    env.loc.hash = '#/tokens';
    await waitFor(() => env.doc.querySelector('#tk-table'));
    env.loc.hash = '#/dash';
    await waitFor(() => env.doc.querySelector('#dash-cards'));
    const order = env.doc.querySelectorAll('.dash-slot').map(x => x.dataset.card);
    check('重进首页沿用排序', order.indexOf('ops') < order.indexOf('stats'), order.join(','));
}

async function testA11y() {
    section('P2 a11y 与监听器');
    const env = await bootEnv({ hash: '#/modules' });
    await waitFor(() => env.doc.querySelectorAll('.mod-row').length > 0);
    const row = env.doc.querySelector('.mod-row');
    check('列表行 tabindex=0', row.getAttribute('tabindex') === '0');
    row.dispatchEvent(new (env.get('Event'))('keydown', { key: 'Enter', bubbles: true }));
    await waitFor(() => env.doc.querySelector('#mod-drawer'));
    check('Enter 打开详情抽屉', true);
    env.loc.hash = '#/modules';
    await waitFor(() => !env.doc.querySelector('#mod-drawer'));
    // toast aria-live
    env.run("toast('x')");
    const host = env.doc.querySelector('#toast-host');
    check('toast 宿主 aria-live', host && host.getAttribute('aria-live') === 'polite');
    // 切语言两次：document 级 click 监听器不累积
    const before = env.doc.listenerCount('click');
    env.run("LANG = 'en'; localStorage.setItem('wb-lang','en'); render();");
    await sleep(20);
    env.run("LANG = 'zh-CN'; localStorage.setItem('wb-lang','zh-CN'); render();");
    await sleep(20);
    check('切语言不泄漏 click 监听器', env.doc.listenerCount('click') === before, before + ' -> ' + env.doc.listenerCount('click'));
    check('keydown 监听器仅 Ctrl+K 一处', env.doc.listenerCount('keydown') === 1);
    // loadView 重绘恢复焦点
    env.loc.hash = '#/modules';
    await waitFor(() => env.doc.querySelector('#mod-q'));
    env.doc.querySelector('#mod-q').focus();
    env.run('loadView()');
    check('loadView 重绘恢复焦点', env.doc.activeElement.id === 'mod-q');
}

async function testContrast() {
    section('P2 玻璃卡文字对比度自检');
    const lum = hex => {
        const c = hex.replace('#', '');
        const [r, g, b] = [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = (a, b) => { const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x); return (l1 + 0.05) / (l2 + 0.05); };
    const grab = (block, name) => { const m = block.match(new RegExp(name + ':\\s*(#[0-9a-fA-F]{6})')); return m && m[1]; };
    const rootBlock = cssSrc.match(/:root\s*{[\s\S]*?}/)[0];
    const darkBlock = cssSrc.match(/\[data-theme="dark"\]\s*{[\s\S]*?}/)[0];
    for (const [theme, block] of [['light', rootBlock], ['dark', darkBlock]]) {
        const bgp = grab(block, '--bg-p'), bgt = grab(block, '--bg-t');
        for (const tk of ['--tx-p', '--tx-s', '--tx-t']) {
            const fg = grab(block, tk);
            const r = Math.min(ratio(fg, bgp), ratio(fg, bgt));
            check(theme + ' ' + tk + ' ≥ 4.5:1', r >= 4.5, r.toFixed(2));
        }
    }
}
async function testMobile375() {
    section('P1 375px 无横向溢出（stub 布局断言）');
    check('CSS 含 640 档卡片化', cssSrc.includes('@media (max-width: 640px)') && cssSrc.includes('table.stack td[data-th]::before'));
    check('app.js 无内联双列栅格', !appSrc.includes('grid-template-columns:1fr 1fr'));
    const views = ['dash', 'modules', 'submit', 'users', 'clients', 'audit', 'tokens', 'claims', 'domains', 'profile'];
    for (const view of views) {
        const env = await bootEnv({ hash: '#/' + view });
        await sleep(30);
        const root = env.doc.querySelector('#view');
        let bad = [];
        const walk = n => {
            for (const c of n.childNodes) {
                if (c.nodeType !== 1) continue;
                const st = c.getAttribute('style') || '';
                // max-width 为上限不致溢出；只查 width / min-width 的固定像素
                for (const m of st.matchAll(/(?<!max-)(?:min-width|width)\s*:\s*(\d+)px/g)) {
                    if (+m[1] > 375) bad.push(c.tagName + ':' + m[0]);
                }
                walk(c);
            }
        };
        walk(root);
        check(view + ' 无 >375px 内联宽度', bad.length === 0, bad.join(','));
    }
    const env = await bootEnv({ hash: '#/users' });
    await sleep(20);
    check('users 表格卡片化标记', env.doc.querySelector('#u-table').classList.contains('stack'));
    const env2 = await bootEnv({ hash: '#/tokens' });
    await sleep(20);
    check('tokens stack', env2.doc.querySelector('#tk-table').classList.contains('stack'));
    const env3 = await bootEnv({ hash: '#/clients' });
    await sleep(20);
    check('clients stack', env3.doc.querySelector('#cl-table').classList.contains('stack'));
    const env4 = await bootEnv({ hash: '#/audit' });
    await sleep(20);
    check('audit stack', env4.doc.querySelector('#a-table').classList.contains('stack'));
}

async function main() {
    await testI18nParity();
    await testRouting();
    await testDetailTypes();
    await testStates();
    await testSecretModal();
    await testDomains();
    await testMarkedOffline();
    await testLoginNext();
    await testTokensCss();
    await testDrawer();
    await testSidebarGroups();
    await testDashStatus();
    await testAuditFilter();
    await testDePill();
    await testMobile375();
    await testPaletteChain();
    await testServerSearchPagination();
    await testDashOrchestration();
    await testA11y();
    await testContrast();
    console.log(`\n${passed} passed, ${failed} failed`);
    if (failed) { console.log('failures:\n' + failures.map(f => '  - ' + f).join('\n')); process.exit(1); }
}
main().catch(e => { console.error(e); process.exit(1); });