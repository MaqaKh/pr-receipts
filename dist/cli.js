import { createRequire as __receiptsCreateRequire } from 'node:module'; const require = __receiptsCreateRequire(import.meta.url);

// src/cli.ts
import { parseArgs } from "node:util";

// node_modules/minimatch/dist/esm/index.min.js
var e = (e2, r2, i2) => {
  let a2 = e2 instanceof RegExp ? t(e2, i2) : e2, o2 = r2 instanceof RegExp ? t(r2, i2) : r2, s2 = a2 !== null && o2 != null && n(a2, o2, i2);
  return s2 && { start: s2[0], end: s2[1], pre: i2.slice(0, s2[0]), body: i2.slice(s2[0] + a2.length, s2[1]), post: i2.slice(s2[1] + o2.length) };
};
var t = (e2, t2) => {
  let n2 = t2.match(e2);
  return n2 ? n2[0] : null;
};
var n = (e2, t2, n2) => {
  let r2, i2, a2, o2, s2, c2 = n2.indexOf(e2), l2 = n2.indexOf(t2, c2 + 1), u2 = c2;
  if (c2 >= 0 && l2 > 0) {
    if (e2 === t2) return [c2, l2];
    for (r2 = [], a2 = n2.length; u2 >= 0 && !s2; ) {
      if (u2 === c2) r2.push(u2), c2 = n2.indexOf(e2, u2 + 1);
      else if (r2.length === 1) {
        let e3 = r2.pop();
        e3 !== void 0 && (s2 = [e3, l2]);
      } else (i2 = r2.pop()) !== void 0 && i2 < a2 && (a2 = i2, o2 = l2), l2 = n2.indexOf(t2, u2 + 1);
      u2 = c2 < l2 && c2 >= 0 ? c2 : l2;
    }
    r2.length && o2 !== void 0 && (s2 = [a2, o2]);
  }
  return s2;
};
var r = `\0SLASH` + Math.random() + `\0`;
var i = `\0OPEN` + Math.random() + `\0`;
var a = `\0CLOSE` + Math.random() + `\0`;
var o = `\0COMMA` + Math.random() + `\0`;
var s = `\0PERIOD` + Math.random() + `\0`;
var c = new RegExp(r, `g`);
var l = new RegExp(i, `g`);
var u = new RegExp(a, `g`);
var d = new RegExp(o, `g`);
var f = new RegExp(s, `g`);
var p = /\\\\/g;
var m = /\\{/g;
var h = /\\}/g;
var g = /\\,/g;
var _ = /\\\./g;
function v(e2) {
  return isNaN(e2) ? e2.charCodeAt(0) : parseInt(e2, 10);
}
function y(e2) {
  return e2.replace(c, `\\`).replace(l, `{`).replace(u, `}`).replace(d, `,`).replace(f, `.`);
}
function ee(e2, t2) {
  for (let n2 = 0; n2 < t2.length; n2++) e2.push(t2[n2]);
}
function te(t2) {
  let n2 = [], r2 = ``;
  for (; ; ) {
    let i2 = e(`{`, `}`, t2);
    if (!i2) {
      let e2 = t2.split(`,`);
      return e2[0] = r2 + e2[0], ee(n2, e2), n2;
    }
    let { pre: a2, body: o2, post: s2 } = i2, c2 = a2.split(`,`);
    if (c2[0] = r2 + c2[0], c2[c2.length - 1] += `{` + o2 + `}`, !s2.length) return ee(n2, c2), n2;
    r2 = c2.pop(), ee(n2, c2), t2 = s2;
  }
}
function ne(e2, t2 = {}) {
  if (!e2) return [];
  let { max: n2 = 1e5, maxLength: c2 = 4e6, maxDepth: l2 = 1e3, maxRewrites: u2 = 1e3 } = t2;
  return e2.slice(0, 2) === `{}` && (e2 = `\\{\\}` + e2.slice(2)), x(e2.replace(p, r).replace(m, i).replace(h, a).replace(g, o).replace(_, s), n2, c2, l2, 0, u2, true).map(y);
}
function re(e2) {
  return `{` + e2 + `}`;
}
function ie(e2) {
  return /^-?0\d/.test(e2);
}
function ae(e2, t2) {
  return e2 <= t2;
}
function oe(e2, t2) {
  return e2 >= t2;
}
function b(e2, t2, n2, r2, i2, a2) {
  let o2 = [], s2 = 0;
  for (let c2 = 0; c2 < e2.length; c2++) for (let l2 = 0; l2 < n2.length; l2++) {
    if (o2.length >= r2) return o2;
    let u2 = e2[c2] + t2 + n2[l2];
    if (!a2 || u2) {
      if (s2 + u2.length > i2) return o2;
      o2.push(u2), s2 += u2.length;
    }
  }
  return o2;
}
function se(e2, t2, n2, r2) {
  let i2 = e2.split(/\.\./), a2 = [];
  if (i2[0] === void 0 || i2[1] === void 0) return a2;
  let o2 = v(i2[0]), s2 = v(i2[1]), c2 = Math.max(i2[0].length, i2[1].length), l2 = i2.length === 3 && i2[2] !== void 0 ? Math.max(Math.abs(v(i2[2])), 1) : 1, u2 = ae;
  s2 < o2 && (l2 *= -1, u2 = oe);
  let d2 = i2.some(ie), f2 = 0;
  for (let e3 = o2; u2(e3, s2) && a2.length < n2; e3 += l2) {
    let n3;
    if (t2) (n3 = String.fromCharCode(e3)) === `\\` && (n3 = ``);
    else if (n3 = String(e3), d2) {
      let t3 = c2 - n3.length;
      if (t3 > 0) {
        let r3 = Array(t3 + 1).join(`0`);
        n3 = e3 < 0 ? `-` + r3 + n3.slice(1) : r3 + n3;
      }
    }
    if (f2 + n3.length > r2) break;
    a2.push(n3), f2 += n3.length;
  }
  return a2;
}
function x(t2, n2, r2, i2, o2, s2, c2) {
  if (o2 > i2) return [t2];
  let l2 = [``], u2 = 0, d2 = false, f2 = true;
  for (; ; ) {
    let p2 = e(`{`, `}`, t2);
    if (!p2) return b(l2, t2, [``], n2, r2, d2);
    let m2 = p2.pre;
    if (/\$$/.test(m2)) {
      if (l2 = b(l2, m2 + `{` + p2.body + `}`, [``], n2, r2, d2 && !p2.post.length), f2 = false, !p2.post.length) break;
      t2 = p2.post;
      continue;
    }
    let h2 = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(p2.body), g2 = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(p2.body), _2 = h2 || g2, v2 = p2.body.indexOf(`,`) >= 0, y2;
    if (!_2 && !v2) {
      if (u2 < s2 && p2.post.match(/,(?!,).*\}/)) {
        u2++, t2 = p2.pre + `{` + p2.body + a + p2.post, c2 = true;
        continue;
      }
      return b(l2, m2 + `{` + p2.body + `}` + p2.post, [``], n2, r2, d2);
    }
    if (f2 &&= (d2 = c2 && !_2, false), _2) y2 = se(p2.body, g2, n2, r2);
    else {
      let e2 = te(p2.body);
      if (e2.length === 1 && e2[0] !== void 0 && (e2 = x(e2[0], n2, r2, i2, o2 + 1, s2, false).map(re), e2.length === 1)) {
        if (l2 = b(l2, m2 + e2[0], [``], n2, r2, d2 && !p2.post.length), !p2.post.length) break;
        t2 = p2.post;
        continue;
      }
      let a2 = d2 && !p2.post.length && !m2;
      for (let e3 = 0; a2 && e3 < l2.length; e3++) l2[e3] && (a2 = false);
      y2 = [];
      let c3 = 0;
      e: for (let t3 = 0; t3 < e2.length; t3++) {
        let l3 = x(e2[t3], n2, r2, i2, o2 + 1, s2, false);
        for (let e3 = 0; e3 < l3.length; e3++) {
          let t4 = l3[e3];
          if (!a2 || t4) {
            if (y2.length >= n2 || c3 + t4.length > r2) break e;
            y2.push(t4), c3 += t4.length;
          }
        }
      }
    }
    if (l2 = b(l2, m2, y2, n2, r2, d2 && !p2.post.length), !p2.post.length) break;
    t2 = p2.post;
  }
  return l2;
}
var S = (e2, t2) => e2 === t2 ? { t: `lit`, ch: String(e2) } : { t: `class`, re: RegExp(`^[${e2}-${t2}]$`) };
var ce = (e2, t2) => t2.map((t3) => [S(e2, e2), ...t3]);
var C = (e2, t2) => {
  let n2 = 0;
  for (; n2 < e2.length && e2[n2] === t2[n2]; ) n2++;
  if (n2) {
    let r3 = Array.from(e2.slice(0, n2), (e3) => S(+e3, +e3));
    return C(e2.slice(n2), t2.slice(n2)).map((e3) => [...r3, ...e3]);
  }
  if (!e2) return [[]];
  let r2 = +e2[0], i2 = +t2[0], a2 = e2.slice(1), o2 = t2.slice(1), s2 = `0`.repeat(a2.length), c2 = `9`.repeat(a2.length), l2 = [];
  a2 !== s2 && l2.push(...ce(r2++, C(a2, c2)));
  let u2 = o2 === c2 ? [] : ce(i2--, C(s2, o2));
  return r2 <= i2 && l2.push([S(r2, i2), ...Array.from(a2, () => S(0, 9))]), l2.push(...u2), l2;
};
var le = (e2, t2, n2) => {
  if (n2) return C(String(e2).padStart(n2, `0`), String(t2).padStart(n2, `0`));
  let r2 = [];
  for (let n3 = String(e2).length; n3 <= String(t2).length; n3++) {
    let i2 = Math.max(e2, n3 === 1 ? 0 : 10 ** (n3 - 1)), a2 = Math.min(t2, 10 ** n3 - 1);
    r2.push(...C(String(i2), String(a2)));
  }
  return r2;
};
var ue = (e2, t2) => {
  let n2 = Number(e2), r2 = Number(t2);
  if (!Number.isSafeInteger(n2) || !Number.isSafeInteger(r2)) return;
  n2 > r2 && ([n2, r2] = [r2, n2]);
  let i2 = /^-?0\d/.test(e2) || /^-?0\d/.test(t2) ? Math.max(e2.length, t2.length) : 0, a2 = [];
  if (n2 < 0) {
    let e3 = le(Math.max(-r2, 1), -n2, i2 && i2 - 1);
    a2.push(...e3.map((e4) => [{ t: `lit`, ch: `-` }, ...e4]));
  }
  return r2 >= 0 && a2.push(...le(Math.max(n2, 0), r2, i2)), a2;
};
var de = { "[:alnum:]": [`\\p{L}\\p{Nl}\\p{Nd}`], "[:alpha:]": [`\\p{L}\\p{Nl}`], "[:ascii:]": [`\\x00-\\x7f`], "[:blank:]": [`\\p{Zs}\\t`], "[:cntrl:]": [`\\p{Cc}`], "[:digit:]": [`\\p{Nd}`], "[:graph:]": [`\\p{Z}\\p{C}`, true], "[:lower:]": [`\\p{Ll}`], "[:print:]": [`\\p{C}`, true], "[:punct:]": [`\\p{P}\\p{S}`], "[:space:]": [`\\p{Z}\\t\\r\\n\\v\\f`], "[:upper:]": [`\\p{Lu}`], "[:word:]": [`\\p{L}\\p{Nl}\\p{Nd}\\p{Pc}`], "[:xdigit:]": [`A-Fa-f0-9`] };
var w = (e2) => e2.replace(/[[\]\\^-]/g, `\\$&`);
var T = /$./;
var et = (e2, t2, n2 = false, r2) => {
  let i2 = (e3) => {
    let t3 = r2 ? e3.normalize(r2) : e3;
    return [...t3].length === 1 ? t3 : e3;
  }, a2 = t2;
  if (e2.charAt(a2) !== `[`) throw Error(`not in a brace expression`);
  let o2 = [], s2 = [], c2 = a2 + 1, l2 = false, u2 = false, d2 = false, f2 = a2, p2 = ``;
  e: for (; c2 < e2.length; ) {
    let t3 = String.fromCodePoint(e2.codePointAt(c2));
    if ((t3 === `!` || t3 === `^`) && c2 === a2 + 1) {
      d2 = true, c2++;
      continue;
    }
    if (t3 === `]` && l2 && !u2) {
      f2 = c2 + 1;
      break;
    }
    if (l2 = true, t3 === `\\` && !u2) {
      u2 = true, c2++;
      continue;
    }
    if (t3 === `[` && !u2) {
      for (let [t4, [n4, r3]] of Object.entries(de)) if (e2.startsWith(t4, c2)) {
        if (p2) return [T, e2.length - a2];
        c2 += t4.length, r3 ? s2.push(n4) : o2.push(n4);
        continue e;
      }
    }
    u2 = false;
    let n3 = i2(t3);
    p2 ? (n3.codePointAt(0) > p2.codePointAt(0) ? o2.push(w(p2) + `-` + w(n3)) : n3 === p2 && o2.push(w(n3)), p2 = ``, c2 += t3.length) : e2.startsWith(`-]`, c2 + t3.length) ? (o2.push(w(n3 + `-`)), c2 += t3.length + 1) : e2.startsWith(`-`, c2 + t3.length) ? (p2 = n3, c2 += t3.length + 1) : (o2.push(w(n3)), c2 += t3.length);
  }
  if (f2 < c2) return [T, 0];
  if (!o2.length && !s2.length) return [T, e2.length - a2];
  let m2 = `[` + (d2 ? `^` : ``) + o2.join(``) + `]`, h2 = `[` + (d2 ? `` : `^`) + s2.join(``) + `]`, g2 = `^` + (o2.length && s2.length ? `(` + m2 + `|` + h2 + `)` : o2.length ? m2 : h2);
  return [new RegExp(g2, n2 ? `iu` : `u`), f2 - a2];
};
var E = { t: `match`, id: 0 };
var D = (e2) => ({ t: `lit`, ch: e2 });
var tt = (e2) => e2.replace(/[\\^$.*+?()[\]{}|/]/g, `\\$&`);
var nt = (e2) => RegExp(`^${tt(e2)}$`, `iu`);
var O = /* @__PURE__ */ new Map();
var rt = (e2) => {
  let t2 = O.get(e2);
  return t2 || (t2 = nt(e2), O.size >= 1e3 && O.clear(), O.set(e2, t2)), t2;
};
var k = (e2, t2) => {
  if (t2 === e2.ch) return true;
  if (!e2.re) return false;
  let n2 = t2.charCodeAt(0);
  if (n2 >= 128) return e2.re.test(t2);
  let r2 = e2.ascii ??= /* @__PURE__ */ new Uint8Array(128);
  return r2[n2] ||= e2.re.test(t2) ? 1 : 2, r2[n2] === 1;
};
var it = (e2, t2, n2, r2, i2) => {
  let a2 = [];
  for (let o2 = 0; o2 < e2.length; ) {
    let s2 = String.fromCodePoint(e2.codePointAt(o2));
    if (i2) {
      let t3 = s2 === `\\` && e2.startsWith(i2, o2 + 1) ? 1 : 0;
      if (t3 || s2 === i2) {
        let n3 = o2 + t3 + i2.length, r3 = e2.indexOf(i2, n3), s3 = /^(-?\d+)\.\.(-?\d+)$/.exec(e2.slice(n3, r3)), c2 = r3 !== -1 && s3 && ue(s3[1], s3[2]);
        if (c2) {
          a2.push({ t: `ext`, type: `@`, alts: c2 }), o2 = r3 + i2.length;
          continue;
        }
      }
    }
    if (s2 === `\\`) {
      let t3 = e2.codePointAt(o2 + 1), n3 = t3 === void 0 ? s2 : String.fromCodePoint(t3);
      a2.push(D(n3)), o2 += 1 + n3.length;
    } else {
      if (s2 === `[`) {
        let [n3, i3] = et(e2, o2, t2, r2);
        if (i3) {
          a2.push({ t: `class`, re: n3 }), o2 += i3;
          continue;
        }
      }
      !n2 && `!?+*@`.includes(s2) && e2[o2 + 1] === `(` ? (a2.push({ t: `open`, type: s2 }), o2 += 2) : (a2.push(!n2 && s2 === `|` ? { t: `bar` } : !n2 && s2 === `)` ? { t: `close` } : s2 === `*` ? { t: `star` } : s2 === `?` ? { t: `any` } : D(s2)), o2 += s2.length);
    }
  }
  return a2;
};
var at = (e2) => {
  let t2 = /* @__PURE__ */ new Map(), n2 = [];
  return e2.forEach((e3, r2) => {
    e3.t === `open` ? n2.push(r2) : e3.t === `close` && n2.length && t2.set(n2.pop(), r2);
  }), t2;
};
var ot = (e2, t2, n2, r2, i2) => {
  let a2 = [], o2 = [a2];
  for (let s2 = n2; s2 < r2; s2++) {
    let n3 = e2[s2], r3 = t2.get(s2);
    if (n3.t === `open` && r3 !== void 0) {
      let i3 = ot(e2, t2, s2 + 1, r3, false);
      a2.push({ t: `ext`, type: n3.type, alts: i3 }), s2 = r3;
    } else n3.t === `bar` && !i2 ? o2.push(a2 = []) : n3.t === `open` ? a2.push(D(n3.type), D(`(`)) : n3.t === `bar` ? a2.push(D(`|`)) : n3.t === `close` ? a2.push(D(`)`)) : a2.push(n3);
  }
  return o2;
};
var st = (e2, t2) => {
  let n2 = [], r2 = ``, i2 = () => {
    for (let e3 of r2.normalize(t2)) n2.push(D(e3));
    r2 = ``;
  };
  for (let a2 of e2) a2.t === `lit` ? r2 += a2.ch : (i2(), n2.push(a2.t === `ext` ? { ...a2, alts: a2.alts.map((e3) => st(e3, t2)) } : a2));
  return i2(), n2;
};
var ct = (e2, t2) => {
  let n2 = 1, r2 = (e3) => ({ t: `split`, id: n2++, out: e3 }), i2 = (e3, t3) => e3.reduceRight((e4, t4) => a2(t4, e4), t3), a2 = (e3, a3) => {
    switch (e3.t) {
      case `lit`:
        let r3 = t2 ? rt(e3.ch) : void 0;
        return { t: `lit`, id: n2++, ch: e3.ch, re: r3, next: a3 };
      case `any`:
      case `star`:
        return { t: e3.t, id: n2++, next: a3 };
      case `class`:
        return { t: `class`, id: n2++, re: e3.re, next: a3 };
    }
    let o2 = (t3) => e3.alts.map((e4) => i2(e4, t3));
    switch (e3.type) {
      case `@`:
        return r2(o2(a3));
      case `?`:
        return r2([a3, ...o2(a3)]);
      case `!`:
        return { t: `neg`, id: n2++, sub: r2(o2(E)), next: a3 };
    }
    let s2 = r2([]), c2 = r2(o2(s2));
    return s2.out.push(a3, c2), e3.type === `*` ? s2 : c2;
  };
  return [i2(e2, E), n2];
};
var lt = (e2) => {
  let t2 = [], n2 = /* @__PURE__ */ new Set(), r2 = (e3) => e3.t === `match` ? `match` : String(e3.id), i2 = (e3, a2) => {
    if (e3.t === `match` || n2.has(e3)) return;
    n2.add(e3);
    let o2 = (n3) => t2.push(`${a2}${e3.id}: ${n3}`);
    switch (e3.t) {
      case `split`:
        o2(`split -> ${e3.out.map(r2).join(`, `)}`);
        for (let t3 of e3.out) i2(t3, a2);
        return;
      case `neg`:
        return o2(`!(${r2(e3.sub)}) -> ${r2(e3.next)}`), i2(e3.sub, a2 + `  `), i2(e3.next, a2);
      case `lit`:
        o2(`${JSON.stringify(e3.ch)} -> ${r2(e3.next)}`);
        break;
      case `class`:
        o2(`${e3.re} -> ${r2(e3.next)}`);
        break;
      default:
        o2(`${e3.t === `any` ? `?` : `*`} -> ${r2(e3.next)}`);
    }
    i2(e3.next, a2);
  };
  return i2(e2, ``), [`start -> ${r2(e2)}`, ...t2].join(`
`);
};
var ut = class {
  gen;
  threads = [];
  match = false;
  runs = [];
  ids = [];
  constructor(e2) {
    this.gen = e2;
  }
  get dead() {
    return !this.threads.length && !this.match && !this.runs.length;
  }
};
var dt = 0;
var en = 0;
var A = (e2 = 1) => {
  if ((dt += e2) > en) throw RangeError(`pattern is too complex to match`);
};
var tn = (e2, t2) => (A(), e2.ids.length !== t2.ids.length || e2.runs.length !== t2.runs.length || e2.ids.some((e3, n2) => e3 !== t2.ids[n2]) ? false : e2.runs.every((e3) => t2.runs.some((t3) => t3.neg === e3.neg && tn(t3.state, e3.state))));
var nn = (e2) => ({ has: new Float64Array(e2), seen: new Float64Array(e2), gen: 0 });
var j = class {
  dots;
  dotStart;
  #e;
  constructor(e2, t2, n2) {
    this.dots = e2, this.dotStart = t2, this.#e = n2;
  }
  state() {
    return new ut(++this.#e.gen);
  }
  done(e2) {
    return A(e2.threads.length + 1), e2.ids = e2.threads.map((e3) => e3.id).sort((e3, t2) => e3 - t2), e2.match && e2.ids.unshift(E.id), e2;
  }
  #t(e2, t2) {
    let { seen: n2 } = this.#e;
    return n2[t2.id] !== e2.gen && (n2[t2.id] = e2.gen, true);
  }
  #n(e2, t2) {
    let { has: n2 } = this.#e;
    return n2[t2.id] !== e2.gen && (n2[t2.id] = e2.gen, e2.threads.push(t2), true);
  }
  restricted(e2, t2) {
    return t2 && (this.dots || this.dotStart && e2 === 0);
  }
  add(e2, t2, n2, r2) {
    switch (A(), t2.t) {
      case `split`:
        if (!this.#t(e2, t2)) return;
        for (let i3 of t2.out) this.add(e2, i3, n2, r2);
        return;
      case `neg`:
        if (!this.#t(e2, t2)) return;
        let i2 = this.state();
        return this.add(i2, t2.sub, n2, false), this.done(i2), this.addRun(e2, { t: `run`, neg: t2, state: i2 }, n2, r2);
      case `star`:
        if (this.restricted(n2, r2)) return;
        this.#n(e2, t2) && this.add(e2, t2.next, n2, r2);
        return;
      case `match`:
        e2.match = true;
        return;
      default:
        this.#n(e2, t2);
    }
  }
  addRun(e2, t2, n2, r2) {
    for (let n3 of e2.runs) if (n3.neg === t2.neg && tn(n3.state, t2.state)) return;
    e2.runs.push(t2), t2.state.match || this.add(e2, t2.neg.next, n2, r2);
  }
  step(e2, t2, n2, r2) {
    let i2 = this.state();
    for (let a2 of e2.threads) switch (a2.t) {
      case `lit`:
        k(a2, t2) && this.add(i2, a2.next, n2 + 1, r2);
        break;
      case `any`:
        this.restricted(n2, r2) || this.add(i2, a2.next, n2 + 1, r2);
        break;
      case `class`:
        !this.restricted(n2, r2) && a2.re.test(t2) && this.add(i2, a2.next, n2 + 1, r2);
        break;
      case `star`:
        this.restricted(n2, r2) || this.add(i2, a2, n2 + 1, r2);
    }
    if (!this.restricted(n2, r2)) for (let a2 of e2.runs) {
      if (a2.state.dead) {
        this.addRun(i2, a2, n2 + 1, r2);
        continue;
      }
      let e3 = this.step(a2.state, t2, n2, false);
      this.addRun(i2, { t: `run`, neg: a2.neg, state: e3 }, n2 + 1, r2);
    }
    return this.done(i2);
  }
};
var rn = (e2) => {
  A(e2.ids.length + 1);
  let t2 = e2.ids.join();
  return e2.runs.length ? `${t2}|${e2.runs.map((e3) => `${e3.neg.id}(${rn(e3.state)})`).sort().join(`|`)}` : t2;
};
var an = class {
  #e;
  #t = /* @__PURE__ */ new Map();
  #n = 0;
  #r;
  #i;
  #a;
  #o;
  constructor(e2, t2) {
    this.#e = e2, this.#a = new j(false, false, t2), this.#o = new j(false, true, t2);
  }
  #s(e2) {
    return { state: e2, match: e2.match, dead: e2.dead, next: /* @__PURE__ */ new Map() };
  }
  #c(e2) {
    let t2 = rn(e2), n2 = this.#t.get(t2);
    if (n2) return n2;
    this.#n > 262144 && this.#l();
    let r2 = this.#s(e2);
    return this.#t.set(t2, r2), this.#n += t2.length + 1, r2;
  }
  #l() {
    this.#t.clear(), this.#n = 0, this.#r = void 0, this.#i = void 0;
  }
  start(e2) {
    if (e2) {
      if (this.#i) return this.#i;
      let e3 = this.#o.state();
      return this.#o.add(e3, this.#e, 0, true), this.#i = this.#s(this.#o.done(e3));
    }
    if (this.#r) return this.#r;
    let t2 = this.#a.state();
    return this.#a.add(t2, this.#e, 0, true), this.#r = this.#c(this.#a.done(t2));
  }
  next(e2, t2) {
    let n2 = t2.charCodeAt(0), r2 = n2 < 128 ? void 0 : e2.next.get(t2);
    if (r2) return r2;
    let i2 = e2 === this.#i ? this.#c(this.#o.step(e2.state, t2, 0, true)) : this.#c(this.#a.step(e2.state, t2, 1, true));
    return n2 < 128 ? (e2.ascii || (e2.ascii = Array(128), this.#n += 128), e2.ascii[n2] = i2) : e2.next.set(t2, i2), this.#n++, i2;
  }
};
var on = (e2) => {
  let t2 = [];
  for (let n2 = e2; n2.t !== `match`; n2 = n2.next) {
    if (n2.t === `split` || n2.t === `neg`) return;
    t2.push(n2);
  }
  return t2;
};
var sn = (e2, t2, n2, r2) => {
  let i2 = e2.length - 1;
  for (; i2 >= 0 && e2[i2].t !== `star`; ) i2--;
  let a2 = 0, o2 = n2, s2 = -1, c2 = 0;
  for (; o2 < r2; ) {
    let n3 = e2[a2];
    if (n3?.t === `star`) {
      if (a2 === i2) {
        let t3 = r2 - (e2.length - ++a2);
        if (t3 < o2) return false;
        o2 = t3, s2 = -1;
        continue;
      }
      s2 = a2++, c2 = o2;
      continue;
    }
    let l2 = t2[o2];
    if (n3 && (n3.t === `any` || n3.t === `lit` && k(n3, l2) || n3.t === `class` && n3.re.test(l2))) a2++, o2++;
    else {
      if (s2 === -1) return false;
      a2 = s2 + 1, o2 = ++c2;
    }
  }
  for (; e2[a2]?.t === `star`; ) a2++;
  return a2 === e2.length;
};
var cn = (e2) => {
  let t2 = 0, n2 = 0;
  for (let r2 of e2) {
    let [e3, i2] = ln(r2);
    t2 += e3, n2 += i2;
  }
  return [t2, n2];
};
var ln = (e2) => {
  if (e2.t === `star`) return [0, 1 / 0];
  if (e2.t !== `ext`) return [1, 1];
  if (e2.type === `!`) return [0, 1 / 0];
  let t2 = e2.alts.map(cn), n2 = Math.min(...t2.map((e3) => e3[0])), r2 = Math.max(...t2.map((e3) => e3[1])), i2 = r2 === 0 ? 0 : 1 / 0;
  return e2.type === `@` ? [n2, r2] : e2.type === `?` ? [0, r2] : e2.type === `*` ? [0, i2] : [n2, i2];
};
var un = (e2, t2, n2) => {
  for (let r2 = 0; r2 < e2.length; r2++) if (!k(e2[r2], t2[n2 + r2])) return false;
  return true;
};
var dn = /[/\ud800-\udfff]/;
var er = /[\ud800-\udfff]/;
var M = (e2) => er.test(e2) ? [...e2] : e2;
var tr = (e2) => {
  if (e2.includes(`/`)) throw Error(`can only match a single path portion, got: ` + e2);
};
var nr = class {
  pattern;
  options;
  #e;
  #t;
  #n;
  #r;
  #i;
  #a = false;
  #o;
  #s;
  #c = false;
  #l = 0;
  #u = 1 / 0;
  #d = [];
  #f = [];
  #p;
  #m;
  #h = false;
  #g;
  #_;
  constructor(e2, t2 = {}) {
    if (e2.includes(`/`)) throw Error(`can only match a single path portion, got pattern: ` + e2);
    this.pattern = e2, this.options = t2;
    let { nocase: n2 = false, noext: r2 = false, normalize: i2 } = t2;
    this.#_ = i2 === true ? `NFC` : i2 || void 0;
    let a2 = /^[?*+@]\(\)$/.test(e2), o2 = it(e2, n2, r2 || a2, this.#_, t2.rangeMark), [s2] = ot(o2, at(o2), 0, o2.length, true);
    this.#_ && (s2 = st(s2, this.#_));
    let [c2, l2] = ct(s2, n2);
    if (this.#e = c2, this.#t = l2, s2.every((e3) => e3.t === `lit`)) this.#i = s2.map((e3) => e3.ch).join(``), this.#a = n2;
    else {
      let e3 = (e4) => e4.t === `lit` ? n2 ? { ch: e4.ch, re: rt(e4.ch) } : { ch: e4.ch } : void 0;
      for (let t4 of s2) {
        let n3 = e3(t4);
        if (!n3) break;
        this.#d.push(n3);
      }
      for (let t4 = s2.length - 1; t4 >= 0; t4--) {
        let n3 = e3(s2[t4]);
        if (!n3) break;
        this.#f.unshift(n3);
      }
      this.#h = !!(this.#d.length || this.#f.length), n2 || (this.#p = this.#d.map((e4) => e4.ch).join(``), this.#m = this.#f.map((e4) => e4.ch).join(``)), this.#s = on(this.#e)?.slice(this.#d.length, -this.#f.length || void 0), this.#c = !!this.#s?.every((e4) => e4.t === `star` || e4.t === `any`);
      let [t3, r3] = cn(s2);
      this.#l = t3, this.#u = r3;
    }
  }
  test(e2) {
    return this.#_ ? (tr(e2), this.#v(e2.normalize(this.#_))) : dn.test(e2) ? (tr(e2), this.#v(e2, [...e2])) : this.#v(e2, e2);
  }
  testUnchecked(e2) {
    return this.#v(this.#_ ? e2.normalize(this.#_) : e2);
  }
  #v(e2, t2) {
    if (this.#i !== void 0) return this.#a ? (this.#o ??= nt(this.#i)).test(e2) : e2 === this.#i;
    let n2 = this.#l, r2 = this.#u;
    if (t2 === void 0) {
      let i3 = e2.length, a3 = i3 + 1 >> 1;
      if (i3 < n2 || a3 > r2) return false;
      (a3 < n2 || i3 > r2) && (t2 = M(e2));
    }
    if (t2 !== void 0 && (t2.length < n2 || t2.length > r2)) return false;
    let i2 = this.#d.length;
    if (this.#h) {
      if (this.#p !== void 0 && this.#m !== void 0) {
        if (!e2.startsWith(this.#p) || !e2.endsWith(this.#m)) return false;
      } else {
        t2 ??= M(e2);
        let n3 = t2.length - this.#f.length;
        if (!un(this.#d, t2, 0) || !un(this.#f, t2, n3)) return false;
      }
    }
    let a2 = !this.options.dot && e2.startsWith(`.`);
    if (this.#s) {
      if (e2 === `.` || e2 === `..` || a2 && !i2) return false;
      if (this.#c) return true;
      t2 ??= M(e2);
      let n3 = t2.length - this.#f.length;
      return sn(this.#s, t2, i2, n3);
    }
    if (t2 ??= M(e2), dt = 0, en = Math.min(16 * (t2.length + 1) * this.#t, 4194304), e2 === `.` || e2 === `..`) {
      this.#n ??= nn(this.#t);
      let e3 = this.#r ??= new j(true, false, this.#n), n3 = e3.state();
      e3.add(n3, this.#e, 0, true);
      let r3 = e3.done(n3);
      for (let n4 = 0; n4 < t2.length; n4++) r3 = e3.step(r3, t2[n4], n4, true);
      return r3.match;
    }
    this.#n ??= nn(this.#t);
    let o2 = this.#g ??= new an(this.#e, this.#n), s2 = o2.start(a2), c2 = t2 === e2;
    for (let n3 = 0; n3 < t2.length; n3++) {
      if (s2.dead) return false;
      let r3 = c2 ? e2.charCodeAt(n3) : t2[n3].charCodeAt(0);
      s2 = s2.ascii?.[r3] ?? o2.next(s2, t2[n3]);
    }
    return s2.match;
  }
  toString() {
    return lt(this.#e);
  }
};
var N = (e2) => {
  if (typeof e2 != `string`) throw TypeError(`invalid pattern`);
  if (e2.length > 65536) throw TypeError(`pattern is too long`);
};
var rr = (e2, { windowsPathsNoEscape: t2 = false, allowWindowsEscape: n2, magicalBraces: r2 = false } = {}) => {
  let i2 = t2 || n2 === false, a2 = r2 ? i2 ? e2.replace(/[?*()[\]{}]/g, `[$&]`) : e2.replace(/[?*()[\]\\{}]/g, `\\$&`) : i2 ? e2.replace(/[?*()[\]]/g, `[$&]`) : e2.replace(/[?*()[\]\\]/g, `\\$&`), o2 = a2.charAt(0);
  return o2 === `#` ? (i2 ? `[#]` : `\\#`) + a2.slice(1) : o2 === `!` ? (i2 ? `@(!)` : `\\!`) + a2.slice(1) : a2;
};
var P = (e2, { windowsPathsNoEscape: t2 = false, allowWindowsEscape: n2, magicalBraces: r2 = true } = {}) => {
  let i2 = t2 || n2 === false;
  return i2 && e2.startsWith(`@(!)`) ? `!` + P(e2.slice(4), { windowsPathsNoEscape: i2, magicalBraces: r2 }) : r2 ? i2 ? e2.replace(/\[([^/\\])\]/g, `$1`) : e2.replace(/\\.|\[([^/\\])\]/g, (e3, t3) => t3 ?? e3).replace(/\\([^/])/g, `$1`) : i2 ? e2.replace(/\[([^/\\{}])\]/g, `$1`) : e2.replace(/\\.|\[([^/\\{}])\]/g, (e3, t3) => t3 ?? e3).replace(/\\([^/{}])/g, `$1`);
};
var F = 1e5;
var I = (e2) => Number.isFinite(e2) ? e2 : void 0;
var L = `allowWindowsEscape`;
var R = (e2, t2, n2) => (N(t2), !n2?.nocomment && t2.charAt(0) === `#` ? false : dr(t2, n2).match(e2));
var z = /* @__PURE__ */ new Map();
var ir = /* @__PURE__ */ new Map();
var B = 0;
var V = 0;
var H = 4096;
var ar = (e2) => {
  let t2 = 0;
  for (let n3 of e2.globSet) if ((t2 += n3.length + 1) > H) return t2;
  let n2 = 0;
  for (let t3 of e2.globParts) {
    for (let e3 of t3) n2 += e3.length + 1;
    if (n2 > H) return n2;
  }
  return e2.pattern.length + Math.max(t2, n2);
};
var or = (e2) => e2 === void 0 ? 0 : e2 ? 2 : 1;
var sr = new Map(Object.keys({ nobrace: 0, nocomment: 0, nonegate: 0, noglobstar: 0, noext: 0, nonull: 0, partial: 0, dot: 0, nocase: 0, nocaseMagicOnly: 0, magicalBraces: 0, matchBase: 0, flipNegate: 0, preserveMultipleSlashes: 0, windowsNoMagicRoot: 0 }).map((e2, t2) => [e2, 24 * 3 ** t2]));
var U = (e2) => JSON.stringify(lr(e2), (e3, t2) => typeof t2 == `string` ? `s` + t2 : typeof t2 == `number` && !Number.isFinite(t2) ? `n` + t2 : t2);
var cr = (e2) => {
  let t2 = 0, n2 = false;
  for (let r2 in e2) {
    let i2 = e2[r2];
    switch (r2) {
      case `windowsPathsNoEscape`:
        i2 && (n2 = true);
        break;
      case L:
        i2 === false && (n2 = true);
        break;
      case `platform`: {
        let n3 = i2 || W;
        if (n3 === W) break;
        if (n3 === `darwin`) t2 += 3;
        else if (n3 === `win32`) t2 += 6;
        else if (n3 === `linux`) t2 += 9;
        else return U(e2);
        break;
      }
      case `optimizationLevel`:
        if (i2 === void 0) break;
        t2 += i2 >= 2 ? 1 : i2 >= 1 ? 0 : 2;
        break;
      case `braceExpandMax`:
        if ((I(i2) ?? F) !== F) return U(e2);
        break;
      case `maxGlobstarRecursion`:
        if ((I(i2) ?? 200) !== 200) return U(e2);
        break;
      case `normalize`:
        if (i2 !== void 0) return U(e2);
        break;
      default:
        t2 += (sr.get(r2) ?? 0) * or(i2);
    }
  }
  return n2 ? t2 + 12 : t2;
};
var lr = (e2) => {
  let t2 = /* @__PURE__ */ Object.create(null);
  for (let n2 in e2) t2[n2] = e2[n2];
  return t2;
};
var ur = {};
var dr = (e2, t2) => {
  t2 ||= ur;
  let n2 = cr(t2), r2 = z.get(n2)?.get(e2);
  if (r2) return r2;
  r2 = ir.get(n2)?.get(e2) ?? new $(e2, lr(t2));
  let i2 = ar(r2);
  if (i2 > H) return r2;
  (B >= 256 || V + i2 > 32768) && (ir = z, z = /* @__PURE__ */ new Map(), B = 0, V = 0);
  let a2 = z.get(n2);
  return a2 || z.set(n2, a2 = /* @__PURE__ */ new Map()), a2.set(e2, r2), B++, V += i2, r2;
};
var W = typeof process == `object` && process ? process.env?.__MINIMATCH_TESTING_PLATFORM__ || process.platform : `posix`;
var ei = { win32: { sep: `\\` }, posix: { sep: `/` } };
var ti = W === `win32` ? ei.win32.sep : ei.posix.sep;
R.sep = ti;
var G = /* @__PURE__ */ Symbol(`globstar **`);
R.GLOBSTAR = G;
var ni = (e2, t2) => {
  let n2;
  return (r2) => (n2 ??= dr(e2, t2)).match(r2);
};
R.filter = ni;
var K = (e2, t2 = {}) => Object.assign({}, e2, t2);
var ri = (e2) => {
  if (!e2 || typeof e2 != `object` || !Object.keys(e2).length) return R;
  let t2 = R;
  return Object.assign((n2, r2, i2 = {}) => t2(n2, r2, K(e2, i2)), { Minimatch: class extends t2.Minimatch {
    constructor(t3, n2 = {}) {
      super(t3, K(e2, n2));
    }
    static defaults(n2) {
      return t2.defaults(K(e2, n2)).Minimatch;
    }
  }, unescape: (n2, r2 = {}) => t2.unescape(n2, K(e2, r2)), escape: (n2, r2 = {}) => t2.escape(n2, K(e2, r2)), filter: (n2, r2 = {}) => t2.filter(n2, K(e2, r2)), defaults: (n2) => t2.defaults(K(e2, n2)), braceExpand: (n2, r2 = {}) => t2.braceExpand(n2, K(e2, r2)), match: (n2, r2, i2 = {}) => t2.match(n2, r2, K(e2, i2)), sep: t2.sep, GLOBSTAR: G });
};
R.defaults = ri;
var q = (e2, t2 = {}) => {
  if (N(e2), t2.nobrace || !/\{(?:(?!\{).)*\}/.test(e2)) return [e2];
  let n2 = e2.replace(/\\\\/g, `\\\\\\\\`);
  return (t2.windowsPathsNoEscape || t2[L] === false) && (n2 = n2.replace(/\[([{}])\]/g, `[\\$1]`)), ne(n2, { max: I(t2.braceExpandMax) });
};
R.braceExpand = q;
var ii = /(?<![\\$])\{(-?\d+)\.\.(-?\d+)\}/g;
var ai = (e2, t2) => {
  let n2 = [];
  for (let r2 = 0; r2 < e2.length; r2++) {
    let i2 = e2.charAt(r2);
    if (i2 === `\\`) r2++;
    else if (i2 === t2) {
      if (n2.some((e3) => e3 !== `@` && e3 !== `?`)) return true;
    } else e2.charAt(r2 + 1) === `(` && `!?+*@`.includes(i2) ? (n2.push(i2), r2++) : i2 === `)` && n2.pop();
  }
  return false;
};
var oi = (e2, t2, n2 = {}) => {
  let r2 = new $(t2, n2);
  return e2 = e2.filter((e3) => r2.match(e3)), r2.options.nonull && !e2.length && e2.push(t2), e2;
};
R.match = oi;
var si = /[?*]|[+@!]\(.*?\)|\[|\]/;
var ci = (e2, t2) => {
  let n2 = t2 + 1;
  (e2.charAt(n2) === `!` || e2.charAt(n2) === `^`) && n2++;
  let r2 = false;
  for (; n2 < e2.length; n2++) {
    let t3 = e2.charAt(n2);
    if (t3 === `]` && r2) return n2;
    r2 = true, t3 === `\\` && n2++;
  }
  return -1;
};
var li = (e2, t2) => {
  if (!t2 && /^[?*+@]\(\)$/.test(e2)) return e2;
  let n2 = ``;
  for (let r2 = 0; r2 < e2.length; r2++) {
    let i2 = e2.charAt(r2);
    if (i2 === `\\`) n2 += e2.charAt(++r2) || i2;
    else if (i2 === `*` || i2 === `?`) return;
    else if (i2 === `[`) {
      let t3 = ci(e2, r2);
      if (t3 === -1) {
        n2 += i2;
        continue;
      }
      let a2 = e2.slice(r2 + 1, t3);
      if (a2.startsWith(`\\`) && (a2 = a2.slice(1)), [...a2].length !== 1 || `!^`.includes(e2.charAt(r2 + 1))) return;
      n2 += a2, r2 = t3;
    } else if (!t2 && `+@!`.includes(i2) && e2.charAt(r2 + 1) === `(` && e2.includes(`)`, r2 + 2)) return;
    else n2 += i2;
  }
  return n2;
};
var ui = (e2) => {
  let t2 = 0;
  for (let n2 = 0; n2 < e2.length - 1; n2++) {
    let r2 = e2.charAt(n2);
    r2 === `\\` ? n2++ : `+@!?*`.includes(r2) && e2.charAt(n2 + 1) === `(` && (t2++, n2++);
  }
  return t2;
};
var di = (e2) => {
  if (ui(e2) > 256) throw TypeError(`pattern has too many extglobs`);
};
var ea = (e2) => {
  if (/^[?*+@]\(\)$/.test(e2) || e2.includes(`[:`)) return false;
  let t2 = 0;
  for (let n2 = 0; n2 < e2.length; n2++) {
    let r2 = e2.charAt(n2);
    if (r2 === `\\`) {
      if (++n2 === e2.length) return false;
    } else if (r2 === `[`) {
      let t3 = ci(e2, n2);
      if (t3 === -1) return false;
      n2 = t3;
    } else if (`+@!?*`.includes(r2) && e2.charAt(n2 + 1) === `(`) t2++, n2++;
    else if (r2 === `)`) {
      if (!t2--) return false;
    } else if (r2 === `|` && !t2) return false;
  }
  return !t2;
};
var ta;
var na;
var J = (e2, t2) => typeof e2 == `string` ? t2 === e2 : t2 !== `` && e2.testUnchecked(t2);
var ra = (e2, t2, n2, r2, i2) => J(e2, t2) ? n2 : r2 !== void 0 && J(e2, r2) ? i2 : -1;
var ia = (e2) => e2 === `.` || e2 === `..`;
var aa = (e2) => typeof e2 == `string` && /^[a-z]:$/i.test(e2);
var Y = (e2) => typeof e2 == `string` && /^unc$/i.test(e2);
var oa = (e2) => {
  if (e2[0] !== `` || e2[1] !== ``) return -1;
  let t2 = e2[2] === `?` ? Y(e2[3]) ? 4 : -1 : 2, n2 = e2[t2], r2 = e2[t2 + 1];
  return t2 !== -1 && n2 !== void 0 && n2 !== `` && n2 !== G && r2 !== void 0 && r2 !== `` && r2 !== G ? t2 : -1;
};
var X = (e2, t2) => !ia(e2) && (t2 || !e2.startsWith(`.`));
var Z = (e2, t2, n2, r2, i2) => {
  for (let a2 = t2; a2 < n2; ) {
    if (e2.charCodeAt(a2) === 46) {
      if (!r2) return true;
      let t4 = e2.charCodeAt(a2 + 1) === 46 ? a2 + 2 : a2 + 1;
      if (t4 >= n2 || Q(e2.charCodeAt(t4), i2)) return true;
    }
    let t3 = sa(e2, a2, i2);
    if (t3 === -1) return false;
    for (a2 = t3 + 1; a2 < n2 && Q(e2.charCodeAt(a2), i2); ) a2++;
  }
  return false;
};
var Q = (e2, t2) => t2 === `/` ? e2 === 47 : t2 === `\\` ? e2 === 92 : e2 === 47 || e2 === 92;
var sa = (e2, t2, n2) => {
  if (n2 !== `both`) return e2.indexOf(n2, t2);
  let r2 = e2.indexOf(`/`, t2), i2 = e2.indexOf(`\\`, t2);
  return r2 === -1 ? i2 : i2 === -1 ? r2 : Math.min(r2, i2);
};
var ca = (e2, t2, n2) => n2 === `both` ? Math.max(e2.lastIndexOf(`/`, t2), e2.lastIndexOf(`\\`, t2)) : e2.lastIndexOf(n2, t2);
var la = {};
var $ = class {
  options;
  set;
  pattern;
  windowsPathsNoEscape;
  nonegate;
  negate;
  comment;
  empty;
  preserveMultipleSlashes;
  partial;
  globSet;
  globParts;
  nocase;
  isWindows;
  platform;
  windowsNoMagicRoot;
  maxGlobstarRecursion;
  #e;
  #t;
  #n;
  #r;
  #i = [];
  #a = [];
  #o = [];
  #s = /* @__PURE__ */ new Map();
  #c = false;
  #l;
  #u = /* @__PURE__ */ new WeakMap();
  constructor(e2, t2 = {}) {
    N(e2), t2 ||= {}, this.options = t2, this.maxGlobstarRecursion = I(t2.maxGlobstarRecursion) ?? 200, this.pattern = e2, this.platform = t2.platform || W, this.isWindows = this.platform === `win32`, this.windowsPathsNoEscape = !!t2.windowsPathsNoEscape || t2[L] === false, this.windowsPathsNoEscape && (this.pattern = this.pattern.replace(/\\/g, `/`)), this.preserveMultipleSlashes = !!t2.preserveMultipleSlashes, this.negate = false, this.nonegate = !!t2.nonegate, this.comment = false, this.empty = false, this.partial = !!t2.partial, this.nocase = !!this.options.nocase, this.windowsNoMagicRoot = t2.windowsNoMagicRoot === void 0 ? !!(this.isWindows && this.nocase) : t2.windowsNoMagicRoot, this.globSet = [], this.globParts = [], this.set = [], this.#e = !this.preserveMultipleSlashes, this.#n = (t2.optimizationLevel ?? 1) >= 2;
    let n2 = t2.normalize;
    this.#r = n2 === true ? `NFC` : n2 || void 0, this.make();
    let r2 = this.set.map((e3) => this.#f(e3));
    this.#o = this.set.map((e3, t3) => this.#e && e3.length - 1 > r2[t3]), this.#i = this.set.map((e3, t3) => {
      let n3 = this.#o[t3] ? e3.length - 1 : e3.length, i2 = e3.slice(r2[t3] + 1, n3).filter((e4) => typeof e4 == `string` && !!e4);
      return [...new Set(i2)];
    }), this.#t = this.#i.some((e3) => e3.length), this.#a = this.set.map((e3, n3) => {
      let [i2, a2, o2] = e3;
      if (this.#o[n3] && e3.length === 2 && i2 === G && a2 !== G) return `tail`;
      if (this.#o[n3] && t2.matchBase && e3.length === 1 && i2 !== G && i2 !== ``) return `base`;
      if (this.#e && r2[n3] === -1) {
        if (e3.length === 3 && i2 === G && o2 === G && a2 !== G && a2 !== `` && this.maxGlobstarRecursion > 0) return `mid`;
        if (e3.length === 2 && a2 === G && i2 !== G && i2 !== ``) return `head`;
      }
    });
  }
  #d(e2) {
    return this.#r ? e2.normalize(this.#r) : e2;
  }
  #f(e2) {
    if (!this.isWindows) return -1;
    if (aa(e2[0])) return 0;
    if (e2[0] === `` && e2[1] === `` && e2[2] === `?` && aa(e2[3])) return 3;
    let t2 = oa(e2);
    return t2 === -1 ? -1 : t2 + 1;
  }
  hasMagic() {
    if (this.options.magicalBraces && this.set.length > 1) return true;
    for (let e2 of this.set) for (let t2 of e2) if (typeof t2 != `string`) return true;
    return false;
  }
  make() {
    let e2 = this.pattern, t2 = this.options;
    if (!t2.nocomment && e2.charAt(0) === `#`) {
      this.comment = true;
      return;
    }
    if (!e2) {
      this.empty = true;
      return;
    }
    this.parseNegate(), this.globSet = [...new Set(this.#E())];
    let n2 = this.globSet.map((e3) => this.#D(e3));
    this.globParts = this.preprocess(n2), this.#c = true;
    let r2 = this.globParts.map((e3, t3, n3) => {
      if (this.isWindows && this.windowsNoMagicRoot) {
        let t4 = e3[2] === `?` && Y(e3[3]) ? 6 : 4, n4 = e3[0] === `` && e3[1] === `` && (e3[2] === `?` || !si.test(e3[2])) && e3.slice(3, t4).every((e4) => !si.test(e4)), r3 = /^[a-z]:/i.test(e3[0]);
        if (n4) return [...e3.slice(0, t4).map((e4) => this.#d(e4)), ...e3.slice(t4).map((e4) => this.parse(e4))];
        if (r3) return [this.#d(e3[0]), ...e3.slice(1).map((e4) => this.parse(e4))];
      }
      return e3.map((e4) => this.parse(e4));
    });
    if (this.set = r2.filter((e3) => e3.indexOf(false) === -1), this.isWindows) for (let e3 = 0; e3 < this.set.length; e3++) {
      let t3 = this.set[e3];
      t3[0] === `` && t3[1] === `` && this.globParts[e3][2] === `?` && (aa(t3[3]) || Y(this.globParts[e3][3])) && (Y(this.globParts[e3][3]) && (t3[3] = `UNC`), t3[2] = `?`);
    }
    t2.noext || this.mergeRows(), this.#c = false, this.set.forEach((e3, t3) => {
      for (let n3 = 0; n3 < e3.length; n3++) e3[n3] === la && (e3[n3] = this.parse(this.globParts[t3][n3]));
    });
  }
  mergeRows() {
    let e2 = true;
    for (; e2; ) {
      if (e2 = false, this.set.length < 2) return;
      let t2 = this.#p(), n2 = Math.max(0, ...this.set.map((e3) => e3.length));
      for (let r2 = 0; r2 < n2; r2++) {
        let n3 = /* @__PURE__ */ new Map(), i2 = this.set.length + 1;
        this.set.forEach((e3, a3) => {
          if (!(e3[r2] instanceof nr || e3[r2] === la) || !ea(this.globParts[a3][r2])) return;
          let { pre: o2, suf: s2 } = t2[a3], c2 = o2[r2] * i2 + s2[r2 + 1], l2 = n3.get(c2);
          l2 ? l2.push(a3) : n3.set(c2, [a3]);
        });
        let a2 = /* @__PURE__ */ new Set();
        for (let e3 of n3.values()) {
          if (e3.length < 2) continue;
          let [t3, ...n4] = e3, i3 = `@(${e3.map((e4) => this.globParts[e4][r2]).join(`|`)})`;
          if (!(i3.length > 65536 || ui(i3) > 256)) {
            this.globParts[t3][r2] = i3, this.set[t3][r2] = this.parse(i3);
            for (let e4 of n4) a2.add(e4);
          }
        }
        if (a2.size) {
          if (e2 = true, this.set = this.set.filter((e3, t3) => !a2.has(t3)), this.globParts = this.globParts.filter((e3, t3) => !a2.has(t3)), this.set.length < 2) return;
          t2 = this.#p();
        }
      }
    }
  }
  #p() {
    let e2 = /* @__PURE__ */ new Map(), t2 = this.globParts.map((t3) => t3.map((t4) => {
      let n3 = e2.get(t4);
      return n3 === void 0 && e2.set(t4, n3 = e2.size), n3;
    })), n2 = e2.size, r2 = Math.max(0, ...t2.map((e3) => e3.length)), i2 = t2.map((e3) => ({ pre: [0], suf: Array(e3.length + 1).fill(0) }));
    for (let e3 = 0; e3 < r2; e3++) {
      let r3 = /* @__PURE__ */ new Map();
      t2.forEach((t3, a2) => {
        if (e3 >= t3.length) return;
        let { pre: o2 } = i2[a2], s2 = o2[e3] * n2 + t3[e3], c2 = r3.get(s2);
        c2 === void 0 && r3.set(s2, c2 = r3.size + 1), o2.push(c2);
      });
    }
    for (let e3 = r2 - 1; e3 >= 0; e3--) {
      let r3 = /* @__PURE__ */ new Map();
      t2.forEach((t3, a2) => {
        if (e3 >= t3.length) return;
        let { suf: o2 } = i2[a2], s2 = o2[e3 + 1] * n2 + t3[e3], c2 = r3.get(s2);
        c2 === void 0 && r3.set(s2, c2 = r3.size + 1), o2[e3] = c2;
      });
    }
    return i2;
  }
  preprocess(e2) {
    if (this.options.noglobstar) for (let t3 of e2) for (let e3 = 0; e3 < t3.length; e3++) t3[e3] === `**` && (t3[e3] = `*`);
    let { optimizationLevel: t2 = 1 } = this.options;
    return t2 >= 2 ? (e2 = this.firstPhasePreProcess(e2), e2 = this.secondPhasePreProcess(e2)) : e2 = t2 >= 1 ? this.levelOneOptimize(e2) : this.adjascentGlobstarOptimize(e2), e2;
  }
  adjascentGlobstarOptimize(e2) {
    return e2.map((e3) => {
      let t2 = -1;
      for (; (t2 = e3.indexOf(`**`, t2 + 1)) !== -1; ) {
        let n2 = t2;
        for (; e3[n2 + 1] === `**`; ) n2++;
        n2 !== t2 && e3.splice(t2, n2 - t2);
      }
      return e3;
    });
  }
  levelOneOptimize(e2) {
    return e2.map((e3) => {
      let t2 = this.#f(e3) + 1;
      return (e3 = e3.reduce((e4, n2) => {
        let r2 = e4[e4.length - 1];
        return n2 === `**` && r2 === `**` ? e4 : n2 === `..` && e4.length > t2 && r2 && r2 !== `..` && r2 !== `.` && r2 !== `**` ? (e4.pop(), e4) : (e4.push(n2), e4);
      }, [])).length === 0 ? [``] : e3;
    });
  }
  #m(e2) {
    let t2 = !this.isWindows || !e2.includes(`\\`) ? `/` : e2.includes(`/`) ? `both` : `\\`, n2 = this.#e ? 0 : -1, r2 = ``, i2 = 0, a2, o2 = 0, s2 = !!this.options.dot;
    e: for (let c2 = 0; c2 < this.set.length; c2++) {
      let l2 = this.set[c2], u2 = l2[l2.length - 1], d2 = n2 !== -1 && this.#o[c2] && u2 !== G;
      if (d2 && n2 === 0) {
        let s3 = ca(e2, e2.length, t2);
        if (i2 = s3 + 1, (r2 = e2.slice(i2)) === `` && s3 >= 0) {
          let n3 = s3;
          for (; n3 > 0 && Q(e2.charCodeAt(n3 - 1), t2); ) n3--;
          o2 = n3 === 0 ? 0 : ca(e2, n3 - 1, t2) + 1, a2 = e2.slice(o2, n3);
        }
        let c3 = this.#n && (ia(r2) || r2 === `` && a2 !== void 0 && ia(a2));
        n2 = c3 ? -1 : 1, d2 = !c3;
      }
      let f2 = -1;
      if (d2 && typeof u2 == `string` && (f2 = ra(u2, r2, i2, a2, o2)) === -1) continue;
      if (this.#t) {
        for (let t3 of this.#i[c2]) if (!e2.includes(t3)) continue e;
      }
      if (d2 && typeof u2 == `object` && (f2 = ra(u2, r2, i2, a2, o2)) === -1) continue;
      let p2 = this.#a[c2];
      if (p2 === `base` && d2) return `yes`;
      if (p2 === `tail` && d2) {
        if (this.#n && Z(e2, 0, f2, true, t2)) return `maybe`;
        if (!Z(e2, 0, f2, s2, t2)) return `yes`;
      } else if (p2 === `mid` || p2 === `head`) {
        let n3 = this.#g(e2, l2, p2 === `head`, s2, t2);
        if (n3 !== `no`) return n3;
      } else return `maybe`;
    }
    return `no`;
  }
  #h(e2, t2, n2) {
    let r2 = !!this.options.dot, i2 = e2.length;
    if (n2 === `head`) {
      if (i2 < 2 || !J(t2[0], e2[0])) return false;
      for (let t3 = 1; t3 < i2; t3++) if (!X(e2[t3], r2)) return false;
      return true;
    }
    let a2 = t2[1];
    if (n2 === `tail`) {
      let t3 = i2 - 1;
      if (!J(a2, e2[t3]) && (e2[t3] !== `` || i2 === 1 || !J(a2, e2[--t3]))) return false;
      for (let n3 = 0; n3 < t3; n3++) if (!X(e2[n3], r2)) return false;
      return true;
    }
    for (let t3 = 0; t3 < i2; t3++) {
      if (J(a2, e2[t3]) && t3 + 1 < i2) {
        let n3 = t3 + 1;
        for (; n3 < i2 && X(e2[n3], r2); ) n3++;
        if (n3 === i2) return true;
      }
      if (!X(e2[t3], r2)) return false;
    }
    return false;
  }
  #g(e2, t2, n2, r2, i2) {
    if (this.#n && Z(e2, 0, e2.length, true, i2)) return `maybe`;
    let a2 = t2[+!n2], o2 = 0;
    for (let t3 = sa(e2, o2, i2); t3 !== -1; t3 = sa(e2, o2, i2)) {
      let s2 = t3 + 1;
      for (; s2 < e2.length && Q(e2.charCodeAt(s2), i2); ) s2++;
      if ((typeof a2 == `string` ? t3 - o2 === a2.length && e2.startsWith(a2, o2) : t3 > o2 && a2.testUnchecked(e2.slice(o2, t3))) && !Z(e2, s2, e2.length, r2, i2)) return `yes`;
      if (n2 || Z(e2, o2, s2, r2, i2)) return `no`;
      o2 = s2;
    }
    return `no`;
  }
  #_(e2) {
    let t2 = ta;
    return t2?.f === e2 && t2.isWindows === this.isWindows && t2.preserveMultipleSlashes === this.preserveMultipleSlashes && t2.normalize === this.#r ? t2 : void 0;
  }
  #v(e2) {
    let { isWindows: t2, preserveMultipleSlashes: n2 } = this, r2 = this.#D(t2 ? e2.split(`\\`).join(`/`) : e2), i2 = this.#r;
    return i2 && (r2 = r2.map((e3) => e3.normalize(i2))), ta = { f: e2, isWindows: t2, preserveMultipleSlashes: n2, normalize: i2, parts: r2 };
  }
  #y(e2, t2) {
    return this.isWindows && t2 === 2 && e2[t2] === `.` && e2[0] === `` && e2[1] === ``;
  }
  #b(e2) {
    let t2 = [...e2], n2 = false;
    do {
      if (n2 = false, !this.preserveMultipleSlashes) {
        for (let e4 = 1; e4 < t2.length - 1; e4++) {
          let r3 = t2[e4];
          e4 === 1 && r3 === `` && t2[0] === `` || this.#y(t2, e4) || (r3 === `.` || r3 === ``) && (n2 = true, t2.splice(e4, 1), e4--);
        }
        t2[0] === `.` && t2.length === 2 && (t2[1] === `.` || t2[1] === ``) && (n2 = true, t2.pop());
      }
      let e3 = this.#f(t2) + 1, r2 = e3;
      for (; (r2 = t2.indexOf(`..`, r2 + 1)) !== -1; ) {
        let i2 = t2[r2 - 1];
        i2 && i2 !== `.` && i2 !== `..` && (n2 = true, t2.splice(r2 - 1, 2), r2 = Math.max(r2 - 2, e3));
      }
    } while (n2);
    return t2.length === 0 ? [``] : t2;
  }
  firstPhasePreProcess(e2) {
    let t2 = I(this.options.braceExpandMax) ?? F, n2 = 0, r2 = false;
    do {
      r2 = false;
      for (let i2 of e2) {
        let a2 = -1;
        for (; (a2 = i2.indexOf(`**`, a2 + 1)) !== -1; ) {
          let o3 = a2;
          for (; i2[o3 + 1] === `**`; ) o3++;
          o3 > a2 && i2.splice(a2 + 1, o3 - a2);
          let s3 = i2[a2 + 1], c2 = i2[a2 + 2], l2 = i2[a2 + 3];
          if (s3 !== `..` || !c2 || c2 === `.` || c2 === `..` || !l2 || l2 === `.` || l2 === `..`) continue;
          let u2 = i2.length - 1;
          if (e2.length >= t2 || n2 + u2 > 1e6) throw RangeError(`optimizationLevel 2: too many patterns from '**/..'`);
          r2 = true, i2.splice(a2, 1);
          let d2 = i2.slice(0);
          d2[a2] = `**`, n2 += u2, e2.push(d2), a2--;
        }
        if (!this.preserveMultipleSlashes) {
          for (let e3 = 1; e3 < i2.length - 1; e3++) {
            let t3 = i2[e3];
            e3 === 1 && t3 === `` && i2[0] === `` || this.#y(i2, e3) || (t3 === `.` || t3 === ``) && (r2 = true, i2.splice(e3, 1), e3--);
          }
          i2[0] === `.` && i2.length === 2 && (i2[1] === `.` || i2[1] === ``) && (r2 = true, i2.pop());
        }
        let o2 = this.#f(i2) + 1, s2 = o2;
        for (; (s2 = i2.indexOf(`..`, s2 + 1)) !== -1; ) {
          let e3 = i2[s2 - 1];
          if (e3 && e3 !== `.` && e3 !== `..` && e3 !== `**`) {
            r2 = true;
            let e4 = s2 === 1 && i2[s2 + 1] === `**` ? [`.`] : [];
            i2.splice(s2 - 1, 2, ...e4), i2.length === 0 && i2.push(``), s2 = Math.max(s2 - 2, o2);
          }
        }
      }
    } while (r2);
    return e2;
  }
  secondPhasePreProcess(e2) {
    let t2 = /* @__PURE__ */ new Set(), n2 = e2.filter((e3) => {
      let n3 = e3.join(`/`);
      return !t2.has(n3) && (t2.add(n3), true);
    }), r2 = /* @__PURE__ */ new Map();
    for (let e3 of n2) {
      let t3 = [];
      for (let n3 = 0; n3 < e3.length; n3++) e3[n3] === `*` && t3.push(n3);
      t3.length && r2.set(t3.join(`,`), t3);
    }
    if (!r2.size || n2.length * r2.size > 1e5) return n2;
    let { dot: i2 } = this.options;
    return n2.filter((e3) => {
      for (let n3 of r2.values()) {
        if (n3[n3.length - 1] >= e3.length) continue;
        let r3 = [...e3], a2 = true, o2 = false;
        for (let t3 of n3) {
          let n4 = e3[t3];
          if (n4 !== `*`) {
            if (!n4 || n4 === `**` || n4 === `.` || n4 === `..` || !i2 && n4.startsWith(`.`)) {
              a2 = false;
              break;
            }
            r3[t3] = `*`, o2 = true;
          }
        }
        if (a2 && o2 && t2.has(r3.join(`/`))) return false;
      }
      return true;
    });
  }
  parseNegate() {
    if (this.nonegate) return;
    let e2 = this.pattern, t2 = false, n2 = 0;
    for (let r2 = 0; r2 < e2.length && e2.charAt(r2) === `!`; r2++) t2 = !t2, n2++;
    n2 && (this.pattern = e2.slice(n2)), this.negate = t2;
  }
  #x(e2, t2, n2, r2) {
    let i2 = 0, a2 = 0, o2 = this.isWindows ? oa(t2) : -1, s2 = o2 === -1 ? -1 : oa(n2);
    if (s2 !== -1) {
      let e3 = n2[s2], r3 = n2[s2 + 1];
      typeof e3 != `string` || typeof r3 != `string` ? (i2 = o2, a2 = s2) : t2[o2].toLowerCase() === e3.toLowerCase() && t2[o2 + 1].toLowerCase() === r3.toLowerCase() && (i2 = o2 + 2, a2 = s2 + 2);
    } else if (this.isWindows) {
      let t3 = typeof e2[0] == `string` && /^[a-z]:$/i.test(e2[0]), r3 = !t3 && e2[0] === `` && e2[1] === `` && e2[2] === `?` && /^[a-z]:$/i.test(e2[3]), o3 = typeof n2[0] == `string` && /^[a-z]:$/i.test(n2[0]), s3 = !o3 && n2[0] === `` && n2[1] === `` && n2[2] === `?` && typeof n2[3] == `string` && /^[a-z]:$/i.test(n2[3]), c2 = r3 ? 3 : t3 ? 0 : void 0, l2 = s3 ? 3 : o3 ? 0 : void 0;
      if (typeof c2 == `number` && typeof l2 == `number`) {
        let [t4, r4] = [e2[c2], n2[l2]];
        t4.toLowerCase() === r4.toLowerCase() && (a2 = l2 + 1, i2 = c2 + 1);
      }
    }
    return e2 = t2, n2.includes(G) ? this.#S(e2, n2, r2, i2, a2) : this.#T(e2, n2, r2, i2, a2);
  }
  #S(e2, t2, n2, r2, i2) {
    let { head: a2, body: o2, tail: s2, segments: c2 } = this.#C(t2, n2, i2);
    if (a2.length) {
      let t3 = r2 + a2.length;
      if (!this.#T(e2, a2, n2, r2, 0, t3)) return false;
      r2 += a2.length, i2 += a2.length;
    }
    let l2 = 0;
    if (s2.length) {
      if (s2.length + r2 > e2.length) return false;
      let t3 = e2.length - s2.length;
      if (this.#T(e2, s2, n2, t3, 0)) l2 = s2.length;
      else {
        if (e2[e2.length - 1] !== `` || r2 + s2.length === e2.length || (t3--, !this.#T(e2, s2, n2, t3, 0))) return false;
        l2 = s2.length + 1;
      }
    }
    if (!o2.length) {
      let t3 = !!l2;
      for (let n3 = r2; n3 < e2.length - l2; n3++) {
        let r3 = String(e2[n3]);
        if (t3 = true, r3 === `.` || r3 === `..` || !this.options.dot && r3.startsWith(`.`)) return false;
      }
      return n2 || t3;
    }
    return !!this.#w(e2, c2, e2.length - l2, r2, 0, n2, 0, !!l2, Array(c2.length).fill(-1));
  }
  #C(e2, t2, n2) {
    let r2 = this.#u.get(e2);
    r2 || (r2 = [], this.#u.set(e2, r2));
    let i2 = n2 * 2 + +!!t2, a2 = r2[i2];
    if (a2) return a2;
    let o2 = e2.indexOf(G, n2), s2 = e2.lastIndexOf(G), c2 = e2.slice(n2, o2), l2 = e2.slice(o2 + 1, t2 ? void 0 : s2), u2 = t2 ? [] : e2.slice(s2 + 1), d2 = [[[], 0]], f2 = d2[0], p2 = 0, m2 = [0];
    for (let e3 of l2) e3 === G ? (m2.push(p2), f2 = [[], 0], d2.push(f2)) : (f2[0].push(e3), p2++);
    d2.forEach((e3, t3) => {
      e3[1] = p2 - m2[t3];
    });
    let h2 = { head: c2, body: l2, tail: u2, segments: d2 };
    return r2[i2] = h2, h2;
  }
  #w(e2, t2, n2, r2, i2, a2, o2, s2, c2) {
    let l2 = t2[i2];
    if (!l2) {
      if (a2) return r2 >= n2 || r2 === n2 - 1 && e2[r2] === ``;
      for (let t3 = r2; t3 < n2; t3++) {
        s2 = true;
        let n3 = e2[t3];
        if (n3 === `.` || n3 === `..` || !this.options.dot && n3.startsWith(`.`)) return false;
      }
      return s2;
    }
    let [u2, d2] = l2, f2 = a2 ? n2 : n2 - d2;
    for (; r2 <= f2; ) {
      if (r2 <= c2[i2]) return false;
      if (c2[i2] = r2, this.#T(e2, u2, a2, r2, 0, r2 + u2.length) && o2 < this.maxGlobstarRecursion) {
        let l4 = this.#w(e2, t2, n2, r2 + u2.length, i2 + 1, a2, o2 + 1, s2, c2);
        if (l4 !== false) return l4;
      }
      if (r2 === f2) break;
      let l3 = e2[r2];
      if (l3 === `.` || l3 === `..` || !this.options.dot && l3.startsWith(`.`)) return false;
      r2++;
    }
    return a2 || null;
  }
  #T(e2, t2, n2, r2, i2, a2 = e2.length) {
    let o2, s2, c2, l2;
    for (o2 = r2, s2 = i2, l2 = Math.min(a2, e2.length), c2 = t2.length; o2 < l2 && s2 < c2; o2++, s2++) {
      let n3 = t2[s2], r3 = e2[o2];
      if (n3 === false || n3 === G || !J(n3, r3)) return false;
    }
    if (o2 === l2 && s2 === c2) return true;
    if (o2 === l2) return n2;
    if (s2 === c2) return o2 === l2 - 1 && e2[o2] === ``;
    throw Error(`wtf?`);
  }
  braceExpand() {
    return q(this.pattern, this.options);
  }
  #E() {
    let { pattern: e2 } = this;
    if (this.options.nobrace) return this.braceExpand();
    let t2 = 57344;
    for (; e2.includes(String.fromCharCode(t2)); ) if (++t2 > 63743) return this.braceExpand();
    let n2 = String.fromCharCode(t2), r2 = false, i2 = e2.replace(ii, (e3, t3, i3) => {
      let a3 = Number(t3), o2 = Number(i3);
      return !Number.isSafeInteger(a3) || !Number.isSafeInteger(o2) || Math.abs(a3 - o2) + 1 < 100 ? e3 : (r2 = true, `${n2}${t3}..${i3}${n2}`);
    });
    if (!r2) return this.braceExpand();
    let a2 = q(i2, this.options);
    for (let e3 of a2) for (let t3 of e3.split(`/`)) {
      let e4 = t3.indexOf(`[`);
      if (e4 !== -1 && e4 < t3.lastIndexOf(n2) || !this.options.noext && ai(t3, n2)) return this.braceExpand();
    }
    return this.#l = n2, a2;
  }
  parse(e2) {
    N(e2);
    let t2 = this.options;
    if (e2 === `**`) return G;
    if (e2 === ``) return ``;
    let { nocase: n2, nocaseMagicOnly: r2, noext: i2 = false, dot: a2, normalize: o2 } = t2, s2 = this.#l, c2 = s2 && e2.includes(s2) ? void 0 : li(e2, i2);
    if (c2 !== void 0 && (!n2 || r2 || e2.toUpperCase() === e2.toLowerCase())) return this.#d(c2);
    if (this.#c) return la;
    let l2 = this.#s.get(e2);
    return l2 || (i2 || di(e2), l2 = new nr(e2, { nocase: n2, noext: i2, dot: a2, normalize: o2, ...s2 && { rangeMark: s2 } }), this.#s.set(e2, l2)), l2;
  }
  #D(e2) {
    return this.preserveMultipleSlashes ? e2.split(`/`) : this.isWindows && /^\/\/[^/]+/.test(e2) ? [``, ...e2.split(/\/+/)] : e2.split(/\/+/);
  }
  match(e2, t2 = this.partial) {
    if (this.comment) return false;
    if (this.empty) return e2 === ``;
    if (e2 === `/` && t2) return true;
    let n2 = this.options, r2 = this.#_(e2);
    if (!r2) {
      if (!t2 && !this.#r && (this.#e || this.#t) && na !== e2) {
        na = e2;
        let t3 = this.#m(e2);
        if (t3 === `no`) return !n2.flipNegate && this.negate;
        if (t3 === `yes`) return n2.flipNegate ? true : !this.negate;
      }
      r2 = this.#v(e2);
    }
    let i2 = r2.parts, a2 = this.#n ? r2.resolved ??= this.#b(i2) : i2, o2 = this.set, s2 = i2[i2.length - 1];
    if (!s2) for (let e3 = i2.length - 2; !s2 && e3 >= 0; e3--) s2 = i2[e3];
    for (let e3 = 0; e3 < o2.length; e3++) {
      let r3 = o2[e3], c2 = t2 ? void 0 : this.#a[e3];
      if (c2 === `base` ? J(r3[0], s2) : c2 ? this.#h(a2, r3, c2) : n2.matchBase && r3.length === 1 ? this.#x([s2], [s2], r3, t2) : this.#x(i2, a2, r3, t2)) return n2.flipNegate ? true : !this.negate;
    }
    return !n2.flipNegate && this.negate;
  }
  static defaults(e2) {
    return R.defaults(e2).Minimatch;
  }
};
R.Minimatch = $, R.escape = rr, R.unescape = P;

// src/classify.ts
var DEFAULT_TEST_GLOBS = [
  "**/src/test/**",
  "**/src/*Test/**",
  "**/tests/**",
  "**/test/**",
  "**/__tests__/**",
  "**/test_*.py",
  "**/*_test.py",
  "**/conftest.py",
  "**/*Test.java",
  "**/*Tests.java",
  "**/*IT.java",
  "**/*Test.kt",
  "**/*Tests.kt"
];
function parseList(input) {
  if (!input) return [];
  return input.split(/[\n,]/).map((s2) => s2.trim()).filter((s2) => s2.length > 0 && !s2.startsWith("#"));
}
function isTestFile(path, globs) {
  return globs.some((g2) => R(path, g2, { dot: true, matchBase: !g2.includes("/") }));
}
function splitFiles(files, globs) {
  const tests = [];
  const sources = [];
  for (const f2 of files) {
    if (f2.status !== "removed" && isTestFile(f2.path, globs)) tests.push(f2);
    else sources.push(f2);
  }
  return { tests, sources };
}

// src/exec.ts
import { spawn } from "node:child_process";
var MAX_KEEP = 2e5;
function runShell(command, opts) {
  const started = Date.now();
  return new Promise((resolve2) => {
    const child = spawn("bash", ["-c", command], { cwd: opts.cwd, env: process.env });
    let output = "";
    const keep = (buf) => {
      const s2 = buf.toString("utf8");
      opts.onOutput?.(s2);
      output += s2;
      if (output.length > MAX_KEEP) output = output.slice(-MAX_KEEP);
    };
    child.stdout.on("data", keep);
    child.stderr.on("data", keep);
    let timedOut = false;
    const timer = opts.timeoutMs ? setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, opts.timeoutMs) : void 0;
    child.on("error", (err) => {
      if (timer) clearTimeout(timer);
      resolve2({ exitCode: 127, output: output + String(err), durationMs: Date.now() - started });
    });
    child.on("close", (code) => {
      if (timer) clearTimeout(timer);
      if (timedOut) output += `
[receipts] command timed out after ${opts.timeoutMs} ms`;
      resolve2({ exitCode: timedOut ? 124 : code ?? 1, output, durationMs: Date.now() - started });
    });
  });
}
function runChecked(cmd, args, cwd) {
  return new Promise((resolve2, reject) => {
    const child = spawn(cmd, args, { cwd, env: process.env });
    let out = "";
    let err = "";
    child.stdout.on("data", (b2) => out += b2.toString("utf8"));
    child.stderr.on("data", (b2) => err += b2.toString("utf8"));
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve2(out);
      else reject(new Error(`${cmd} ${args.join(" ")} failed (exit ${code}): ${err.trim() || out.trim()}`));
    });
  });
}
function tail(text, lines = 40) {
  const all = text.trimEnd().split("\n");
  return all.slice(-lines).join("\n");
}

// src/git.ts
var STATUS = { A: "added", M: "modified", D: "removed", R: "renamed", C: "copied", T: "changed" };
var Git = class {
  constructor(root) {
    this.root = root;
  }
  root;
  run(...args) {
    return runChecked("git", args, this.root);
  }
  async hasCommit(sha) {
    try {
      await this.run("cat-file", "-e", `${sha}^{commit}`);
      return true;
    } catch {
      return false;
    }
  }
  /** Makes sure a commit is present locally, fetching it from origin if the checkout was shallow. */
  async ensureCommit(sha) {
    if (await this.hasCommit(sha)) return;
    await this.run("fetch", "--no-tags", "--depth=1", "origin", sha);
    if (!await this.hasCommit(sha)) throw new Error(`commit ${sha} is not available, even after fetching it`);
  }
  async head() {
    return (await this.run("rev-parse", "HEAD")).trim();
  }
  async checkout(sha) {
    await this.run("checkout", "--force", "--quiet", "--detach", sha);
  }
  /** Copies files from another commit into the working tree. */
  async restoreFiles(fromSha, paths) {
    for (let i2 = 0; i2 < paths.length; i2 += 100) {
      await this.run("checkout", fromSha, "--", ...paths.slice(i2, i2 + 100));
    }
  }
  /** File contents at a commit, or undefined when the file doesn't exist there. */
  async show(sha, path) {
    try {
      return await this.run("show", `${sha}:${path}`);
    } catch {
      return void 0;
    }
  }
  async isDirty() {
    return (await this.run("status", "--porcelain", "--untracked-files=no")).trim().length > 0;
  }
  async repoRoot() {
    return (await this.run("rev-parse", "--show-toplevel")).trim();
  }
  /** Files changed between the merge base of base and head, and head (what a PR shows). */
  async diffFiles(base, head) {
    const out = await this.run("diff", "--name-status", "-M", "-z", `${base}...${head}`);
    const parts = out.split("\0").filter((p2) => p2.length > 0);
    const files = [];
    for (let i2 = 0; i2 < parts.length; ) {
      const code = parts[i2++];
      const status = STATUS[code[0]] ?? "modified";
      if (status === "renamed" || status === "copied") {
        const previousPath = parts[i2++];
        files.push({ path: parts[i2++], status, previousPath });
      } else {
        files.push({ path: parts[i2++], status });
      }
    }
    return files;
  }
};

// src/presets.ts
import { existsSync } from "node:fs";
import { basename, extname, join } from "node:path";
var JVM_EXT = /* @__PURE__ */ new Set([".java", ".kt", ".groovy", ".scala"]);
function shellQuote(arg) {
  if (/^[A-Za-z0-9_\-./=:,@+]+$/.test(arg)) return arg;
  return `'${arg.replace(/'/g, `'\\''`)}'`;
}
function jvmTestClasses(files) {
  const names = files.filter((f2) => JVM_EXT.has(extname(f2))).map((f2) => basename(f2, extname(f2)));
  return [...new Set(names)];
}
function pytestModules(files) {
  return files.filter((f2) => {
    if (extname(f2) !== ".py") return false;
    const b2 = basename(f2);
    return b2.startsWith("test_") || b2.endsWith("_test.py");
  });
}
function fill(template, tests, report) {
  return template.replaceAll("{tests}", tests).replaceAll("{report}", shellQuote(report));
}
function planRun(input) {
  const extraGlobs = input.reportGlobs ?? [];
  switch (input.preset) {
    case "maven": {
      const classes = jvmTestClasses(input.testFiles);
      const mvn = existsSync(join(input.workDir, "mvnw")) ? "./mvnw" : "mvn";
      const template = input.testCommand ?? `${mvn} -B -q -Dtest={tests} -Dsurefire.failIfNoSpecifiedTests=false -DfailIfNoTests=false test`;
      return {
        command: fill(template, shellQuote(classes.join(",")), input.reportFile),
        reportGlobs: ["**/target/surefire-reports/TEST-*.xml", ...extraGlobs],
        runnable: input.testFiles.filter((f2) => JVM_EXT.has(extname(f2)))
      };
    }
    case "gradle": {
      const classes = jvmTestClasses(input.testFiles);
      const gradle = existsSync(join(input.workDir, "gradlew")) ? "./gradlew" : "gradle";
      const template = input.testCommand ?? `${gradle} test --continue {tests}`;
      const filters = classes.map((c2) => `--tests ${shellQuote(c2)}`).join(" ");
      return {
        command: fill(template, filters, input.reportFile),
        reportGlobs: ["**/build/test-results/**/*.xml", ...extraGlobs],
        runnable: input.testFiles.filter((f2) => JVM_EXT.has(extname(f2)))
      };
    }
    case "pytest": {
      const modules = pytestModules(input.testFiles);
      const template = input.testCommand ?? "python -m pytest -p no:cacheprovider -q {tests} --junitxml={report}";
      return {
        command: fill(template, modules.map(shellQuote).join(" "), input.reportFile),
        reportGlobs: extraGlobs,
        runnable: modules
      };
    }
    case "custom": {
      if (!input.testCommand) throw new Error('preset "custom" needs a test-command input');
      return {
        command: fill(input.testCommand, input.testFiles.map(shellQuote).join(" "), input.reportFile),
        reportGlobs: extraGlobs,
        runnable: input.testFiles
      };
    }
    default:
      throw new Error(`unknown preset "${String(input.preset)}" (use maven, gradle, pytest or custom)`);
  }
}
function isPresetName(s2) {
  return s2 === "maven" || s2 === "gradle" || s2 === "pytest" || s2 === "custom";
}

// src/receipts.ts
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename as basename2, extname as extname2, isAbsolute, join as join3, relative as relative2, resolve, sep as sep2 } from "node:path";

// node_modules/fast-xml-parser/src/util.js
var nameStartChar = ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD";
var nameChar = nameStartChar + "\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040";
var nameRegexp = "[" + nameStartChar + "][" + nameChar + "]*";
var regexName = new RegExp("^" + nameRegexp + "$");
function getAllMatches(string, regex) {
  const matches = [];
  let match = regex.exec(string);
  while (match) {
    const allmatches = [];
    allmatches.startIndex = regex.lastIndex - match[0].length;
    const len = match.length;
    for (let index = 0; index < len; index++) {
      allmatches.push(match[index]);
    }
    matches.push(allmatches);
    match = regex.exec(string);
  }
  return matches;
}
var isName = function(string) {
  const match = regexName.exec(string);
  return !(match === null || typeof match === "undefined");
};
function isExist(v2) {
  return typeof v2 !== "undefined";
}
var DANGEROUS_PROPERTY_NAMES = [
  // '__proto__',
  // 'constructor',
  // 'prototype',
  "hasOwnProperty",
  "toString",
  "valueOf",
  "__defineGetter__",
  "__defineSetter__",
  "__lookupGetter__",
  "__lookupSetter__"
];
var criticalProperties = ["__proto__", "constructor", "prototype"];

// node_modules/fast-xml-parser/src/validator.js
var defaultOptions = {
  allowBooleanAttributes: false,
  //A tag can have attributes without any value
  unpairedTags: []
};
function validate(xmlData, options) {
  options = Object.assign({}, defaultOptions, options);
  const tags = [];
  let tagFound = false;
  let reachedRoot = false;
  if (xmlData[0] === "\uFEFF") {
    xmlData = xmlData.substr(1);
  }
  for (let i2 = 0; i2 < xmlData.length; i2++) {
    if (xmlData[i2] === "<" && xmlData[i2 + 1] === "?") {
      i2 += 2;
      i2 = readPI(xmlData, i2);
      if (i2.err) return i2;
    } else if (xmlData[i2] === "<") {
      let tagStartPos = i2;
      i2++;
      if (xmlData[i2] === "!") {
        i2 = readCommentAndCDATA(xmlData, i2);
        continue;
      } else {
        let closingTag = false;
        if (xmlData[i2] === "/") {
          closingTag = true;
          i2++;
        }
        let tagName = "";
        for (; i2 < xmlData.length && xmlData[i2] !== ">" && xmlData[i2] !== " " && xmlData[i2] !== "	" && xmlData[i2] !== "\n" && xmlData[i2] !== "\r"; i2++) {
          tagName += xmlData[i2];
        }
        tagName = tagName.trim();
        if (tagName[tagName.length - 1] === "/") {
          tagName = tagName.substring(0, tagName.length - 1);
          i2--;
        }
        if (!validateTagName(tagName)) {
          let msg;
          if (tagName.trim().length === 0) {
            msg = "Invalid space after '<'.";
          } else {
            msg = "Tag '" + tagName + "' is an invalid name.";
          }
          return getErrorObject("InvalidTag", msg, getLineNumberForPosition(xmlData, i2));
        }
        const result = readAttributeStr(xmlData, i2);
        if (result === false) {
          return getErrorObject("InvalidAttr", "Attributes for '" + tagName + "' have open quote.", getLineNumberForPosition(xmlData, i2));
        }
        let attrStr = result.value;
        i2 = result.index;
        if (attrStr[attrStr.length - 1] === "/") {
          const attrStrStart = i2 - attrStr.length;
          attrStr = attrStr.substring(0, attrStr.length - 1);
          const isValid = validateAttributeString(attrStr, options);
          if (isValid === true) {
            tagFound = true;
          } else {
            return getErrorObject(isValid.err.code, isValid.err.msg, getLineNumberForPosition(xmlData, attrStrStart + isValid.err.line));
          }
        } else if (closingTag) {
          if (!result.tagClosed) {
            return getErrorObject("InvalidTag", "Closing tag '" + tagName + "' doesn't have proper closing.", getLineNumberForPosition(xmlData, i2));
          } else if (attrStr.trim().length > 0) {
            return getErrorObject("InvalidTag", "Closing tag '" + tagName + "' can't have attributes or invalid starting.", getLineNumberForPosition(xmlData, tagStartPos));
          } else if (tags.length === 0) {
            return getErrorObject("InvalidTag", "Closing tag '" + tagName + "' has not been opened.", getLineNumberForPosition(xmlData, tagStartPos));
          } else {
            const otg = tags.pop();
            if (tagName !== otg.tagName) {
              let openPos = getLineNumberForPosition(xmlData, otg.tagStartPos);
              return getErrorObject(
                "InvalidTag",
                "Expected closing tag '" + otg.tagName + "' (opened in line " + openPos.line + ", col " + openPos.col + ") instead of closing tag '" + tagName + "'.",
                getLineNumberForPosition(xmlData, tagStartPos)
              );
            }
            if (tags.length == 0) {
              reachedRoot = true;
            }
          }
        } else {
          const isValid = validateAttributeString(attrStr, options);
          if (isValid !== true) {
            return getErrorObject(isValid.err.code, isValid.err.msg, getLineNumberForPosition(xmlData, i2 - attrStr.length + isValid.err.line));
          }
          if (reachedRoot === true) {
            return getErrorObject("InvalidXml", "Multiple possible root nodes found.", getLineNumberForPosition(xmlData, i2));
          } else if (options.unpairedTags.indexOf(tagName) !== -1) {
          } else {
            tags.push({ tagName, tagStartPos });
          }
          tagFound = true;
        }
        for (i2++; i2 < xmlData.length; i2++) {
          if (xmlData[i2] === "<") {
            if (xmlData[i2 + 1] === "!") {
              i2++;
              i2 = readCommentAndCDATA(xmlData, i2);
              continue;
            } else if (xmlData[i2 + 1] === "?") {
              i2 = readPI(xmlData, ++i2);
              if (i2.err) return i2;
            } else {
              break;
            }
          } else if (xmlData[i2] === "&") {
            const afterAmp = validateAmpersand(xmlData, i2);
            if (afterAmp == -1)
              return getErrorObject("InvalidChar", "char '&' is not expected.", getLineNumberForPosition(xmlData, i2));
            i2 = afterAmp;
          } else {
            if (reachedRoot === true && !isWhiteSpace(xmlData[i2])) {
              return getErrorObject("InvalidXml", "Extra text at the end", getLineNumberForPosition(xmlData, i2));
            }
          }
        }
        if (xmlData[i2] === "<") {
          i2--;
        }
      }
    } else {
      if (isWhiteSpace(xmlData[i2])) {
        continue;
      }
      return getErrorObject("InvalidChar", "char '" + xmlData[i2] + "' is not expected.", getLineNumberForPosition(xmlData, i2));
    }
  }
  if (!tagFound) {
    return getErrorObject("InvalidXml", "Start tag expected.", 1);
  } else if (tags.length == 1) {
    return getErrorObject("InvalidTag", "Unclosed tag '" + tags[0].tagName + "'.", getLineNumberForPosition(xmlData, tags[0].tagStartPos));
  } else if (tags.length > 0) {
    return getErrorObject("InvalidXml", "Invalid '" + JSON.stringify(tags.map((t2) => t2.tagName), null, 4).replace(/\r?\n/g, "") + "' found.", { line: 1, col: 1 });
  }
  return true;
}
function isWhiteSpace(char) {
  return char === " " || char === "	" || char === "\n" || char === "\r";
}
function readPI(xmlData, i2) {
  const start = i2;
  for (; i2 < xmlData.length; i2++) {
    if (xmlData[i2] == "?" || xmlData[i2] == " ") {
      const tagname = xmlData.substr(start, i2 - start);
      if (i2 > 5 && tagname === "xml") {
        return getErrorObject("InvalidXml", "XML declaration allowed only at the start of the document.", getLineNumberForPosition(xmlData, i2));
      } else if (xmlData[i2] == "?" && xmlData[i2 + 1] == ">") {
        i2++;
        break;
      } else {
        continue;
      }
    }
  }
  return i2;
}
function readCommentAndCDATA(xmlData, i2) {
  if (xmlData.length > i2 + 5 && xmlData[i2 + 1] === "-" && xmlData[i2 + 2] === "-") {
    for (i2 += 3; i2 < xmlData.length; i2++) {
      if (xmlData[i2] === "-" && xmlData[i2 + 1] === "-" && xmlData[i2 + 2] === ">") {
        i2 += 2;
        break;
      }
    }
  } else if (xmlData.length > i2 + 8 && xmlData[i2 + 1] === "D" && xmlData[i2 + 2] === "O" && xmlData[i2 + 3] === "C" && xmlData[i2 + 4] === "T" && xmlData[i2 + 5] === "Y" && xmlData[i2 + 6] === "P" && xmlData[i2 + 7] === "E") {
    let angleBracketsCount = 1;
    for (i2 += 8; i2 < xmlData.length; i2++) {
      if (xmlData[i2] === "<") {
        angleBracketsCount++;
      } else if (xmlData[i2] === ">") {
        angleBracketsCount--;
        if (angleBracketsCount === 0) {
          break;
        }
      }
    }
  } else if (xmlData.length > i2 + 9 && xmlData[i2 + 1] === "[" && xmlData[i2 + 2] === "C" && xmlData[i2 + 3] === "D" && xmlData[i2 + 4] === "A" && xmlData[i2 + 5] === "T" && xmlData[i2 + 6] === "A" && xmlData[i2 + 7] === "[") {
    for (i2 += 8; i2 < xmlData.length; i2++) {
      if (xmlData[i2] === "]" && xmlData[i2 + 1] === "]" && xmlData[i2 + 2] === ">") {
        i2 += 2;
        break;
      }
    }
  }
  return i2;
}
var doubleQuote = '"';
var singleQuote = "'";
function readAttributeStr(xmlData, i2) {
  let attrStr = "";
  let startChar = "";
  let tagClosed = false;
  for (; i2 < xmlData.length; i2++) {
    if (xmlData[i2] === doubleQuote || xmlData[i2] === singleQuote) {
      if (startChar === "") {
        startChar = xmlData[i2];
      } else if (startChar !== xmlData[i2]) {
      } else {
        startChar = "";
      }
    } else if (xmlData[i2] === ">") {
      if (startChar === "") {
        tagClosed = true;
        break;
      }
    }
    attrStr += xmlData[i2];
  }
  if (startChar !== "") {
    return false;
  }
  return {
    value: attrStr,
    index: i2,
    tagClosed
  };
}
function scanAttributeTokens(attrStr) {
  const tokens = [];
  const len = attrStr.length;
  let i2 = 0;
  while (i2 < len) {
    const tokenStart = i2;
    while (i2 < len && isWhiteSpace(attrStr[i2])) i2++;
    if (i2 >= len) break;
    if (attrStr[i2] === "=") {
      i2++;
      continue;
    }
    const leadingWs = attrStr.slice(tokenStart, i2);
    const nameStart = i2;
    while (i2 < len && !isWhiteSpace(attrStr[i2]) && attrStr[i2] !== "=") i2++;
    const name = attrStr.slice(nameStart, i2);
    let equalsGroup;
    let j2 = i2;
    while (j2 < len && isWhiteSpace(attrStr[j2])) j2++;
    if (j2 < len && attrStr[j2] === "=") {
      equalsGroup = attrStr.slice(i2, j2 + 1);
      i2 = j2 + 1;
    }
    let quoteChar;
    let value;
    let k2 = i2;
    while (k2 < len && isWhiteSpace(attrStr[k2])) k2++;
    if (k2 < len && (attrStr[k2] === '"' || attrStr[k2] === "'")) {
      const valueStart = k2 + 1;
      const closeIdx = attrStr.indexOf(attrStr[k2], valueStart);
      if (closeIdx !== -1) {
        quoteChar = attrStr[k2];
        value = attrStr.slice(valueStart, closeIdx);
        i2 = closeIdx + 1;
      }
    }
    const token = { startIndex: tokenStart };
    token[1] = leadingWs;
    token[2] = name;
    token[3] = equalsGroup;
    token[4] = quoteChar !== void 0 ? true : void 0;
    token[5] = quoteChar;
    token[6] = value;
    tokens.push(token);
  }
  return tokens;
}
function validateAttributeString(attrStr, options) {
  const matches = scanAttributeTokens(attrStr);
  const attrNames = {};
  for (let i2 = 0; i2 < matches.length; i2++) {
    if (matches[i2][1].length === 0) {
      return getErrorObject("InvalidAttr", "Attribute '" + matches[i2][2] + "' has no space in starting.", getPositionFromMatch(matches[i2]));
    } else if (matches[i2][3] !== void 0 && matches[i2][4] === void 0) {
      return getErrorObject("InvalidAttr", "Attribute '" + matches[i2][2] + "' is without value.", getPositionFromMatch(matches[i2]));
    } else if (matches[i2][3] === void 0 && !options.allowBooleanAttributes) {
      return getErrorObject("InvalidAttr", "boolean attribute '" + matches[i2][2] + "' is not allowed.", getPositionFromMatch(matches[i2]));
    }
    const attrName = matches[i2][2];
    if (!validateAttrName(attrName)) {
      return getErrorObject("InvalidAttr", "Attribute '" + attrName + "' is an invalid name.", getPositionFromMatch(matches[i2]));
    }
    if (!Object.prototype.hasOwnProperty.call(attrNames, attrName)) {
      attrNames[attrName] = 1;
    } else {
      return getErrorObject("InvalidAttr", "Attribute '" + attrName + "' is repeated.", getPositionFromMatch(matches[i2]));
    }
  }
  return true;
}
function validateNumberAmpersand(xmlData, i2) {
  let re2 = /\d/;
  if (xmlData[i2] === "x") {
    i2++;
    re2 = /[\da-fA-F]/;
  }
  for (; i2 < xmlData.length; i2++) {
    if (xmlData[i2] === ";")
      return i2;
    if (!xmlData[i2].match(re2))
      break;
  }
  return -1;
}
function validateAmpersand(xmlData, i2) {
  i2++;
  if (xmlData[i2] === ";")
    return -1;
  if (xmlData[i2] === "#") {
    i2++;
    return validateNumberAmpersand(xmlData, i2);
  }
  let count = 0;
  for (; i2 < xmlData.length; i2++, count++) {
    if (xmlData[i2].match(/\w/) && count < 20)
      continue;
    if (xmlData[i2] === ";")
      break;
    return -1;
  }
  return i2;
}
function getErrorObject(code, message, lineNumber) {
  return {
    err: {
      code,
      msg: message,
      line: lineNumber.line || lineNumber,
      col: lineNumber.col
    }
  };
}
function validateAttrName(attrName) {
  return isName(attrName);
}
function validateTagName(tagname) {
  return isName(tagname);
}
function getLineNumberForPosition(xmlData, index) {
  const lines = xmlData.substring(0, index).split(/\r?\n/);
  return {
    line: lines.length,
    // column number is last line's length + 1, because column numbering starts at 1:
    col: lines[lines.length - 1].length + 1
  };
}
function getPositionFromMatch(match) {
  return match.startIndex + match[1].length;
}

// node_modules/@nodable/entities/src/entities.js
var CURRENCY = {
  cent: "\xA2",
  pound: "\xA3",
  curren: "\xA4",
  yen: "\xA5",
  euro: "\u20AC",
  dollar: "$",
  fnof: "\u0192",
  inr: "\u20B9",
  af: "\u060B",
  birr: "\u1265\u122D",
  peso: "\u20B1",
  rub: "\u20BD",
  won: "\u20A9",
  yuan: "\xA5",
  cedil: "\xB8"
};
var XML = {
  amp: "&",
  apos: "'",
  gt: ">",
  lt: "<",
  quot: '"'
};
var COMMON_HTML = {
  nbsp: "\xA0",
  copy: "\xA9",
  reg: "\xAE",
  trade: "\u2122",
  mdash: "\u2014",
  ndash: "\u2013",
  hellip: "\u2026",
  laquo: "\xAB",
  raquo: "\xBB",
  lsquo: "\u2018",
  rsquo: "\u2019",
  ldquo: "\u201C",
  rdquo: "\u201D",
  bull: "\u2022",
  para: "\xB6",
  sect: "\xA7",
  deg: "\xB0",
  frac12: "\xBD",
  frac14: "\xBC",
  frac34: "\xBE"
};

// node_modules/@nodable/entities/src/EntityDecoder.js
var ENTITY_ACTION = Object.freeze({
  /** Resolve and expand the entity normally. */
  ALLOW: "allow",
  /** Silently skip this entity — it will not be registered. */
  BLOCK: "block",
  /** Throw an error, aborting entity registration entirely. */
  THROW: "throw"
});
var SPECIAL_CHARS = new Set("!?\\\\/[]$%{}^&*()<>|+");
function validateEntityName(name) {
  if (name[0] === "#") {
    throw new Error(`[EntityReplacer] Invalid character '#' in entity name: "${name}"`);
  }
  for (const ch of name) {
    if (SPECIAL_CHARS.has(ch)) {
      throw new Error(`[EntityReplacer] Invalid character '${ch}' in entity name: "${name}"`);
    }
  }
  return name;
}
function mergeEntityMaps(...maps) {
  const out = /* @__PURE__ */ Object.create(null);
  for (const map of maps) {
    if (!map) continue;
    for (const key of Object.keys(map)) {
      const raw = map[key];
      if (typeof raw === "string") {
        out[key] = raw;
      } else if (raw && typeof raw === "object" && raw.val !== void 0) {
        const val = raw.val;
        if (typeof val === "string") {
          out[key] = val;
        }
      }
    }
  }
  return out;
}
var LIMIT_TIER_EXTERNAL = "external";
var LIMIT_TIER_BASE = "base";
var LIMIT_TIER_ALL = "all";
function parseLimitTiers(raw) {
  if (!raw || raw === LIMIT_TIER_EXTERNAL) return /* @__PURE__ */ new Set([LIMIT_TIER_EXTERNAL]);
  if (raw === LIMIT_TIER_ALL) return /* @__PURE__ */ new Set([LIMIT_TIER_ALL]);
  if (raw === LIMIT_TIER_BASE) return /* @__PURE__ */ new Set([LIMIT_TIER_BASE]);
  if (Array.isArray(raw)) return new Set(raw);
  return /* @__PURE__ */ new Set([LIMIT_TIER_EXTERNAL]);
}
var NCR_LEVEL = Object.freeze({ allow: 0, leave: 1, remove: 2, throw: 3 });
var XML10_ALLOWED_C0 = /* @__PURE__ */ new Set([9, 10, 13]);
function parseNCRConfig(ncr) {
  if (!ncr) {
    return { xmlVersion: 1, onLevel: NCR_LEVEL.allow, nullLevel: NCR_LEVEL.remove };
  }
  const xmlVersion = ncr.xmlVersion === 1.1 ? 1.1 : 1;
  const onLevel = NCR_LEVEL[ncr.onNCR] ?? NCR_LEVEL.allow;
  const nullLevel = NCR_LEVEL[ncr.nullNCR] ?? NCR_LEVEL.remove;
  const clampedNull = Math.max(nullLevel, NCR_LEVEL.remove);
  return { xmlVersion, onLevel, nullLevel: clampedNull };
}
var EntityDecoder = class {
  /**
   * @param {object} [options]
   * @param {object|null}  [options.namedEntities]        — extra named entities merged into base map
   * @param {object}  [options.limit]                 — security limits
   * @param {number}       [options.limit.maxTotalExpansions=0]  — 0 = unlimited
   * @param {number}       [options.limit.maxExpandedLength=0]   — 0 = unlimited
   * @param {'external'|'base'|'all'|string[]} [options.limit.applyLimitsTo='external']
   *   Which entity tiers count against the security limits:
   *   - 'external' (default) — only input/runtime + persistent external entities
   *   - 'base'               — only DEFAULT_XML_ENTITIES + namedEntities
   *   - 'all'                — every entity regardless of tier
   *   - string[]             — explicit combination, e.g. ['external', 'base']
   * @param {((resolved: string, original: string) => string)|null} [options.postCheck=null]
   * @param {string[]} [options.remove=[]] — entity names (e.g. ['nbsp', '#13']) to delete (replace with empty string)
   * @param {string[]} [options.leave=[]]  — entity names to keep as literal (unchanged in output)
   * @param {object}   [options.ncr]       — Numeric Character Reference controls
   * @param {1.0|1.1}  [options.ncr.xmlVersion=1.0]
   *   XML version governing which codepoint ranges are restricted:
   *   - 1.0 — C0 controls U+0001–U+001F (except U+0009/000A/000D) are prohibited
   *   - 1.1 — C0 controls are allowed when written as NCRs; C1 (U+007F–U+009F) decoded as-is
   * @param {'allow'|'leave'|'remove'|'throw'} [options.ncr.onNCR='allow']
   *   Base action for numeric references. Severity order: allow < leave < remove < throw.
   *   For codepoint ranges that carry a minimum level (surrogates → remove, XML 1.0 C0 → remove),
   *   the effective action is max(onNCR, rangeMinimum).
   * @param {'remove'|'throw'} [options.ncr.nullNCR='remove']
   *   Action for U+0000 (null). 'allow' and 'leave' are clamped to 'remove' since null is never safe.
   * @param {((name: string, value: string) => 'allow'|'block'|'throw')|null} [options.onExternalEntity=null]
   *   Hook called when an external entity is registered via `setExternalEntities()` or
   *   `addExternalEntity()`. Return `ENTITY_ACTION.ALLOW` to accept the entity,
   *   `ENTITY_ACTION.BLOCK` to silently skip it, or `ENTITY_ACTION.THROW` to abort with an error.
   * @param {((name: string, value: string) => 'allow'|'block'|'throw')|null} [options.onInputEntity=null]
   *   Hook called when an input entity is registered via `addInputEntities()`. Return
   *   `ENTITY_ACTION.ALLOW` to accept, `ENTITY_ACTION.BLOCK` to silently skip, or
   *   `ENTITY_ACTION.THROW` to abort with an error.
   */
  constructor(options = {}) {
    this._limit = options.limit || {};
    this._maxTotalExpansions = this._limit.maxTotalExpansions || 0;
    this._maxExpandedLength = this._limit.maxExpandedLength || 0;
    this._postCheck = typeof options.postCheck === "function" ? options.postCheck : (r2) => r2;
    this._limitTiers = parseLimitTiers(this._limit.applyLimitsTo ?? LIMIT_TIER_EXTERNAL);
    this._numericAllowed = options.numericAllowed ?? true;
    this._baseMap = mergeEntityMaps(XML, options.namedEntities || null);
    this._externalMap = /* @__PURE__ */ Object.create(null);
    this._inputMap = /* @__PURE__ */ Object.create(null);
    this._totalExpansions = 0;
    this._expandedLength = 0;
    this._removeSet = new Set(options.remove && Array.isArray(options.remove) ? options.remove : []);
    this._leaveSet = new Set(options.leave && Array.isArray(options.leave) ? options.leave : []);
    const ncrCfg = parseNCRConfig(options.ncr);
    this._ncrXmlVersion = ncrCfg.xmlVersion;
    this._ncrOnLevel = ncrCfg.onLevel;
    this._ncrNullLevel = ncrCfg.nullLevel;
    this._onExternalEntity = typeof options.onExternalEntity === "function" ? options.onExternalEntity : null;
    this._onInputEntity = typeof options.onInputEntity === "function" ? options.onInputEntity : null;
  }
  // -------------------------------------------------------------------------
  // Private: registration hook dispatch
  // -------------------------------------------------------------------------
  /**
   * Invoke a registration hook for a single entity name/value pair.
   * Returns true when the entity should be accepted, false when it should be
   * silently skipped (BLOCK), and throws when the hook returns THROW.
   *
   * @param {((name: string, value: string) => 'allow'|'block'|'throw')|null} hook
   * @param {string} name
   * @param {string} value
   * @param {string} context  — used in error messages ('external' | 'input')
   * @returns {boolean}  true = accept, false = skip
   */
  _applyRegistrationHook(hook, name, value, context) {
    if (!hook) return true;
    const action = hook(name, value);
    if (action === ENTITY_ACTION.BLOCK) return false;
    if (action === ENTITY_ACTION.THROW) {
      throw new Error(
        `[EntityDecoder] Registration of ${context} entity "&${name};" was rejected by hook`
      );
    }
    return true;
  }
  // -------------------------------------------------------------------------
  // Persistent external entity registration
  // -------------------------------------------------------------------------
  /**
   * Replace the full set of persistent external entities.
   * All keys are validated — throws on invalid characters.
   * If `onExternalEntity` is set, it is called once per entry; entries that
   * return `ENTITY_ACTION.BLOCK` are silently omitted, `ENTITY_ACTION.THROW`
   * aborts the whole call.
   * @param {Record<string, string | { regex?: RegExp, val: string }>} map
   */
  setExternalEntities(map) {
    if (map) {
      for (const key of Object.keys(map)) {
        validateEntityName(key);
      }
    }
    if (!this._onExternalEntity) {
      this._externalMap = mergeEntityMaps(map);
      return;
    }
    const flat = mergeEntityMaps(map);
    const filtered = /* @__PURE__ */ Object.create(null);
    for (const [name, value] of Object.entries(flat)) {
      if (this._applyRegistrationHook(this._onExternalEntity, name, value, "external")) {
        filtered[name] = value;
      }
    }
    this._externalMap = filtered;
  }
  /**
   * Add a single persistent external entity.
   * If `onExternalEntity` is set it is called before the entity is stored;
   * `ENTITY_ACTION.BLOCK` silently skips storage, `ENTITY_ACTION.THROW` raises.
   * @param {string} key
   * @param {string} value
   */
  addExternalEntity(key, value) {
    validateEntityName(key);
    if (typeof value === "string" && value.indexOf("&") === -1) {
      if (this._applyRegistrationHook(this._onExternalEntity, key, value, "external")) {
        this._externalMap[key] = value;
      }
    }
  }
  // -------------------------------------------------------------------------
  // Input / runtime entity registration (per document)
  // -------------------------------------------------------------------------
  /**
   * Inject DOCTYPE entities for the current document.
   * Also resets per-document expansion counters.
   * If `onInputEntity` is set it is called once per entry; entries returning
   * `ENTITY_ACTION.BLOCK` are silently omitted, `ENTITY_ACTION.THROW` aborts.
   * @param {Record<string, string | { regx?: RegExp, regex?: RegExp, val: string }>} map
   */
  addInputEntities(map) {
    this._totalExpansions = 0;
    this._expandedLength = 0;
    if (!this._onInputEntity) {
      this._inputMap = mergeEntityMaps(map);
      return;
    }
    const flat = mergeEntityMaps(map);
    const filtered = /* @__PURE__ */ Object.create(null);
    for (const [name, value] of Object.entries(flat)) {
      if (this._applyRegistrationHook(this._onInputEntity, name, value, "input")) {
        filtered[name] = value;
      }
    }
    this._inputMap = filtered;
  }
  // -------------------------------------------------------------------------
  // Per-document reset
  // -------------------------------------------------------------------------
  /**
   * Wipe input/runtime entities and reset counters.
   * Call this before processing each new document.
   * @returns {this}
   */
  reset() {
    this._inputMap = /* @__PURE__ */ Object.create(null);
    this._totalExpansions = 0;
    this._expandedLength = 0;
    return this;
  }
  // -------------------------------------------------------------------------
  // XML version (can be set after construction, e.g. once parser reads <?xml?>)
  // -------------------------------------------------------------------------
  /**
   * Update the XML version used for NCR classification.
   * Call this as soon as the document's `<?xml version="...">` declaration is parsed.
   * @param {1.0|1.1|number} version
   */
  setXmlVersion(version) {
    this._ncrXmlVersion = version === 1.1 ? 1.1 : 1;
  }
  // -------------------------------------------------------------------------
  // Primary API
  // -------------------------------------------------------------------------
  /**
   * Replace all entity references in `str` in a single pass.
   *
   * @param {string} str
   * @returns {string}
   */
  decode(str) {
    if (typeof str !== "string" || str.length === 0) return str;
    if (str.indexOf("&") === -1) return str;
    const original = str;
    const chunks = [];
    const len = str.length;
    let last = 0;
    let i2 = 0;
    const limitExpansions = this._maxTotalExpansions > 0;
    const limitLength = this._maxExpandedLength > 0;
    const checkLimits = limitExpansions || limitLength;
    while (i2 < len) {
      if (str.charCodeAt(i2) !== 38) {
        i2++;
        continue;
      }
      let j2 = i2 + 1;
      while (j2 < len && str.charCodeAt(j2) !== 59 && j2 - i2 <= 32) j2++;
      if (j2 >= len || str.charCodeAt(j2) !== 59) {
        i2++;
        continue;
      }
      const token = str.slice(i2 + 1, j2);
      if (token.length === 0) {
        i2++;
        continue;
      }
      let replacement;
      let tier;
      if (this._removeSet.has(token)) {
        replacement = "";
        if (tier === void 0) {
          tier = LIMIT_TIER_EXTERNAL;
        }
      } else if (this._leaveSet.has(token)) {
        i2++;
        continue;
      } else if (token.charCodeAt(0) === 35) {
        const ncrResult = this._resolveNCR(token);
        if (ncrResult === void 0) {
          i2++;
          continue;
        }
        replacement = ncrResult;
        tier = LIMIT_TIER_BASE;
      } else {
        const resolved = this._resolveName(token);
        replacement = resolved?.value;
        tier = resolved?.tier;
      }
      if (replacement === void 0) {
        i2++;
        continue;
      }
      if (i2 > last) chunks.push(str.slice(last, i2));
      chunks.push(replacement);
      last = j2 + 1;
      i2 = last;
      if (checkLimits && this._tierCounts(tier)) {
        if (limitExpansions) {
          this._totalExpansions++;
          if (this._totalExpansions > this._maxTotalExpansions) {
            throw new Error(
              `[EntityReplacer] Entity expansion count limit exceeded: ${this._totalExpansions} > ${this._maxTotalExpansions}`
            );
          }
        }
        if (limitLength) {
          const delta = replacement.length - (token.length + 2);
          if (delta > 0) {
            this._expandedLength += delta;
            if (this._expandedLength > this._maxExpandedLength) {
              throw new Error(
                `[EntityReplacer] Expanded content length limit exceeded: ${this._expandedLength} > ${this._maxExpandedLength}`
              );
            }
          }
        }
      }
    }
    if (last < len) chunks.push(str.slice(last));
    const result = chunks.length === 0 ? str : chunks.join("");
    return this._postCheck(result, original);
  }
  // -------------------------------------------------------------------------
  // Private: limit tier check
  // -------------------------------------------------------------------------
  /**
   * Returns true if a resolved entity of the given tier should count
   * against the expansion/length limits.
   * @param {string} tier  — LIMIT_TIER_EXTERNAL | LIMIT_TIER_BASE
   * @returns {boolean}
   */
  _tierCounts(tier) {
    if (this._limitTiers.has(LIMIT_TIER_ALL)) return true;
    return this._limitTiers.has(tier);
  }
  // -------------------------------------------------------------------------
  // Private: entity resolution
  // -------------------------------------------------------------------------
  /**
   * Resolve a named entity token (without & and ;).
   * Priority: inputMap > externalMap > baseMap
   * Returns the resolved value tagged with its limit tier.
   *
   * @param {string} name
   * @returns {{ value: string, tier: string }|undefined}
   */
  _resolveName(name) {
    if (name in this._inputMap) return { value: this._inputMap[name], tier: LIMIT_TIER_EXTERNAL };
    if (name in this._externalMap) return { value: this._externalMap[name], tier: LIMIT_TIER_EXTERNAL };
    if (name in this._baseMap) return { value: this._baseMap[name], tier: LIMIT_TIER_BASE };
    return void 0;
  }
  /**
   * Classify a codepoint and return the minimum action level that must be applied.
   * Returns -1 when no minimum is imposed (normal allow path).
   *
   * Ranges checked (in priority order):
   *   1. U+0000            — null, governed by nullNCR (always ≥ remove)
   *   2. U+D800–U+DFFF     — surrogates, always prohibited (min: remove)
   *   3. U+0001–U+001F \ {0x09,0x0A,0x0D}  — XML 1.0 restricted C0 (min: remove)
   *      (skipped in XML 1.1 — C0 controls are allowed when written as NCRs)
   *
   * @param {number} cp  — codepoint
   * @returns {number}   — minimum NCR_LEVEL value, or -1 for no restriction
   */
  _classifyNCR(cp) {
    if (cp === 0) return this._ncrNullLevel;
    if (cp >= 55296 && cp <= 57343) return NCR_LEVEL.remove;
    if (this._ncrXmlVersion === 1) {
      if (cp >= 1 && cp <= 31 && !XML10_ALLOWED_C0.has(cp)) return NCR_LEVEL.remove;
    }
    return -1;
  }
  /**
   * Execute a resolved NCR action.
   *
   * @param {number} action   — NCR_LEVEL value
   * @param {string} token    — raw token (e.g. '#38') for error messages
   * @param {number} cp       — codepoint, used only for error messages
   * @returns {string|undefined}
   *   - decoded character string  → 'allow'
   *   - ''                        → 'remove'
   *   - undefined                 → 'leave' (caller must skip past '&' only)
   *   - throws Error              → 'throw'
   */
  _applyNCRAction(action, token, cp) {
    switch (action) {
      case NCR_LEVEL.allow:
        return String.fromCodePoint(cp);
      case NCR_LEVEL.remove:
        return "";
      case NCR_LEVEL.leave:
        return void 0;
      // signal: keep literal
      case NCR_LEVEL.throw:
        throw new Error(
          `[EntityDecoder] Prohibited numeric character reference &${token}; (U+${cp.toString(16).toUpperCase().padStart(4, "0")})`
        );
      default:
        return String.fromCodePoint(cp);
    }
  }
  /**
   * Full NCR resolution pipeline for a numeric token.
   *
   * Steps:
   *   1. Parse the codepoint (decimal or hex).
   *   2. Validate the raw codepoint range (NaN, <0, >0x10FFFF).
   *   3. If numericAllowed is false and no minimum restriction applies → leave as-is.
   *   4. Classify the codepoint to find the minimum required action level.
   *   5. Resolve effective action = max(onNCR, minimum).
   *   6. Apply and return.
   *
   * @param {string} token  — e.g. '#38', '#x26', '#X26'
   * @returns {string|undefined}
   *   - string (incl. '')  — replacement ('' = remove)
   *   - undefined          — leave original &token; as-is
   */
  _resolveNCR(token) {
    const second = token.charCodeAt(1);
    let cp;
    if (second === 120 || second === 88) {
      cp = parseInt(token.slice(2), 16);
    } else {
      cp = parseInt(token.slice(1), 10);
    }
    if (Number.isNaN(cp) || cp < 0 || cp > 1114111) return void 0;
    const minimum = this._classifyNCR(cp);
    if (!this._numericAllowed && minimum < NCR_LEVEL.remove) return void 0;
    const effective = minimum === -1 ? this._ncrOnLevel : Math.max(this._ncrOnLevel, minimum);
    return this._applyNCRAction(effective, token, cp);
  }
};

// node_modules/fast-xml-parser/src/xmlparser/OptionsBuilder.js
var defaultOnDangerousProperty = (name) => {
  if (DANGEROUS_PROPERTY_NAMES.includes(name)) {
    return "__" + name;
  }
  return name;
};
var defaultOptions2 = {
  preserveOrder: false,
  attributeNamePrefix: "@_",
  attributesGroupName: false,
  textNodeName: "#text",
  ignoreAttributes: true,
  removeNSPrefix: false,
  // remove NS from tag name or attribute name if true
  allowBooleanAttributes: false,
  //a tag can have attributes without any value
  //ignoreRootElement : false,
  parseTagValue: true,
  parseAttributeValue: false,
  trimValues: true,
  //Trim string values of tag and attributes
  cdataPropName: false,
  numberParseOptions: {
    hex: true,
    leadingZeros: true,
    eNotation: true,
    unicode: false
  },
  tagValueProcessor: function(tagName, val) {
    return val;
  },
  attributeValueProcessor: function(attrName, val) {
    return val;
  },
  stopNodes: [],
  //nested tags will not be parsed even for errors
  alwaysCreateTextNode: false,
  isArray: () => false,
  commentPropName: false,
  unpairedTags: [],
  processEntities: true,
  htmlEntities: false,
  entityDecoder: null,
  ignoreDeclaration: false,
  ignorePiTags: false,
  transformTagName: false,
  transformAttributeName: false,
  updateTag: function(tagName, jPath, attrs) {
    return tagName;
  },
  // skipEmptyListItem: false
  captureMetaData: false,
  maxNestedTags: 100,
  strictReservedNames: true,
  jPath: true,
  // if true, pass jPath string to callbacks; if false, pass matcher instance
  onDangerousProperty: defaultOnDangerousProperty
};
function validatePropertyName(propertyName, optionName) {
  if (typeof propertyName !== "string") {
    return;
  }
  const normalized = propertyName.toLowerCase();
  if (DANGEROUS_PROPERTY_NAMES.some((dangerous) => normalized === dangerous.toLowerCase())) {
    throw new Error(
      `[SECURITY] Invalid ${optionName}: "${propertyName}" is a reserved JavaScript keyword that could cause prototype pollution`
    );
  }
  if (criticalProperties.some((dangerous) => normalized === dangerous.toLowerCase())) {
    throw new Error(
      `[SECURITY] Invalid ${optionName}: "${propertyName}" is a reserved JavaScript keyword that could cause prototype pollution`
    );
  }
}
function normalizeProcessEntities(value, htmlEntities) {
  if (typeof value === "boolean") {
    return {
      enabled: value,
      // true or false
      maxEntitySize: 1e4,
      maxExpansionDepth: 1e4,
      maxTotalExpansions: Infinity,
      maxExpandedLength: 1e5,
      maxEntityCount: 1e3,
      allowedTags: null,
      tagFilter: null,
      appliesTo: "all"
    };
  }
  if (typeof value === "object" && value !== null) {
    return {
      enabled: value.enabled !== false,
      maxEntitySize: Math.max(1, value.maxEntitySize ?? 1e4),
      maxExpansionDepth: Math.max(1, value.maxExpansionDepth ?? 1e4),
      maxTotalExpansions: Math.max(1, value.maxTotalExpansions ?? Infinity),
      maxExpandedLength: Math.max(1, value.maxExpandedLength ?? 1e5),
      maxEntityCount: Math.max(1, value.maxEntityCount ?? 1e3),
      allowedTags: value.allowedTags ?? null,
      tagFilter: value.tagFilter ?? null,
      appliesTo: value.appliesTo ?? "all"
    };
  }
  return normalizeProcessEntities(true);
}
var buildOptions = function(options) {
  const built = Object.assign({}, defaultOptions2, options);
  const propertyNameOptions = [
    { value: built.attributeNamePrefix, name: "attributeNamePrefix" },
    { value: built.attributesGroupName, name: "attributesGroupName" },
    { value: built.textNodeName, name: "textNodeName" },
    { value: built.cdataPropName, name: "cdataPropName" },
    { value: built.commentPropName, name: "commentPropName" }
  ];
  for (const { value, name } of propertyNameOptions) {
    if (value) {
      validatePropertyName(value, name);
    }
  }
  if (built.onDangerousProperty === null) {
    built.onDangerousProperty = defaultOnDangerousProperty;
  }
  built.processEntities = normalizeProcessEntities(built.processEntities, built.htmlEntities);
  built.unpairedTagsSet = new Set(built.unpairedTags);
  if (built.stopNodes && Array.isArray(built.stopNodes)) {
    built.stopNodes = built.stopNodes.map((node) => {
      if (typeof node === "string" && node.startsWith("*.")) {
        return ".." + node.substring(2);
      }
      return node;
    });
  }
  return built;
};

// node_modules/fast-xml-parser/src/xmlparser/xmlNode.js
var METADATA_SYMBOL;
if (typeof Symbol !== "function") {
  METADATA_SYMBOL = "@@xmlMetadata";
} else {
  METADATA_SYMBOL = /* @__PURE__ */ Symbol("XML Node Metadata");
}
var XmlNode = class {
  constructor(tagname) {
    this.tagname = tagname;
    this.child = [];
    this[":@"] = /* @__PURE__ */ Object.create(null);
  }
  add(key, val) {
    if (key === "__proto__") key = "#__proto__";
    this.child.push({ [key]: val });
  }
  addChild(node, startIndex) {
    if (node.tagname === "__proto__") node.tagname = "#__proto__";
    if (node[":@"] && Object.keys(node[":@"]).length > 0) {
      this.child.push({ [node.tagname]: node.child, [":@"]: node[":@"] });
    } else {
      this.child.push({ [node.tagname]: node.child });
    }
    this.addStartIndex(startIndex);
  }
  addStartIndex(startIndex) {
    if (startIndex !== void 0) {
      this.child[this.child.length - 1][METADATA_SYMBOL] = { startIndex };
    }
  }
  addEndIndex(endIndex) {
    const lastChild = this.child[this.child.length - 1];
    if (lastChild !== void 0 && lastChild[METADATA_SYMBOL] !== void 0 && lastChild[METADATA_SYMBOL].endIndex === void 0) {
      lastChild[METADATA_SYMBOL].endIndex = endIndex;
    }
  }
  /** symbol used for metadata */
  static getMetaDataSymbol() {
    return METADATA_SYMBOL;
  }
};

// node_modules/xml-naming/src/index.js
var nameStartChar10 = ":A-Za-z_\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u0486\u0488-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD";
var nameChar10 = nameStartChar10 + "\\-\\.\\d\xB7\u0300-\u036F\u203F-\u2040";
var nameStartChar11 = ":A-Za-z_\xC0-\u02FF\u0370-\u037D\u037F-\u0486\u0488-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}";
var nameChar11 = nameStartChar11 + "\\-\\.\\d\xB7\u0300-\u036F\u0487\u203F-\u2040";
var XML_WS = "\\x20\\x09\\x0D\\x0A";
var buildRegexes = (startChar, char, flags = "") => {
  const ncStart = startChar.replace(":", "");
  const ncChar = char.replace(":", "");
  const ncNamePat = `[${ncStart}][${ncChar}]*`;
  return {
    name: new RegExp(`^[${startChar}][${char}]*$`, flags),
    ncName: new RegExp(`^${ncNamePat}$`, flags),
    qName: new RegExp(`^${ncNamePat}(?::${ncNamePat})?$`, flags),
    nmToken: new RegExp(`^[${char}]+$`, flags),
    nmTokens: new RegExp(`^[${char}]+(?:[${XML_WS}]+[${char}]+)*$`, flags)
  };
};
var regexes10 = buildRegexes(nameStartChar10, nameChar10);
var regexes11 = buildRegexes(nameStartChar11, nameChar11, "u");
var nameStartCharAscii = ":A-Za-z_";
var nameCharAscii = nameStartCharAscii + "\\-\\.\\d";
var regexesAscii = buildRegexes(nameStartCharAscii, nameCharAscii);
var getRegexes = (xmlVersion = "1.0", asciiOnly = false) => {
  if (asciiOnly) return regexesAscii;
  return xmlVersion === "1.1" ? regexes11 : regexes10;
};
var qName = (str, { xmlVersion = "1.0", asciiOnly = false } = {}) => typeof str === "string" && getRegexes(xmlVersion, asciiOnly).qName.test(str);

// node_modules/fast-xml-parser/src/xmlparser/DocTypeReader.js
var DocTypeReader = class {
  constructor(options, xmlVersion) {
    this.suppressValidationErr = !options;
    this.options = options;
    this.xmlVersion = xmlVersion || 1;
  }
  setXmlVersion(xmlVersion = 1) {
    this.xmlVersion = xmlVersion;
  }
  readDocType(xmlData, i2) {
    const entities = /* @__PURE__ */ Object.create(null);
    let entityCount = 0;
    if (xmlData[i2 + 3] === "O" && xmlData[i2 + 4] === "C" && xmlData[i2 + 5] === "T" && xmlData[i2 + 6] === "Y" && xmlData[i2 + 7] === "P" && xmlData[i2 + 8] === "E") {
      i2 = i2 + 9;
      let angleBracketsCount = 1;
      let hasBody = false, comment = false;
      let quoteChar = null;
      let exp = "";
      for (; i2 < xmlData.length; i2++) {
        if (quoteChar !== null) {
          if (xmlData[i2] === quoteChar) quoteChar = null;
          exp += xmlData[i2];
          continue;
        }
        if (!hasBody && !comment && (xmlData[i2] === '"' || xmlData[i2] === "'")) {
          quoteChar = xmlData[i2];
          exp += xmlData[i2];
          continue;
        }
        if (xmlData[i2] === "<" && !comment) {
          if (hasBody && hasSeq(xmlData, "!ENTITY", i2)) {
            i2 += 7;
            let entityName, val;
            [entityName, val, i2] = this.readEntityExp(xmlData, i2 + 1, this.suppressValidationErr);
            if (val.indexOf("&") === -1) {
              if (this.options.enabled !== false && this.options.maxEntityCount != null && entityCount >= this.options.maxEntityCount) {
                throw new Error(
                  `Entity count (${entityCount + 1}) exceeds maximum allowed (${this.options.maxEntityCount})`
                );
              }
              entities[entityName] = val;
              entityCount++;
            }
          } else if (hasBody && hasSeq(xmlData, "!ELEMENT", i2)) {
            i2 += 8;
            const { index } = this.readElementExp(xmlData, i2 + 1);
            i2 = index;
          } else if (hasBody && hasSeq(xmlData, "!ATTLIST", i2)) {
            i2 += 8;
          } else if (hasBody && hasSeq(xmlData, "!NOTATION", i2)) {
            i2 += 9;
            const { index } = this.readNotationExp(xmlData, i2 + 1, this.suppressValidationErr);
            i2 = index;
          } else if (hasSeq(xmlData, "!--", i2)) comment = true;
          else throw new Error(`Invalid DOCTYPE`);
          angleBracketsCount++;
          exp = "";
        } else if (xmlData[i2] === ">") {
          if (comment) {
            if (xmlData[i2 - 1] === "-" && xmlData[i2 - 2] === "-") {
              comment = false;
              angleBracketsCount--;
            }
          } else {
            angleBracketsCount--;
          }
          if (angleBracketsCount === 0) {
            break;
          }
        } else if (xmlData[i2] === "[") {
          hasBody = true;
        } else {
          exp += xmlData[i2];
        }
      }
      if (quoteChar !== null || angleBracketsCount !== 0) {
        throw new Error(`Unclosed DOCTYPE`);
      }
    } else {
      throw new Error(`Invalid Tag instead of DOCTYPE`);
    }
    return { entities, i: i2 };
  }
  readEntityExp(xmlData, i2) {
    i2 = skipWhitespace(xmlData, i2);
    const startIndex = i2;
    while (i2 < xmlData.length && !/\s/.test(xmlData[i2]) && xmlData[i2] !== '"' && xmlData[i2] !== "'") {
      i2++;
    }
    let entityName = xmlData.substring(startIndex, i2);
    validateEntityName2(entityName, { xmlVersion: this.xmlVersion });
    i2 = skipWhitespace(xmlData, i2);
    if (!this.suppressValidationErr) {
      if (xmlData.substring(i2, i2 + 6).toUpperCase() === "SYSTEM") {
        throw new Error("External entities are not supported");
      } else if (xmlData[i2] === "%") {
        throw new Error("Parameter entities are not supported");
      }
    }
    let entityValue = "";
    [i2, entityValue] = this.readIdentifierVal(xmlData, i2, "entity");
    if (this.options.enabled !== false && this.options.maxEntitySize != null && entityValue.length > this.options.maxEntitySize) {
      throw new Error(
        `Entity "${entityName}" size (${entityValue.length}) exceeds maximum allowed size (${this.options.maxEntitySize})`
      );
    }
    i2--;
    return [entityName, entityValue, i2];
  }
  readNotationExp(xmlData, i2) {
    i2 = skipWhitespace(xmlData, i2);
    const startIndex = i2;
    while (i2 < xmlData.length && !/\s/.test(xmlData[i2])) {
      i2++;
    }
    let notationName = xmlData.substring(startIndex, i2);
    !this.suppressValidationErr && validateEntityName2(notationName, { xmlVersion: this.xmlVersion });
    i2 = skipWhitespace(xmlData, i2);
    const identifierType = xmlData.substring(i2, i2 + 6).toUpperCase();
    if (!this.suppressValidationErr && identifierType !== "SYSTEM" && identifierType !== "PUBLIC") {
      throw new Error(`Expected SYSTEM or PUBLIC, found "${identifierType}"`);
    }
    i2 += identifierType.length;
    i2 = skipWhitespace(xmlData, i2);
    let publicIdentifier = null;
    let systemIdentifier = null;
    if (identifierType === "PUBLIC") {
      [i2, publicIdentifier] = this.readIdentifierVal(xmlData, i2, "publicIdentifier");
      i2 = skipWhitespace(xmlData, i2);
      if (xmlData[i2] === '"' || xmlData[i2] === "'") {
        [i2, systemIdentifier] = this.readIdentifierVal(xmlData, i2, "systemIdentifier");
      }
    } else if (identifierType === "SYSTEM") {
      [i2, systemIdentifier] = this.readIdentifierVal(xmlData, i2, "systemIdentifier");
      if (!this.suppressValidationErr && !systemIdentifier) {
        throw new Error("Missing mandatory system identifier for SYSTEM notation");
      }
    }
    return { notationName, publicIdentifier, systemIdentifier, index: --i2 };
  }
  readIdentifierVal(xmlData, i2, type) {
    let identifierVal = "";
    const startChar = xmlData[i2];
    if (startChar !== '"' && startChar !== "'") {
      throw new Error(`Expected quoted string, found "${startChar}"`);
    }
    i2++;
    const startIndex = i2;
    while (i2 < xmlData.length && xmlData[i2] !== startChar) {
      i2++;
    }
    identifierVal = xmlData.substring(startIndex, i2);
    if (xmlData[i2] !== startChar) {
      throw new Error(`Unterminated ${type} value`);
    }
    i2++;
    return [i2, identifierVal];
  }
  readElementExp(xmlData, i2) {
    i2 = skipWhitespace(xmlData, i2);
    const startIndex = i2;
    while (i2 < xmlData.length && !/\s/.test(xmlData[i2])) {
      i2++;
    }
    let elementName = xmlData.substring(startIndex, i2);
    if (!this.suppressValidationErr && !qName(elementName, { xmlVersion: this.xmlVersion })) {
      throw new Error(`Invalid element name: "${elementName}"`);
    }
    i2 = skipWhitespace(xmlData, i2);
    let contentModel = "";
    if (xmlData[i2] === "E" && hasSeq(xmlData, "MPTY", i2)) i2 += 4;
    else if (xmlData[i2] === "A" && hasSeq(xmlData, "NY", i2)) i2 += 2;
    else if (xmlData[i2] === "(") {
      i2++;
      const startIndex2 = i2;
      while (i2 < xmlData.length && xmlData[i2] !== ")") {
        i2++;
      }
      contentModel = xmlData.substring(startIndex2, i2);
      if (xmlData[i2] !== ")") {
        throw new Error("Unterminated content model");
      }
    } else if (!this.suppressValidationErr) {
      throw new Error(`Invalid Element Expression, found "${xmlData[i2]}"`);
    }
    return {
      elementName,
      contentModel: contentModel.trim(),
      index: i2
    };
  }
  readAttlistExp(xmlData, i2) {
    i2 = skipWhitespace(xmlData, i2);
    let startIndex = i2;
    while (i2 < xmlData.length && !/\s/.test(xmlData[i2])) {
      i2++;
    }
    let elementName = xmlData.substring(startIndex, i2);
    validateEntityName2(elementName, { xmlVersion: this.xmlVersion });
    i2 = skipWhitespace(xmlData, i2);
    startIndex = i2;
    while (i2 < xmlData.length && !/\s/.test(xmlData[i2])) {
      i2++;
    }
    let attributeName = xmlData.substring(startIndex, i2);
    if (!validateEntityName2(attributeName, { xmlVersion: this.xmlVersion })) {
      throw new Error(`Invalid attribute name: "${attributeName}"`);
    }
    i2 = skipWhitespace(xmlData, i2);
    let attributeType = "";
    if (xmlData.substring(i2, i2 + 8).toUpperCase() === "NOTATION") {
      attributeType = "NOTATION";
      i2 += 8;
      i2 = skipWhitespace(xmlData, i2);
      if (xmlData[i2] !== "(") {
        throw new Error(`Expected '(', found "${xmlData[i2]}"`);
      }
      i2++;
      let allowedNotations = [];
      while (i2 < xmlData.length && xmlData[i2] !== ")") {
        const startIndex2 = i2;
        while (i2 < xmlData.length && xmlData[i2] !== "|" && xmlData[i2] !== ")") {
          i2++;
        }
        let notation = xmlData.substring(startIndex2, i2);
        notation = notation.trim();
        if (!validateEntityName2(notation, { xmlVersion: this.xmlVersion })) {
          throw new Error(`Invalid notation name: "${notation}"`);
        }
        allowedNotations.push(notation);
        if (xmlData[i2] === "|") {
          i2++;
          i2 = skipWhitespace(xmlData, i2);
        }
      }
      if (xmlData[i2] !== ")") {
        throw new Error("Unterminated list of notations");
      }
      i2++;
      attributeType += " (" + allowedNotations.join("|") + ")";
    } else {
      const startIndex2 = i2;
      while (i2 < xmlData.length && !/\s/.test(xmlData[i2])) {
        i2++;
      }
      attributeType += xmlData.substring(startIndex2, i2);
      const validTypes = ["CDATA", "ID", "IDREF", "IDREFS", "ENTITY", "ENTITIES", "NMTOKEN", "NMTOKENS"];
      if (!this.suppressValidationErr && !validTypes.includes(attributeType.toUpperCase())) {
        throw new Error(`Invalid attribute type: "${attributeType}"`);
      }
    }
    i2 = skipWhitespace(xmlData, i2);
    let defaultValue = "";
    if (xmlData.substring(i2, i2 + 8).toUpperCase() === "#REQUIRED") {
      defaultValue = "#REQUIRED";
      i2 += 8;
    } else if (xmlData.substring(i2, i2 + 7).toUpperCase() === "#IMPLIED") {
      defaultValue = "#IMPLIED";
      i2 += 7;
    } else {
      [i2, defaultValue] = this.readIdentifierVal(xmlData, i2, "ATTLIST");
    }
    return {
      elementName,
      attributeName,
      attributeType,
      defaultValue,
      index: i2
    };
  }
};
var skipWhitespace = (data, index) => {
  while (index < data.length && /\s/.test(data[index])) {
    index++;
  }
  return index;
};
function hasSeq(data, seq, i2) {
  for (let j2 = 0; j2 < seq.length; j2++) {
    if (seq[j2] !== data[i2 + j2 + 1]) return false;
  }
  return true;
}
function validateEntityName2(name, xmlVersion) {
  if (qName(name, { xmlVersion }))
    return name;
  else
    throw new Error(`Invalid entity name ${name}`);
}

// node_modules/anynum/digitTable.js
var SCRIPT_ZEROS = [
  // Basic Latin (ASCII) — included for completeness / pass-through
  48,
  // 0-9
  // Arabic scripts
  1632,
  // Arabic-Indic ٠١٢٣٤٥٦٧٨٩
  1776,
  // Extended Arabic-Indic (Urdu/Persian/Sindhi) ۰۱۲۳
  // Indic scripts
  2406,
  // Devanagari ०१२३४५६७८९
  2534,
  // Bengali ০১২৩৪৫৬৭৮৯
  2662,
  // Gurmukhi ੦੧੨੩੪੫੬੭੮੯
  2790,
  // Gujarati ૦૧૨૩૪૫૬૭૮૯
  2918,
  // Odia ୦୧୨୩୪୫୬୭୮୯
  3046,
  // Tamil ௦௧௨௩௪௫௬௭௮௯
  3174,
  // Telugu ౦౧౨౩౪౫౬౭౮౯
  3302,
  // Kannada ೦೧೨೩೪೫೬೭೮೯
  3430,
  // Malayalam ൦൧൨൩൪൫൬൭൮൯
  3558,
  // Sinhala Archaic ෦෧෨෩෪෫෬෭෮෯
  // Southeast Asian scripts
  3664,
  // Thai ๐๑๒๓๔๕๖๗๘๙
  3792,
  // Lao ໐໑໒໓໔໕໖໗໘໙
  3872,
  // Tibetan ༠༡༢༣༤༥༦༧༨༩
  4160,
  // Myanmar ၀၁၂၃၄၅၆၇၈၉
  4240,
  // Myanmar Shan ႐႑႒႓႔႕႖႗႘႙
  6112,
  // Khmer ០១២៣៤៥៦៧៨៩
  6160,
  // Mongolian ᠐᠑᠒᠓᠔᠕᠖᠗᠘᠙
  6470,
  // Limbu ᥆᥇᥈᥉᥊᥋᥌᥍᥎᥏
  6608,
  // New Tai Lue ᧐᧑᧒᧓᧔᧕᧖᧗᧘᧙
  6784,
  // Tai Tham Hora ᪀᪁᪂᪃᪄᪅᪆᪇᪈᪉
  6800,
  // Tai Tham Tham ᪐᪑᪒᪓᪔᪕᪖᪗᪘᪙
  6992,
  // Balinese ᭐᭑᭒᭓᭔᭕᭖᭗᭘᭙
  7088,
  // Sundanese ᮰᮱᮲᮳᮴᮵᮶᮷᮸᮹
  7232,
  // Lepcha ᱀᱁᱂᱃᱄᱅᱆᱇᱈᱉
  7248,
  // Ol Chiki ᱐᱑᱒᱓᱔᱕᱖᱗᱘᱙
  // Fullwidth (CJK context)
  65296,
  // Fullwidth ０１２３４５６７８９
  // Mathematical digit variants (Unicode math block)
  120782,
  // Mathematical Bold
  120792,
  // Mathematical Double-Struck
  120802,
  // Mathematical Sans-Serif
  120812,
  // Mathematical Sans-Serif Bold
  120822,
  // Mathematical Monospace
  // Other scripts
  66720,
  // Osmanya 𐒠𐒡𐒢𐒣𐒤𐒥𐒦𐒧𐒨𐒩
  68912,
  // Hanifi Rohingya 𐴰𐴱𐴲𐴳𐴴𐴵𐴶𐴷𐴸𐴹
  69734,
  // Brahmi 𑁦𑁧𑁨𑁩𑁪𑁫𑁬𑁭𑁮𑁯
  69872,
  // Sora Sompeng 𑃰𑃱𑃲𑃳𑃴𑃵𑃶𑃷𑃸𑃹
  69942,
  // Chakma 𑄶𑄷𑄸𑄹𑄺𑄻𑄼𑄽𑄾𑄿
  70096,
  // Sharada 𑇐𑇑𑇒𑇓𑇔𑇕𑇖𑇗𑇘𑇙
  70384,
  // Khudawadi 𑋰𑋱𑋲𑋳𑋴𑋵𑋶𑋷𑋸𑋹
  70736,
  // Newa 𑑐𑑑𑑒𑑓𑑔𑑕𑑖𑑗𑑘𑑙
  70864,
  // Tirhuta 𑓐𑓑𑓒𑓓𑓔𑓕𑓖𑓗𑓘𑓙
  71248,
  // Modi 𑙐𑙑𑙒𑙓𑙔𑙕𑙖𑙗𑙘𑙙
  71360,
  // Takri 𑛀𑛁𑛂𑛃𑛄𑛅𑛆𑛇𑛈𑛉
  71472,
  // Ahom 𑜰𑜱𑜲𑜳𑜴𑜵𑜶𑜷𑜸𑜹
  71904,
  // Warang Citi 𑣠𑣡𑣢𑣣𑣤𑣥𑣦𑣧𑣨𑣩
  72016,
  // Dives Akuru 𑥐𑥑𑥒𑥓𑥔𑥕𑥖𑥗𑥘𑥙
  72688,
  // Khitan Small Script 𑯰𑯱𑯲𑯳𑯴𑯵𑯶𑯷𑯸𑯹
  72784,
  // Bhaiksuki 𑱐𑱑𑱒𑱓𑱔𑱕𑱖𑱗𑱘𑱙
  73040,
  // Masaram Gondi 𑵐𑵑𑵒𑵓𑵔𑵕𑵖𑵗𑵘𑵙
  73120,
  // Gunjala Gondi 𑶠𑶡𑶢𑶣𑶤𑶥𑶦𑶧𑶨𑶩
  73552,
  // Kawi 𑽐𑽑𑽒𑽓𑽔𑽕𑽖𑽗𑽘𑽙
  92768,
  // Mro 𖩠𖩡𖩢𖩣𖩤𖩥𖩦𖩧𖩨𖩩
  92864,
  // Tangsa 𖫀𖫁𖫂𖫃𖫄𖫅𖫆𖫇𖫈𖫉
  93008,
  // Pahawh Hmong 𖭐𖭑𖭒𖭓𖭔𖭕𖭖𖭗𖭘𖭙
  123200,
  // Nyiakeng Puachue Hmong 𞅀𞅁𞅂𞅃𞅄𞅅𞅆𞅇𞅈𞅉
  123632,
  // Wancho 𞋰𞋱𞋲𞋳𞋴𞋵𞋶𞋷𞋸𞋹
  124144,
  // Nag Mundari 𞓰𞓱𞓲𞓳𞓴𞓵𞓶𞓷𞓸𞓹
  125264,
  // Adlam 𞥐𞥑𞥒𞥓𞥔𞥕𞥖𞥗𞥘𞥙
  130032
  // Segmented digit symbols 🯰🯱🯲🯳🯴🯵🯶🯷🯸🯹
];
var NOT_DIGIT = 255;
var HIGH_MAP = /* @__PURE__ */ new Map();
var LOW_MAX = 65535;
var LOW_MIN = 1632;
var TABLE_OFFSET = LOW_MIN;
var TABLE_SIZE = LOW_MAX - LOW_MIN + 1;
var TABLE = new Uint8Array(TABLE_SIZE).fill(NOT_DIGIT);
for (const zero of SCRIPT_ZEROS) {
  for (let d2 = 0; d2 < 10; d2++) {
    const cp = zero + d2;
    if (cp <= LOW_MAX) {
      TABLE[cp - TABLE_OFFSET] = d2;
    } else {
      HIGH_MAP.set(cp, d2);
    }
  }
}

// node_modules/anynum/anynum.js
var CHAR_0 = 48;
var CHAR_9 = 57;
var CHAR_MINUS = 45;
var MINUS_SET = /* @__PURE__ */ new Set([8722, 65293, 65123]);
function anynum(str) {
  if (typeof str !== "string") return str;
  const len = str.length;
  if (len === 0) return str;
  let firstHit = -1;
  for (let i2 = 0; i2 < len; i2++) {
    const cc = str.charCodeAt(i2);
    if (cc >= CHAR_0 && cc <= CHAR_9 || cc === CHAR_MINUS) continue;
    if (cc < TABLE_OFFSET) {
      if (MINUS_SET.has(cc)) {
        firstHit = i2;
        break;
      }
      continue;
    }
    if (cc >= 55296 && cc <= 56319) {
      if (i2 + 1 < len) {
        const low = str.charCodeAt(i2 + 1);
        if (low >= 56320 && low <= 57343) {
          const cp = 65536 + (cc - 55296 << 10) + (low - 56320);
          if (HIGH_MAP.has(cp)) {
            firstHit = i2;
            break;
          }
        }
      }
      continue;
    }
    if (TABLE[cc - TABLE_OFFSET] !== NOT_DIGIT || MINUS_SET.has(cc)) {
      firstHit = i2;
      break;
    }
  }
  if (firstHit === -1) return str;
  const chars = [];
  if (firstHit > 0) chars.push(str.slice(0, firstHit));
  for (let i2 = firstHit; i2 < len; i2++) {
    const cc = str.charCodeAt(i2);
    if (cc >= CHAR_0 && cc <= CHAR_9 || cc === CHAR_MINUS) {
      chars.push(str[i2]);
      continue;
    }
    if (cc < TABLE_OFFSET) {
      chars.push(MINUS_SET.has(cc) ? "-" : str[i2]);
      continue;
    }
    if (cc >= 55296 && cc <= 56319) {
      if (i2 + 1 < len) {
        const low = str.charCodeAt(i2 + 1);
        if (low >= 56320 && low <= 57343) {
          const cp = 65536 + (cc - 55296 << 10) + (low - 56320);
          const d3 = HIGH_MAP.get(cp);
          if (d3 !== void 0) {
            chars.push(String.fromCharCode(d3 + 48));
            i2++;
            continue;
          }
        }
      }
      chars.push(str[i2]);
      continue;
    }
    if (MINUS_SET.has(cc)) {
      chars.push("-");
      continue;
    }
    const d2 = TABLE[cc - TABLE_OFFSET];
    chars.push(d2 !== NOT_DIGIT ? String.fromCharCode(d2 + 48) : str[i2]);
  }
  return chars.join("");
}
var anynum_default = anynum;

// node_modules/strnum/strnum.js
var hexRegex = /^[-+]?0x[a-fA-F0-9]+$/;
var binRegex = /^0b[01]+$/;
var octRegex = /^0o[0-7]+$/;
var numRegex = /^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/;
var consider = {
  hex: true,
  binary: false,
  octal: false,
  leadingZeros: true,
  decimalPoint: ".",
  eNotation: true,
  //skipLike: /regex/,
  infinity: "original",
  // "null", "infinity" (Infinity type), "string" ("Infinity" (the string literal))
  unicode: false
};
function toNumber(str, options = {}) {
  options = Object.assign({}, consider, options);
  if (!str || typeof str !== "string") return str;
  let trimmedStr = str.trim();
  if (trimmedStr.length === 0) return str;
  else if (options.skipLike !== void 0 && options.skipLike.test(trimmedStr)) return str;
  else if (trimmedStr === "0") return 0;
  if (options.unicode) {
    trimmedStr = anynum_default(trimmedStr);
    if (trimmedStr === "0") return 0;
  }
  if (options.hex && hexRegex.test(trimmedStr)) {
    return parse_int(trimmedStr, 16);
  } else if (options.binary && binRegex.test(trimmedStr)) {
    return parse_int(trimmedStr, 2);
  } else if (options.octal && octRegex.test(trimmedStr)) {
    return parse_int(trimmedStr, 8);
  } else if (!isFinite(trimmedStr)) {
    const num = Number(trimmedStr);
    if (Number.isNaN(num)) return str;
    return handleInfinity(str, num, options);
  } else if (trimmedStr.includes("e") || trimmedStr.includes("E")) {
    return resolveEnotation(str, trimmedStr, options);
  } else {
    const match = numRegex.exec(trimmedStr);
    if (match) {
      const sign = match[1] || "";
      const leadingZeros = match[2];
      let numTrimmedByZeros = trimZeros(match[3]);
      const decimalAdjacentToLeadingZeros = sign ? (
        // 0., -00., 000.
        trimmedStr[leadingZeros.length + 1] === "."
      ) : trimmedStr[leadingZeros.length] === ".";
      if (!options.leadingZeros && (leadingZeros.length > 1 || leadingZeros.length === 1 && !decimalAdjacentToLeadingZeros)) {
        return str;
      } else {
        const num = Number(trimmedStr);
        const parsedStr = String(num);
        if (num === 0) return num;
        if (parsedStr.search(/[eE]/) !== -1) {
          if (options.eNotation) return num;
          else return str;
        } else if (trimmedStr.indexOf(".") !== -1) {
          if (parsedStr === "0") return num;
          else if (parsedStr === numTrimmedByZeros) return num;
          else if (parsedStr === `${sign}${numTrimmedByZeros}`) return num;
          else return str;
        }
        let n2 = leadingZeros ? numTrimmedByZeros : trimmedStr;
        if (leadingZeros) {
          return n2 === parsedStr || sign + n2 === parsedStr ? num : str;
        } else {
          return n2 === parsedStr || n2 === sign + parsedStr ? num : str;
        }
      }
    } else {
      return str;
    }
  }
}
var eNotationRegx = /^([-+])?(0*)(\d*(\.\d*)?[eE][-\+]?\d+)$/;
function resolveEnotation(str, trimmedStr, options) {
  if (!options.eNotation) return str;
  const notation = trimmedStr.match(eNotationRegx);
  if (notation) {
    let sign = notation[1] || "";
    const eChar = notation[3].indexOf("e") === -1 ? "E" : "e";
    const leadingZeros = notation[2];
    const eAdjacentToLeadingZeros = sign ? (
      // 0E.
      trimmedStr[leadingZeros.length + 1] === eChar
    ) : trimmedStr[leadingZeros.length] === eChar;
    if (leadingZeros.length > 1 && eAdjacentToLeadingZeros) return str;
    else if (leadingZeros.length === 1 && (notation[3].startsWith(`.${eChar}`) || notation[3][0] === eChar)) {
      return Number(trimmedStr);
    } else if (leadingZeros.length > 0) {
      if (options.leadingZeros && !eAdjacentToLeadingZeros) {
        return Number(trimmedStr);
      } else return str;
    } else {
      return Number(trimmedStr);
    }
  } else {
    return str;
  }
}
function trimZeros(numStr) {
  if (numStr && numStr.indexOf(".") !== -1) {
    let end = numStr.length;
    while (end > 0 && numStr.charCodeAt(end - 1) === 48) end--;
    numStr = numStr.slice(0, end);
    if (numStr === ".") numStr = "0";
    else if (numStr[0] === ".") numStr = "0" + numStr;
    else if (numStr[numStr.length - 1] === ".") numStr = numStr.substring(0, numStr.length - 1);
    return numStr;
  }
  return numStr;
}
function parse_int(numStr, base) {
  const str = numStr.trim();
  if (base === 2 || base === 8) numStr = str.substring(2);
  if (parseInt) return parseInt(numStr, base);
  else if (Number.parseInt) return Number.parseInt(numStr, base);
  else if (window && window.parseInt) return window.parseInt(numStr, base);
  else throw new Error("parseInt, Number.parseInt, window.parseInt are not supported");
}
function handleInfinity(str, num, options) {
  const isPositive = num === Infinity;
  switch (options.infinity.toLowerCase()) {
    case "null":
      return null;
    case "infinity":
      return num;
    // Return Infinity or -Infinity
    case "string":
      return isPositive ? "Infinity" : "-Infinity";
    case "original":
    default:
      return str;
  }
}

// node_modules/fast-xml-parser/src/ignoreAttributes.js
function getIgnoreAttributesFn(ignoreAttributes) {
  if (typeof ignoreAttributes === "function") {
    return ignoreAttributes;
  }
  if (Array.isArray(ignoreAttributes)) {
    return (attrName) => {
      for (const pattern of ignoreAttributes) {
        if (typeof pattern === "string" && attrName === pattern) {
          return true;
        }
        if (pattern instanceof RegExp && pattern.test(attrName)) {
          return true;
        }
      }
    };
  }
  return () => false;
}

// node_modules/path-expression-matcher/src/Expression.js
var Expression = class {
  /**
   * Create a new Expression
   * @param {string} pattern - Pattern string (e.g., "root.users.user", "..user[id]")
   * @param {Object} options - Configuration options
   * @param {string} options.separator - Path separator (default: '.')
   */
  constructor(pattern, options = {}, data) {
    this.pattern = pattern;
    this.separator = options.separator || ".";
    this.segments = this._parse(pattern);
    this.data = data;
    this._hasDeepWildcard = this.segments.some((seg) => seg.type === "deep-wildcard");
    this._hasAttributeCondition = this.segments.some((seg) => seg.attrName !== void 0);
    this._hasPositionSelector = this.segments.some((seg) => seg.position !== void 0);
  }
  /**
   * Parse pattern string into segments
   * @private
   * @param {string} pattern - Pattern to parse
   * @returns {Array} Array of segment objects
   */
  _parse(pattern) {
    const segments = [];
    let i2 = 0;
    let currentPart = "";
    while (i2 < pattern.length) {
      if (pattern[i2] === this.separator) {
        if (i2 + 1 < pattern.length && pattern[i2 + 1] === this.separator) {
          if (currentPart.trim()) {
            segments.push(this._parseSegment(currentPart.trim()));
            currentPart = "";
          }
          segments.push({ type: "deep-wildcard" });
          i2 += 2;
        } else {
          if (currentPart.trim()) {
            segments.push(this._parseSegment(currentPart.trim()));
          }
          currentPart = "";
          i2++;
        }
      } else {
        currentPart += pattern[i2];
        i2++;
      }
    }
    if (currentPart.trim()) {
      segments.push(this._parseSegment(currentPart.trim()));
    }
    return segments;
  }
  /**
   * Parse a single segment
   * @private
   * @param {string} part - Segment string (e.g., "user", "ns::user", "user[id]", "ns::user:first")
   * @returns {Object} Segment object
   */
  _parseSegment(part) {
    const segment = { type: "tag" };
    let bracketContent = null;
    let withoutBrackets = part;
    const bracketMatch = part.match(/^([^\[]+)(\[[^\]]*\])(.*)$/);
    if (bracketMatch) {
      withoutBrackets = bracketMatch[1] + bracketMatch[3];
      if (bracketMatch[2]) {
        const content = bracketMatch[2].slice(1, -1);
        if (content) {
          bracketContent = content;
        }
      }
    }
    let namespace = void 0;
    let tagAndPosition = withoutBrackets;
    if (withoutBrackets.includes("::")) {
      const nsIndex = withoutBrackets.indexOf("::");
      namespace = withoutBrackets.substring(0, nsIndex).trim();
      tagAndPosition = withoutBrackets.substring(nsIndex + 2).trim();
      if (!namespace) {
        throw new Error(`Invalid namespace in pattern: ${part}`);
      }
    }
    let tag = void 0;
    let positionMatch = null;
    if (tagAndPosition.includes(":")) {
      const colonIndex = tagAndPosition.lastIndexOf(":");
      const tagPart = tagAndPosition.substring(0, colonIndex).trim();
      const posPart = tagAndPosition.substring(colonIndex + 1).trim();
      const isPositionKeyword = ["first", "last", "odd", "even"].includes(posPart) || /^nth\(\d+\)$/.test(posPart);
      if (isPositionKeyword) {
        tag = tagPart;
        positionMatch = posPart;
      } else {
        tag = tagAndPosition;
      }
    } else {
      tag = tagAndPosition;
    }
    if (!tag) {
      throw new Error(`Invalid segment pattern: ${part}`);
    }
    segment.tag = tag;
    if (namespace) {
      segment.namespace = namespace;
    }
    if (bracketContent) {
      if (bracketContent.includes("=")) {
        const eqIndex = bracketContent.indexOf("=");
        segment.attrName = bracketContent.substring(0, eqIndex).trim();
        segment.attrValue = bracketContent.substring(eqIndex + 1).trim();
      } else {
        segment.attrName = bracketContent.trim();
      }
    }
    if (positionMatch) {
      const nthMatch = positionMatch.match(/^nth\((\d+)\)$/);
      if (nthMatch) {
        segment.position = "nth";
        segment.positionValue = parseInt(nthMatch[1], 10);
      } else {
        segment.position = positionMatch;
      }
    }
    return segment;
  }
  /**
   * Get the number of segments
   * @returns {number}
   */
  get length() {
    return this.segments.length;
  }
  /**
   * Check if expression contains deep wildcard
   * @returns {boolean}
   */
  hasDeepWildcard() {
    return this._hasDeepWildcard;
  }
  /**
   * Check if expression has attribute conditions
   * @returns {boolean}
   */
  hasAttributeCondition() {
    return this._hasAttributeCondition;
  }
  /**
   * Check if expression has position selectors
   * @returns {boolean}
   */
  hasPositionSelector() {
    return this._hasPositionSelector;
  }
  /**
   * Get string representation
   * @returns {string}
   */
  toString() {
    return this.pattern;
  }
};

// node_modules/path-expression-matcher/src/ExpressionSet.js
var ExpressionSet = class {
  constructor() {
    this._byDepthAndTag = /* @__PURE__ */ new Map();
    this._wildcardByDepth = /* @__PURE__ */ new Map();
    this._deepWildcards = [];
    this._deepByTerminalTag = /* @__PURE__ */ new Map();
    this._patterns = /* @__PURE__ */ new Set();
    this._sealed = false;
  }
  /**
   * Add an Expression to the set.
   * Duplicate patterns (same pattern string) are silently ignored.
   *
   * @param {import('./Expression.js').default} expression - A pre-constructed Expression instance
   * @returns {this} for chaining
   * @throws {TypeError} if called after seal()
   *
   * @example
   * set.add(new Expression('root.users.user'));
   * set.add(new Expression('..script'));
   */
  add(expression) {
    if (this._sealed) {
      throw new TypeError(
        "ExpressionSet is sealed. Create a new ExpressionSet to add more expressions."
      );
    }
    if (this._patterns.has(expression.pattern)) return this;
    this._patterns.add(expression.pattern);
    if (expression.hasDeepWildcard()) {
      const lastSeg2 = expression.segments[expression.segments.length - 1];
      if (lastSeg2 && lastSeg2.type !== "deep-wildcard" && lastSeg2.tag !== "*") {
        const tag2 = lastSeg2.tag;
        if (!this._deepByTerminalTag.has(tag2)) this._deepByTerminalTag.set(tag2, []);
        this._deepByTerminalTag.get(tag2).push(expression);
      } else {
        this._deepWildcards.push(expression);
      }
      return this;
    }
    const depth = expression.length;
    const lastSeg = expression.segments[expression.segments.length - 1];
    const tag = lastSeg?.tag;
    if (!tag || tag === "*") {
      if (!this._wildcardByDepth.has(depth)) this._wildcardByDepth.set(depth, []);
      this._wildcardByDepth.get(depth).push(expression);
    } else {
      const key = `${depth}:${tag}`;
      if (!this._byDepthAndTag.has(key)) this._byDepthAndTag.set(key, []);
      this._byDepthAndTag.get(key).push(expression);
    }
    return this;
  }
  /**
   * Add multiple expressions at once.
   *
   * @param {import('./Expression.js').default[]} expressions - Array of Expression instances
   * @returns {this} for chaining
   *
   * @example
   * set.addAll([
   *   new Expression('root.users.user'),
   *   new Expression('root.config.setting'),
   * ]);
   */
  addAll(expressions) {
    for (const expr of expressions) this.add(expr);
    return this;
  }
  /**
   * Check whether a pattern string is already present in the set.
   *
   * @param {import('./Expression.js').default} expression
   * @returns {boolean}
   */
  has(expression) {
    return this._patterns.has(expression.pattern);
  }
  /**
   * Number of expressions in the set.
   * @type {number}
   */
  get size() {
    return this._patterns.size;
  }
  /**
   * Seal the set against further modifications.
   * Useful to prevent accidental mutations after config is built.
   * Calling add() or addAll() on a sealed set throws a TypeError.
   *
   * @returns {this}
   */
  seal() {
    this._sealed = true;
    return this;
  }
  /**
   * Whether the set has been sealed.
   * @type {boolean}
   */
  get isSealed() {
    return this._sealed;
  }
  /**
   * Test whether the matcher's current path matches any expression in the set.
   *
   * Evaluation order (cheapest → most expensive):
   *  1. Exact depth + tag bucket  — O(1) lookup, typically 0–2 expressions
   *  2. Depth-only wildcard bucket — O(1) lookup, rare
   *  3. Deep-wildcard list         — always checked, but usually small
   *
   * @param {import('./Matcher.js').default} matcher - Matcher instance (or readOnly view)
   * @returns {boolean} true if any expression matches the current path
   *
   * @example
   * if (stopNodes.matchesAny(matcher)) {
   *   // handle stop node
   * }
   */
  matchesAny(matcher) {
    return this.findMatch(matcher) !== null;
  }
  /**
  * Find and return the first Expression that matches the matcher's current path.
  *
  * Uses the same evaluation order as matchesAny (cheapest → most expensive):
  *  1. Exact depth + tag bucket
  *  2. Depth-only wildcard bucket
  *  3. Deep-wildcard list
  *
  * @param {import('./Matcher.js').default} matcher - Matcher instance (or readOnly view)
  * @returns {import('./Expression.js').default | null} the first matching Expression, or null
  *
  * @example
  * const expr = stopNodes.findMatch(matcher);
  * if (expr) {
  *   // access expr.config, expr.pattern, etc.
  * }
  */
  findMatch(matcher) {
    const depth = matcher.getDepth();
    const tag = matcher.getCurrentTag();
    const exactKey = `${depth}:${tag}`;
    const exactBucket = this._byDepthAndTag.get(exactKey);
    if (exactBucket) {
      for (let i2 = 0; i2 < exactBucket.length; i2++) {
        if (matcher.matches(exactBucket[i2])) return exactBucket[i2];
      }
    }
    const wildcardBucket = this._wildcardByDepth.get(depth);
    if (wildcardBucket) {
      for (let i2 = 0; i2 < wildcardBucket.length; i2++) {
        if (matcher.matches(wildcardBucket[i2])) return wildcardBucket[i2];
      }
    }
    const deepBucket = this._deepByTerminalTag.get(tag);
    if (deepBucket) {
      for (let i2 = 0; i2 < deepBucket.length; i2++) {
        if (matcher.matches(deepBucket[i2])) return deepBucket[i2];
      }
    }
    for (let i2 = 0; i2 < this._deepWildcards.length; i2++) {
      if (matcher.matches(this._deepWildcards[i2])) return this._deepWildcards[i2];
    }
    return null;
  }
};

// node_modules/path-expression-matcher/src/Matcher.js
var MatcherView = class {
  /**
   * @param {Matcher} matcher - The parent Matcher instance to read from.
   */
  constructor(matcher) {
    this._matcher = matcher;
  }
  /**
   * Get the path separator used by the parent matcher.
   * @returns {string}
   */
  get separator() {
    return this._matcher.separator;
  }
  /**
   * Get current tag name.
   * @returns {string|undefined}
   */
  getCurrentTag() {
    const path = this._matcher.path;
    return path.length > 0 ? path[path.length - 1].tag : void 0;
  }
  /**
   * Get current namespace.
   * @returns {string|undefined}
   */
  getCurrentNamespace() {
    const path = this._matcher.path;
    return path.length > 0 ? path[path.length - 1].namespace : void 0;
  }
  /**
   * Get current node's attribute value.
   * @param {string} attrName
   * @returns {*}
   */
  getAttrValue(attrName) {
    const path = this._matcher.path;
    if (path.length === 0) return void 0;
    return path[path.length - 1].values?.[attrName];
  }
  /**
   * Check if current node has an attribute.
   * @param {string} attrName
   * @returns {boolean}
   */
  hasAttr(attrName) {
    const path = this._matcher.path;
    if (path.length === 0) return false;
    const current = path[path.length - 1];
    return current.values !== void 0 && attrName in current.values;
  }
  /**
   * Get the value of a "kept" attribute from the nearest ancestor (or
   * current node) that declared it via `push(tag, attrs, ns, { keep: [...] })`.
   * @param {string} attrName
   * @returns {*}
   */
  getAnyParentAttr(attrName) {
    return this._matcher.getAnyParentAttr(attrName);
  }
  /**
   * Check whether any ancestor (or the current node) kept the given
   * attribute via `push(tag, attrs, ns, { keep: [...] })`.
   * @param {string} attrName
   * @returns {boolean}
   */
  hasAnyParentAttr(attrName) {
    return this._matcher.hasAnyParentAttr(attrName);
  }
  /**
   * Get current node's sibling position (child index in parent).
   * @returns {number}
   */
  getPosition() {
    const path = this._matcher.path;
    if (path.length === 0) return -1;
    return path[path.length - 1].position ?? 0;
  }
  /**
   * Get current node's repeat counter (occurrence count of this tag name).
   * @returns {number}
   */
  getCounter() {
    const path = this._matcher.path;
    if (path.length === 0) return -1;
    return path[path.length - 1].counter ?? 0;
  }
  /**
   * Get current node's sibling index (alias for getPosition).
   * @returns {number}
   * @deprecated Use getPosition() or getCounter() instead
   */
  getIndex() {
    return this.getPosition();
  }
  /**
   * Get current path depth.
   * @returns {number}
   */
  getDepth() {
    return this._matcher.path.length;
  }
  /**
   * Get path as string.
   * @param {string} [separator] - Optional separator (uses default if not provided)
   * @param {boolean} [includeNamespace=true]
   * @returns {string}
   */
  toString(separator, includeNamespace = true) {
    return this._matcher.toString(separator, includeNamespace);
  }
  /**
   * Get path as array of tag names.
   * @returns {string[]}
   */
  toArray() {
    return this._matcher.path.map((n2) => n2.tag);
  }
  /**
   * Match current path against an Expression.
   * @param {Expression} expression
   * @returns {boolean}
   */
  matches(expression) {
    return this._matcher.matches(expression);
  }
  /**
   * Match any expression in the given set against the current path.
   * @param {ExpressionSet} exprSet
   * @returns {boolean}
   */
  matchesAny(exprSet) {
    return exprSet.matchesAny(this._matcher);
  }
};
var Matcher = class {
  /**
   * Create a new Matcher.
   * @param {Object} [options={}]
   * @param {string} [options.separator='.'] - Default path separator
   */
  constructor(options = {}) {
    this.separator = options.separator || ".";
    this.path = [];
    this.siblingStacks = [];
    this._pathStringCache = null;
    this._view = new MatcherView(this);
    this._keptAttrs = [];
  }
  /**
   * Push a new tag onto the path.
   * @param {string} tagName
   * @param {Object|null} [attrValues=null]
   * @param {string|null} [namespace=null]
   * @param {Object|null} [options=null]
   * @param {string[]} [options.keep] - Names of attributes (from attrValues)
   */
  push(tagName, attrValues = null, namespace = null, options = null) {
    this._pathStringCache = null;
    if (this.path.length > 0) {
      this.path[this.path.length - 1].values = void 0;
    }
    const currentLevel = this.path.length;
    let level = this.siblingStacks[currentLevel];
    if (!level) {
      level = { counts: /* @__PURE__ */ new Map(), total: 0 };
      this.siblingStacks[currentLevel] = level;
    }
    const siblingKey = namespace ? `${namespace}:${tagName}` : tagName;
    const counter = level.counts.get(siblingKey) || 0;
    const position = level.total;
    level.counts.set(siblingKey, counter + 1);
    level.total++;
    const node = {
      tag: tagName,
      position,
      counter
    };
    if (namespace !== null && namespace !== void 0) {
      node.namespace = namespace;
    }
    if (attrValues !== null && attrValues !== void 0) {
      node.values = attrValues;
    }
    this.path.push(node);
    const depth = this.path.length;
    const keep = options !== null ? options.keep : null;
    if (keep !== null && keep !== void 0 && keep.length > 0 && attrValues) {
      for (let i2 = 0; i2 < keep.length; i2++) {
        const name = keep[i2];
        if (attrValues[name] !== void 0) {
          this._keptAttrs.push({ depth, name, value: attrValues[name] });
        }
      }
    }
  }
  /**
   * Pop the last tag from the path.
   * @returns {Object|undefined} The popped node
   */
  pop() {
    if (this.path.length === 0) return void 0;
    this._pathStringCache = null;
    const node = this.path.pop();
    if (this.siblingStacks.length > this.path.length + 1) {
      this.siblingStacks.length = this.path.length + 1;
    }
    const poppedDepth = this.path.length + 1;
    while (this._keptAttrs.length > 0 && this._keptAttrs[this._keptAttrs.length - 1].depth >= poppedDepth) {
      this._keptAttrs.pop();
    }
    return node;
  }
  /**
   * Update current node's attribute values.
   * Useful when attributes are parsed after push.
   * @param {Object} attrValues
   */
  updateCurrent(attrValues) {
    if (this.path.length > 0) {
      const current = this.path[this.path.length - 1];
      if (attrValues !== null && attrValues !== void 0) {
        current.values = attrValues;
      }
    }
  }
  /**
   * Get current tag name.
   * @returns {string|undefined}
   */
  getCurrentTag() {
    return this.path.length > 0 ? this.path[this.path.length - 1].tag : void 0;
  }
  /**
   * Get current namespace.
   * @returns {string|undefined}
   */
  getCurrentNamespace() {
    return this.path.length > 0 ? this.path[this.path.length - 1].namespace : void 0;
  }
  /**
   * Get current node's attribute value.
   * @param {string} attrName
   * @returns {*}
   */
  getAttrValue(attrName) {
    if (this.path.length === 0) return void 0;
    return this.path[this.path.length - 1].values?.[attrName];
  }
  /**
   * Check if current node has an attribute.
   * @param {string} attrName
   * @returns {boolean}
   */
  hasAttr(attrName) {
    if (this.path.length === 0) return false;
    const current = this.path[this.path.length - 1];
    return current.values !== void 0 && attrName in current.values;
  }
  /**
   * Get the value of a "kept" attribute from the nearest ancestor (or
   * current node) that declared it via `push(tag, attrs, ns, { keep: [...] })`.
   * Unlike getAttrValue(), this works regardless of how deep the path has
   * gone since the attribute was pushed — but only for attribute names that
   * were explicitly marked with `keep` at push time. Cost is proportional to
   * the number of currently-kept attributes (typically 0-3), not path depth.
   * @param {string} attrName
   * @returns {*} the value, or undefined if no ancestor kept this attribute
   */
  getAnyParentAttr(attrName) {
    const kept = this._keptAttrs;
    for (let i2 = kept.length - 1; i2 >= 0; i2--) {
      if (kept[i2].name === attrName) return kept[i2].value;
    }
    return void 0;
  }
  /**
   * Check whether any ancestor (or the current node) kept the given
   * attribute via `push(tag, attrs, ns, { keep: [...] })`.
   * @param {string} attrName
   * @returns {boolean}
   */
  hasAnyParentAttr(attrName) {
    const kept = this._keptAttrs;
    for (let i2 = kept.length - 1; i2 >= 0; i2--) {
      if (kept[i2].name === attrName) return true;
    }
    return false;
  }
  /**
   * Get current node's sibling position (child index in parent).
   * @returns {number}
   */
  getPosition() {
    if (this.path.length === 0) return -1;
    return this.path[this.path.length - 1].position ?? 0;
  }
  /**
   * Get current node's repeat counter (occurrence count of this tag name).
   * @returns {number}
   */
  getCounter() {
    if (this.path.length === 0) return -1;
    return this.path[this.path.length - 1].counter ?? 0;
  }
  /**
   * Get current node's sibling index (alias for getPosition).
   * @returns {number}
   * @deprecated Use getPosition() or getCounter() instead
   */
  getIndex() {
    return this.getPosition();
  }
  /**
   * Get current path depth.
   * @returns {number}
   */
  getDepth() {
    return this.path.length;
  }
  /**
   * Get path as string.
   * @param {string} [separator] - Optional separator (uses default if not provided)
   * @param {boolean} [includeNamespace=true]
   * @returns {string}
   */
  toString(separator, includeNamespace = true) {
    const sep3 = separator || this.separator;
    const isDefault = sep3 === this.separator && includeNamespace === true;
    if (isDefault) {
      if (this._pathStringCache !== null) {
        return this._pathStringCache;
      }
      const result = this.path.map(
        (n2) => n2.namespace ? `${n2.namespace}:${n2.tag}` : n2.tag
      ).join(sep3);
      this._pathStringCache = result;
      return result;
    }
    return this.path.map(
      (n2) => includeNamespace && n2.namespace ? `${n2.namespace}:${n2.tag}` : n2.tag
    ).join(sep3);
  }
  /**
   * Get path as array of tag names.
   * @returns {string[]}
   */
  toArray() {
    return this.path.map((n2) => n2.tag);
  }
  /**
   * Reset the path to empty.
   */
  reset() {
    this._pathStringCache = null;
    this.path = [];
    this.siblingStacks = [];
    this._keptAttrs = [];
  }
  /**
   * Match current path against an Expression.
   * @param {Expression} expression
   * @returns {boolean}
   */
  matches(expression) {
    const segments = expression.segments;
    if (segments.length === 0) {
      return false;
    }
    if (expression.hasDeepWildcard()) {
      return this._matchWithDeepWildcard(segments);
    }
    return this._matchSimple(segments);
  }
  /**
   * @private
   */
  _matchSimple(segments) {
    if (this.path.length !== segments.length) {
      return false;
    }
    for (let i2 = 0; i2 < segments.length; i2++) {
      if (!this._matchSegment(segments[i2], this.path[i2], i2 === this.path.length - 1)) {
        return false;
      }
    }
    return true;
  }
  /**
   * @private
   */
  _matchWithDeepWildcard(segments) {
    let pathIdx = this.path.length - 1;
    let segIdx = segments.length - 1;
    while (segIdx >= 0 && pathIdx >= 0) {
      const segment = segments[segIdx];
      if (segment.type === "deep-wildcard") {
        segIdx--;
        if (segIdx < 0) {
          return true;
        }
        const nextSeg = segments[segIdx];
        let found = false;
        for (let i2 = pathIdx; i2 >= 0; i2--) {
          if (this._matchSegment(nextSeg, this.path[i2], i2 === this.path.length - 1)) {
            pathIdx = i2 - 1;
            segIdx--;
            found = true;
            break;
          }
        }
        if (!found) {
          return false;
        }
      } else {
        if (!this._matchSegment(segment, this.path[pathIdx], pathIdx === this.path.length - 1)) {
          return false;
        }
        pathIdx--;
        segIdx--;
      }
    }
    return segIdx < 0;
  }
  /**
   * @private
   */
  _matchSegment(segment, node, isCurrentNode) {
    if (segment.tag !== "*" && segment.tag !== node.tag) {
      return false;
    }
    if (segment.namespace !== void 0) {
      if (segment.namespace !== "*" && segment.namespace !== node.namespace) {
        return false;
      }
    }
    if (segment.attrName !== void 0) {
      if (!isCurrentNode) {
        return false;
      }
      if (!node.values || !(segment.attrName in node.values)) {
        return false;
      }
      if (segment.attrValue !== void 0) {
        if (String(node.values[segment.attrName]) !== String(segment.attrValue)) {
          return false;
        }
      }
    }
    if (segment.position !== void 0) {
      if (!isCurrentNode) {
        return false;
      }
      const counter = node.counter ?? 0;
      if (segment.position === "first" && counter !== 0) {
        return false;
      } else if (segment.position === "odd" && counter % 2 !== 1) {
        return false;
      } else if (segment.position === "even" && counter % 2 !== 0) {
        return false;
      } else if (segment.position === "nth" && counter !== segment.positionValue) {
        return false;
      }
    }
    return true;
  }
  /**
   * Match any expression in the given set against the current path.
   * @param {ExpressionSet} exprSet
   * @returns {boolean}
   */
  matchesAny(exprSet) {
    return exprSet.matchesAny(this);
  }
  /**
   * Create a snapshot of current state.
   * @returns {Object}
   */
  snapshot() {
    return {
      path: this.path.map((node) => ({ ...node })),
      siblingStacks: this.siblingStacks.map((level) => level ? { counts: new Map(level.counts), total: level.total } : level),
      keptAttrs: this._keptAttrs.map((entry) => ({ ...entry }))
    };
  }
  /**
   * Restore state from snapshot.
   * @param {Object} snapshot
   */
  restore(snapshot) {
    this._pathStringCache = null;
    this.path = snapshot.path.map((node) => ({ ...node }));
    this.siblingStacks = snapshot.siblingStacks.map((level) => level ? { counts: new Map(level.counts), total: level.total } : level);
    this._keptAttrs = (snapshot.keptAttrs || []).map((entry) => ({ ...entry }));
  }
  /**
   * Return the read-only {@link MatcherView} for this matcher.
   *
   * The same instance is returned on every call — no allocation occurs.
   * It always reflects the current parser state and is safe to pass to
   * user callbacks without risk of accidental mutation.
   *
   * @returns {MatcherView}
   *
   * @example
   * const view = matcher.readOnly();
   * // pass view to callbacks — it stays in sync automatically
   * view.matches(expr);       // ✓
   * view.getCurrentTag();     // ✓
   * // view.push(...)         // ✗ method does not exist — caught by TypeScript
   */
  readOnly() {
    return this._view;
  }
};

// node_modules/is-unsafe/src/contexts/html.js
var HTML_PATTERNS = [
  {
    id: "html-script-open",
    description: "<script opening tag",
    pattern: /<script[\s>/]/i
  },
  {
    id: "html-script-close",
    description: "</script closing tag",
    pattern: /<\/script[\s>]/i
  },
  {
    id: "html-javascript-protocol",
    description: "javascript: URI scheme (with optional whitespace/encoding)",
    // Handles j&#x61;vascript:, j\u0061vascript:, and whitespace variants
    pattern: /j[\t\n\r ]*a[\t\n\r ]*v[\t\n\r ]*a[\t\n\r ]*s[\t\n\r ]*c[\t\n\r ]*r[\t\n\r ]*i[\t\n\r ]*p[\t\n\r ]*t[\t\n\r ]*:/i
  },
  {
    id: "html-vbscript-protocol",
    description: "vbscript: URI scheme",
    pattern: /vbscript[\t\n\r ]*:/i
  },
  {
    id: "html-data-html",
    description: "data:text/html URI \u2014 can execute scripts in browsers",
    pattern: /data[\t\n\r ]*:[\t\n\r ]*text\/html/i
  },
  {
    id: "html-data-xhtml",
    description: "data:application/xhtml+xml URI",
    pattern: /data[\t\n\r ]*:[\t\n\r ]*application\/xhtml/i
  },
  {
    id: "html-data-svg",
    description: "data:image/svg+xml URI \u2014 can execute scripts",
    pattern: /data[\t\n\r ]*:[\t\n\r ]*image\/svg\+xml/i
  },
  {
    id: "html-inline-event-handler",
    description: "Inline event handler attributes: onclick=, onerror=, onload=, etc.",
    // \bon ensures we match a word boundary so "phonetic=" is not caught
    pattern: /\bon\w{1,30}\s*=/i
  },
  {
    id: "html-entity-obfuscated-script",
    description: "HTML-entity-encoded <script (e.g. &#x3C;script or &lt;script)",
    // Entities include optional trailing semicolon: &#x3C; or &#x3C (both valid in HTML5)
    pattern: /(?:&#x0*3[Cc];?|&#0*60;?|&lt;)\s*script/i
  },
  {
    id: "html-entity-obfuscated-javascript",
    description: 'HTML-entity-encoded javascript: (partial \u2014 catches common &#106; or &#x6a; for "j")',
    pattern: /(?:&#x0*6[Aa];?|&#0*106;?)\s*(?:&#x0*61;?|a)[\s\S]{0,80}script\s*:/i
  },
  {
    id: "html-style-expression",
    description: "CSS expression() \u2014 IE-era code execution in style attributes",
    pattern: /style[\s\S]{0,20}expression\s*\(/i
  },
  {
    id: "html-object-embed",
    description: "<object or <embed tags that can load active content",
    pattern: /<(?:object|embed)[\s>/]/i
  },
  {
    id: "html-base-tag",
    description: "<base href= \u2014 can hijack all relative URLs on a page",
    pattern: /<base[\s>]/i
  },
  {
    id: "html-meta-refresh",
    description: '<meta http-equiv="refresh" \u2014 can redirect users',
    pattern: /<meta[\s\S]{0,40}http-equiv[\s\S]{0,20}refresh/i
  },
  {
    id: "html-srcdoc",
    description: "srcdoc= attribute on iframes \u2014 embeds HTML that can run scripts",
    pattern: /srcdoc\s*=/i
  },
  {
    id: "html-iframe",
    description: "<iframe tag",
    pattern: /<iframe[\s>/]/i
  },
  {
    id: "html-form",
    description: "<form tag \u2014 can be used for phishing / credential harvesting injection",
    pattern: /<form[\s>/]/i
  }
];
var html_default = HTML_PATTERNS;

// node_modules/is-unsafe/src/contexts/xml.js
var XML_PATTERNS = [
  {
    id: "xml-cdata-injection",
    description: "CDATA section injection: <![CDATA[ breaks out of text node context",
    pattern: /<!\[CDATA\[/i
  },
  {
    id: "xml-cdata-close",
    description: "CDATA close sequence: ]]> can terminate an enclosing CDATA section",
    pattern: /\]\]>/
  },
  {
    id: "xml-processing-instruction",
    description: "XML processing instruction: <?xml-stylesheet or <?php etc.",
    pattern: /<\?(?:xml[\- ]|php|asp)/i
  },
  {
    id: "xml-doctype-injection",
    description: "DOCTYPE declaration embedded in content \u2014 can define entities",
    // Match <!DOCTYPE followed by end-of-string, whitespace, or [ (internal subset)
    pattern: /<!DOCTYPE(?:[\s[]|$)/i
  },
  {
    id: "xml-entity-system",
    description: "SYSTEM keyword \u2014 used in external entity declarations (XXE)",
    pattern: /\bSYSTEM\s+["']/i
  },
  {
    id: "xml-entity-public",
    description: "PUBLIC keyword \u2014 used in external entity declarations (XXE)",
    pattern: /\bPUBLIC\s+["']/i
  },
  {
    id: "xml-entity-declaration",
    description: "<!ENTITY declaration \u2014 defines entities, potential XXE or entity expansion",
    pattern: /<!ENTITY[\s%]/i
  },
  {
    id: "xml-billion-laughs",
    description: "Entity reference chaining / billion laughs: repeated &eX; style references",
    // Heuristic: 3+ consecutive entity refs suggests expansion attack
    pattern: /(?:&\w{1,20};){3,}/
  },
  {
    id: "xml-namespace-confusion",
    description: "xmlns: attribute injection \u2014 can redefine namespaces to confuse parsers",
    // pattern: /\bxmlns\s*(?::\w{1,40})?\s*=/i,
    pattern: /\bxmlns(?::\w{1,40})?\s*=/i
  },
  {
    id: "xml-comment-injection",
    description: "<!-- comment injection \u2014 can hide content from some parsers",
    pattern: /<!--/
  },
  {
    id: "xml-comment-close",
    description: "--> closes an enclosing XML comment",
    pattern: /-->/
  },
  {
    id: "xml-pi-close",
    description: "?> closes an enclosing processing instruction",
    pattern: /\?>/
  }
];
var xml_default = XML_PATTERNS;

// node_modules/is-unsafe/src/contexts/svg.js
var SVG_PATTERNS = [
  {
    id: "svg-script-element",
    description: "<script element inside SVG executes JavaScript",
    pattern: /<script[\s>/]/i
  },
  {
    id: "svg-xlink-href-javascript",
    description: "xlink:href with javascript: \u2014 classic SVG XSS via <a> or <use>",
    pattern: /xlink\s*:\s*href\s*=\s*["']?\s*javascript\s*:/i
  },
  {
    id: "svg-href-javascript",
    description: "href= with javascript: in SVG context (<a>, <animate>, etc.)",
    pattern: /href\s*=\s*["']?\s*javascript\s*:/i
  },
  {
    id: "svg-foreignobject",
    description: "<foreignObject embeds HTML inside SVG \u2014 can execute scripts",
    pattern: /<foreignObject[\s>/]/i
  },
  {
    id: "svg-use-external",
    description: "<use xlink:href or href pointing to external resource (non-fragment URL)",
    // Match <use with href= where the value starts with a non-# character (external URL)
    // [\"'][^#] catches quoted values not starting with #; [^\"'#\s>] catches unquoted
    pattern: /<use[\s\S]{0,60}(?:xlink\s*:\s*)?href\s*=\s*(?:["'][^#]|[^"'#\s>])/i
  },
  {
    id: "svg-animate-href",
    description: '<animate attributeName="href" \u2014 can dynamically change href to javascript:',
    pattern: /<animate[\s\S]{0,80}attributeName\s*=\s*["'][\s]*href["']/i
  },
  {
    id: "svg-animate-xlinkhref",
    description: '<animate attributeName="xlink:href"',
    pattern: /<animate[\s\S]{0,80}attributeName\s*=\s*["'][\s]*xlink\s*:\s*href["']/i
  },
  {
    id: "svg-set-javascript",
    description: '<set to="javascript:..." \u2014 sets an attribute to a javascript: URI',
    pattern: /<set[\s\S]{0,80}to\s*=\s*["']?\s*javascript\s*:/i
  },
  {
    id: "svg-event-handler",
    description: "SVG-specific event handler attributes: onload=, onerror=, onactivate=, etc.",
    pattern: /\bon(?:load|error|activate|begin|end|repeat|focus|blur|click|mouse\w{1,20}|key\w{1,20})\s*=/i
  },
  {
    id: "svg-handler-generic",
    description: "Generic on* handler catch-all for SVG attributes",
    pattern: /\bon\w{1,30}\s*=/i
  },
  {
    id: "svg-filter-feimage",
    description: "<feImage href= \u2014 filter primitive that can load external resources",
    pattern: /<feImage[\s\S]{0,80}(?:xlink\s*:\s*)?href\s*=/i
  },
  {
    id: "svg-image-external",
    description: "<image xlink:href with http/https or javascript protocol",
    pattern: /<image[\s\S]{0,80}(?:xlink\s*:\s*)?href\s*=\s*["']?\s*(?:https?|javascript)\s*:/i
  },
  {
    id: "svg-style-javascript",
    description: "style= attribute containing javascript: (e.g. background:url(javascript:...))",
    pattern: /style\s*=[\s\S]{0,60}javascript\s*:/i
  }
];
var svg_default = SVG_PATTERNS;

// node_modules/is-unsafe/src/contexts/sql.js
var SQL_PATTERNS = [
  {
    id: "sql-block-comment-open",
    description: "SQL block comment open: /* ... */ \u2014 unusual in legitimate user text",
    pattern: /\/\*/
  },
  {
    id: "sql-union-select",
    description: "UNION SELECT \u2014 most common SQL injection aggregation attack",
    pattern: /\bUNION\s{1,20}(?:ALL\s{1,20})?SELECT\b/i
  },
  {
    id: "sql-drop-table",
    description: "DROP TABLE \u2014 destructive DDL injection",
    pattern: /\bDROP\s{1,20}TABLE\b/i
  },
  {
    id: "sql-drop-database",
    description: "DROP DATABASE \u2014 destructive DDL injection",
    pattern: /\bDROP\s{1,20}DATABASE\b/i
  },
  {
    id: "sql-insert-into",
    description: "INSERT INTO \u2014 data injection",
    pattern: /\bINSERT\s{1,20}INTO\b/i
  },
  {
    id: "sql-delete-from",
    description: "DELETE FROM \u2014 data deletion injection",
    pattern: /\bDELETE\s{1,20}FROM\b/i
  },
  {
    id: "sql-update-set",
    description: "UPDATE ... SET \u2014 data modification injection",
    // Allows arbitrary content between UPDATE and SET (table name, alias, etc.)
    pattern: /\bUPDATE\b[\s\S]{1,60}\bSET\b/i
  },
  {
    id: "sql-exec-xp",
    description: "EXEC xp_ \u2014 MSSQL extended stored procedure execution",
    pattern: /\bEXEC(?:UTE)?\s{1,20}xp_/i
  },
  {
    id: "sql-tautology-string",
    description: `Classic string tautology: ' OR '1'='1 or " OR "1"="1"`,
    // Last quote is optional — injection may truncate it: ' OR '1'='1--
    pattern: /'\s{0,10}OR\s{0,10}'[^']{0,20}'\s*=\s*'[^']{0,20}/i
  },
  {
    id: "sql-tautology-numeric",
    description: "Numeric tautology: OR 1=1",
    pattern: /\bOR\s{1,10}1\s*=\s*1\b/i
  },
  {
    id: "sql-always-true-zero",
    description: "Numeric tautology: OR 0=0",
    pattern: /\bOR\s{1,10}0\s*=\s*0\b/i
  },
  {
    id: "sql-sleep-benchmark",
    description: "Time-based blind injection: SLEEP() or BENCHMARK()",
    pattern: /\b(?:SLEEP|BENCHMARK)\s*\(/i
  },
  {
    id: "sql-waitfor-delay",
    description: "MSSQL time-based blind injection: WAITFOR DELAY",
    pattern: /\bWAITFOR\s{1,20}DELAY\b/i
  },
  {
    id: "sql-char-function",
    description: "CHAR() function \u2014 used to obfuscate injected strings",
    pattern: /\bCHAR\s*\(\s*\d{1,3}/i
  },
  {
    id: "sql-information-schema",
    description: "INFORMATION_SCHEMA \u2014 reconnaissance query for table/column enumeration",
    pattern: /\bINFORMATION_SCHEMA\b/i
  }
];
var sql_default = SQL_PATTERNS;

// node_modules/is-unsafe/src/contexts/shell.js
var SHELL_PATTERNS = [
  {
    id: "shell-path-traversal-unix",
    description: "Unix path traversal: ../  \u2014 climbing the directory tree",
    pattern: /\.\.\//
  },
  {
    id: "shell-path-traversal-windows",
    description: "Windows path traversal: ..\\ \u2014 climbing the directory tree",
    pattern: /\.\.\\/
  },
  {
    id: "shell-path-traversal-encoded",
    description: "URL-encoded path traversal: %2e%2e or %2f variants",
    pattern: /%2e%2e|%2f\.\.|\.\.%2f/i
  },
  {
    id: "shell-null-byte",
    description: "Null byte injection: \\x00 or %00 \u2014 truncates strings in C-backed functions",
    pattern: /\x00|%00/
  },
  {
    id: "shell-semicolon",
    description: "Semicolon command separator: cmd1; cmd2",
    pattern: /;/
  },
  {
    id: "shell-pipe",
    description: "Pipe operator: cmd1 | cmd2",
    pattern: /\|/
  },
  {
    id: "shell-and-operator",
    description: "AND operator: cmd1 && cmd2",
    pattern: /&&/
  },
  {
    id: "shell-or-operator",
    description: "OR operator: cmd1 || cmd2",
    pattern: /\|\|/
  },
  {
    id: "shell-backtick",
    description: "Backtick command substitution: `cmd`",
    pattern: /`/
  },
  {
    id: "shell-dollar-paren",
    description: "Dollar-paren command substitution: $(cmd)",
    pattern: /\$\(/
  },
  {
    id: "shell-dollar-brace",
    description: "Dollar-brace variable expansion: ${var} \u2014 can be abused for injection",
    pattern: /\$\{/
  },
  {
    id: "shell-redirect-out",
    description: "Output redirection: cmd > file or cmd >> file",
    pattern: />{1,2}/
  },
  {
    id: "shell-redirect-in",
    description: "Input redirection: cmd < file",
    pattern: /</
  },
  {
    id: "shell-newline-injection",
    description: "Newline injection: \\n or \\r \u2014 can inject new shell commands",
    pattern: /[\n\r]/
  },
  {
    id: "shell-glob-star",
    description: "Glob expansion: * or ? \u2014 can expand to unintended files",
    // Only flag when combined with path separators to reduce false positives
    pattern: /[/\\][*?]/
  },
  {
    id: "shell-absolute-root",
    description: "Absolute root path injection: string starting with / or \\ (Windows UNC)",
    pattern: /^(?:\/|\\\\)/
  },
  {
    id: "shell-windows-drive",
    description: "Windows drive letter path injection: C:\\ or D:/",
    pattern: /^[a-zA-Z]:[/\\]/
  },
  {
    id: "shell-curl-wget",
    description: "curl/wget with URL or flags \u2014 can exfiltrate data or download payloads",
    // Require a URL scheme (http/https/ftp) or a flag (-) to reduce false positives
    // "curl is a tool" won't match; "curl http://..." or "curl -s ..." will
    pattern: /\b(?:curl|wget)\s+(?:https?:\/\/|ftp:\/\/|-)/i
  }
];
var shell_default = SHELL_PATTERNS;

// node_modules/is-unsafe/src/contexts/redos.js
var REDOS_PATTERNS = [
  {
    id: "redos-nested-quantifier-plus",
    description: "Nested + quantifier inside a group with outer quantifier: (a+)+, (.+b)*, etc.",
    // Matches any group containing a + quantifier, with an outer * or + — catches (a+)+, (.+b)*, etc.
    pattern: /\([^)]*\+[^)]*\)[+*]/
  },
  {
    id: "redos-nested-quantifier-star",
    description: "Nested * quantifier: (a*)* or (a*)+ \u2014 catastrophic backtracking",
    pattern: /\([^)]*\*[^)]*\)[*+]/
  },
  {
    id: "redos-nested-groups",
    description: "Doubly nested quantified groups: ((a+)+) \u2014 guaranteed catastrophic",
    pattern: /\(\([^)]{0,40}\)[+*]\)[+*]/
  },
  {
    id: "redos-alternation-overlap",
    description: "Overlapping alternation under quantifier: (a|a)+ \u2014 ambiguous NFA paths",
    // Detect repeated identical alternatives under a quantifier
    pattern: /\(([^|()]{1,20})\|(?:\1)(?:\|[^|()]{1,20}){0,5}\)[+*?]{1,2}/
  },
  {
    id: "redos-star-plus-concat",
    description: "(x*x)+ pattern \u2014 triggers super-linear backtracking",
    pattern: /\([^)]{0,10}\*[^)]{0,10}\)[+*]/
  },
  {
    id: "redos-dot-star-greedy",
    description: "(.*){n,} or (.+){n,} \u2014 repeated greedy dot quantifiers",
    pattern: /\(\.[*+]\)\{?\d/
  },
  {
    id: "redos-large-repetition",
    description: "Very large fixed or range repetition count {1000,} or {1000,n} \u2014 denial of service via backtracking",
    // Matches { followed by 4+ digits (≥1000), then optional ,digits }
    pattern: /\{\d{4,}(?:,\d*)?\}/
  },
  {
    id: "redos-catastrophic-alternation",
    description: "Long alternation with many similar branches \u2014 polynomial backtracking risk",
    // Heuristic: 10+ pipe-separated alternatives in a single group
    pattern: /\([^)]{0,200}(?:\|[^|)]{0,50}){9,}\)/
  }
];
var redos_default = REDOS_PATTERNS;

// node_modules/is-unsafe/src/contexts/nosql.js
var sep = `["'\\s]*:`;
var NOSQL_PATTERNS = [
  // ─── MongoDB $ operator injection ────────────────────────────────────────
  {
    id: "nosql-where-operator",
    description: "$where \u2014 executes arbitrary JavaScript server-side in MongoDB",
    pattern: new RegExp(`\\$where${sep}`, "i")
  },
  {
    id: "nosql-ne-operator",
    description: '$ne \u2014 "not equal" operator used to bypass equality checks',
    pattern: new RegExp(`\\$ne${sep}`, "i")
  },
  {
    id: "nosql-gt-operator",
    description: '$gt \u2014 "greater than" used to bypass password/value checks',
    pattern: new RegExp(`\\$gte?${sep}`, "i")
  },
  {
    id: "nosql-lt-operator",
    description: '$lt / $lte \u2014 "less than" bypass variants',
    pattern: new RegExp(`\\$lte?${sep}`, "i")
  },
  {
    id: "nosql-regex-operator",
    description: "$regex \u2014 can be used to extract data character by character (blind injection)",
    pattern: new RegExp(`\\$regex${sep}`, "i")
  },
  {
    id: "nosql-or-operator",
    description: "$or \u2014 logical OR; used to create always-true conditions",
    pattern: new RegExp(`\\$or${sep}\\s*\\[`, "i")
  },
  {
    id: "nosql-and-operator",
    description: "$and \u2014 logical AND operator injection",
    pattern: new RegExp(`\\$and${sep}\\s*\\[`, "i")
  },
  {
    id: "nosql-nor-operator",
    description: "$nor \u2014 logical NOR operator injection",
    pattern: new RegExp(`\\$nor${sep}\\s*\\[`, "i")
  },
  {
    id: "nosql-exists-operator",
    description: "$exists \u2014 can enumerate fields to determine schema",
    pattern: new RegExp(`\\$exists${sep}`, "i")
  },
  {
    id: "nosql-in-operator",
    description: "$in \u2014 matches any value in a list; can enumerate values",
    pattern: new RegExp(`\\$in${sep}\\s*\\[`, "i")
  },
  {
    id: "nosql-expr-operator",
    description: "$expr \u2014 allows aggregation expressions in queries (MongoDB 3.6+)",
    pattern: new RegExp(`\\$expr${sep}`, "i")
  },
  {
    id: "nosql-function-operator",
    description: "$function \u2014 executes arbitrary JavaScript in MongoDB 4.4+",
    pattern: new RegExp(`\\$function${sep}`, "i")
  },
  {
    id: "nosql-accumulator-operator",
    description: "$accumulator \u2014 custom aggregation with arbitrary JS execution",
    pattern: new RegExp(`\\$accumulator${sep}`, "i")
  },
  // ─── Prototype pollution ─────────────────────────────────────────────────
  {
    id: "nosql-proto-pollution",
    description: "__proto__ \u2014 prototype pollution via object key injection",
    pattern: /__proto__/
  },
  {
    id: "nosql-constructor-prototype",
    description: "constructor.prototype \u2014 alternative prototype pollution vector (dot notation or JSON key)",
    // Matches dot-notation (obj.constructor.prototype) and JSON key adjacency
    // ("constructor": {"prototype": ...})
    pattern: /constructor[\s"':.,{\[]*prototype/i
  },
  {
    id: "nosql-proto-bracket",
    description: '["__proto__"] \u2014 bracket-notation prototype pollution',
    pattern: /\[["']__proto__["']\]/
  }
];
var nosql_default = NOSQL_PATTERNS;

// node_modules/is-unsafe/src/contexts/log.js
var LOG_PATTERNS = [
  // ─── CRLF / newline injection ─────────────────────────────────────────────
  {
    id: "log-crlf-injection",
    description: "CRLF injection: literal \\r or \\n embeds fake log lines",
    pattern: /[\r\n]/
  },
  {
    id: "log-url-encoded-crlf",
    description: "URL-encoded CRLF: %0d, %0a, %0D, %0A \u2014 decoded by some log parsers",
    pattern: /%0[dDaA]/
  },
  {
    id: "log-unicode-newline",
    description: "Unicode newline variants: U+2028 (line separator), U+2029 (paragraph separator)",
    pattern: /[\u2028\u2029]/
  },
  // ─── Log4Shell / JNDI injection (CVE-2021-44228) ─────────────────────────
  {
    id: "log-log4shell-jndi",
    description: "Log4Shell: ${jndi:...} triggers remote code execution in Apache Log4j",
    pattern: /\$\{jndi\s*:/i
  },
  {
    id: "log-log4shell-obfuscated",
    description: "Obfuscated Log4Shell: ${::-j}... lookup-bypass prefix used to evade WAF detection",
    // ${::- is the Log4j lookup-bypass escape sequence; presence alone is suspicious
    pattern: /\$\{::-/
  },
  {
    id: "log-log4j-lookup",
    description: "Log4j lookup syntax: ${env:...}, ${sys:...}, ${ctx:...} \u2014 data exfiltration",
    pattern: /\$\{(?:env|sys|ctx|main|map|sd|web|docker|k8s|spring)\s*:/i
  },
  // ─── Server-Side Template Injection (SSTI) in log messages ───────────────
  {
    id: "log-ssti-double-brace",
    description: "SSTI double-brace: {{expression}} \u2014 Jinja2, Twig, Handlebars, etc.",
    pattern: /\{\{[\s\S]{0,80}\}\}/
  },
  {
    id: "log-ssti-hash-brace",
    description: "SSTI hash-brace: #{expression} \u2014 Thymeleaf, Velocity, Ruby ERB",
    pattern: /#\{[\s\S]{0,80}\}/
  },
  {
    id: "log-ssti-dollar-brace",
    description: "SSTI/EL injection: ${expression with operators or method calls} \u2014 JSP EL, Freemarker, SpEL",
    // Require that the ${...} content looks like an expression, not a plain variable name.
    // Flags if the content contains: . ( * + operators, or known SSTI keywords.
    // This avoids flagging ${PATH}, ${HOME} etc. (plain shell variables).
    pattern: /\$\{[^}]*(?:\.|\(|\*|\+|\bclass\b|\bruntime\b|\bprocess\b|\bexec\b)[^}]{0,80}\}/i
  },
  {
    id: "log-ssti-percent-tag",
    description: "SSTI ERB/ASP tag: <%= expression %> \u2014 Ruby ERB, ASP",
    pattern: /<%=[\s\S]{0,80}%>/
  },
  // ─── Null byte ────────────────────────────────────────────────────────────
  {
    id: "log-null-byte",
    description: "Null byte: \\x00 or %00 \u2014 can truncate log entries in C-backed loggers",
    pattern: /\x00|%00/
  },
  // ─── ANSI escape injection ────────────────────────────────────────────────
  {
    id: "log-ansi-escape",
    description: "ANSI escape sequence: ESC[ \u2014 can manipulate terminal output when logs are tailed",
    pattern: /\x1b\[/
  }
];
var log_default = LOG_PATTERNS;

// node_modules/is-unsafe/src/contexts/sql-strict.js
var SQL_STRICT_EXTRA = [
  {
    id: "sql-line-comment",
    description: "SQL line comment: -- followed by whitespace or end of string",
    pattern: /--(?:\s|$)/
  },
  {
    id: "sql-stacked-query",
    description: "Stacked queries: semicolon immediately followed by a SQL keyword",
    pattern: /;\s{0,10}(?:SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC)\b/i
  },
  {
    id: "sql-hex-encoding",
    description: "Hex-encoded string injection: 0x41414141 style (MySQL)",
    pattern: /\b0x[0-9a-f]{4,}/i
  }
];
var SQL_STRICT_PATTERNS = [...sql_default, ...SQL_STRICT_EXTRA];
var sql_strict_default = SQL_STRICT_PATTERNS;

// node_modules/is-unsafe/src/util/decode-entities.js
var NAMED = Object.freeze({
  colon: ":",
  Tab: "	",
  NewLine: "\n"
});
var ENTITY_RE = /&(?:#[xX]0*([0-9a-fA-F]{1,6});?|#0*([0-9]{1,7});?|([a-zA-Z][a-zA-Z0-9]{1,15});)/g;
function decodeEntities(input) {
  if (input.indexOf("&") === -1) return input;
  return input.replace(ENTITY_RE, (match, hex, dec, name) => {
    if (name !== void 0) {
      return Object.prototype.hasOwnProperty.call(NAMED, name) ? NAMED[name] : match;
    }
    const cp = hex !== void 0 ? parseInt(hex, 16) : parseInt(dec, 10);
    if (!Number.isFinite(cp) || cp > 1114111) return match;
    return String.fromCodePoint(cp);
  });
}

// node_modules/is-unsafe/src/index.js
html_default.label = "HTML";
xml_default.label = "XML";
svg_default.label = "SVG";
html_default.decodeEntities = true;
xml_default.decodeEntities = true;
svg_default.decodeEntities = true;
sql_default.label = "SQL";
sql_strict_default.label = "SQL-STRICT";
shell_default.label = "SHELL";
redos_default.label = "REDOS";
nosql_default.label = "NOSQL";
log_default.label = "LOG";
var VALID_CONTEXTS = Object.freeze({
  HTML: html_default,
  XML: xml_default,
  SVG: svg_default,
  SQL: sql_default,
  "SQL-STRICT": sql_strict_default,
  SHELL: shell_default,
  REDOS: redos_default,
  NOSQL: nosql_default,
  LOG: log_default
});
function assertString(value) {
  if (typeof value !== "string") {
    throw new TypeError(
      `is-unsafe: first argument must be a string, got ${typeof value}`
    );
  }
}
function assertContext(context) {
  if (context instanceof RegExp) return;
  if (Array.isArray(context)) {
    if (context.length === 0) {
      throw new TypeError("is-unsafe: context must not be an empty array");
    }
    if (Array.isArray(context[0])) {
      for (const list of context) {
        if (!Array.isArray(list) || list.length === 0) {
          throw new TypeError(
            "is-unsafe: each context in the array must be a non-empty pattern array (PatternList)"
          );
        }
      }
    }
    return;
  }
  throw new TypeError(
    `is-unsafe: second argument must be a PatternList (e.g. HTML), an array of PatternLists (e.g. [HTML, XML]), or a RegExp. Got: ${typeof context}`
  );
}
function normalise(context) {
  if (context instanceof RegExp) return { lists: null, regex: context };
  if (Array.isArray(context[0])) return { lists: context, regex: null };
  return { lists: [context], regex: null };
}
function decodedCopy(value, list) {
  if (!list.decodeEntities) return null;
  const decoded = decodeEntities(value);
  return decoded === value ? null : decoded;
}
function matchList(value, list) {
  const label = list.label ?? "CUSTOM";
  const decoded = decodedCopy(value, list);
  for (const rule of list) {
    if (rule.pattern.test(value) || decoded !== null && rule.pattern.test(decoded)) {
      return { context: label, id: rule.id, description: rule.description, pattern: rule.pattern };
    }
  }
  return null;
}
function isUnsafe(value, context) {
  assertString(value);
  assertContext(context);
  const { lists, regex } = normalise(context);
  if (regex) return regex.test(value);
  for (const list of lists) {
    if (matchList(value, list) !== null) return true;
  }
  return false;
}

// node_modules/fast-xml-parser/src/xmlparser/OrderedObjParser.js
function extractRawAttributes(prefixedAttrs, options) {
  if (!prefixedAttrs) return {};
  const attrs = options.attributesGroupName ? prefixedAttrs[options.attributesGroupName] : prefixedAttrs;
  if (!attrs) return {};
  const rawAttrs = {};
  for (const key in attrs) {
    if (key.startsWith(options.attributeNamePrefix)) {
      const rawName = key.substring(options.attributeNamePrefix.length);
      rawAttrs[rawName] = attrs[key];
    } else {
      rawAttrs[key] = attrs[key];
    }
  }
  return rawAttrs;
}
function extractNamespace(rawTagName) {
  if (!rawTagName || typeof rawTagName !== "string") return void 0;
  const colonIndex = rawTagName.indexOf(":");
  if (colonIndex !== -1 && colonIndex > 0) {
    const ns = rawTagName.substring(0, colonIndex);
    if (ns !== "xmlns") {
      return ns;
    }
  }
  return void 0;
}
var OrderedObjParser = class {
  constructor(options, externalEntities) {
    this.options = options;
    this.currentNode = null;
    this.tagsNodeStack = [];
    this.parseXml = parseXml;
    this.parseTextData = parseTextData;
    this.resolveNameSpace = resolveNameSpace;
    this.buildAttributesMap = buildAttributesMap;
    this.isItStopNode = isItStopNode;
    this.replaceEntitiesValue = replaceEntitiesValue;
    this.readStopNodeData = readStopNodeData;
    this.saveTextToParentTag = saveTextToParentTag;
    this.addChild = addChild;
    this.ignoreAttributesFn = getIgnoreAttributesFn(this.options.ignoreAttributes);
    this.entityExpansionCount = 0;
    this.currentExpandedLength = 0;
    this.doctypefound = false;
    let namedEntities = { ...XML };
    if (this.options.entityDecoder) {
      this.entityDecoder = this.options.entityDecoder;
    } else {
      if (typeof this.options.htmlEntities === "object") namedEntities = this.options.htmlEntities;
      else if (this.options.htmlEntities === true) namedEntities = { ...COMMON_HTML, ...CURRENCY };
      this.entityDecoder = new EntityDecoder({
        namedEntities: { ...namedEntities, ...externalEntities },
        numericAllowed: this.options.htmlEntities,
        limit: {
          maxTotalExpansions: this.options.processEntities.maxTotalExpansions,
          maxExpandedLength: this.options.processEntities.maxExpandedLength,
          applyLimitsTo: this.options.processEntities.appliesTo
        },
        // onExternalEntity: (name, value) => isUnsafe(value) ? 'block' : 'allow',
        onInputEntity: (name, value) => (
          //TODO: VALID_CONTEXTS.HTML should be set only if this.options.htmlEntities
          isUnsafe(value, [html_default, xml_default]) ? ENTITY_ACTION.BLOCK : ENTITY_ACTION.ALLOW
        )
        //postCheck: resolved => resolved
      });
    }
    this.matcher = new Matcher();
    this.readonlyMatcher = this.matcher.readOnly();
    this.isCurrentNodeStopNode = false;
    this.stopNodeExpressionsSet = new ExpressionSet();
    const stopNodesOpts = this.options.stopNodes;
    if (stopNodesOpts && stopNodesOpts.length > 0) {
      for (let i2 = 0; i2 < stopNodesOpts.length; i2++) {
        const stopNodeExp = stopNodesOpts[i2];
        if (typeof stopNodeExp === "string") {
          this.stopNodeExpressionsSet.add(new Expression(stopNodeExp));
        } else if (stopNodeExp instanceof Expression) {
          this.stopNodeExpressionsSet.add(stopNodeExp);
        }
      }
      this.stopNodeExpressionsSet.seal();
    }
  }
};
function parseTextData(val, tagName, jPath, dontTrim, hasAttributes, isLeafNode, escapeEntities) {
  const options = this.options;
  if (val !== void 0) {
    if (options.trimValues && !dontTrim) {
      val = val.trim();
    }
    if (val.length > 0) {
      if (!escapeEntities) val = this.replaceEntitiesValue(val, tagName, jPath);
      const jPathOrMatcher = options.jPath ? jPath.toString() : jPath;
      const newval = options.tagValueProcessor(tagName, val, jPathOrMatcher, hasAttributes, isLeafNode);
      if (newval === null || newval === void 0) {
        return val;
      } else if (typeof newval !== typeof val || newval !== val) {
        return newval;
      } else if (options.trimValues) {
        return parseValue(val, options.parseTagValue, options.numberParseOptions);
      } else {
        const trimmedVal = val.trim();
        if (trimmedVal === val) {
          return parseValue(val, options.parseTagValue, options.numberParseOptions);
        } else {
          return val;
        }
      }
    }
  }
}
function resolveNameSpace(tagname) {
  if (this.options.removeNSPrefix) {
    const tags = tagname.split(":");
    const prefix = tagname.charAt(0) === "/" ? "/" : "";
    if (tags[0] === "xmlns") {
      return "";
    }
    if (tags.length === 2) {
      tagname = prefix + tags[1];
    }
  }
  return tagname;
}
var attrsRegx = /([^\s=]+)\s*(=\s*(?:"([^"]*)"|'([^']*)'))?/gm;
function attrValue(match) {
  return match[3] !== void 0 ? match[3] : match[4];
}
function buildAttributesMap(attrStr, jPath, tagName, force = false) {
  const options = this.options;
  if (force === true || options.ignoreAttributes !== true && typeof attrStr === "string") {
    const matches = getAllMatches(attrStr, attrsRegx);
    const len = matches.length;
    const attrs = {};
    const processedVals = new Array(len);
    let hasRawAttrs = false;
    const rawAttrsForMatcher = {};
    for (let i2 = 0; i2 < len; i2++) {
      const attrName = this.resolveNameSpace(matches[i2][1]);
      const oldVal = attrValue(matches[i2]);
      if (attrName.length && oldVal !== void 0) {
        let val = oldVal;
        if (options.trimValues) val = val.trim();
        val = this.replaceEntitiesValue(val, tagName, this.readonlyMatcher);
        processedVals[i2] = val;
        rawAttrsForMatcher[attrName] = val;
        hasRawAttrs = true;
      }
    }
    if (hasRawAttrs && typeof jPath === "object" && jPath.updateCurrent) {
      jPath.updateCurrent(rawAttrsForMatcher);
    }
    const jPathStr = options.jPath ? jPath.toString() : this.readonlyMatcher;
    let hasAttrs = false;
    for (let i2 = 0; i2 < len; i2++) {
      const attrName = this.resolveNameSpace(matches[i2][1]);
      if (this.ignoreAttributesFn(attrName, jPathStr)) continue;
      let aName = options.attributeNamePrefix + attrName;
      if (attrName.length) {
        if (options.transformAttributeName) {
          aName = options.transformAttributeName(aName);
        }
        aName = sanitizeName(aName, options);
        if (attrValue(matches[i2]) !== void 0) {
          const oldVal = processedVals[i2];
          const newVal = options.attributeValueProcessor(attrName, oldVal, jPathStr);
          if (newVal === null || newVal === void 0) {
            attrs[aName] = oldVal;
          } else if (typeof newVal !== typeof oldVal || newVal !== oldVal) {
            attrs[aName] = newVal;
          } else {
            attrs[aName] = parseValue(oldVal, options.parseAttributeValue, options.numberParseOptions);
          }
          hasAttrs = true;
        } else if (options.allowBooleanAttributes) {
          attrs[aName] = true;
          hasAttrs = true;
        }
      }
    }
    if (!hasAttrs) return;
    if (options.attributesGroupName && !options.preserveOrder) {
      const attrCollection = {};
      attrCollection[options.attributesGroupName] = attrs;
      return attrCollection;
    }
    return attrs;
  }
}
var parseXml = function(xmlData) {
  const options = this.options;
  const crlfPositions = options.captureMetaData ? [] : void 0;
  xmlData = xmlData.replace(/\r\n?/g, options.captureMetaData ? (newline, index) => {
    if (newline.length === 2) {
      crlfPositions.push(index - crlfPositions.length);
    }
    return "\n";
  } : "\n");
  const xmlObj = new XmlNode("!xml");
  let currentNode = xmlObj;
  let textData = "";
  this.matcher.reset();
  this.entityDecoder.reset();
  this.entityExpansionCount = 0;
  this.currentExpandedLength = 0;
  this.doctypefound = false;
  const docTypeReader = new DocTypeReader(options.processEntities);
  const xmlLen = xmlData.length;
  for (let i2 = 0; i2 < xmlLen; i2++) {
    const ch = xmlData[i2];
    if (ch === "<") {
      const c1 = xmlData.charCodeAt(i2 + 1);
      if (c1 === 47) {
        const closeIndex = findClosingIndex(xmlData, ">", i2, "Closing Tag is not closed.");
        let tagName = xmlData.substring(i2 + 2, closeIndex).trim();
        if (options.removeNSPrefix) {
          const colonIndex = tagName.indexOf(":");
          if (colonIndex !== -1) {
            tagName = tagName.substr(colonIndex + 1);
          }
        }
        tagName = transformTagName(options.transformTagName, tagName, "", options).tagName;
        if (currentNode) {
          textData = this.saveTextToParentTag(textData, currentNode, this.readonlyMatcher);
        }
        const lastTagName = this.matcher.getCurrentTag();
        if (tagName && options.unpairedTagsSet.has(tagName)) {
          throw new Error(`Unpaired tag can not be used as closing tag: </${tagName}>`);
        }
        if (lastTagName && options.unpairedTagsSet.has(lastTagName)) {
          this.matcher.pop();
          this.tagsNodeStack.pop();
        }
        this.matcher.pop();
        this.isCurrentNodeStopNode = false;
        currentNode = this.tagsNodeStack.pop() || xmlObj;
        if (options.captureMetaData && currentNode) {
          currentNode.addEndIndex(getOriginalIndex(closeIndex + 1, crlfPositions));
        }
        textData = "";
        i2 = closeIndex;
      } else if (c1 === 63) {
        let tagData = readTagExp(xmlData, i2, false, "?>");
        if (!tagData) throw new Error("Pi Tag is not closed.");
        textData = this.saveTextToParentTag(textData, currentNode, this.readonlyMatcher);
        const attsMap = this.buildAttributesMap(tagData.tagExp, this.matcher, tagData.tagName, true);
        if (attsMap) {
          const ver = attsMap[this.options.attributeNamePrefix + "version"];
          this.entityDecoder.setXmlVersion(Number(ver) || 1);
          docTypeReader.setXmlVersion(Number(ver) || 1);
        }
        if (options.ignoreDeclaration && tagData.tagName === "?xml" || options.ignorePiTags) {
        } else {
          const childNode = new XmlNode(tagData.tagName);
          childNode.add(options.textNodeName, "");
          if (tagData.tagName !== tagData.tagExp && tagData.attrExpPresent && options.ignoreAttributes !== true) {
            childNode[":@"] = attsMap;
          }
          const startIndex = options.captureMetaData ? getOriginalIndex(i2, crlfPositions) : i2;
          this.addChild(currentNode, childNode, this.readonlyMatcher, startIndex);
          if (options.captureMetaData) {
            currentNode.addEndIndex(getOriginalIndex(tagData.closeIndex + 2, crlfPositions));
          }
        }
        i2 = tagData.closeIndex + 1;
      } else if (c1 === 33 && xmlData.charCodeAt(i2 + 2) === 45 && xmlData.charCodeAt(i2 + 3) === 45) {
        const endIndex = findClosingIndex(xmlData, "-->", i2 + 4, "Comment is not closed.");
        if (options.commentPropName) {
          const comment = xmlData.substring(i2 + 4, endIndex - 2);
          textData = this.saveTextToParentTag(textData, currentNode, this.readonlyMatcher);
          currentNode.add(options.commentPropName, [{ [options.textNodeName]: comment }]);
        }
        i2 = endIndex;
      } else if (c1 === 33 && xmlData.charCodeAt(i2 + 2) === 68) {
        if (this.doctypefound) throw new Error("Multiple DOCTYPE declarations found.");
        this.doctypefound = true;
        const result = docTypeReader.readDocType(xmlData, i2);
        this.entityDecoder.addInputEntities(result.entities);
        i2 = result.i;
      } else if (c1 === 33 && xmlData.charCodeAt(i2 + 2) === 91) {
        const closeIndex = findClosingIndex(xmlData, "]]>", i2, "CDATA is not closed.") - 2;
        const tagExp = xmlData.substring(i2 + 9, closeIndex);
        textData = this.saveTextToParentTag(textData, currentNode, this.readonlyMatcher);
        let val = this.parseTextData(tagExp, currentNode.tagname, this.readonlyMatcher, true, false, true, true);
        if (val == void 0) val = "";
        if (options.cdataPropName) {
          currentNode.add(options.cdataPropName, [{ [options.textNodeName]: tagExp }]);
        } else {
          currentNode.add(options.textNodeName, val);
        }
        i2 = closeIndex + 2;
      } else {
        let result = readTagExp(xmlData, i2, options.removeNSPrefix);
        if (!result) {
          const context = xmlData.substring(Math.max(0, i2 - 50), Math.min(xmlLen, i2 + 50));
          throw new Error(`readTagExp returned undefined at position ${i2}. Context: "${context}"`);
        }
        let tagName = result.tagName;
        const rawTagName = result.rawTagName;
        let tagExp = result.tagExp;
        let attrExpPresent = result.attrExpPresent;
        let closeIndex = result.closeIndex;
        ({ tagName, tagExp } = transformTagName(options.transformTagName, tagName, tagExp, options));
        if (options.strictReservedNames && (tagName === options.commentPropName || tagName === options.cdataPropName || tagName === options.textNodeName || tagName === options.attributesGroupName)) {
          throw new Error(`Invalid tag name: ${tagName}`);
        }
        if (currentNode && textData) {
          if (currentNode.tagname !== "!xml") {
            textData = this.saveTextToParentTag(textData, currentNode, this.readonlyMatcher, false);
          }
        }
        const lastTag = currentNode;
        if (lastTag && options.unpairedTagsSet.has(lastTag.tagname)) {
          currentNode = this.tagsNodeStack.pop();
          this.matcher.pop();
        }
        let isSelfClosing = false;
        if (tagExp.length > 0 && tagExp.lastIndexOf("/") === tagExp.length - 1) {
          isSelfClosing = true;
          if (tagName[tagName.length - 1] === "/") {
            tagName = tagName.substr(0, tagName.length - 1);
            tagExp = tagName;
          } else {
            tagExp = tagExp.substr(0, tagExp.length - 1);
          }
          attrExpPresent = tagName !== tagExp;
        }
        let prefixedAttrs = null;
        let rawAttrs = {};
        let namespace = void 0;
        namespace = extractNamespace(rawTagName);
        if (tagName !== xmlObj.tagname) {
          this.matcher.push(tagName, {}, namespace);
        }
        if (tagName !== tagExp && attrExpPresent) {
          prefixedAttrs = this.buildAttributesMap(tagExp, this.matcher, tagName);
          if (prefixedAttrs) {
            rawAttrs = extractRawAttributes(prefixedAttrs, options);
          }
        }
        if (tagName !== xmlObj.tagname) {
          this.isCurrentNodeStopNode = this.isItStopNode();
        }
        const startIndex = options.captureMetaData ? getOriginalIndex(i2, crlfPositions) : i2;
        if (this.isCurrentNodeStopNode) {
          let tagContent = "";
          if (isSelfClosing) {
            i2 = result.closeIndex;
          } else if (options.unpairedTagsSet.has(tagName)) {
            i2 = result.closeIndex;
          } else {
            const result2 = this.readStopNodeData(xmlData, rawTagName, closeIndex + 1);
            if (!result2) throw new Error(`Unexpected end of ${rawTagName}`);
            i2 = result2.i;
            tagContent = result2.tagContent;
          }
          const childNode = new XmlNode(tagName);
          if (prefixedAttrs) {
            childNode[":@"] = prefixedAttrs;
          }
          childNode.add(options.textNodeName, tagContent);
          this.matcher.pop();
          this.isCurrentNodeStopNode = false;
          this.addChild(currentNode, childNode, this.readonlyMatcher, startIndex);
          if (options.captureMetaData) {
            currentNode.addEndIndex(getOriginalIndex(i2 + 1, crlfPositions));
          }
        } else {
          if (isSelfClosing) {
            ({ tagName, tagExp } = transformTagName(options.transformTagName, tagName, tagExp, options));
            const childNode = new XmlNode(tagName);
            if (prefixedAttrs) {
              childNode[":@"] = prefixedAttrs;
            }
            this.addChild(currentNode, childNode, this.readonlyMatcher, startIndex);
            if (options.captureMetaData) {
              currentNode.addEndIndex(getOriginalIndex(closeIndex + 1, crlfPositions));
            }
            this.matcher.pop();
            this.isCurrentNodeStopNode = false;
          } else if (options.unpairedTagsSet.has(tagName)) {
            const childNode = new XmlNode(tagName);
            if (prefixedAttrs) {
              childNode[":@"] = prefixedAttrs;
            }
            this.addChild(currentNode, childNode, this.readonlyMatcher, startIndex);
            if (options.captureMetaData) {
              currentNode.addEndIndex(getOriginalIndex(result.closeIndex + 1, crlfPositions));
            }
            this.matcher.pop();
            this.isCurrentNodeStopNode = false;
            i2 = result.closeIndex;
            continue;
          } else {
            const childNode = new XmlNode(tagName);
            if (this.tagsNodeStack.length > options.maxNestedTags) {
              throw new Error("Maximum nested tags exceeded");
            }
            this.tagsNodeStack.push(currentNode);
            if (prefixedAttrs) {
              childNode[":@"] = prefixedAttrs;
            }
            this.addChild(currentNode, childNode, this.readonlyMatcher, startIndex);
            currentNode = childNode;
          }
          textData = "";
          i2 = closeIndex;
        }
      }
    } else {
      textData += xmlData[i2];
    }
  }
  return xmlObj.child;
};
function getOriginalIndex(index, crlfPositions) {
  let low = 0;
  let high = crlfPositions.length;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (crlfPositions[middle] < index) low = middle + 1;
    else high = middle;
  }
  return index + low;
}
function addChild(currentNode, childNode, matcher, startIndex) {
  if (!this.options.captureMetaData) startIndex = void 0;
  const jPathOrMatcher = this.options.jPath ? matcher.toString() : matcher;
  const result = this.options.updateTag(childNode.tagname, jPathOrMatcher, childNode[":@"]);
  if (result === false) {
  } else if (typeof result === "string") {
    childNode.tagname = result;
    currentNode.addChild(childNode, startIndex);
  } else {
    currentNode.addChild(childNode, startIndex);
  }
}
function replaceEntitiesValue(val, tagName, jPath) {
  const entityConfig = this.options.processEntities;
  if (!entityConfig || !entityConfig.enabled) {
    return val;
  }
  if (entityConfig.allowedTags) {
    const jPathOrMatcher = this.options.jPath ? jPath.toString() : jPath;
    const allowed = Array.isArray(entityConfig.allowedTags) ? entityConfig.allowedTags.includes(tagName) : entityConfig.allowedTags(tagName, jPathOrMatcher);
    if (!allowed) {
      return val;
    }
  }
  if (entityConfig.tagFilter) {
    const jPathOrMatcher = this.options.jPath ? jPath.toString() : jPath;
    if (!entityConfig.tagFilter(tagName, jPathOrMatcher)) {
      return val;
    }
  }
  return this.entityDecoder.decode(val);
}
function saveTextToParentTag(textData, parentNode, matcher, isLeafNode) {
  if (textData) {
    if (isLeafNode === void 0) isLeafNode = parentNode.child.length === 0;
    textData = this.parseTextData(
      textData,
      parentNode.tagname,
      matcher,
      false,
      parentNode[":@"] ? Object.keys(parentNode[":@"]).length !== 0 : false,
      isLeafNode
    );
    if (textData !== void 0 && textData !== "")
      parentNode.add(this.options.textNodeName, textData);
    textData = "";
  }
  return textData;
}
function isItStopNode() {
  if (this.stopNodeExpressionsSet.size === 0) return false;
  return this.matcher.matchesAny(this.stopNodeExpressionsSet);
}
function tagExpWithClosingIndex(xmlData, i2, closingChar = ">") {
  const len = xmlData.length;
  const closeCode0 = closingChar.charCodeAt(0);
  const closeCode1 = closingChar.length > 1 ? closingChar.charCodeAt(1) : -1;
  let result = "";
  let segmentStart = i2;
  for (let index = i2; index < len; index++) {
    const code = xmlData.charCodeAt(index);
    if (code === 34 || code === 39) {
      index = xmlData.indexOf(xmlData[index], index + 1);
      if (index === -1) return;
    } else if (code === closeCode0) {
      if (closeCode1 !== -1) {
        if (xmlData.charCodeAt(index + 1) === closeCode1) {
          result += xmlData.substring(segmentStart, index);
          return { data: result, index };
        }
      } else {
        result += xmlData.substring(segmentStart, index);
        return { data: result, index };
      }
    } else if (code === 9) {
      result += xmlData.substring(segmentStart, index) + " ";
      segmentStart = index + 1;
    }
  }
}
function findClosingIndex(xmlData, str, i2, errMsg) {
  const closingIndex = xmlData.indexOf(str, i2);
  if (closingIndex === -1) {
    throw new Error(errMsg);
  } else {
    return closingIndex + str.length - 1;
  }
}
function findClosingChar(xmlData, char, i2, errMsg) {
  const closingIndex = xmlData.indexOf(char, i2);
  if (closingIndex === -1) throw new Error(errMsg);
  return closingIndex;
}
function readTagExp(xmlData, i2, removeNSPrefix, closingChar = ">") {
  const result = tagExpWithClosingIndex(xmlData, i2 + 1, closingChar);
  if (!result) return;
  let tagExp = result.data;
  const closeIndex = result.index;
  const separatorIndex = tagExp.search(/\s/);
  let tagName = tagExp;
  let attrExpPresent = true;
  if (separatorIndex !== -1) {
    tagName = tagExp.substring(0, separatorIndex);
    tagExp = tagExp.substring(separatorIndex + 1).trimStart();
  }
  const rawTagName = tagName;
  if (removeNSPrefix) {
    const colonIndex = tagName.indexOf(":");
    if (colonIndex !== -1) {
      tagName = tagName.substr(colonIndex + 1);
      attrExpPresent = tagName !== result.data.substr(colonIndex + 1);
    }
  }
  return {
    tagName,
    tagExp,
    closeIndex,
    attrExpPresent,
    rawTagName
  };
}
function readStopNodeData(xmlData, tagName, i2) {
  const startIndex = i2;
  let openTagCount = 1;
  let lenient = false;
  let nextGt = -1;
  const xmllen = xmlData.length;
  for (; i2 < xmllen; i2++) {
    if (xmlData[i2] === "<") {
      const c1 = xmlData.charCodeAt(i2 + 1);
      if (c1 === 47) {
        const closeIndex = findClosingChar(xmlData, ">", i2, `${tagName} is not closed`);
        let closeTagName = xmlData.substring(i2 + 2, closeIndex).trim();
        if (closeTagName === tagName) {
          openTagCount--;
          if (openTagCount === 0) {
            return {
              tagContent: xmlData.substring(startIndex, i2),
              i: closeIndex
            };
          }
        }
        i2 = closeIndex;
      } else if (c1 === 63) {
        const closeIndex = findClosingIndex(xmlData, "?>", i2 + 1, "StopNode is not closed.");
        i2 = closeIndex;
      } else if (c1 === 33 && xmlData.charCodeAt(i2 + 2) === 45 && xmlData.charCodeAt(i2 + 3) === 45) {
        const closeIndex = findClosingIndex(xmlData, "-->", i2 + 3, "StopNode is not closed.");
        i2 = closeIndex;
      } else if (c1 === 33 && xmlData.charCodeAt(i2 + 2) === 91) {
        const closeIndex = findClosingIndex(xmlData, "]]>", i2, "StopNode is not closed.") - 2;
        i2 = closeIndex;
      } else {
        const tagData = lenient ? void 0 : readTagExp(xmlData, i2, false);
        if (tagData) {
          const openTagName = tagData.tagName;
          if (openTagName === tagName && tagData.tagExp[tagData.tagExp.length - 1] !== "/") {
            openTagCount++;
          }
          i2 = tagData.closeIndex;
        } else {
          lenient = true;
          if (nextGt < i2) {
            nextGt = xmlData.indexOf(">", i2);
            if (nextGt === -1) return;
          }
          const nextLt = xmlData.indexOf("<", i2 + 1);
          if (nextLt === -1 || nextLt > nextGt) {
            const exp = xmlData.substring(i2 + 1, nextGt);
            const sep3 = exp.search(/\s/);
            const name = sep3 === -1 ? exp : exp.substring(0, sep3);
            if (name === tagName && exp[exp.length - 1] !== "/") openTagCount++;
            i2 = nextGt;
          }
        }
      }
    }
  }
}
function parseValue(val, shouldParse, options) {
  if (shouldParse && typeof val === "string") {
    const newval = val.trim();
    if (newval === "true") return true;
    else if (newval === "false") return false;
    else return toNumber(val, options);
  } else {
    if (isExist(val)) {
      return val;
    } else {
      return "";
    }
  }
}
function transformTagName(fn, tagName, tagExp, options) {
  if (fn) {
    const newTagName = fn(tagName);
    if (tagExp === tagName) {
      tagExp = newTagName;
    }
    tagName = newTagName;
  }
  tagName = sanitizeName(tagName, options);
  return { tagName, tagExp };
}
function sanitizeName(name, options) {
  if (criticalProperties.includes(name)) {
    throw new Error(`[SECURITY] Invalid name: "${name}" is a reserved JavaScript keyword that could cause prototype pollution`);
  } else if (DANGEROUS_PROPERTY_NAMES.includes(name)) {
    return options.onDangerousProperty(name);
  }
  return name;
}

// node_modules/fast-xml-parser/src/xmlparser/node2json.js
var METADATA_SYMBOL2 = XmlNode.getMetaDataSymbol();
function stripAttributePrefix(attrs, prefix) {
  if (!attrs || typeof attrs !== "object") return {};
  if (!prefix) return attrs;
  const rawAttrs = {};
  for (const key in attrs) {
    if (key.startsWith(prefix)) {
      const rawName = key.substring(prefix.length);
      rawAttrs[rawName] = attrs[key];
    } else {
      rawAttrs[key] = attrs[key];
    }
  }
  return rawAttrs;
}
function prettify(node, options, matcher, readonlyMatcher) {
  return compress(node, options, matcher, readonlyMatcher);
}
function compress(arr, options, matcher, readonlyMatcher) {
  let text;
  const compressedObj = {};
  for (let i2 = 0; i2 < arr.length; i2++) {
    const tagObj = arr[i2];
    const property = propName(tagObj);
    if (property !== void 0 && property !== options.textNodeName) {
      const rawAttrs = stripAttributePrefix(
        tagObj[":@"] || {},
        options.attributeNamePrefix
      );
      matcher.push(property, rawAttrs);
    }
    if (property === options.textNodeName) {
      if (text === void 0) text = tagObj[property];
      else text += "" + tagObj[property];
    } else if (property === void 0) {
      continue;
    } else if (tagObj[property]) {
      let val = compress(tagObj[property], options, matcher, readonlyMatcher);
      const isLeaf = isLeafTag(val, options);
      if (Object.keys(val).length === 0 && options.alwaysCreateTextNode) {
        val[options.textNodeName] = "";
      }
      if (tagObj[":@"]) {
        assignAttributes(val, tagObj[":@"], readonlyMatcher, options);
      } else if (Object.keys(val).length === 1 && val[options.textNodeName] !== void 0 && !options.alwaysCreateTextNode) {
        val = val[options.textNodeName];
      } else if (Object.keys(val).length === 0) {
        if (options.alwaysCreateTextNode) val[options.textNodeName] = "";
        else val = "";
      }
      if (tagObj[METADATA_SYMBOL2] !== void 0 && typeof val === "object" && val !== null) {
        val[METADATA_SYMBOL2] = tagObj[METADATA_SYMBOL2];
      }
      if (compressedObj[property] !== void 0 && Object.prototype.hasOwnProperty.call(compressedObj, property)) {
        if (!Array.isArray(compressedObj[property])) {
          compressedObj[property] = [compressedObj[property]];
        }
        compressedObj[property].push(val);
      } else {
        const jPathOrMatcher = options.jPath ? readonlyMatcher.toString() : readonlyMatcher;
        if (options.isArray(property, jPathOrMatcher, isLeaf)) {
          compressedObj[property] = [val];
        } else {
          compressedObj[property] = val;
        }
      }
      if (property !== void 0 && property !== options.textNodeName) {
        matcher.pop();
      }
    }
  }
  if (typeof text === "string") {
    if (text.length > 0) compressedObj[options.textNodeName] = text;
  } else if (text !== void 0) compressedObj[options.textNodeName] = text;
  return compressedObj;
}
function propName(obj) {
  const keys = Object.keys(obj);
  for (let i2 = 0; i2 < keys.length; i2++) {
    const key = keys[i2];
    if (key !== ":@") return key;
  }
}
function assignAttributes(obj, attrMap, readonlyMatcher, options) {
  if (attrMap) {
    const keys = Object.keys(attrMap);
    const len = keys.length;
    for (let i2 = 0; i2 < len; i2++) {
      const atrrName = keys[i2];
      const rawAttrName = atrrName.startsWith(options.attributeNamePrefix) ? atrrName.substring(options.attributeNamePrefix.length) : atrrName;
      const jPathOrMatcher = options.jPath ? readonlyMatcher.toString() + "." + rawAttrName : readonlyMatcher;
      if (options.isArray(atrrName, jPathOrMatcher, true, true)) {
        obj[atrrName] = [attrMap[atrrName]];
      } else {
        obj[atrrName] = attrMap[atrrName];
      }
    }
  }
}
function isLeafTag(obj, options) {
  const { textNodeName } = options;
  const propCount = Object.keys(obj).length;
  if (propCount === 0) {
    return true;
  }
  if (propCount === 1 && (obj[textNodeName] || typeof obj[textNodeName] === "boolean" || obj[textNodeName] === 0)) {
    return true;
  }
  return false;
}

// node_modules/fast-xml-parser/src/xmlparser/XMLParser.js
var XMLParser = class {
  constructor(options) {
    this.externalEntities = {};
    this.options = buildOptions(options);
  }
  /**
   * Parse XML dats to JS object 
   * @param {string|Uint8Array} xmlData 
   * @param {boolean|Object} validationOption 
   */
  parse(xmlData, validationOption) {
    if (typeof xmlData !== "string" && xmlData.toString) {
      if (xmlData instanceof Uint8Array && !(typeof Buffer !== "undefined" && Buffer.isBuffer(xmlData))) {
        xmlData = new TextDecoder("utf-8", { ignoreBOM: true }).decode(xmlData);
      } else {
        xmlData = xmlData.toString();
      }
    } else if (typeof xmlData !== "string") {
      throw new Error("XML data is accepted in String or Bytes[] form.");
    }
    if (validationOption) {
      if (validationOption === true) validationOption = {};
      const result = validate(xmlData, validationOption);
      if (result !== true) {
        throw Error(`${result.err.msg}:${result.err.line}:${result.err.col}`);
      }
    }
    const orderedObjParser = new OrderedObjParser(this.options, this.externalEntities);
    const orderedResult = orderedObjParser.parseXml(xmlData);
    if (this.options.preserveOrder || orderedResult === void 0) return orderedResult;
    else return prettify(orderedResult, this.options, orderedObjParser.matcher, orderedObjParser.readonlyMatcher);
  }
  /**
   * Add Entity which is not by default supported by this library
   * @param {string} key 
   * @param {string} value 
   */
  addEntity(key, value) {
    if (value.indexOf("&") !== -1) {
      throw new Error("Entity value can't have '&'");
    } else if (key.indexOf("&") !== -1 || key.indexOf(";") !== -1) {
      throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
    } else if (value === "&") {
      throw new Error("An entity with value '&' is not permitted");
    } else {
      this.externalEntities[key] = value;
    }
  }
  /**
   * Returns a Symbol that can be used to access the metadata
   * property on a node.
   * 
   * If Symbol is not available in the environment, an ordinary property is used
   * and the name of the property is here returned.
   * 
   * The XMLMetaData property is only present when `captureMetaData`
   * is true in the options.
   */
  static getMetaDataSymbol() {
    return XmlNode.getMetaDataSymbol();
  }
};

// src/junit.ts
var parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "",
  allowBooleanAttributes: true,
  isArray: (name) => name === "testsuite" || name === "testcase",
  // Decode only the standard XML entities, never HTML ones.
  processEntities: true,
  htmlEntities: false
});
function asArray(v2) {
  if (v2 === void 0 || v2 === null) return [];
  return Array.isArray(v2) ? v2 : [v2];
}
function firstMessage(v2) {
  const n2 = asArray(v2)[0];
  if (!n2) return void 0;
  if (typeof n2 === "string") return n2;
  const msg = n2.message ?? n2["#text"];
  return typeof msg === "string" ? msg : void 0;
}
function collectSuites(node, out) {
  for (const suite of asArray(node.testsuite)) {
    out.push(suite);
    collectSuites(suite, out);
  }
}
function parseJUnit(xml) {
  const doc = parser.parse(xml);
  const suites = [];
  if (doc.testsuites) collectSuites(doc.testsuites, suites);
  collectSuites(doc, suites);
  const results = [];
  for (const suite of suites) {
    for (const tc of asArray(suite.testcase)) {
      const name = String(tc.name ?? "").trim();
      if (!name) continue;
      const classname = tc.classname ? String(tc.classname).trim() : void 0;
      let outcome = "passed";
      let message;
      if ("failure" in tc || "error" in tc) {
        outcome = "failed";
        message = firstMessage(tc.failure) ?? firstMessage(tc.error);
      } else if ("skipped" in tc) {
        outcome = "skipped";
      }
      results.push({
        id: classname ? `${classname}.${name}` : name,
        name,
        classname,
        file: tc.file ? String(tc.file) : void 0,
        outcome,
        message
      });
    }
  }
  return results;
}
function mergeResults(lists) {
  const rank = { skipped: 0, passed: 1, failed: 2 };
  const merged = /* @__PURE__ */ new Map();
  for (const list of lists) {
    for (const r2 of list) {
      const prev = merged.get(r2.id);
      if (!prev || rank[r2.outcome] > rank[prev.outcome]) merged.set(r2.id, r2);
    }
  }
  return merged;
}

// src/reports.ts
import { readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join as join2, relative } from "node:path";
var SKIP_DIRS = /* @__PURE__ */ new Set([".git", "node_modules", ".venv", "venv", ".gradle", ".idea"]);
function findReports(root, globs) {
  if (globs.length === 0) return [];
  const found = [];
  const walk = (dir, depth) => {
    if (depth > 12) return;
    let entries;
    try {
      entries = readdirSync(dir);
    } catch {
      return;
    }
    for (const name of entries) {
      if (SKIP_DIRS.has(name)) continue;
      const abs = join2(dir, name);
      let st2;
      try {
        st2 = statSync(abs);
      } catch {
        continue;
      }
      if (st2.isDirectory()) walk(abs, depth + 1);
      else if (globs.some((g2) => R(relative(root, abs), g2, { dot: true }))) found.push(abs);
    }
  };
  walk(root, 0);
  return found;
}
function clearReports(paths) {
  for (const p2 of paths) rmSync(p2, { force: true });
}
function readReports(paths) {
  const results = [];
  const unreadable = [];
  for (const p2 of paths) {
    let xml;
    try {
      xml = readFileSync(p2, "utf8");
    } catch {
      continue;
    }
    try {
      results.push(parseJUnit(xml));
    } catch {
      unreadable.push(p2);
    }
  }
  return { results, unreadable };
}

// src/verdict.ts
function baseStatus(id, base) {
  const r2 = base.results.get(id);
  if (r2 && r2.outcome !== "skipped") return r2.outcome;
  return base.exitCode !== 0 ? "build-failed" : "not-run";
}
function headStatus(r2) {
  return r2.outcome === "skipped" ? "not-run" : r2.outcome;
}
function testVerdict(base, head) {
  if (head === "failed" || head === "build-failed") return "broken";
  if (head === "not-run") return "unclear";
  if (base === "failed" || base === "build-failed") return "proven";
  if (base === "passed") return "weak";
  return "unclear";
}
function displayName(r2) {
  if (!r2.classname) return r2.name;
  if (/[\\/]/.test(r2.classname)) return `${r2.classname.split(/[\\/]/).pop()} \u203A ${r2.name}`;
  const parts = r2.classname.split(".");
  const cls = parts[parts.length - 1] ?? r2.classname;
  return `${cls}.${r2.name}`;
}
function splitCase(name) {
  if (/^\[\d+\]/.test(name)) return { fn: "", param: name };
  const m2 = /^([^[(]+?(?:\([^)]*\))?)\s*(\[.*\]|\[\d+\]\s.*)$/s.exec(name);
  if (!m2 || !m2[1] || !m2[2]) return void 0;
  return { fn: m2[1], param: m2[2] };
}
function groupOf(r2) {
  const split = splitCase(r2.name);
  if (!split) return void 0;
  if (!split.fn) {
    const cls = displayName({ ...r2, name: "" }).replace(/(\.| › )$/, "");
    return { key: `${r2.classname ?? ""}.[*]`, display: `${cls || "tests"} [parametrized]` };
  }
  return {
    key: r2.classname ? `${r2.classname}.${split.fn}` : split.fn,
    display: displayName({ ...r2, name: split.fn })
  };
}
var ORDER = { broken: 0, proven: 1, weak: 2, unclear: 3 };
function compare(input) {
  const { base, head } = input;
  if (head.results.size === 0) {
    return {
      verdict: "error",
      tests: [],
      message: head.exitCode === 0 ? "The tests ran on this branch but no test results were found. Check the preset or report-paths input." : `The test command failed on this branch (exit code ${head.exitCode}) and wrote no test results.`
    };
  }
  const tests = [];
  for (const r2 of head.results.values()) {
    const b2 = baseStatus(r2.id, base);
    const h2 = headStatus(r2);
    tests.push({
      id: r2.id,
      display: displayName(r2),
      base: b2,
      head: h2,
      verdict: testVerdict(b2, h2),
      existedBefore: input.existedBefore ? input.existedBefore(r2) : false,
      group: groupOf(r2)
    });
  }
  tests.sort(
    (a2, b2) => Number(a2.existedBefore) - Number(b2.existedBefore) || ORDER[a2.verdict] - ORDER[b2.verdict] || a2.display.localeCompare(b2.display)
  );
  let verdict;
  if (tests.some((t2) => t2.verdict === "broken")) verdict = "broken";
  else if (tests.some((t2) => t2.verdict === "proven")) verdict = "proven";
  else verdict = "weak";
  return { verdict, tests };
}

// src/receipts.ts
async function runReceipts(opts) {
  const log = opts.log ?? (() => {
  });
  const repoRoot = resolve(opts.repoRoot);
  const workDir = resolve(opts.workDir ?? repoRoot);
  const tempDir = opts.tempDir ?? mkdtempSync(join3(tmpdir(), "receipts-"));
  const { tests } = splitFiles(opts.changedFiles, opts.testGlobs);
  const testFiles = tests.map((t2) => t2.path);
  if (tests.length === 0) {
    return {
      verdict: "no-test",
      tests: [],
      testFiles,
      runnableFiles: [],
      message: "This PR says it fixes something, but it adds or changes no test files."
    };
  }
  const inWorkDir = testFiles.map((p2) => relative2(workDir, join3(repoRoot, p2))).filter((p2) => p2 && !p2.startsWith("..") && !isAbsolute(p2)).map((p2) => p2.split(sep2).join("/"));
  const plan = (side) => planRun({
    preset: opts.preset,
    testFiles: inWorkDir,
    workDir,
    reportFile: join3(tempDir, `receipts-${side}.xml`),
    testCommand: opts.testCommand,
    reportGlobs: opts.reportGlobs
  });
  const probe = plan("head");
  if (probe.runnable.length === 0) {
    return {
      verdict: "no-test",
      tests: [],
      testFiles,
      runnableFiles: [],
      message: `This PR changes test files, but none that the ${opts.preset} preset can run (${testFiles.join(", ")}).`
    };
  }
  const git = new Git(repoRoot);
  if (await git.isDirty()) {
    throw new Error("the working tree has uncommitted changes; Receipts needs a clean checkout");
  }
  await git.ensureCommit(opts.baseSha);
  await git.ensureCommit(opts.headSha);
  const original = await git.head();
  const runSide = async (side, sha) => {
    const p2 = plan(side);
    const reportFile = join3(tempDir, `receipts-${side}.xml`);
    clearReports([reportFile, ...findReports(workDir, p2.reportGlobs)]);
    log(`[${side}] ${sha.slice(0, 7)}: ${p2.command}`);
    const res = await runShell(p2.command, {
      cwd: workDir,
      timeoutMs: opts.timeoutMs,
      onOutput: opts.verbose ? (s2) => log(s2.trimEnd()) : void 0
    });
    const files = [reportFile, ...findReports(workDir, p2.reportGlobs)];
    const read = readReports(files);
    for (const u2 of read.unreadable) log(`[${side}] could not parse report ${u2}`);
    const results = mergeResults(read.results);
    log(`[${side}] exit code ${res.exitCode}, ${results.size} test results`);
    return {
      run: { exitCode: res.exitCode, results },
      summary: {
        sha,
        exitCode: res.exitCode,
        testCount: results.size,
        durationMs: res.durationMs,
        outputTail: tail(res.output)
      }
    };
  };
  let base;
  let head;
  try {
    await git.checkout(opts.baseSha);
    await git.restoreFiles(opts.headSha, testFiles);
    base = await runSide("base", opts.baseSha);
    await git.checkout(opts.headSha);
    head = await runSide("head", opts.headSha);
  } finally {
    await git.checkout(original).catch((e2) => log(`could not return to ${original}: ${String(e2)}`));
  }
  const baseTexts = /* @__PURE__ */ new Map();
  for (const t2 of tests) {
    if (t2.status === "added") continue;
    const text = await git.show(opts.baseSha, t2.previousPath ?? t2.path);
    if (text !== void 0) baseTexts.set(t2.path, text);
  }
  const cmp = compare({
    base: base.run,
    head: head.run,
    existedBefore: (r2) => existedBefore(r2, testFiles, baseTexts)
  });
  return {
    verdict: cmp.verdict,
    tests: cmp.tests,
    testFiles,
    runnableFiles: probe.runnable,
    base: base.summary,
    head: head.summary,
    message: cmp.message
  };
}
function stem(p2) {
  return basename2(p2, extname2(p2));
}
function existedBefore(r2, testFiles, baseTexts) {
  const segments = new Set((r2.classname ?? "").split(".").map((s2) => s2.replace(/\$.*$/, "")));
  const cls = r2.classname ?? "";
  const candidates = testFiles.filter(
    (f2) => segments.has(stem(f2)) || r2.file && f2.endsWith(r2.file) || cls.includes("/") && (cls === f2 || cls.endsWith(`/${f2}`) || f2.endsWith(cls))
  );
  const method = (r2.name.split(" > ").pop() ?? r2.name).replace(/[([].*$/, "").trim();
  if (!method) return false;
  const lead = /^\w/.test(method) ? "\\b" : "";
  const trail = /\w$/.test(method) ? "\\b" : "";
  const word = new RegExp(`${lead}${method.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}${trail}`);
  return candidates.some((f2) => {
    const text = baseTexts.get(f2);
    return text !== void 0 && word.test(text);
  });
}

// src/report.ts
var MARKER = "<!-- pr-receipts -->";
var MAX_ROWS = 25;
var MAX_BROKEN_CASES = 5;
var TITLES = {
  proven: "Proven",
  weak: "Weak",
  broken: "Broken",
  "no-test": "No test",
  error: "Could not run"
};
var ICONS = {
  proven: "\u2705",
  weak: "\u26A0\uFE0F",
  broken: "\u274C",
  "no-test": "\u2754",
  error: "\u{1F6E0}\uFE0F"
};
var SIDE = {
  passed: "passes",
  failed: "fails",
  "build-failed": "fails (doesn't build)",
  "not-run": "not run"
};
var TEST_VERDICT = {
  proven: "**Proven**",
  weak: "Weak",
  broken: "**Broken**",
  unclear: "Unclear"
};
function short(sha) {
  return sha ? sha.slice(0, 7) : "?";
}
function headline(r2, ctx) {
  const base = `\`${ctx.baseRef}\``;
  switch (r2.verdict) {
    case "proven":
      return `A new test fails on ${base} and passes on this branch, so the fix is backed by a test.`;
    case "weak":
      return `The changed tests also pass on ${base}, so they don't show the bug was there. Add a test that fails without the fix.`;
    case "broken":
      return "A test fails on this branch. A fix PR needs its tests to pass.";
    case "no-test":
      return r2.message ?? "This PR says it fixes something, but it changes no tests.";
    case "error":
      return r2.message ?? "Receipts could not run the tests.";
  }
}
var SIDE_MANY = {
  failed: ["fails", "fail"],
  "build-failed": ["doesn't build", "don't build"],
  passed: ["passes", "pass"],
  "not-run": ["not run", "not run"]
};
var SIDE_ORDER = ["failed", "build-failed", "passed", "not-run"];
var VERDICT_ORDER = ["broken", "proven", "weak", "unclear"];
function mdCode(text) {
  return `\`${text.replace(/`/g, "'").replace(/\|/g, "\\|")}\``;
}
function row(t2) {
  return `| ${mdCode(t2.display)}${t2.existedBefore ? " (existing)" : ""} | ${SIDE[t2.base]} | ${SIDE[t2.head]} | ${TEST_VERDICT[t2.verdict]} |`;
}
function groupTests(tests) {
  const byKey = /* @__PURE__ */ new Map();
  const groups = [];
  for (const t2 of tests) {
    const key = t2.group ? `g:${t2.group.key}` : `t:${t2.id}`;
    let g2 = byKey.get(key);
    if (!g2) {
      g2 = { display: t2.group?.display ?? t2.display, cases: [], existedBefore: true, verdict: t2.verdict };
      byKey.set(key, g2);
      groups.push(g2);
    }
    g2.cases.push(t2);
    g2.existedBefore &&= t2.existedBefore;
    if (VERDICT_ORDER.indexOf(t2.verdict) < VERDICT_ORDER.indexOf(g2.verdict)) g2.verdict = t2.verdict;
  }
  for (const g2 of groups) if (g2.cases.length === 1) g2.display = g2.cases[0].display;
  return groups.sort(
    (a2, b2) => Number(a2.existedBefore) - Number(b2.existedBefore) || VERDICT_ORDER.indexOf(a2.verdict) - VERDICT_ORDER.indexOf(b2.verdict) || a2.display.localeCompare(b2.display)
  );
}
function countCell(values, order, label) {
  const counts = /* @__PURE__ */ new Map();
  for (const v2 of values) counts.set(v2, (counts.get(v2) ?? 0) + 1);
  if (counts.size === 1) return label(values[0], 0);
  return order.filter((v2) => counts.has(v2)).map((v2) => label(v2, counts.get(v2))).join(", ");
}
function groupRows(g2) {
  if (g2.cases.length === 1) return [row(g2.cases[0])];
  const n2 = g2.cases.length;
  const name = `${mdCode(g2.display)} (${n2} cases${g2.existedBefore ? ", existing" : ""})`;
  const side = (pick) => countCell(g2.cases.map(pick), SIDE_ORDER, (s2, k2) => k2 === 0 ? SIDE[s2] : `${k2} ${SIDE_MANY[s2][k2 === 1 ? 0 : 1]}`);
  const receipt = countCell(
    g2.cases.map((t2) => t2.verdict),
    VERDICT_ORDER,
    (v2, k2) => k2 === 0 ? TEST_VERDICT[v2] : `${k2} ${TEST_VERDICT[v2]}`
  );
  const rows = [`| ${name} | ${side((t2) => t2.base)} | ${side((t2) => t2.head)} | ${receipt} |`];
  const broken = g2.cases.filter((t2) => t2.verdict === "broken");
  if (broken.length > 0 && broken.length < n2) {
    for (const t2 of broken.slice(0, MAX_BROKEN_CASES)) {
      const param = t2.display.startsWith(g2.display) ? t2.display.slice(g2.display.length).trim() : t2.display;
      rows.push(`| \u21B3 ${mdCode(param)} | ${SIDE[t2.base]} | ${SIDE[t2.head]} | ${TEST_VERDICT[t2.verdict]} |`);
    }
    if (broken.length > MAX_BROKEN_CASES) rows.push(`| \u21B3 \u2026and ${broken.length - MAX_BROKEN_CASES} more broken cases | | | |`);
  }
  return rows;
}
function renderReceipt(r2, ctx) {
  const lines = [MARKER, `### ${ICONS[r2.verdict]} Receipt: ${TITLES[r2.verdict]}`, "", headline(r2, ctx), ""];
  if (r2.tests.length > 0) {
    const quietOld = r2.tests.filter((t2) => t2.existedBefore && t2.verdict === "weak");
    const shown = groupTests(r2.tests.filter((t2) => !quietOld.includes(t2)));
    const rows = shown.flatMap(groupRows);
    lines.push(`| Test | On \`${ctx.baseRef}\` (${short(r2.base?.sha)}) | On this PR (${short(r2.head?.sha)}) | Receipt |`);
    lines.push("|---|---|---|---|");
    for (const line of rows.slice(0, MAX_ROWS)) lines.push(line);
    if (rows.length > MAX_ROWS) lines.push(`| \u2026and ${rows.length - MAX_ROWS} more | | | |`);
    lines.push("");
    const quiet = groupTests(quietOld);
    if (quiet.length > 0) {
      const cases = quiet.length < quietOld.length ? ` (${quietOld.length} cases)` : "";
      lines.push(
        quiet.length === 1 ? `1 existing test${cases} in the changed files passes on both sides and is not listed.` : `${quiet.length} existing tests${cases} in the changed files pass on both sides and are not listed.`,
        ""
      );
    }
    const allGroups = shown.length + quiet.length;
    if (allGroups < r2.tests.length) {
      lines.push(`Parametrized cases are grouped by test: ${r2.tests.length} cases in ${allGroups} ${allGroups === 1 ? "test" : "tests"}.`, "");
    }
  }
  if (r2.verdict === "error" && r2.head?.outputTail) {
    lines.push("<details><summary>Last lines of the test output on this branch</summary>", "", "```", r2.head.outputTail, "```", "</details>", "");
  }
  if (r2.testFiles.length > 0) {
    lines.push(
      `<sub>Test files checked: ${r2.testFiles.map((f2) => `\`${f2}\``).join(", ")}</sub>`,
      ""
    );
  }
  lines.push(
    `<sub>Receipts ${ctx.version} \xB7 ${ctx.mode} mode \xB7 ${ctx.preset} \xB7 base ${short(r2.base?.sha)} \xB7 head ${short(r2.head?.sha)}</sub>`
  );
  return lines.join("\n");
}

// src/cli.ts
var HELP = `Usage: receipts --preset <maven|gradle|pytest|custom> [options]

Checks the current branch the way the Action checks a PR: the changed tests
must fail on the base branch and pass on HEAD. Needs a clean working tree.

Options:
  --base <ref>            Base branch or commit (default: main)
  --head <ref>            Commit to check (default: HEAD)
  --preset <name>         maven, gradle, pytest or custom
  --test-command <cmd>    Command for custom, or an override ({tests}, {report})
  --report-paths <globs>  Extra JUnit XML globs, comma separated
  --test-globs <globs>    Test file globs, comma separated
  --working-directory <d> Where to run the tests (default: repo root)
  --verbose               Print test output
  --help`;
async function main() {
  const { values } = parseArgs({
    options: {
      base: { type: "string", default: "main" },
      head: { type: "string", default: "HEAD" },
      preset: { type: "string" },
      "test-command": { type: "string" },
      "report-paths": { type: "string" },
      "test-globs": { type: "string" },
      "working-directory": { type: "string" },
      verbose: { type: "boolean", default: false },
      help: { type: "boolean", default: false }
    }
  });
  if (values.help || !values.preset) {
    console.log(HELP);
    return values.help ? 0 : 2;
  }
  if (!isPresetName(values.preset)) throw new Error(`unknown preset "${values.preset}"`);
  const git = new Git(process.cwd());
  const root = await git.repoRoot();
  const repo = new Git(root);
  const baseSha = (await repo.run("rev-parse", `${values.base}^{commit}`)).trim();
  const headSha = (await repo.run("rev-parse", `${values.head}^{commit}`)).trim();
  const mergeBase = (await repo.run("merge-base", baseSha, headSha)).trim();
  const globs = parseList(values["test-globs"]);
  const result = await runReceipts({
    repoRoot: root,
    workDir: values["working-directory"],
    baseSha: mergeBase,
    headSha,
    changedFiles: await repo.diffFiles(baseSha, headSha),
    testGlobs: globs.length > 0 ? globs : DEFAULT_TEST_GLOBS,
    preset: values.preset,
    testCommand: values["test-command"],
    reportGlobs: parseList(values["report-paths"]),
    log: (m2) => console.error(m2),
    verbose: values.verbose
  });
  console.log(renderReceipt(result, { baseRef: values.base, mode: "advisory", preset: values.preset, version: "v0.1.0" }));
  return result.verdict === "proven" ? 0 : 1;
}
main().then(
  (code) => process.exit(code),
  (err) => {
    console.error(`receipts: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(2);
  }
);
