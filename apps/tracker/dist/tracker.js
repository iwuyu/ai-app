//#region src/report/index.ts
var e = async (e, t) => {
	let n = new Blob([JSON.stringify(t)], { type: "application/json" });
	navigator.sendBeacon(e, n);
}, t = async (e, t) => (await fetch(e, {
	method: "POST",
	headers: { "Content-Type": "application/json" },
	keepalive: !0,
	body: JSON.stringify(t)
})).json(), n = (t, n) => {
	let r = n.baseUrl + n.pv.api, i = window.location.href.includes("#");
	e(r, {
		visitorId: t,
		url: window.location.protocol + "//" + window.location.host,
		referrer: document.referrer,
		path: i ? "/" + window.location.hash : window.location.pathname
	});
}, r = (e, t) => {
	n(e, t), window.addEventListener("hashchange", (r) => {
		n(e, t);
	}), window.addEventListener("popstate", (r) => {
		n(e, t);
	});
	let r = history.pushState;
	history.pushState = function() {
		r.apply(this, arguments), n(e, t);
	};
	let i = history.replaceState;
	history.replaceState = function() {
		i.apply(this, arguments), n(e, t);
	};
}, i = "5.2.0";
function a(e, t) {
	return new Promise((n) => setTimeout(n, e, t));
}
function o() {
	return new Promise((e) => {
		let t = new MessageChannel();
		t.port1.onmessage = () => e(), t.port2.postMessage(null);
	});
}
function s(e, t = Infinity) {
	let { requestIdleCallback: n } = window;
	return n ? new Promise((e) => n.call(window, () => e(), { timeout: t })) : a(Math.min(e, t));
}
function c(e) {
	return !!e && typeof e.then == "function";
}
function l(e, t) {
	try {
		let n = e();
		c(n) ? n.then((e) => t(!0, e), (e) => t(!1, e)) : t(!0, n);
	} catch (e) {
		t(!1, e);
	}
}
async function u(e, t, n = 16) {
	let r = Array(e.length), i = Date.now();
	for (let a = 0; a < e.length; ++a) {
		r[a] = t(e[a], a);
		let s = Date.now();
		s >= i + n && (i = s, await o());
	}
	return r;
}
function d(e) {
	return e.then(void 0, () => void 0), e;
}
function f(e, t) {
	for (let n = 0, r = e.length; n < r; ++n) if (e[n] === t) return !0;
	return !1;
}
function p(e, t) {
	return !f(e, t);
}
function m(e) {
	return parseInt(e);
}
function h(e) {
	return parseFloat(e);
}
function g(e, t) {
	return typeof e == "number" && isNaN(e) ? t : e;
}
function _(e) {
	return e.reduce((e, t) => e + +!!t, 0);
}
function ee(e, t = 1) {
	if (Math.abs(t) >= 1) return Math.round(e / t) * t;
	{
		let n = 1 / t;
		return Math.round(e * n) / n;
	}
}
function te(e) {
	let t = `Unexpected syntax '${e}'`, n = /^\s*([a-z-]*)(.*)$/i.exec(e), r = n[1] || void 0, i = {}, a = /([.:#][\w-]+|\[.+?\])/gi, o = (e, t) => {
		i[e] = i[e] || [], i[e].push(t);
	};
	for (;;) {
		let e = a.exec(n[2]);
		if (!e) break;
		let r = e[0];
		switch (r[0]) {
			case ".":
				o("class", r.slice(1));
				break;
			case "#":
				o("id", r.slice(1));
				break;
			case "[": {
				let e = /^\[([\w-]+)([~|^$*]?=("(.*?)"|([\w-]+)))?(\s+[is])?\]$/.exec(r);
				if (e) o(e[1], e[4] ?? e[5] ?? "");
				else throw Error(t);
				break;
			}
			default: throw Error(t);
		}
	}
	return [r, i];
}
function ne(e) {
	let t = new Uint8Array(e.length);
	for (let n = 0; n < e.length; n++) {
		let r = e.charCodeAt(n);
		if (r > 127) return new TextEncoder().encode(e);
		t[n] = r;
	}
	return t;
}
function v(e, t) {
	let n = e[0] >>> 16, r = e[0] & 65535, i = e[1] >>> 16, a = e[1] & 65535, o = t[0] >>> 16, s = t[0] & 65535, c = t[1] >>> 16, l = t[1] & 65535, u = 0, d = 0, f = 0, p = 0;
	p += a + l, f += p >>> 16, p &= 65535, f += i + c, d += f >>> 16, f &= 65535, d += r + s, u += d >>> 16, d &= 65535, u += n + o, u &= 65535, e[0] = u << 16 | d, e[1] = f << 16 | p;
}
function y(e, t) {
	let n = e[0] >>> 16, r = e[0] & 65535, i = e[1] >>> 16, a = e[1] & 65535, o = t[0] >>> 16, s = t[0] & 65535, c = t[1] >>> 16, l = t[1] & 65535, u = 0, d = 0, f = 0, p = 0;
	p += a * l, f += p >>> 16, p &= 65535, f += i * l, d += f >>> 16, f &= 65535, f += a * c, d += f >>> 16, f &= 65535, d += r * l, u += d >>> 16, d &= 65535, d += i * c, u += d >>> 16, d &= 65535, d += a * s, u += d >>> 16, d &= 65535, u += n * l + r * c + i * s + a * o, u &= 65535, e[0] = u << 16 | d, e[1] = f << 16 | p;
}
function re(e, t) {
	let n = e[0];
	t %= 64, t === 32 ? (e[0] = e[1], e[1] = n) : t < 32 ? (e[0] = n << t | e[1] >>> 32 - t, e[1] = e[1] << t | n >>> 32 - t) : (t -= 32, e[0] = e[1] << t | n >>> 32 - t, e[1] = n << t | e[1] >>> 32 - t);
}
function b(e, t) {
	t %= 64, t !== 0 && (t < 32 ? (e[0] = e[1] >>> 32 - t, e[1] <<= t) : (e[0] = e[1] << t - 32, e[1] = 0));
}
function x(e, t) {
	e[0] ^= t[0], e[1] ^= t[1];
}
var ie = [4283543511, 3981806797], ae = [3301882366, 444984403];
function oe(e) {
	let t = [0, e[0] >>> 1];
	x(e, t), y(e, ie), t[1] = e[0] >>> 1, x(e, t), y(e, ae), t[1] = e[0] >>> 1, x(e, t);
}
var se = [2277735313, 289559509], ce = [1291169091, 658871167], le = [0, 5], ue = [0, 1390208809], de = [0, 944331445];
function fe(e, t) {
	let n = ne(e);
	t ||= 0;
	let r = [0, n.length], i = r[1] % 16, a = r[1] - i, o = [0, t], s = [0, t], c = [0, 0], l = [0, 0], u;
	for (u = 0; u < a; u += 16) c[0] = n[u + 4] | n[u + 5] << 8 | n[u + 6] << 16 | n[u + 7] << 24, c[1] = n[u] | n[u + 1] << 8 | n[u + 2] << 16 | n[u + 3] << 24, l[0] = n[u + 12] | n[u + 13] << 8 | n[u + 14] << 16 | n[u + 15] << 24, l[1] = n[u + 8] | n[u + 9] << 8 | n[u + 10] << 16 | n[u + 11] << 24, y(c, se), re(c, 31), y(c, ce), x(o, c), re(o, 27), v(o, s), y(o, le), v(o, ue), y(l, ce), re(l, 33), y(l, se), x(s, l), re(s, 31), v(s, o), y(s, le), v(s, de);
	c[0] = 0, c[1] = 0, l[0] = 0, l[1] = 0;
	let d = [0, 0];
	switch (i) {
		case 15: d[1] = n[u + 14], b(d, 48), x(l, d);
		case 14: d[1] = n[u + 13], b(d, 40), x(l, d);
		case 13: d[1] = n[u + 12], b(d, 32), x(l, d);
		case 12: d[1] = n[u + 11], b(d, 24), x(l, d);
		case 11: d[1] = n[u + 10], b(d, 16), x(l, d);
		case 10: d[1] = n[u + 9], b(d, 8), x(l, d);
		case 9: d[1] = n[u + 8], x(l, d), y(l, ce), re(l, 33), y(l, se), x(s, l);
		case 8: d[1] = n[u + 7], b(d, 56), x(c, d);
		case 7: d[1] = n[u + 6], b(d, 48), x(c, d);
		case 6: d[1] = n[u + 5], b(d, 40), x(c, d);
		case 5: d[1] = n[u + 4], b(d, 32), x(c, d);
		case 4: d[1] = n[u + 3], b(d, 24), x(c, d);
		case 3: d[1] = n[u + 2], b(d, 16), x(c, d);
		case 2: d[1] = n[u + 1], b(d, 8), x(c, d);
		case 1: d[1] = n[u], x(c, d), y(c, se), re(c, 31), y(c, ce), x(o, c);
	}
	return x(o, r), x(s, r), v(o, s), v(s, o), oe(o), oe(s), v(o, s), v(s, o), ("00000000" + (o[0] >>> 0).toString(16)).slice(-8) + ("00000000" + (o[1] >>> 0).toString(16)).slice(-8) + ("00000000" + (s[0] >>> 0).toString(16)).slice(-8) + ("00000000" + (s[1] >>> 0).toString(16)).slice(-8);
}
function pe(e) {
	return {
		name: e.name,
		message: e.message,
		stack: e.stack?.split("\n"),
		...e
	};
}
function me(e) {
	return /^function\s.*?\{\s*\[native code]\s*}$/.test(String(e));
}
function he(e) {
	return typeof e != "function";
}
function ge(e, t) {
	let n = d(new Promise((n) => {
		let r = Date.now();
		l(e.bind(null, t), (...e) => {
			let t = Date.now() - r;
			if (!e[0]) return n(() => ({
				error: e[1],
				duration: t
			}));
			let i = e[1];
			if (he(i)) return n(() => ({
				value: i,
				duration: t
			}));
			n(() => new Promise((e) => {
				let n = Date.now();
				l(i, (...r) => {
					let i = t + Date.now() - n;
					if (!r[0]) return e({
						error: r[1],
						duration: i
					});
					e({
						value: r[1],
						duration: i
					});
				});
			}));
		});
	}));
	return function() {
		return n.then((e) => e());
	};
}
function _e(e, t, n, r) {
	let i = Object.keys(e).filter((e) => p(n, e)), a = d(u(i, (n) => ge(e[n], t), r));
	return async function() {
		let e = await u(await a, (e) => d(e()), r), t = await Promise.all(e), n = {};
		for (let e = 0; e < i.length; ++e) n[i[e]] = t[e];
		return n;
	};
}
function ve() {
	let e = window, t = navigator;
	return _([
		"MSCSSMatrix" in e,
		"msSetImmediate" in e,
		"msIndexedDB" in e,
		"msMaxTouchPoints" in t,
		"msPointerEnabled" in t
	]) >= 4;
}
function ye() {
	let e = window, t = navigator;
	return _([
		"msWriteProfilerMark" in e,
		"MSStream" in e,
		"msLaunchUri" in t,
		"msSaveBlob" in t
	]) >= 3 && !ve();
}
function be() {
	let e = window, t = navigator;
	return _([
		"webkitPersistentStorage" in t,
		"webkitTemporaryStorage" in t,
		(t.vendor || "").indexOf("Google") === 0,
		"webkitResolveLocalFileSystemURL" in e,
		"BatteryManager" in e,
		"webkitMediaStream" in e,
		"webkitSpeechGrammar" in e
	]) >= 5;
}
function S() {
	let e = window, t = navigator;
	return _([
		"ApplePayError" in e,
		"CSSPrimitiveValue" in e,
		"Counter" in e,
		t.vendor.indexOf("Apple") === 0,
		"RGBColor" in e,
		"WebKitMediaKeys" in e
	]) >= 4;
}
function xe() {
	let e = window, { HTMLElement: t, Document: n } = e;
	return _([
		"safari" in e,
		!("ongestureend" in e),
		!("TouchEvent" in e),
		!("orientation" in e),
		t && !("autocapitalize" in t.prototype),
		n && "pointerLockElement" in n.prototype
	]) >= 4;
}
function Se() {
	let e = window;
	return me(e.print) && String(e.browser) === "[object WebPageNamespace]";
}
function Ce() {
	let e = window;
	return _([
		"buildID" in navigator,
		"MozAppearance" in (document.documentElement?.style ?? {}),
		"onmozfullscreenchange" in e,
		"mozInnerScreenX" in e,
		"CSSMozDocumentRule" in e,
		"CanvasCaptureMediaStream" in e
	]) >= 4;
}
function we() {
	let e = window, t = navigator, { CSS: n } = e;
	return _([
		"userActivation" in t,
		n.supports("color", "light-dark(#000, #fff)"),
		n.supports("height", "1lh"),
		"globalPrivacyControl" in t
	]) >= 3;
}
function Te() {
	let { CSS: e } = window;
	return _([
		e.supports("selector(::details-content)"),
		e.supports("selector(::before::marker)"),
		e.supports("selector(::after::marker)"),
		!("locale" in CompositionEvent.prototype)
	]) >= 3;
}
function Ee() {
	let e = window;
	return _([
		!("MediaSettingsRange" in e),
		"RTCEncodedAudioFrame" in e,
		"" + e.Intl == "[object Intl]",
		"" + e.Reflect == "[object Reflect]"
	]) >= 3;
}
function De() {
	let e = window, { URLPattern: t } = e;
	return _([
		"union" in Set.prototype,
		"Iterator" in e,
		t && "hasRegExpGroups" in t.prototype,
		"RGB8" in WebGLRenderingContext.prototype
	]) >= 3;
}
function Oe() {
	let e = window, t = document, { CSS: n, Promise: r, AudioContext: i } = e;
	return _([
		r && "try" in r,
		"caretPositionFromPoint" in t,
		i && "onerror" in i.prototype,
		n.supports("ruby-align", "space-around")
	]) >= 3;
}
function ke() {
	let e = window;
	return _([
		"DOMRectList" in e,
		"RTCPeerConnectionIceEvent" in e,
		"SVGGeometryElement" in e,
		"ontransitioncancel" in e
	]) >= 3;
}
function Ae() {
	let e = window, t = navigator, { CSS: n, HTMLButtonElement: r } = e;
	return _([
		!("getStorageUpdates" in t),
		r && "popover" in r.prototype,
		"CSSCounterStyleRule" in e,
		n.supports("font-size-adjust: ex-height 0.5"),
		n.supports("text-transform: full-width")
	]) >= 4;
}
function je() {
	if (navigator.platform === "iPad") return !0;
	let e = screen, t = e.width / e.height;
	return _([
		"MediaSource" in window,
		!!Element.prototype.webkitRequestFullscreen,
		t > .65 && t < 1.53
	]) >= 2;
}
function Me() {
	let e = document;
	return e.fullscreenElement || e.msFullscreenElement || e.mozFullScreenElement || e.webkitFullscreenElement || null;
}
function Ne() {
	let e = document;
	return (e.exitFullscreen || e.msExitFullscreen || e.mozCancelFullScreen || e.webkitExitFullscreen).call(e);
}
function Pe() {
	let e = be(), t = Ce(), n = window, r = navigator, i = "connection";
	return e ? _([
		!("SharedWorker" in n),
		r[i] && "ontypechange" in r[i],
		!("sinkId" in new Audio())
	]) >= 2 : t ? _([
		"onorientationchange" in n,
		"orientation" in n,
		/android/i.test(r.appVersion)
	]) >= 2 : !1;
}
function Fe() {
	let e = navigator, t = window, n = Audio.prototype, { visualViewport: r } = t;
	return _([
		"srLatency" in n,
		"srChannelCount" in n,
		"devicePosture" in e,
		r && "segments" in r,
		"getTextInformation" in Image.prototype
	]) >= 3;
}
function Ie() {
	return ze() ? -4 : Le();
}
function Le() {
	let e = window, t = e.OfflineAudioContext || e.webkitOfflineAudioContext;
	if (!t) return -2;
	if (Re()) return -1;
	let n = new t(1, 5e3, 44100), r = n.createOscillator();
	r.type = "triangle", r.frequency.value = 1e4;
	let i = n.createDynamicsCompressor();
	i.threshold.value = -50, i.knee.value = 40, i.ratio.value = 12, i.attack.value = 0, i.release.value = .25, r.connect(i), i.connect(n.destination), r.start(0);
	let [a, o] = Be(n), s = d(a.then((e) => Ve(e.getChannelData(0).subarray(4500)), (e) => {
		if (e.name === "timeout" || e.name === "suspended") return -3;
		throw e;
	}));
	return () => (o(), s);
}
function Re() {
	return S() && !xe() && !ke();
}
function ze() {
	return S() && Ae() && Se() || be() && Fe() && De();
}
function Be(e) {
	let t = () => void 0;
	return [new Promise((n, r) => {
		let i = !1, a = 0, o = 0;
		e.oncomplete = (e) => n(e.renderedBuffer);
		let s = () => {
			setTimeout(() => r(He("timeout")), Math.min(500, o + 5e3 - Date.now()));
		}, l = () => {
			try {
				let t = e.startRendering();
				switch (c(t) && d(t), e.state) {
					case "running":
						o = Date.now(), i && s();
						break;
					case "suspended":
						document.hidden || a++, i && a >= 3 ? r(He("suspended")) : setTimeout(l, 500);
						break;
				}
			} catch (e) {
				r(e);
			}
		};
		l(), t = () => {
			i || (i = !0, o > 0 && s());
		};
	}), t];
}
function Ve(e) {
	let t = 0;
	for (let n = 0; n < e.length; ++n) t += Math.abs(e[n]);
	return t;
}
function He(e) {
	let t = Error(e);
	return t.name = e, t;
}
async function Ue(e, t, n = 50) {
	var r;
	let i = document;
	for (; !i.body;) await a(n);
	let o = i.createElement("iframe");
	try {
		for (await new Promise((e, n) => {
			let r = !1, a = () => {
				r = !0, e();
			};
			o.onload = a, o.onerror = (e) => {
				r = !0, n(e);
			};
			let { style: s } = o;
			s.setProperty("display", "block", "important"), s.position = "absolute", s.top = "0", s.left = "0", s.visibility = "hidden", t && "srcdoc" in o ? o.srcdoc = t : o.src = "about:blank", i.body.appendChild(o);
			let c = () => {
				r || (o.contentWindow?.document?.readyState === "complete" ? a() : setTimeout(c, 10));
			};
			c();
		}); !o.contentWindow?.document?.body;) await a(n);
		return await e(o, o.contentWindow);
	} finally {
		(r = o.parentNode) == null || r.removeChild(o);
	}
}
function We(e) {
	let [t, n] = te(e), r = document.createElement(t ?? "div");
	for (let e of Object.keys(n)) {
		let t = n[e].join(" ");
		e === "style" ? Ge(r.style, t) : r.setAttribute(e, t);
	}
	return r;
}
function Ge(e, t) {
	for (let n of t.split(";")) {
		let t = /^\s*([\w-]+)\s*:\s*(.+?)(\s*!([\w-]+))?\s*$/.exec(n);
		if (t) {
			let [, n, r, , i] = t;
			e.setProperty(n, r, i || "");
		}
	}
}
function Ke() {
	let e = window;
	for (;;) {
		let t = e.parent;
		if (!t || t === e) return !1;
		try {
			if (t.location.origin !== e.location.origin) return !0;
		} catch (e) {
			if (e instanceof Error && e.name === "SecurityError") return !0;
			throw e;
		}
		e = t;
	}
}
var qe = "mmMwWLliI0O&1", Je = "48px", Ye = [
	"monospace",
	"sans-serif",
	"serif"
], Xe = /* @__PURE__ */ "sans-serif-thin.ARNO PRO.Agency FB.Arabic Typesetting.Arial Unicode MS.AvantGarde Bk BT.BankGothic Md BT.Batang.Bitstream Vera Sans Mono.Calibri.Century.Century Gothic.Clarendon.EUROSTILE.Franklin Gothic.Futura Bk BT.Futura Md BT.GOTHAM.Gill Sans.HELV.Haettenschweiler.Helvetica Neue.Humanst521 BT.Leelawadee.Letter Gothic.Levenim MT.Lucida Bright.Lucida Sans.Menlo.MS Mincho.MS Outlook.MS Reference Specialty.MS UI Gothic.MT Extra.MYRIAD PRO.Marlett.Meiryo UI.Microsoft Uighur.Minion Pro.Monotype Corsiva.PMingLiU.Pristina.SCRIPTINA.Segoe UI Light.Serifa.SimHei.Small Fonts.Staccato222 BT.TRAJAN PRO.Univers CE 55 Medium.Vrinda.ZWAdobeF".split(".");
function Ze() {
	return Ue(async (e, { document: t }) => {
		let n = t.body;
		n.style.fontSize = Je;
		let r = t.createElement("div");
		r.style.setProperty("visibility", "hidden", "important");
		let i = {}, a = {}, o = (e) => {
			let n = t.createElement("span"), { style: i } = n;
			return i.position = "absolute", i.top = "0", i.left = "0", i.fontFamily = e, n.textContent = qe, r.appendChild(n), n;
		}, s = (e, t) => o(`'${e}',${t}`), c = () => Ye.map(o), l = () => {
			let e = {};
			for (let t of Xe) e[t] = Ye.map((e) => s(t, e));
			return e;
		}, u = (e) => Ye.some((t, n) => e[n].offsetWidth !== i[t] || e[n].offsetHeight !== a[t]), d = c(), f = l();
		n.appendChild(r);
		for (let e = 0; e < Ye.length; e++) i[Ye[e]] = d[e].offsetWidth, a[Ye[e]] = d[e].offsetHeight;
		return Xe.filter((e) => u(f[e]));
	});
}
function Qe() {
	let e = navigator.plugins;
	if (!e) return;
	let t = [];
	for (let n = 0; n < e.length; ++n) {
		let r = e[n];
		if (!r) continue;
		let i = [];
		for (let e = 0; e < r.length; ++e) {
			let t = r[e];
			i.push({
				type: t.type,
				suffixes: t.suffixes
			});
		}
		t.push({
			name: r.name,
			description: r.description,
			mimeTypes: i
		});
	}
	return t;
}
function $e() {
	return et(ct());
}
function et(e) {
	let t = !1, n, r, [i, a] = tt();
	return nt(i, a) ? (t = rt(a), e ? n = r = "skipped" : [n, r] = it(i, a)) : n = r = "unsupported", {
		winding: t,
		geometry: n,
		text: r
	};
}
function tt() {
	let e = document.createElement("canvas");
	return e.width = 1, e.height = 1, [e, e.getContext("2d")];
}
function nt(e, t) {
	return !!(t && e.toDataURL);
}
function rt(e) {
	return e.rect(0, 0, 10, 10), e.rect(2, 2, 6, 6), !e.isPointInPath(5, 5, "evenodd");
}
function it(e, t) {
	at(e, t);
	let n = st(e);
	return n === st(e) ? (ot(e, t), [st(e), n]) : ["unstable", "unstable"];
}
function at(e, t) {
	e.width = 240, e.height = 60, t.textBaseline = "alphabetic", t.fillStyle = "#f60", t.fillRect(100, 1, 62, 20), t.fillStyle = "#069", t.font = "11pt \"Times New Roman\"";
	let n = `Cwm fjordbank gly ${String.fromCharCode(55357, 56835)}`;
	t.fillText(n, 2, 15), t.fillStyle = "rgba(102, 204, 0, 0.2)", t.font = "18pt Arial", t.fillText(n, 4, 45);
}
function ot(e, t) {
	e.width = 122, e.height = 110, t.globalCompositeOperation = "multiply";
	for (let [e, n, r] of [
		[
			"#f2f",
			40,
			40
		],
		[
			"#2ff",
			80,
			40
		],
		[
			"#ff2",
			60,
			80
		]
	]) t.fillStyle = e, t.beginPath(), t.arc(n, r, 40, 0, Math.PI * 2, !0), t.closePath(), t.fill();
	t.fillStyle = "#f9c", t.arc(60, 60, 60, 0, Math.PI * 2, !0), t.arc(60, 60, 20, 0, Math.PI * 2, !0), t.fill("evenodd");
}
function st(e) {
	return e.toDataURL();
}
function ct() {
	let e = S() && Ae() && Se(), t = Ce() && we();
	return e || t;
}
function lt() {
	let e = navigator, t = 0, n;
	e.maxTouchPoints === void 0 ? e.msMaxTouchPoints !== void 0 && (t = e.msMaxTouchPoints) : t = m(e.maxTouchPoints);
	try {
		document.createEvent("TouchEvent"), n = !0;
	} catch {
		n = !1;
	}
	let r = "ontouchstart" in window;
	return {
		maxTouchPoints: t,
		touchEvent: n,
		touchStart: r
	};
}
function ut() {
	return navigator.oscpu;
}
function dt() {
	let e = navigator, t = [], n = e.language || e.userLanguage || e.browserLanguage || e.systemLanguage;
	if (n !== void 0 && t.push([n]), Array.isArray(e.languages)) be() && Ee() || t.push(e.languages);
	else if (typeof e.languages == "string") {
		let n = e.languages;
		n && t.push(n.split(","));
	}
	return t;
}
function ft() {
	return window.screen.colorDepth;
}
function pt() {
	return g(h(navigator.deviceMemory), void 0);
}
function mt() {
	if (!(S() && Ae() && Se())) return ht();
}
function ht() {
	let e = screen, t = (e) => g(m(e), null), n = [t(e.width), t(e.height)];
	return n.sort().reverse(), n;
}
var gt = 2500, _t = 10, vt, yt;
function bt() {
	if (yt !== void 0) return;
	let e = () => {
		let t = Ct();
		wt(t) ? yt = setTimeout(e, gt) : (vt = t, yt = void 0);
	};
	e();
}
function xt() {
	return bt(), async () => {
		let e = Ct();
		if (wt(e)) {
			if (vt) return [...vt];
			Me() && (await Ne(), e = Ct());
		}
		return wt(e) || (vt = e), e;
	};
}
function St() {
	let e = S() && Ae() && Se(), t = Ce() && Te();
	if (e || t) return () => Promise.resolve(void 0);
	let n = xt();
	return async () => {
		let e = await n(), t = (e) => e === null ? null : ee(e, _t);
		return [
			t(e[0]),
			t(e[1]),
			t(e[2]),
			t(e[3])
		];
	};
}
function Ct() {
	let e = screen;
	return [
		g(h(e.availTop), null),
		g(h(e.width) - h(e.availWidth) - g(h(e.availLeft), 0), null),
		g(h(e.height) - h(e.availHeight) - g(h(e.availTop), 0), null),
		g(h(e.availLeft), null)
	];
}
function wt(e) {
	for (let t = 0; t < 4; ++t) if (e[t]) return !1;
	return !0;
}
function Tt() {
	let e = Et();
	return e !== void 0 && Ce() && Te() ? e >= 8 ? 8 : 4 : e;
}
function Et() {
	return g(m(navigator.hardwareConcurrency), void 0);
}
function Dt() {
	let e = window.Intl?.DateTimeFormat;
	if (e) {
		let t = new e().resolvedOptions().timeZone;
		if (t) return t;
	}
	let t = -Ot();
	return `UTC${t >= 0 ? "+" : ""}${t}`;
}
function Ot() {
	let e = (/* @__PURE__ */ new Date()).getFullYear();
	return Math.max(h(new Date(e, 0, 1).getTimezoneOffset()), h(new Date(e, 6, 1).getTimezoneOffset()));
}
function kt() {
	try {
		return !!window.sessionStorage;
	} catch {
		return !0;
	}
}
function At() {
	try {
		return !!window.localStorage;
	} catch {
		return !0;
	}
}
function jt() {
	if (!(ve() || ye())) try {
		return !!window.indexedDB;
	} catch {
		return !0;
	}
}
function Mt() {
	return !!window.openDatabase;
}
function Nt() {
	return navigator.cpuClass;
}
function Pt() {
	let { platform: e } = navigator;
	return e === "MacIntel" && S() && !xe() ? je() ? "iPad" : "iPhone" : e;
}
function Ft() {
	return navigator.vendor || "";
}
function It() {
	let e = [];
	for (let t of [
		"chrome",
		"safari",
		"__crWeb",
		"__gCrWeb",
		"yandex",
		"__yb",
		"__ybro",
		"__firefox__",
		"__edgeTrackingPreventionStatistics",
		"webkit",
		"oprt",
		"samsungAr",
		"ucweb",
		"UCShellJava",
		"puffinDevice"
	]) {
		let n = window[t];
		n && typeof n == "object" && e.push(t);
	}
	return e.sort();
}
function Lt() {
	let e = document;
	try {
		e.cookie = "cookietest=1; SameSite=Strict;";
		let t = e.cookie.indexOf("cookietest=") !== -1;
		return e.cookie = "cookietest=1; SameSite=Strict; expires=Thu, 01-Jan-1970 00:00:01 GMT", t;
	} catch {
		return !1;
	}
}
function Rt() {
	let e = atob;
	return {
		abpIndo: [
			"#Iklan-Melayang",
			"#Kolom-Iklan-728",
			"#SidebarIklan-wrapper",
			"[title=\"ALIENBOLA\" i]",
			e("I0JveC1CYW5uZXItYWRz")
		],
		abpvn: [
			".quangcao",
			"#mobileCatfish",
			e("LmNsb3NlLWFkcw=="),
			"[id^=\"bn_bottom_fixed_\"]",
			"#pmadv"
		],
		adBlockFinland: [
			".mainostila",
			e("LnNwb25zb3JpdA=="),
			".ylamainos",
			e("YVtocmVmKj0iL2NsaWNrdGhyZ2guYXNwPyJd"),
			e("YVtocmVmXj0iaHR0cHM6Ly9hcHAucmVhZHBlYWsuY29tL2FkcyJd")
		],
		adBlockPersian: [
			"#navbar_notice_50",
			".kadr",
			"TABLE[width=\"140px\"]",
			"#divAgahi",
			e("YVtocmVmXj0iaHR0cDovL2cxLnYuZndtcm0ubmV0L2FkLyJd")
		],
		adBlockWarningRemoval: [
			"#adblock-honeypot",
			".adblocker-root",
			".wp_adblock_detect",
			e("LmhlYWRlci1ibG9ja2VkLWFk"),
			e("I2FkX2Jsb2NrZXI=")
		],
		adGuardAnnoyances: [
			".hs-sosyal",
			"#cookieconsentdiv",
			"div[class^=\"app_gdpr\"]",
			".as-oil",
			"[data-cypress=\"soft-push-notification-modal\"]"
		],
		adGuardBase: [
			".BetterJsPopOverlay",
			e("I2FkXzMwMFgyNTA="),
			e("I2Jhbm5lcmZsb2F0MjI="),
			e("I2NhbXBhaWduLWJhbm5lcg=="),
			e("I0FkLUNvbnRlbnQ=")
		],
		adGuardChinese: [
			e("LlppX2FkX2FfSA=="),
			e("YVtocmVmKj0iLmh0aGJldDM0LmNvbSJd"),
			"#widget-quan",
			e("YVtocmVmKj0iLzg0OTkyMDIwLnh5eiJd"),
			e("YVtocmVmKj0iLjE5NTZobC5jb20vIl0=")
		],
		adGuardFrench: [
			"#pavePub",
			e("LmFkLWRlc2t0b3AtcmVjdGFuZ2xl"),
			".mobile_adhesion",
			".widgetadv",
			e("LmFkc19iYW4=")
		],
		adGuardGerman: ["aside[data-portal-id=\"leaderboard\"]"],
		adGuardJapanese: [
			"#kauli_yad_1",
			e("YVtocmVmXj0iaHR0cDovL2FkMi50cmFmZmljZ2F0ZS5uZXQvIl0="),
			e("Ll9wb3BJbl9pbmZpbml0ZV9hZA=="),
			e("LmFkZ29vZ2xl"),
			e("Ll9faXNib29zdFJldHVybkFk")
		],
		adGuardMobile: [
			e("YW1wLWF1dG8tYWRz"),
			e("LmFtcF9hZA=="),
			"amp-embed[type=\"24smi\"]",
			"#mgid_iframe1",
			e("I2FkX2ludmlld19hcmVh")
		],
		adGuardRussian: [
			e("YVtocmVmXj0iaHR0cHM6Ly9hZC5sZXRtZWFkcy5jb20vIl0="),
			e("LnJlY2xhbWE="),
			"div[id^=\"smi2adblock\"]",
			e("ZGl2W2lkXj0iQWRGb3hfYmFubmVyXyJd"),
			"#psyduckpockeball"
		],
		adGuardSocial: [
			e("YVtocmVmXj0iLy93d3cuc3R1bWJsZXVwb24uY29tL3N1Ym1pdD91cmw9Il0="),
			e("YVtocmVmXj0iLy90ZWxlZ3JhbS5tZS9zaGFyZS91cmw/Il0="),
			".etsy-tweet",
			"#inlineShare",
			".popup-social"
		],
		adGuardSpanishPortuguese: [
			"#barraPublicidade",
			"#Publicidade",
			"#publiEspecial",
			"#queTooltip",
			".cnt-publi"
		],
		adGuardTrackingProtection: [
			"#qoo-counter",
			e("YVtocmVmXj0iaHR0cDovL2NsaWNrLmhvdGxvZy5ydS8iXQ=="),
			e("YVtocmVmXj0iaHR0cDovL2hpdGNvdW50ZXIucnUvdG9wL3N0YXQucGhwIl0="),
			e("YVtocmVmXj0iaHR0cDovL3RvcC5tYWlsLnJ1L2p1bXAiXQ=="),
			"#top100counter"
		],
		adGuardTurkish: [
			"#backkapat",
			e("I3Jla2xhbWk="),
			e("YVtocmVmXj0iaHR0cDovL2Fkc2Vydi5vbnRlay5jb20udHIvIl0="),
			e("YVtocmVmXj0iaHR0cDovL2l6bGVuemkuY29tL2NhbXBhaWduLyJd"),
			e("YVtocmVmXj0iaHR0cDovL3d3dy5pbnN0YWxsYWRzLm5ldC8iXQ==")
		],
		bulgarian: [
			e("dGQjZnJlZW5ldF90YWJsZV9hZHM="),
			"#ea_intext_div",
			".lapni-pop-over",
			"#xenium_hot_offers"
		],
		easyList: [
			".yb-floorad",
			e("LndpZGdldF9wb19hZHNfd2lkZ2V0"),
			e("LnRyYWZmaWNqdW5reS1hZA=="),
			".textad_headline",
			e("LnNwb25zb3JlZC10ZXh0LWxpbmtz")
		],
		easyListChina: [
			e("LmFwcGd1aWRlLXdyYXBbb25jbGljayo9ImJjZWJvcy5jb20iXQ=="),
			e("LmZyb250cGFnZUFkdk0="),
			"#taotaole",
			"#aafoot.top_box",
			".cfa_popup"
		],
		easyListCookie: [
			".ezmob-footer",
			".cc-CookieWarning",
			"[data-cookie-number]",
			e("LmF3LWNvb2tpZS1iYW5uZXI="),
			".sygnal24-gdpr-modal-wrap"
		],
		easyListCzechSlovak: [
			"#onlajny-stickers",
			e("I3Jla2xhbW5pLWJveA=="),
			e("LnJla2xhbWEtbWVnYWJvYXJk"),
			".sklik",
			e("W2lkXj0ic2tsaWtSZWtsYW1hIl0=")
		],
		easyListDutch: [
			e("I2FkdmVydGVudGll"),
			e("I3ZpcEFkbWFya3RCYW5uZXJCbG9jaw=="),
			".adstekst",
			e("YVtocmVmXj0iaHR0cHM6Ly94bHR1YmUubmwvY2xpY2svIl0="),
			"#semilo-lrectangle"
		],
		easyListGermany: [
			"#SSpotIMPopSlider",
			e("LnNwb25zb3JsaW5rZ3J1ZW4="),
			e("I3dlcmJ1bmdza3k="),
			e("I3Jla2xhbWUtcmVjaHRzLW1pdHRl"),
			e("YVtocmVmXj0iaHR0cHM6Ly9iZDc0Mi5jb20vIl0=")
		],
		easyListItaly: [
			e("LmJveF9hZHZfYW5udW5jaQ=="),
			".sb-box-pubbliredazionale",
			e("YVtocmVmXj0iaHR0cDovL2FmZmlsaWF6aW9uaWFkcy5zbmFpLml0LyJd"),
			e("YVtocmVmXj0iaHR0cHM6Ly9hZHNlcnZlci5odG1sLml0LyJd"),
			e("YVtocmVmXj0iaHR0cHM6Ly9hZmZpbGlhemlvbmlhZHMuc25haS5pdC8iXQ==")
		],
		easyListLithuania: [
			e("LnJla2xhbW9zX3RhcnBhcw=="),
			e("LnJla2xhbW9zX251b3JvZG9z"),
			e("aW1nW2FsdD0iUmVrbGFtaW5pcyBza3lkZWxpcyJd"),
			e("aW1nW2FsdD0iRGVkaWt1b3RpLmx0IHNlcnZlcmlhaSJd"),
			e("aW1nW2FsdD0iSG9zdGluZ2FzIFNlcnZlcmlhaS5sdCJd")
		],
		estonian: [e("QVtocmVmKj0iaHR0cDovL3BheTRyZXN1bHRzMjQuZXUiXQ==")],
		fanboyAnnoyances: [
			"#ac-lre-player",
			".navigate-to-top",
			"#subscribe_popup",
			".newsletter_holder",
			"#back-top"
		],
		fanboyAntiFacebook: [".util-bar-module-firefly-visible"],
		fanboyEnhancedTrackers: [
			".open.pushModal",
			"#issuem-leaky-paywall-articles-zero-remaining-nag",
			"#sovrn_container",
			"div[class$=\"-hide\"][zoompage-fontsize][style=\"display: block;\"]",
			".BlockNag__Card"
		],
		fanboySocial: [
			"#FollowUs",
			"#meteored_share",
			"#social_follow",
			".article-sharer",
			".community__social-desc"
		],
		frellwitSwedish: [
			e("YVtocmVmKj0iY2FzaW5vcHJvLnNlIl1bdGFyZ2V0PSJfYmxhbmsiXQ=="),
			e("YVtocmVmKj0iZG9rdG9yLXNlLm9uZWxpbmsubWUiXQ=="),
			"article.category-samarbete",
			e("ZGl2LmhvbGlkQWRz"),
			"ul.adsmodern"
		],
		greekAdBlock: [
			e("QVtocmVmKj0iYWRtYW4ub3RlbmV0LmdyL2NsaWNrPyJd"),
			e("QVtocmVmKj0iaHR0cDovL2F4aWFiYW5uZXJzLmV4b2R1cy5nci8iXQ=="),
			e("QVtocmVmKj0iaHR0cDovL2ludGVyYWN0aXZlLmZvcnRobmV0LmdyL2NsaWNrPyJd"),
			"DIV.agores300",
			"TABLE.advright"
		],
		hungarian: [
			"#cemp_doboz",
			".optimonk-iframe-container",
			e("LmFkX19tYWlu"),
			e("W2NsYXNzKj0iR29vZ2xlQWRzIl0="),
			"#hirdetesek_box"
		],
		iDontCareAboutCookies: [
			".alert-info[data-block-track*=\"CookieNotice\"]",
			".ModuleTemplateCookieIndicator",
			".o--cookies--container",
			"#cookies-policy-sticky",
			"#stickyCookieBar"
		],
		icelandicAbp: [e("QVtocmVmXj0iL2ZyYW1ld29yay9yZXNvdXJjZXMvZm9ybXMvYWRzLmFzcHgiXQ==")],
		latvian: [e("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiAxMjBweDsgaGVpZ2h0OiA0MHB4OyBvdmVyZmxvdzogaGlkZGVuOyBwb3NpdGlvbjogcmVsYXRpdmU7Il0="), e("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiA4OHB4OyBoZWlnaHQ6IDMxcHg7IG92ZXJmbG93OiBoaWRkZW47IHBvc2l0aW9uOiByZWxhdGl2ZTsiXQ==")],
		listKr: [
			e("YVtocmVmKj0iLy9hZC5wbGFuYnBsdXMuY28ua3IvIl0="),
			e("I2xpdmVyZUFkV3JhcHBlcg=="),
			e("YVtocmVmKj0iLy9hZHYuaW1hZHJlcC5jby5rci8iXQ=="),
			e("aW5zLmZhc3R2aWV3LWFk"),
			".revenue_unit_item.dable"
		],
		listeAr: [
			e("LmdlbWluaUxCMUFk"),
			".right-and-left-sponsers",
			e("YVtocmVmKj0iLmFmbGFtLmluZm8iXQ=="),
			e("YVtocmVmKj0iYm9vcmFxLm9yZyJd"),
			e("YVtocmVmKj0iZHViaXp6bGUuY29tL2FyLz91dG1fc291cmNlPSJd")
		],
		listeFr: [
			e("YVtocmVmXj0iaHR0cDovL3Byb21vLnZhZG9yLmNvbS8iXQ=="),
			e("I2FkY29udGFpbmVyX3JlY2hlcmNoZQ=="),
			e("YVtocmVmKj0id2Vib3JhbWEuZnIvZmNnaS1iaW4vIl0="),
			".site-pub-interstitiel",
			"div[id^=\"crt-\"][data-criteo-id]"
		],
		officialPolish: [
			"#ceneo-placeholder-ceneo-12",
			e("W2hyZWZePSJodHRwczovL2FmZi5zZW5kaHViLnBsLyJd"),
			e("YVtocmVmXj0iaHR0cDovL2Fkdm1hbmFnZXIudGVjaGZ1bi5wbC9yZWRpcmVjdC8iXQ=="),
			e("YVtocmVmXj0iaHR0cDovL3d3dy50cml6ZXIucGwvP3V0bV9zb3VyY2UiXQ=="),
			e("ZGl2I3NrYXBpZWNfYWQ=")
		],
		ro: [
			e("YVtocmVmXj0iLy9hZmZ0cmsuYWx0ZXgucm8vQ291bnRlci9DbGljayJd"),
			e("YVtocmVmXj0iaHR0cHM6Ly9ibGFja2ZyaWRheXNhbGVzLnJvL3Ryay9zaG9wLyJd"),
			e("YVtocmVmXj0iaHR0cHM6Ly9ldmVudC4ycGVyZm9ybWFudC5jb20vZXZlbnRzL2NsaWNrIl0="),
			e("YVtocmVmXj0iaHR0cHM6Ly9sLnByb2ZpdHNoYXJlLnJvLyJd"),
			"a[href^=\"/url/\"]"
		],
		ruAd: [
			e("YVtocmVmKj0iLy9mZWJyYXJlLnJ1LyJd"),
			e("YVtocmVmKj0iLy91dGltZy5ydS8iXQ=="),
			e("YVtocmVmKj0iOi8vY2hpa2lkaWtpLnJ1Il0="),
			"#pgeldiz",
			".yandex-rtb-block"
		],
		thaiAds: [
			"a[href*=macau-uta-popup]",
			e("I2Fkcy1nb29nbGUtbWlkZGxlX3JlY3RhbmdsZS1ncm91cA=="),
			e("LmFkczMwMHM="),
			".bumq",
			".img-kosana"
		],
		webAnnoyancesUltralist: [
			"#mod-social-share-2",
			"#social-tools",
			e("LmN0cGwtZnVsbGJhbm5lcg=="),
			".zergnet-recommend",
			".yt.btn-link.btn-md.btn"
		]
	};
}
async function zt({ debug: e } = {}) {
	if (!Bt()) return;
	let t = Rt(), n = Object.keys(t), r = await Vt([].concat(...n.map((e) => t[e])));
	e && Ut(t, r);
	let i = n.filter((e) => {
		let n = t[e];
		return _(n.map((e) => r[e])) > n.length * .6;
	});
	return i.sort(), i;
}
function Bt() {
	return S() || Pe();
}
async function Vt(e) {
	var t;
	let n = document, r = n.createElement("div"), i = Array(e.length), o = {};
	Ht(r);
	for (let t = 0; t < e.length; ++t) {
		let a = We(e[t]);
		a.tagName === "DIALOG" && a.show();
		let o = n.createElement("div");
		Ht(o), o.appendChild(a), r.appendChild(o), i[t] = a;
	}
	for (; !n.body;) await a(50);
	n.body.appendChild(r);
	try {
		for (let t = 0; t < e.length; ++t) i[t].offsetParent || (o[e[t]] = !0);
	} finally {
		(t = r.parentNode) == null || t.removeChild(r);
	}
	return o;
}
function Ht(e) {
	e.style.setProperty("visibility", "hidden", "important"), e.style.setProperty("display", "block", "important");
}
function Ut(e, t) {
	let n = "DOM blockers debug:\n```";
	for (let r of Object.keys(e)) {
		n += `\n${r}:`;
		for (let i of e[r]) n += `\n  ${t[i] ? "🚫" : "➡️"} ${i}`;
	}
	console.log(`${n}\n\`\`\``);
}
function Wt() {
	for (let e of [
		"rec2020",
		"p3",
		"srgb"
	]) if (matchMedia(`(color-gamut: ${e})`).matches) return e;
}
function Gt() {
	if (Kt("inverted")) return !0;
	if (Kt("none")) return !1;
}
function Kt(e) {
	return matchMedia(`(inverted-colors: ${e})`).matches;
}
function qt() {
	if (Jt("active")) return !0;
	if (Jt("none")) return !1;
}
function Jt(e) {
	return matchMedia(`(forced-colors: ${e})`).matches;
}
var Yt = 100;
function Xt() {
	if (matchMedia("(min-monochrome: 0)").matches) {
		for (let e = 0; e <= Yt; ++e) if (matchMedia(`(max-monochrome: ${e})`).matches) return e;
		throw Error("Too high value");
	}
}
function Zt() {
	if (Qt("no-preference")) return 0;
	if (Qt("high") || Qt("more")) return 1;
	if (Qt("low") || Qt("less")) return -1;
	if (Qt("forced")) return 10;
}
function Qt(e) {
	return matchMedia(`(prefers-contrast: ${e})`).matches;
}
function $t() {
	if (en("reduce")) return !0;
	if (en("no-preference")) return !1;
}
function en(e) {
	return matchMedia(`(prefers-reduced-motion: ${e})`).matches;
}
function tn() {
	if (nn("reduce")) return !0;
	if (nn("no-preference")) return !1;
}
function nn(e) {
	return matchMedia(`(prefers-reduced-transparency: ${e})`).matches;
}
function rn() {
	if (an("high")) return !0;
	if (an("standard")) return !1;
}
function an(e) {
	return matchMedia(`(dynamic-range: ${e})`).matches;
}
var C = Math, w = () => 0;
function on() {
	let e = C.acos || w, t = C.acosh || w, n = C.asin || w, r = C.asinh || w, i = C.atanh || w, a = C.atan || w, o = C.sin || w, s = C.sinh || w, c = C.cos || w, l = C.cosh || w, u = C.tan || w, d = C.tanh || w, f = C.exp || w, p = C.expm1 || w, m = C.log1p || w;
	return {
		acos: e(.12312423423423424),
		acosh: t(1e308),
		acoshPf: ((e) => C.log(e + C.sqrt(e * e - 1)))(1e154),
		asin: n(.12312423423423424),
		asinh: r(1),
		asinhPf: ((e) => C.log(e + C.sqrt(e * e + 1)))(1),
		atanh: i(.5),
		atanhPf: ((e) => C.log((1 + e) / (1 - e)) / 2)(.5),
		atan: a(.5),
		sin: o(-1e300),
		sinh: s(1),
		sinhPf: ((e) => C.exp(e) - 1 / C.exp(e) / 2)(1),
		cos: c(10.000000000123),
		cosh: l(1),
		coshPf: ((e) => (C.exp(e) + 1 / C.exp(e)) / 2)(1),
		tan: u(-1e300),
		tanh: d(1),
		tanhPf: ((e) => (C.exp(2 * e) - 1) / (C.exp(2 * e) + 1))(1),
		exp: f(1),
		expm1: p(1),
		expm1Pf: ((e) => C.exp(e) - 1)(1),
		log1p: m(10),
		log1pPf: ((e) => C.log(1 + e))(10),
		powPI: ((e) => C.pow(C.PI, e))(-100)
	};
}
var sn = "mmMwWLliI0fiflO&1", cn = {
	default: [],
	apple: [{ font: "-apple-system-body" }],
	serif: [{ fontFamily: "serif" }],
	sans: [{ fontFamily: "sans-serif" }],
	mono: [{ fontFamily: "monospace" }],
	min: [{ fontSize: "1px" }],
	system: [{ fontFamily: "system-ui" }]
};
function ln() {
	return dn((e, t, n) => {
		let r = {}, i = {};
		for (let n of Object.keys(cn)) {
			let [i = {}, a = sn] = cn[n], o = e.createElement("span");
			o.textContent = a, o.style.whiteSpace = "nowrap";
			for (let e of Object.keys(i)) {
				let t = i[e];
				t !== void 0 && (o.style[e] = t);
			}
			r[n] = o, t.append(e.createElement("br"), o);
		}
		let a = be() && Oe();
		for (let e of Object.keys(cn)) {
			let t = r[e].getBoundingClientRect().width;
			i[e] = a ? un(t * n.devicePixelRatio) : t;
		}
		return i;
	});
}
function un(e) {
	let t = 10 ** (Pe() ? 0 : 3);
	return Math.floor(e * t) / t;
}
function dn(e, t = 4e3) {
	return Ue((n, r) => {
		let i = r.document, a = i.body, o = a.style;
		o.width = `${t}px`, o.webkitTextSizeAdjust = o.textSizeAdjust = "none", be() ? a.style.zoom = `${1 / r.devicePixelRatio}` : S() && (a.style.zoom = "reset");
		let s = i.createElement("div");
		return s.textContent = [...Array(t / 20 << 0)].map(() => "word").join(" "), a.appendChild(s), e(i, a, r);
	}, "<!doctype html><html><head><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">");
}
function fn() {
	return navigator.pdfViewerEnabled;
}
function pn() {
	let e = new Float32Array(1), t = new Uint8Array(e.buffer);
	return e[0] = Infinity, e[0] -= e[0], t[3];
}
function mn() {
	let { ApplePaySession: e } = window;
	if (typeof e?.canMakePayments != "function") return -1;
	if (hn()) return -3;
	try {
		return +!!e.canMakePayments();
	} catch (e) {
		return gn(e);
	}
}
var hn = Ke;
function gn(e) {
	if (e instanceof Error && e.name === "InvalidAccessError" && /\bfrom\b.*\binsecure\b/i.test(e.message)) return -2;
	throw e;
}
function _n() {
	let e = document.createElement("a"), t = e.attributionSourceId ?? e.attributionsourceid;
	return t === void 0 ? void 0 : String(t);
}
var vn = -1, yn = -2, bn = new Set([
	10752,
	2849,
	2884,
	2885,
	2886,
	2928,
	2929,
	2930,
	2931,
	2932,
	2960,
	2961,
	2962,
	2963,
	2964,
	2965,
	2966,
	2967,
	2968,
	2978,
	3024,
	3042,
	3088,
	3089,
	3106,
	3107,
	32773,
	32777,
	32777,
	32823,
	32824,
	32936,
	32937,
	32938,
	32939,
	32968,
	32969,
	32970,
	32971,
	3317,
	33170,
	3333,
	3379,
	3386,
	33901,
	33902,
	34016,
	34024,
	34076,
	3408,
	3410,
	3411,
	3412,
	3413,
	3414,
	3415,
	34467,
	34816,
	34817,
	34818,
	34819,
	34877,
	34921,
	34930,
	35660,
	35661,
	35724,
	35738,
	35739,
	36003,
	36004,
	36005,
	36347,
	36348,
	36349,
	37440,
	37441,
	37443,
	7936,
	7937,
	7938
]), xn = new Set([
	34047,
	35723,
	36063,
	34852,
	34853,
	34854,
	34229,
	36392,
	36795,
	38449
]), Sn = ["FRAGMENT_SHADER", "VERTEX_SHADER"], Cn = [
	"LOW_FLOAT",
	"MEDIUM_FLOAT",
	"HIGH_FLOAT",
	"LOW_INT",
	"MEDIUM_INT",
	"HIGH_INT"
], wn = "WEBGL_debug_renderer_info", Tn = "WEBGL_polygon_mode";
function En({ cache: e }) {
	let t = On(e);
	if (!t) return vn;
	if (!Pn(t)) return yn;
	let n = Mn() ? null : t.getExtension(wn);
	return {
		version: t.getParameter(t.VERSION)?.toString() || "",
		vendor: t.getParameter(t.VENDOR)?.toString() || "",
		vendorUnmasked: n ? t.getParameter(n.UNMASKED_VENDOR_WEBGL)?.toString() : "",
		renderer: t.getParameter(t.RENDERER)?.toString() || "",
		rendererUnmasked: n ? t.getParameter(n.UNMASKED_RENDERER_WEBGL)?.toString() : "",
		shadingLanguageVersion: t.getParameter(t.SHADING_LANGUAGE_VERSION)?.toString() || ""
	};
}
function Dn({ cache: e }) {
	let t = On(e);
	if (!t) return vn;
	if (!Pn(t)) return yn;
	let n = t.getSupportedExtensions(), r = t.getContextAttributes(), i = [], a = [], o = [], s = [], c = [];
	if (r) for (let e of Object.keys(r)) a.push(`${e}=${r[e]}`);
	let l = An(t);
	for (let e of l) {
		let n = t[e];
		o.push(`${e}=${n}${bn.has(n) ? `=${t.getParameter(n)}` : ""}`);
	}
	if (n) for (let e of n) {
		if (e === wn && Mn() || e === Tn && Nn()) continue;
		let n = t.getExtension(e);
		if (!n) {
			i.push(e);
			continue;
		}
		for (let e of An(n)) {
			let r = n[e];
			s.push(`${e}=${r}${xn.has(r) ? `=${t.getParameter(r)}` : ""}`);
		}
	}
	for (let e of Sn) for (let n of Cn) {
		let r = kn(t, e, n);
		c.push(`${e}.${n}=${r.join(",")}`);
	}
	return s.sort(), o.sort(), {
		contextAttributes: a,
		parameters: o,
		shaderPrecisions: c,
		extensions: n,
		extensionParameters: s,
		unsupportedExtensions: i
	};
}
function On(e) {
	if (e.webgl) return e.webgl.context;
	let t = document.createElement("canvas"), n;
	t.addEventListener("webglCreateContextError", () => n = void 0);
	for (let e of ["webgl", "experimental-webgl"]) {
		try {
			n = t.getContext(e);
		} catch {}
		if (n) break;
	}
	return e.webgl = { context: n }, n;
}
function kn(e, t, n) {
	let r = e.getShaderPrecisionFormat(e[t], e[n]);
	return r ? [
		r.rangeMin,
		r.rangeMax,
		r.precision
	] : [];
}
function An(e) {
	return Object.keys(e.__proto__).filter(jn);
}
function jn(e) {
	return typeof e == "string" && !e.match(/[^A-Z0-9_x]/);
}
function Mn() {
	return Ce();
}
function Nn() {
	return be() || S();
}
function Pn(e) {
	return typeof e.getParameter == "function";
}
function Fn() {
	if (!(Pe() || S())) return -2;
	if (!window.AudioContext) return -1;
	let e = new AudioContext().baseLatency;
	return e == null ? -1 : isFinite(e) ? e : -3;
}
function In() {
	if (!window.Intl) return -1;
	let e = window.Intl.DateTimeFormat;
	if (!e) return -2;
	let t = e().resolvedOptions().locale;
	return !t && t !== "" ? -3 : t;
}
function Ln(e) {
	return /not/i.test(e);
}
async function Rn() {
	let e = navigator.userAgentData;
	if (!e) return;
	let t = e.brands.filter(({ brand: e }) => !Ln(e)).map(({ brand: e }) => e), n = {
		brands: t.length > 1 ? t.filter((e) => e !== "Chromium") : t,
		mobile: e.mobile,
		platform: e.platform
	};
	if (e.getHighEntropyValues) try {
		let t = await e.getHighEntropyValues([
			"architecture",
			"bitness",
			"model",
			"platformVersion"
		]);
		n.architecture = t.architecture, n.bitness = t.bitness, n.model = t.model, n.platformVersion = t.platformVersion;
	} catch (e) {
		if (e instanceof DOMException && e.name === "NotAllowedError") n.highEntropyStatus = "not_allowed";
		else throw e;
	}
	return n;
}
var zn = {
	userAgentData: Rn,
	fonts: Ze,
	domBlockers: zt,
	fontPreferences: ln,
	audio: Ie,
	screenFrame: St,
	canvas: $e,
	osCpu: ut,
	languages: dt,
	colorDepth: ft,
	deviceMemory: pt,
	screenResolution: mt,
	hardwareConcurrency: Tt,
	timezone: Dt,
	sessionStorage: kt,
	localStorage: At,
	indexedDB: jt,
	openDatabase: Mt,
	cpuClass: Nt,
	platform: Pt,
	plugins: Qe,
	touchSupport: lt,
	vendor: Ft,
	vendorFlavors: It,
	cookiesEnabled: Lt,
	colorGamut: Wt,
	invertedColors: Gt,
	forcedColors: qt,
	monochrome: Xt,
	contrast: Zt,
	reducedMotion: $t,
	reducedTransparency: tn,
	hdr: rn,
	math: on,
	pdfViewerEnabled: fn,
	architecture: pn,
	applePay: mn,
	privateClickMeasurement: _n,
	audioBaseLatency: Fn,
	dateTimeLocale: In,
	webGlBasics: En,
	webGlExtensions: Dn
};
function Bn(e) {
	return _e(zn, e, []);
}
var Vn = "$ if upgrade to Pro: https://fingerprint.com/github/?utm_source=oss&utm_medium=referral&utm_campaign=confidence_score";
function Hn(e) {
	let t = Un(e), n = Wn(t);
	return {
		score: t,
		comment: Vn.replace(/\$/g, `${n}`)
	};
}
function Un(e) {
	if (Pe()) return .4;
	if (S()) return xe() && !(Ae() && Se()) ? .5 : .3;
	let t = "value" in e.platform ? e.platform.value : "";
	return /^Win/.test(t) ? .6 : /^Mac/.test(t) ? .5 : .7;
}
function Wn(e) {
	return ee(.99 + .01 * e, 1e-4);
}
function Gn(e) {
	let t = "";
	for (let n of Object.keys(e).sort()) {
		let r = e[n], i = "error" in r ? "error" : JSON.stringify(r.value);
		t += `${t ? "|" : ""}${n.replace(/([:|\\])/g, "\\$1")}:${i}`;
	}
	return t;
}
function Kn(e) {
	return JSON.stringify(e, (e, t) => t instanceof Error ? pe(t) : t, 2);
}
function qn(e) {
	return fe(Gn(e));
}
function Jn(e) {
	let t;
	return {
		get visitorId() {
			return t === void 0 && (t = qn(this.components)), t;
		},
		set visitorId(e) {
			t = e;
		},
		confidence: Hn(e),
		components: e,
		version: i
	};
}
function Yn(e = 50) {
	return s(e, e * 2);
}
function Xn(e, t) {
	let n = Date.now();
	return { async get(r) {
		let i = Date.now(), a = await e(), o = Jn(a);
		return (t || r?.debug) && console.log(`Copy the text below to get the debug data:

\`\`\`
version: ${o.version}
userAgent: ${navigator.userAgent}
timeBetweenLoadAndGet: ${i - n}
visitorId: ${o.visitorId}
components: ${Kn(a)}
\`\`\``), o;
	} };
}
function Zn() {
	if (!(window.__fpjs_d_m || Math.random() >= .001)) try {
		let e = new XMLHttpRequest();
		e.open("get", `https://m1.openfpcdn.io/fingerprintjs/v${i}/npm-monitoring`, !0), e.send();
	} catch (e) {
		console.error(e);
	}
}
async function Qn(e = {}) {
	let { delayFallback: t, debug: n, monitoring: r = !0 } = e;
	return r && Zn(), await Yn(t), Xn(Bn({
		cache: {},
		debug: n
	}), n);
}
var $n = {
	load: Qn,
	hashComponents: qn,
	componentsToDebugString: Kn
}, er = "2.0.10", tr = 500, nr = "user-agent", rr = "", ir = "?", T = {
	FUNCTION: "function",
	OBJECT: "object",
	STRING: "string",
	UNDEFINED: "undefined"
}, E = "browser", D = "cpu", O = "device", k = "engine", A = "os", ar = "result", j = "name", M = "type", N = "vendor", P = "version", F = "architecture", or = "major", I = "model", sr = "console", L = "mobile", R = "tablet", z = "smarttv", B = "wearable", cr = "xr", lr = "embedded", ur = "fetcher", V = "inapp", dr = "brands", H = "formFactors", fr = "fullVersionList", pr = "platform", mr = "platformVersion", hr = "bitness", U = "sec-ch-ua", gr = U + "-full-version-list", _r = U + "-arch", vr = U + "-" + hr, yr = U + "-form-factors", br = U + "-" + L, xr = U + "-" + I, Sr = U + "-" + pr, Cr = Sr + "-version", wr = [
	dr,
	fr,
	L,
	I,
	pr,
	mr,
	F,
	H,
	hr
], Tr = "Amazon", Er = "Apple", Dr = "ASUS", Or = "BlackBerry", W = "Google", kr = "Huawei", Ar = "Lenovo", jr = "Honor", Mr = "LG", Nr = "Microsoft", Pr = "Motorola", Fr = "Nvidia", Ir = "OnePlus", Lr = "OPPO", Rr = "Samsung", zr = "Sharp", Br = "Sony", Vr = "Xiaomi", Hr = "Zebra", Ur = "Chrome", Wr = "Chromium", G = "Chromecast", Gr = "Edge", Kr = "Firefox", qr = "Opera", Jr = "Facebook", Yr = "Sogou", Xr = "Mobile ", K = " Browser", Zr = "Windows", q = typeof window !== T.UNDEFINED && window.navigator ? window.navigator : void 0, J = q && q.userAgentData ? q.userAgentData : void 0, Qr = function(e, t) {
	var n = {}, r = t;
	if (!ti(t)) for (var i in r = {}, t) for (var a in t[i]) r[a] = t[i][a].concat(r[a] ? r[a] : []);
	for (var o in e) n[o] = r[o] && r[o].length % 2 == 0 ? r[o].concat(e[o]) : e[o];
	return n;
}, $r = function(e) {
	for (var t = {}, n = 0; n < e.length; n++) t[e[n].toUpperCase()] = e[n];
	return t;
}, ei = function(e, t) {
	if (typeof e === T.OBJECT && e.length > 0) {
		for (var n in e) if (Y(t) == Y(e[n])) return !0;
		return !1;
	}
	return ni(e) ? Y(t) == Y(e) : !1;
}, ti = function(e, t) {
	for (var n in e) return /^(browser|cpu|device|engine|os)$/.test(n) || (t ? ti(e[n]) : !1);
}, ni = function(e) {
	return typeof e === T.STRING;
}, ri = function(e) {
	if (e) {
		for (var t = [], n = ai(e).split(","), r = 0; r < n.length; r++) if (n[r].indexOf(";") > -1) {
			var i = si(n[r]).split(";v=");
			t[r] = {
				brand: i[0],
				version: i[1]
			};
		} else t[r] = si(n[r]);
		return t;
	}
}, Y = function(e) {
	return ni(e) ? e.toLowerCase() : e;
}, ii = function(e) {
	return ni(e) ? oi(/[^\d\.]/g, e).split(".")[0] : void 0;
}, ai = function(e) {
	return ni(e) ? si(oi(/\\?\"/g, e), tr) : void 0;
}, X = function(e) {
	for (var t in e) if (e.hasOwnProperty(t)) {
		var n = e[t];
		typeof n == T.OBJECT && n.length == 2 ? this[n[0]] = n[1] : this[n] = void 0;
	}
	return this;
}, oi = function(e, t) {
	return ni(t) ? t.replace(e, rr) : t;
}, si = function(e, t) {
	return e = oi(/^\s\s*/, String(e)), typeof t === T.UNDEFINED ? e : e.substring(0, t);
}, ci = function(e, t) {
	if (!(!e || !t)) for (var n = 0, r, i, a, o, s, c; n < t.length && !s;) {
		var l = t[n], u = t[n + 1];
		for (r = i = 0; r < l.length && !s && l[r];) if (s = l[r++].exec(e), s) for (a = 0; a < u.length; a++) c = s[++i], o = u[a], typeof o === T.OBJECT && o.length > 0 ? o.length === 2 ? typeof o[1] == T.FUNCTION ? this[o[0]] = o[1].call(this, c) : this[o[0]] = o[1] : o.length >= 3 && (typeof o[1] === T.FUNCTION && !(o[1].exec && o[1].test) ? o.length > 3 ? this[o[0]] = c ? o[1].apply(this, o.slice(2)) : void 0 : this[o[0]] = c ? o[1].call(this, c, o[2]) : void 0 : o.length == 3 ? this[o[0]] = c ? c.replace(o[1], o[2]) : void 0 : o.length == 4 ? this[o[0]] = c ? o[3].call(this, c.replace(o[1], o[2])) : void 0 : o.length > 4 && (this[o[0]] = c ? o[3].apply(this, [c.replace(o[1], o[2])].concat(o.slice(4))) : void 0)) : this[o] = c || void 0;
		n += 2;
	}
}, li = function(e, t) {
	return t.test.test(e) ? t.ifTrue : t.ifFalse;
}, Z = function(e, t) {
	for (var n in t) if (typeof t[n] === T.OBJECT && t[n].length > 0) {
		for (var r = 0; r < t[n].length; r++) if (ei(t[n][r], e)) return n === ir ? void 0 : n;
	} else if (ei(t[n], e)) return n === ir ? void 0 : n;
	return t.hasOwnProperty("*") ? t["*"] : e;
}, ui = {
	ME: "4.90",
	"NT 3.51": "3.51",
	"NT 4.0": "4.0",
	2e3: ["5.0", "5.01"],
	XP: ["5.1", "5.2"],
	Vista: "6.0",
	7: "6.1",
	8: "6.2",
	"8.1": "6.3",
	10: ["6.4", "10.0"],
	NT: ""
}, di = {
	embedded: "Automotive",
	mobile: "Mobile",
	tablet: ["Tablet", "EInk"],
	smarttv: "TV",
	wearable: "Watch",
	xr: ["VR", "XR"],
	"?": ["Desktop", "Unknown"],
	"*": void 0
}, fi = {
	Chrome: "Google Chrome",
	Edge: "Microsoft Edge",
	"Edge WebView2": "Microsoft Edge WebView2",
	"Chrome WebView": "Android WebView",
	"Chrome Headless": "HeadlessChrome",
	"Huawei Browser": "HuaweiBrowser",
	"MIUI Browser": "Miui Browser",
	"Opera Mobi": "OperaMobile",
	Yandex: "YaBrowser"
}, pi = {
	browser: [
		[/\b(?:crmo|crios)\/([\w\.]+)/i],
		[P, [j, Xr + "Chrome"]],
		[/webview.+edge\/([\w\.]+)/i],
		[
			P,
			[j, Gr + " WebView"],
			[M, V]
		],
		[/edg(?:e|ios|a)?\/([\w\.]+)/i],
		[P, [j, "Edge"]],
		[
			/(opera mini)\/([-\w\.]+)/i,
			/(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
			/(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
		],
		[j, P],
		[/opios[\/ ]+([\w\.]+)/i],
		[P, [j, qr + " Mini"]],
		[/\bop(?:rg)?x\/([\w\.]+)/i],
		[P, [j, qr + " GX"]],
		[/\bopr\/([\w\.]+)/i],
		[P, [j, qr]],
		[/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
		[P, [j, "Baidu"]],
		[/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
		[P, [j, "Maxthon"]],
		[
			/(kindle)\/([\w\.]+)/i,
			/(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,
			/(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i,
			/(?:ms|\()(ie) ([\w\.]+)/i,
			/(atlas|flock|rockmelt|midori|epiphany|silk|skyfire|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon|otter|dooble|(?:hi|lg |ovi|qute)browser|palemoon)\/v?([-\w\.]+)/i,
			/(brave)(?: chrome)?\/([\d\.]+)/i,
			/(aloha|heytap|ovi|115|surf|qwant)browser\/([\d\.]+)/i,
			/(qwant)(?:ios|mobile)\/([\d\.]+)/i,
			/(ecosia|weibo)(?:__| \w+@)([\d\.]+)/i
		],
		[j, P],
		[/quark(?:pc)?\/([-\w\.]+)/i],
		[P, [j, "Quark"]],
		[/\bddg\/([\w\.]+)/i],
		[P, [j, "DuckDuckGo"]],
		[/(?:\buc? ?browser|(?:juc.+)ucweb| ucpc)[\/ ]?([\w\.]+)/i],
		[P, [j, "UCBrowser"]],
		[
			/microm.+\bqbcore\/([\w\.]+)/i,
			/\bqbcore\/([\w\.]+).+microm/i,
			/micromessenger\/([\w\.]+)/i
		],
		[P, [j, "WeChat"]],
		[/konqueror\/([\w\.]+)/i],
		[P, [j, "Konqueror"]],
		[/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
		[P, [j, "IE"]],
		[/ya(?:search)?browser\/([\w\.]+)/i],
		[P, [j, "Yandex"]],
		[/slbrowser\/([\w\.]+)/i],
		[P, [j, "Smart " + Ar + K]],
		[/(av(?:ast|g|ira))\/([\w\.]+)/i],
		[[
			j,
			/(.+)/,
			"$1 Secure" + K
		], P],
		[/norton\/([\w\.]+)/i],
		[P, [j, "Norton Private" + K]],
		[/\bfocus\/([\w\.]+)/i],
		[P, [j, Kr + " Focus"]],
		[/ mms\/([\w\.]+)$/i],
		[P, [j, qr + " Neon"]],
		[/ opt\/([\w\.]+)$/i],
		[P, [j, qr + " Touch"]],
		[/coc_coc\w+\/([\w\.]+)/i],
		[P, [j, "Coc Coc"]],
		[/dolfin\/([\w\.]+)/i],
		[P, [j, "Dolphin"]],
		[/coast\/([\w\.]+)/i],
		[P, [j, qr + " Coast"]],
		[/miuibrowser\/([\w\.]+)/i],
		[P, [j, "MIUI" + K]],
		[/fxios\/([\w\.-]+)/i],
		[P, [j, Xr + Kr]],
		[/\bqihoobrowser\/?([\w\.]*)/i],
		[P, [j, "360"]],
		[/\b(qq)\/([\w\.]+)/i],
		[[
			j,
			/(.+)/,
			"$1Browser"
		], P],
		[/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
		[[
			j,
			/(.+)/,
			"$1" + K
		], P],
		[/ HBPC\/([\w\.]+)/],
		[P, [j, kr + K]],
		[/samsungbrowser\/([\w\.]+)/i],
		[P, [j, Rr + " Internet"]],
		[/metasr[\/ ]?([\d\.]+)/i],
		[P, [j, Yr + " Explorer"]],
		[/(sogou)mo\w+\/([\d\.]+)/i],
		[[j, Yr + " Mobile"], P],
		[
			/(electron)\/([\w\.]+) safari/i,
			/(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
			/m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
		],
		[j, P],
		[/(lbbrowser|luakit|rekonq|steam(?= (clie|tenf|gameo)))/i],
		[j],
		[/ome\/([\w\.]+).+(iron(?= saf)|360(?=[es]e$))/i],
		[P, j],
		[/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
		[
			[j, Jr],
			P,
			[M, V]
		],
		[
			/(kakao(?:talk|story))[\/ ]([\w\.]+)/i,
			/(naver)\(.*?(\d+\.[\w\.]+).*\)/i,
			/(daum)apps[\/ ]([\w\.]+)/i,
			/safari (line)\/([\w\.]+)/i,
			/\b(line)\/([\w\.]+)\/iab/i,
			/(alipay)client\/([\w\.]+)/i,
			/(twitter)(?:and| f.+e\/([\w\.]+))/i,
			/(bing)(?:web|sapphire)\/([\w\.]+)/i,
			/(instagram|snapchat|klarna)[\/ ]([-\w\.]+)/i
		],
		[
			j,
			P,
			[M, V]
		],
		[/\bgsa\/([\w\.]+) .*safari\//i],
		[
			P,
			[j, "GSA"],
			[M, V]
		],
		[/(?:musical_ly|trill)(?:.+app_?version\/|_)([\w\.]+)/i],
		[
			P,
			[j, "TikTok"],
			[M, V]
		],
		[/\[(linkedin)app\]/i],
		[j, [M, V]],
		[/(zalo(?:app)?)[\/\sa-z]*([\w\.-]+)/i],
		[
			[
				j,
				/(.+)/,
				"Zalo"
			],
			P,
			[M, V]
		],
		[/(chromium)[\/ ]([-\w\.]+)/i],
		[j, P],
		[/ome-(lighthouse)$/i],
		[j, [M, ur]],
		[/headlesschrome(?:\/([\w\.]+)| )/i],
		[P, [j, Ur + " Headless"]],
		[/wv\).+chrome\/([\w\.]+).+edgw\//i],
		[
			P,
			[j, Gr + " WebView2"],
			[M, V]
		],
		[/; wv\).+(chrome)\/([\w\.]+)/i],
		[
			[j, Ur + " WebView"],
			P,
			[M, V]
		],
		[/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
		[P, [j, "Android" + K]],
		[/chrome\/([\w\.]+) mobile/i],
		[P, [j, Xr + "Chrome"]],
		[/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
		[j, P],
		[/version\/([\w\.\,]+) .*mobile(?:\/\w+ | ?)safari/i],
		[P, [j, Xr + "Safari"]],
		[/iphone .*mobile(?:\/\w+ | ?)safari/i],
		[[j, Xr + "Safari"]],
		[/version\/([\w\.\,]+) .*(safari)/i],
		[P, j],
		[/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
		[j, [P, "1"]],
		[/(webkit|khtml)\/([\w\.]+)/i],
		[j, P],
		[/(?:mobile|tablet);.*(firefox)\/([\w\.-]+)/i],
		[[j, Xr + Kr], P],
		[/(navigator|netscape\d?)\/([-\w\.]+)/i],
		[[j, "Netscape"], P],
		[/(wolvic|librewolf)\/([\w\.]+)/i],
		[j, P],
		[/mobile vr; rv:([\w\.]+)\).+firefox/i],
		[P, [j, Kr + " Reality"]],
		[
			/ekiohf.+(flow)\/([\w\.]+)/i,
			/(swiftfox)/i,
			/(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,
			/(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|basilisk|waterfox)\/([-\w\.]+)$/i,
			/(firefox)\/([\w\.]+)/i,
			/(mozilla)\/([\w\.]+(?= .+rv\:.+gecko\/\d+)|[0-4][\w\.]+(?!.+compatible))/i,
			/(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,
			/\b(links) \(([\w\.]+)/i
		],
		[j, [
			P,
			/_/g,
			"."
		]],
		[/(cobalt)\/([\w\.]+)/i],
		[j, [
			P,
			/[^\d\.]+./,
			rr
		]]
	],
	cpu: [
		[/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
		[[F, "amd64"]],
		[/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
		[[F, "ia32"]],
		[/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
		[[F, "arm64"]],
		[/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
		[[F, "armhf"]],
		[/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
		[[F, "arm"]],
		[/ sun4\w[;\)]/i],
		[[F, "sparc"]],
		[
			/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i,
			/((ppc|powerpc)(64)?)( mac|;|\))/i,
			/(?:osf1|[freopnt]{3,4}bsd) (alpha)/i
		],
		[[
			F,
			/ower/,
			rr,
			Y
		]],
		[/mc680.0/i],
		[[F, "68k"]],
		[/winnt.+\[axp/i],
		[[F, "alpha"]]
	],
	device: [
		[/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
		[
			I,
			[N, Rr],
			[M, R]
		],
		[
			/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
			/samsung[- ]((?!sm-[lr]|browser)[-\w]+)/i,
			/sec-(sgh\w+)/i
		],
		[
			I,
			[N, Rr],
			[M, L]
		],
		[/(?:\/|\()(ip(?:hone|od)[\w, ]*)[\/\);]/i],
		[
			I,
			[N, Er],
			[M, L]
		],
		[/\b(?:ios|apple\w+)\/.+[\(\/](ipad)/i, /\b(ipad)[\d,]*[;\] ].+(mac |i(pad)?)os/i],
		[
			I,
			[N, Er],
			[M, R]
		],
		[/(macintosh);/i],
		[I, [N, Er]],
		[/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
		[
			I,
			[N, zr],
			[M, L]
		],
		[/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
		[
			I,
			[N, jr],
			[M, R]
		],
		[/honor([-\w ]+)[;\)]/i],
		[
			I,
			[N, jr],
			[M, L]
		],
		[/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
		[
			I,
			[N, kr],
			[M, R]
		],
		[/(?:huawei) ?([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][\dc][adnt]?)\b(?!.+d\/s)/i],
		[
			I,
			[N, kr],
			[M, L]
		],
		[/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b(?:xiao)?((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
		[
			[
				I,
				/_/g,
				" "
			],
			[N, Vr],
			[M, R]
		],
		[
			/\b; (\w+) build\/hm\1/i,
			/\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,
			/oid[^\)]+; (redmi[\-_ ]?(?:note|k)?[\w_ ]+|m?[12]\d[01]\d\w{3,6}|poco[\w ]+|(shark )?\w{3}-[ah]0|qin ?[1-3](s\+|ultra| pro)?)( bui|; wv|\))/i,
			/\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note|max|cc)?[_ ]?(?:\d{0,2}\w?)[_ ]?(?:plus|se|lite|pro)?( 5g|lte)?)(?: bui|\))/i,
			/; ([\w ]+) miui\/v?\d/i
		],
		[
			[
				I,
				/_/g,
				" "
			],
			[N, Vr],
			[M, L]
		],
		[/droid.+; (cph2[3-6]\d[13579]|((gm|hd)19|(ac|be|in|kb)20|(d[en]|eb|le|mt)21|ne22)[0-2]\d|p[g-l]\w[1m]10)\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
		[
			I,
			[N, Ir],
			[M, L]
		],
		[/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
		[
			I,
			[N, Lr],
			[M, L]
		],
		[/\b(opd2(\d{3}a?))(?: bui|\))/i],
		[
			I,
			[
				N,
				Z,
				{
					OnePlus: [
						"203",
						"304",
						"403",
						"404",
						"413",
						"415"
					],
					"*": Lr
				}
			],
			[M, R]
		],
		[/(vivo (5r?|6|8l?|go|one|s|x[il]?[2-4]?)[\w\+ ]*)(?: bui|\))/i],
		[
			I,
			[N, "BLU"],
			[M, L]
		],
		[/; vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
		[
			I,
			[N, "Vivo"],
			[M, L]
		],
		[/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
		[
			I,
			[N, "Realme"],
			[M, L]
		],
		[/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
		[
			I,
			[N, Ar],
			[M, R]
		],
		[/lenovo[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i],
		[
			I,
			[N, Ar],
			[M, L]
		],
		[
			/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
			/\bmot(?:orola)?[- ]([\w\s]+)(\)| bui)/i,
			/((?:moto(?! 360)[-\w\(\) ]+|xt\d{3,4}[cgkosw\+]?[-\d]*|nexus 6)(?= bui|\)))/i
		],
		[
			I,
			[N, Pr],
			[M, L]
		],
		[/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
		[
			I,
			[N, Pr],
			[M, R]
		],
		[/\b(?:lg)?([vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
		[
			I,
			[N, Mr],
			[M, R]
		],
		[
			/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
			/\blg[-e;\/ ]+(?!.*(?:browser|netcast|android tv|watch|webos))(\w+)/i,
			/\blg-?([\d\w]+) bui/i
		],
		[
			I,
			[N, Mr],
			[M, L]
		],
		[/(nokia) (t[12][01])/i],
		[
			N,
			I,
			[M, R]
		],
		[/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*?))( bui|\)|;|\/)/i],
		[
			[
				I,
				/_/g,
				" "
			],
			[M, L],
			[N, "Nokia"]
		],
		[/(pixel (c|tablet))\b/i],
		[
			I,
			[N, W],
			[M, R]
		],
		[/droid.+;(?: google)? (g(01[13]a|020[aem]|025[jn]|1b60|1f8f|2ybb|4s1m|576d|5nz6|8hhn|8vou|a02099|c15s|d1yq|e2ae|ec77|gh2x|kv4x|p4bc|pj41|r83y|tt9q|ur25|wvk6)|pixel[\d ]*a?( pro)?( xl)?( fold)?( \(5g\))?)( bui|\))/i],
		[
			I,
			[N, W],
			[M, L]
		],
		[/(google) (pixelbook( go)?)/i],
		[N, I],
		[/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-\w\w\d\d)(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
		[
			I,
			[N, Br],
			[M, L]
		],
		[/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
		[
			[I, "Xperia Tablet"],
			[N, Br],
			[M, R]
		],
		[
			/(alexa)webm/i,
			/(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
			/(kf[a-z]+)( bui|\)).+silk\//i
		],
		[
			I,
			[N, Tr],
			[M, R]
		],
		[/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
		[
			[
				I,
				/(.+)/g,
				"Fire Phone $1"
			],
			[N, Tr],
			[M, L]
		],
		[/(playbook);[-\w\),; ]+(rim)/i],
		[
			I,
			N,
			[M, R]
		],
		[/\b((?:bb[a-f]|st[hv])100-\d)/i, /(?:blackberry|\(bb10;) (\w+)/i],
		[
			I,
			[N, Or],
			[M, L]
		],
		[/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
		[
			I,
			[N, Dr],
			[M, R]
		],
		[/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
		[
			I,
			[N, Dr],
			[M, L]
		],
		[/(nexus 9)/i],
		[
			I,
			[N, "HTC"],
			[M, R]
		],
		[
			/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
			/(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
			/(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i
		],
		[
			N,
			[
				I,
				/_/g,
				" "
			],
			[M, L]
		],
		[/tcl (xess p17aa)/i, /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])(_\w(\w|\w\w))?(\)| bui)/i],
		[
			I,
			[N, "TCL"],
			[M, R]
		],
		[/droid [\w\.]+; (418(?:7d|8v)|5087z|5102l|61(?:02[dh]|25[adfh]|27[ai]|56[dh]|59k|65[ah])|a509dl|t(?:43(?:0w|1[adepqu])|50(?:6d|7[adju])|6(?:09dl|10k|12b|71[efho]|76[hjk])|7(?:66[ahju]|67[hw]|7[045][bh]|71[hk]|73o|76[ho]|79w|81[hks]?|82h|90[bhsy]|99b)|810[hs]))(_\w(\w|\w\w))?(\)| bui)/i],
		[
			I,
			[N, "TCL"],
			[M, L]
		],
		[/(itel) ((\w+))/i],
		[
			[N, Y],
			I,
			[
				M,
				Z,
				{
					tablet: ["p10001l", "w7001"],
					"*": "mobile"
				}
			]
		],
		[/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
		[
			I,
			[N, "Acer"],
			[M, R]
		],
		[/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
		[
			I,
			[N, "Meizu"],
			[M, L]
		],
		[/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
		[
			I,
			[N, "Ulefone"],
			[M, L]
		],
		[/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
		[
			I,
			[N, "Energizer"],
			[M, L]
		],
		[/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
		[
			I,
			[N, "Cat"],
			[M, L]
		],
		[/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
		[
			I,
			[N, "Smartfren"],
			[M, L]
		],
		[/droid.+; (a(in)?(0(15|59|6[35])|142)p?)/i],
		[
			I,
			[N, "Nothing"],
			[M, L]
		],
		[/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
		[
			I,
			[N, "Archos"],
			[M, R]
		],
		[/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
		[
			I,
			[N, "Archos"],
			[M, L]
		],
		[/blackview ([-\w ]+)( b|\))/i, /; (bv\d{4}[-\w ]*)( b|\))/i],
		[
			I,
			[N, "Blackview"],
			[M, L]
		],
		[/; (n159v)/i],
		[
			I,
			[N, "HMD"],
			[M, L]
		],
		[/((revvl[ \w\+]+|tm(?:rv|af)\w*[45]g(?:tb)?))( b|\))/i],
		[
			I,
			[
				M,
				li,
				{
					test: /ta?b/i,
					ifTrue: R,
					ifFalse: L
				}
			],
			[N, "T-Mobile"]
		],
		[/(imo) (tab \w+)/i, /(infinix|tecno) (x1101b?|p904|dp(7c|8d|10a)( pro)?|p70[1-3]a?|p904|t1101)/i],
		[
			N,
			I,
			[M, R]
		],
		[
			/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|tecno|micromax|advan)[-_ ]?([-\w]*)/i,
			/; (blu|coolpad|cubot|hmd|imo|infinix|lava|oneplus|tcl|wiko)[_ ]([-\w\+ ]+?)(?: bui|\)|; r)/i,
			/(hp) ([\w ]+\w)/i,
			/(microsoft); (lumia[\w ]+)/i,
			/(oppo) ?([\w ]+) bui/i,
			/(hisense) ([ehv][\w ]+)\)/i,
			/droid[^;]+; (philips)[_ ]([sv-x][\d]{3,4}[xz]?)/i
		],
		[
			N,
			I,
			[M, L]
		],
		[
			/(kobo)\s(ereader|touch)/i,
			/(hp).+(touchpad(?!.+tablet)|tablet)/i,
			/(kindle)\/([\w\.]+)/i
		],
		[
			N,
			I,
			[M, R]
		],
		[/(surface duo)/i],
		[
			I,
			[N, Nr],
			[M, R]
		],
		[/droid [\d\.]+; (fp\du?)(?: b|\))/i],
		[
			I,
			[N, "Fairphone"],
			[M, L]
		],
		[/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
		[
			I,
			[N, Fr],
			[M, R]
		],
		[/(sprint) (\w+)/i],
		[
			N,
			I,
			[M, L]
		],
		[/(kin\.[onetw]{3})/i],
		[
			[
				I,
				/\./g,
				" "
			],
			[N, Nr],
			[M, L]
		],
		[/droid.+; ([c6]+|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
		[
			I,
			[N, Hr],
			[M, R]
		],
		[/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
		[
			I,
			[N, Hr],
			[M, L]
		],
		[/(philips)[\w ]+tv/i, /smart-tv.+(samsung)/i],
		[N, [M, z]],
		[/hbbtv.+maple;(\d+)/i],
		[
			[
				I,
				/^/,
				"SmartTV"
			],
			[N, Rr],
			[M, z]
		],
		[/(vizio)(?: |.+model\/)(\w+-\w+)/i, /tcast.+(lg)e?. ([-\w]+)/i],
		[
			N,
			I,
			[M, z]
		],
		[/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
		[[N, Mr], [M, z]],
		[/(apple) ?tv/i],
		[
			N,
			[I, Er + " TV"],
			[M, z]
		],
		[/crkey.*devicetype\/chromecast/i],
		[
			[I, G + " Third Generation"],
			[N, W],
			[M, z]
		],
		[/crkey.*devicetype\/([^/]*)/i],
		[
			[
				I,
				/^/,
				"Chromecast "
			],
			[N, W],
			[M, z]
		],
		[/fuchsia.*crkey/i],
		[
			[I, G + " Nest Hub"],
			[N, W],
			[M, z]
		],
		[/crkey/i],
		[
			[I, G],
			[N, W],
			[M, z]
		],
		[/(portaltv)/i],
		[
			I,
			[N, Jr],
			[M, z]
		],
		[/droid.+aft(\w+)( bui|\))/i],
		[
			I,
			[N, Tr],
			[M, z]
		],
		[/(shield \w+ tv)/i],
		[
			I,
			[N, Fr],
			[M, z]
		],
		[/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
		[
			I,
			[N, zr],
			[M, z]
		],
		[/(bravia[\w ]+)( bui|\))/i],
		[
			I,
			[N, Br],
			[M, z]
		],
		[/(mi(tv|box)-?\w+) bui/i],
		[
			I,
			[N, Vr],
			[M, z]
		],
		[/Hbbtv.*(technisat) (.*);/i],
		[
			N,
			I,
			[M, z]
		],
		[/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
		[
			[
				N,
				/.+\/(\w+)/,
				"$1",
				Z,
				{ LG: "lge" }
			],
			[I, si],
			[M, z]
		],
		[/(playstation \w+)/i],
		[
			I,
			[N, Br],
			[M, sr]
		],
		[/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
		[
			I,
			[N, Nr],
			[M, sr]
		],
		[
			/(ouya)/i,
			/(nintendo) (\w+)/i,
			/(retroid) (pocket ([^\)]+))/i,
			/(valve).+(steam deck)/i,
			/droid.+; ((shield|rgcube|gr0006))( bui|\))/i
		],
		[
			[
				N,
				Z,
				{
					Nvidia: "Shield",
					Anbernic: "RGCUBE",
					Logitech: "GR0006"
				}
			],
			I,
			[M, sr]
		],
		[/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
		[
			I,
			[N, Rr],
			[M, B]
		],
		[/((pebble))app/i, /(asus|google|lg|oppo|xiaomi) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
		[
			N,
			I,
			[M, B]
		],
		[/(ow(?:19|20)?we?[1-3]{1,3})/i],
		[
			I,
			[N, Lr],
			[M, B]
		],
		[/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
		[
			I,
			[N, Er],
			[M, B]
		],
		[/(opwwe\d{3})/i],
		[
			I,
			[N, Ir],
			[M, B]
		],
		[/(moto 360)/i],
		[
			I,
			[N, Pr],
			[M, B]
		],
		[/(smartwatch 3)/i],
		[
			I,
			[N, Br],
			[M, B]
		],
		[/(g watch r)/i],
		[
			I,
			[N, Mr],
			[M, B]
		],
		[/droid.+; (wt63?0{2,3})\)/i],
		[
			I,
			[N, Hr],
			[M, B]
		],
		[/droid.+; (glass) \d/i],
		[
			I,
			[N, W],
			[M, cr]
		],
		[/(pico) ([\w ]+) os\d/i],
		[
			N,
			I,
			[M, cr]
		],
		[/(quest( \d| pro)?s?).+vr/i],
		[
			I,
			[N, Jr],
			[M, cr]
		],
		[/mobile vr; rv.+firefox/i],
		[[M, cr]],
		[/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
		[N, [M, lr]],
		[/(aeobc)\b/i],
		[
			I,
			[N, Tr],
			[M, lr]
		],
		[/(homepod).+mac os/i],
		[
			I,
			[N, Er],
			[M, lr]
		],
		[/windows iot/i],
		[[M, lr]],
		[/droid.+; ([\w- ]+) (4k|android|smart|google)[- ]?tv/i],
		[I, [M, z]],
		[/\b((4k|android|smart|opera)[- ]?tv|tv; rv:|large screen[\w ]+safari)\b/i],
		[[M, z]],
		[/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew|; hmsc).+?(mobile|vr|\d) safari/i],
		[I, [
			M,
			Z,
			{
				mobile: "Mobile",
				xr: "VR",
				"*": R
			}
		]],
		[/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
		[[M, R]],
		[/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
		[[M, L]],
		[/droid .+?; ([\w\. -]+)( bui|\))/i],
		[I, [N, "Generic"]]
	],
	engine: [
		[/windows.+ edge\/([\w\.]+)/i],
		[P, [j, Gr + "HTML"]],
		[/(arkweb)\/([\w\.]+)/i],
		[j, P],
		[/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
		[P, [j, "Blink"]],
		[
			/(presto)\/([\w\.]+)/i,
			/(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i,
			/ekioh(flow)\/([\w\.]+)/i,
			/(khtml|tasman|links|dillo)[\/ ]\(?([\w\.]+)/i,
			/(icab)[\/ ]([23]\.[\d\.]+)/i,
			/\b(libweb)/i
		],
		[j, P],
		[/ladybird\//i],
		[[j, "LibWeb"]],
		[/rv\:([\w\.]{1,9})\b.+(gecko)/i],
		[P, j]
	],
	os: [
		[/(windows nt) (6\.[23]); arm/i],
		[[
			j,
			/N/,
			"R"
		], [
			P,
			Z,
			ui
		]],
		[/(windows (?:phone|mobile|iot))(?: os)?[\/ ]?([\d\.]*( se)?)/i, /(windows)[\/ ](1[01]|2000|3\.1|7|8(\.1)?|9[58]|me|server 20\d\d( r2)?|vista|xp)/i],
		[j, P],
		[/windows nt ?([\d\.\)]*)(?!.+xbox)/i, /\bwin(?=3| ?9|n)(?:nt| 9x )?([\d\.;]*)/i],
		[[
			P,
			/(;|\))/g,
			"",
			Z,
			ui
		], [j, Zr]],
		[/(windows ce)\/?([\d\.]*)/i],
		[j, P],
		[
			/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
			/(?:ios;fbsv|ios(?=.+ip(?:ad|hone)|.+apple ?tv)|ip(?:ad|hone)(?: |.+i(?:pad)?)os|apple ?tv.+ios)[\/ ]([\w\.]+)/i,
			/\btvos ?([\w\.]+)/i,
			/cfnetwork\/.+darwin/i
		],
		[[
			P,
			/_/g,
			"."
		], [j, "iOS"]],
		[/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+(haiku|morphos))/i],
		[[j, "macOS"], [
			P,
			/_/g,
			"."
		]],
		[/android ([\d\.]+).*crkey/i],
		[P, [j, G + " Android"]],
		[/fuchsia.*crkey\/([\d\.]+)/i],
		[P, [j, G + " Fuchsia"]],
		[/crkey\/([\d\.]+).*devicetype\/smartspeaker/i],
		[P, [j, G + " SmartSpeaker"]],
		[/linux.*crkey\/([\d\.]+)/i],
		[P, [j, G + " Linux"]],
		[/crkey\/([\d\.]+)/i],
		[P, [j, G]],
		[/droid ([\w\.]+)\b.+(android[- ]x86)/i],
		[P, j],
		[/(ubuntu) ([\w\.]+) like android/i],
		[[
			j,
			/(.+)/,
			"$1 Touch"
		], P],
		[/(harmonyos)[\/ ]?([\d\.]*)/i, /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen)\w*[-\/\.; ]?([\d\.]*)/i],
		[j, P],
		[/\(bb(10);/i],
		[P, [j, Or]],
		[/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
		[P, [j, "Symbian"]],
		[/mozilla\/[\d\.]+ \((?:mobile[;\w ]*|tablet|tv|[^\)]*(?:viera|lg(?:l25|-d300)|alcatel ?o.+|y300-f1)); rv:([\w\.]+)\).+gecko\//i],
		[P, [j, Kr + " OS"]],
		[/\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i, /webos(?:[ \/]?|\.tv-20(?=2[2-9]))(\d[\d\.]*)/i],
		[P, [j, "webOS"]],
		[/web0s;.+?(?:chr[o0]me|safari)\/(\d+)/i],
		[[
			P,
			Z,
			{
				25: "120",
				24: "108",
				23: "94",
				22: "87",
				6: "79",
				5: "68",
				4: "53",
				3: "38",
				2: "538",
				1: "537",
				"*": "TV"
			}
		], [j, "webOS"]],
		[/watch(?: ?os[,\/ ]|\d,\d\/)([\d\.]+)/i],
		[P, [j, "watchOS"]],
		[/cros [\w]+(?:\)| ([\w\.]+)\b)/i],
		[P, [j, "Chrome OS"]],
		[/kepler ([\w\.]+); (aft|aeo)/i],
		[P, [j, "Vega OS"]],
		[
			/(netrange)mmh/i,
			/(nettv)\/(\d+\.[\w\.]+)/i,
			/(nintendo|playstation) (\w+)/i,
			/(xbox); +xbox ([^\);]+)/i,
			/(pico) .+os([\w\.]+)/i,
			/\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,
			/linux.+(mint)[\/\(\) ]?([\w\.]*)/i,
			/(mageia|vectorlinux|fuchsia|arcaos|arch(?= ?linux))[;l ]([\d\.]*)/i,
			/([kxln]?ubuntu|debian|suse|opensuse|gentoo|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire|knoppix)(?: gnu[\/ ]linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,
			/((?:open)?solaris)[-\/ ]?([\w\.]*)/i,
			/\b(aix)[; ]([1-9\.]{0,4})/i,
			/(hurd|linux|morphos)(?: (?:arm|x86|ppc)\w*| ?)([\w\.]*)/i,
			/(gnu) ?([\w\.]*)/i,
			/\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,
			/(haiku) ?(r\d)?/i
		],
		[j, P],
		[/(sunos) ?([\d\.]*)/i],
		[[j, "Solaris"], P],
		[/\b(beos|os\/2|amigaos|openvms|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
		[j, P]
	]
}, mi = (function() {
	var e = {
		init: {},
		isIgnore: {},
		isIgnoreRgx: {},
		toString: {}
	};
	return X.call(e.init, [
		[E, [
			j,
			P,
			or,
			M
		]],
		[D, [F]],
		[O, [
			M,
			I,
			N
		]],
		[k, [j, P]],
		[A, [j, P]]
	]), X.call(e.isIgnore, [
		[E, [P, or]],
		[k, [P]],
		[A, [P]]
	]), X.call(e.isIgnoreRgx, [[E, / ?browser$/i], [A, / ?os$/i]]), X.call(e.toString, [
		[E, [j, P]],
		[D, [F]],
		[O, [N, I]],
		[k, [j, P]],
		[A, [j, P]]
	]), e;
})(), hi = function(e, t) {
	var n = mi.init[t], r = mi.isIgnore[t] || 0, i = mi.isIgnoreRgx[t] || 0, a = mi.toString[t] || 0;
	function o() {
		X.call(this, n);
	}
	return o.prototype.getItem = function() {
		return e;
	}, o.prototype.withClientHints = function() {
		return J ? J.getHighEntropyValues(wr).then(function(t) {
			return e.setCH(new gi(t, !1)).parseCH().get();
		}) : e.parseCH().get();
	}, o.prototype.withFeatureCheck = function() {
		return e.detectFeature().get();
	}, t != ar && (o.prototype.is = function(e) {
		var t = !1;
		for (var n in this) if (this.hasOwnProperty(n) && !ei(r, n) && Y(i ? oi(i, this[n]) : this[n]) == Y(i ? oi(i, e) : e)) {
			if (t = !0, e != T.UNDEFINED) break;
		} else if (e == T.UNDEFINED && t) {
			t = !t;
			break;
		}
		return t;
	}, o.prototype.toString = function() {
		var e = rr;
		for (var t in a) typeof this[a[t]] !== T.UNDEFINED && (e += (e ? " " : rr) + this[a[t]]);
		return e || T.UNDEFINED;
	}), o.prototype.then = function(e) {
		var t = this, n = function() {
			for (var e in t) t.hasOwnProperty(e) && (this[e] = t[e]);
		};
		n.prototype = {
			is: o.prototype.is,
			toString: o.prototype.toString,
			withClientHints: o.prototype.withClientHints,
			withFeatureCheck: o.prototype.withFeatureCheck
		};
		var r = new n();
		return e(r), r;
	}, new o();
};
function gi(e, t) {
	if (e ||= {}, X.call(this, wr), t) X.call(this, [
		[dr, ri(e[U])],
		[fr, ri(e[gr])],
		[L, /\?1/.test(e[br])],
		[I, ai(e[xr])],
		[pr, ai(e[Sr])],
		[mr, ai(e[Cr])],
		[F, ai(e[_r])],
		[H, ri(e[yr])],
		[hr, ai(e[vr])]
	]);
	else for (var n in e) this.hasOwnProperty(n) && typeof e[n] !== T.UNDEFINED && (this[n] = e[n]);
}
function Q(e, t, n, r) {
	return X.call(this, [
		["itemType", e],
		["ua", t],
		["uaCH", r],
		["rgxMap", n],
		["data", hi(this, e)]
	]), this;
}
Q.prototype.get = function(e) {
	return e ? this.data.hasOwnProperty(e) ? this.data[e] : void 0 : this.data;
}, Q.prototype.set = function(e, t) {
	return this.data[e] = t, this;
}, Q.prototype.setCH = function(e) {
	return this.uaCH = e, this;
}, Q.prototype.detectFeature = function() {
	if (q && q.userAgent == this.ua) switch (this.itemType) {
		case E:
			q.brave && typeof q.brave.isBrave == T.FUNCTION && this.set(j, "Brave");
			break;
		case O:
			!this.get(M) && J && J[L] && this.set(M, L), this.get(I) == "Macintosh" && q && typeof q.standalone !== T.UNDEFINED && q.maxTouchPoints && q.maxTouchPoints > 2 && this.set(I, "iPad").set(M, R);
			break;
		case A:
			!this.get(j) && J && J[pr] && this.set(j, J[pr]);
			break;
		case ar:
			var e = this.data, t = function(t) {
				return e[t].getItem().detectFeature().get();
			};
			this.set(E, t(E)).set(D, t(D)).set(O, t(O)).set(k, t(k)).set(A, t(A));
	}
	return this;
}, Q.prototype.parseUA = function() {
	switch (this.itemType != ar && ci.call(this.data, this.ua, this.rgxMap), this.itemType) {
		case E:
			this.set(or, ii(this.get(P)));
			break;
		case A:
			if (this.get(j) == "iOS" && this.get(P) && /^1[89][^\d]/.exec(this.get(P))) {
				var e = /\) Version\/((\d+)[\d\.]*)/.exec(this.ua);
				e && parseInt(e[2], 10) >= 26 && this.set(P, e[1]);
			}
			break;
	}
	return this;
}, Q.prototype.parseCH = function() {
	var e = this.uaCH, t = this.rgxMap;
	switch (this.itemType) {
		case E:
		case k:
			var n = e[fr] || e[dr], r;
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i].brand || n[i], o = n[i].version;
				this.itemType == E && !/not.a.brand/i.test(a) && (!r || /Chrom/.test(r) && a != Wr || r == Gr && /WebView2/.test(a)) && (a = Z(a, fi), r = this.get(j), r && !/Chrom/.test(r) && /Chrom/.test(a) || this.set(j, a).set(P, o).set(or, ii(o)), r = a), this.itemType == k && a == Wr && this.set(P, o);
			}
			break;
		case D:
			var s = e[F];
			s && (s && e[hr] == "64" && (s += "64"), ci.call(this.data, s + ";", t));
			break;
		case O:
			if (e[L] && this.set(M, L), e[I] && (this.set(I, e[I]), !this.get(M) || !this.get(N))) {
				var c = {};
				ci.call(c, "droid 9; " + e[I] + ")", t), !this.get(M) && c.type && this.set(M, c.type), !this.get(N) && c.vendor && this.set(N, c.vendor);
			}
			if (e[H]) {
				var l;
				if (typeof e[H] != "string") for (var u = 0; !l && u < e[H].length;) l = Z(e[H][u++], di);
				else l = Z(e[H], di);
				this.set(M, l);
			}
			break;
		case A:
			var d = e[pr];
			if (d) {
				var f = e[mr];
				d == Zr && (f = parseInt(ii(f), 10) >= 13 ? "11" : "10"), this.set(j, d).set(P, f);
			}
			this.get(j) == Zr && e[I] == "Xbox" && this.set(j, "Xbox").set(P, void 0);
			break;
		case ar:
			var p = this.data, m = function(t) {
				return p[t].getItem().setCH(e).parseCH().get();
			};
			this.set(E, m(E)).set(D, m(D)).set(O, m(O)).set(k, m(k)).set(A, m(A));
	}
	return this;
};
function $(e, t, n) {
	if (typeof e === T.OBJECT ? (ti(e, !0) ? (typeof t === T.OBJECT && (n = t), t = e) : (n = e, t = void 0), e = void 0) : typeof e === T.STRING && !ti(t, !0) && (n = t, t = void 0), n) if (typeof n.append === T.FUNCTION) {
		var r = {};
		n.forEach(function(e, t) {
			r[String(t).toLowerCase()] = e;
		}), n = r;
	} else {
		var i = {};
		for (var a in n) n.hasOwnProperty(a) && (i[String(a).toLowerCase()] = n[a]);
		n = i;
	}
	if (!(this instanceof $)) return new $(e, t, n).getResult();
	var o = typeof e === T.STRING ? e : n && n[nr] ? n[nr] : q && q.userAgent ? q.userAgent : rr, s = new gi(n, !0), c = pi, l = function(e) {
		return e == ar ? function() {
			return new Q(e, o, c, s).set("ua", o).set(E, this.getBrowser()).set(D, this.getCPU()).set(O, this.getDevice()).set(k, this.getEngine()).set(A, this.getOS()).get();
		} : function() {
			return new Q(e, o, c[e], s).parseUA().get();
		};
	};
	return X.call(this, [
		["getBrowser", l(E)],
		["getCPU", l(D)],
		["getDevice", l(O)],
		["getEngine", l(k)],
		["getOS", l(A)],
		["getResult", l(ar)],
		["getUA", function() {
			return o;
		}],
		["setUA", function(e) {
			return ni(e) && (o = si(e, tr)), this;
		}],
		["useExtension", function(e) {
			return e && (c = Qr(c, e)), this;
		}]
	]).setUA(o).useExtension(t), this;
}
$.VERSION = er, $.BROWSER = $r([
	j,
	P,
	or,
	M
]), $.CPU = $r([F]), $.DEVICE = $r([
	I,
	N,
	M,
	sr,
	L,
	z,
	R,
	B,
	lr
]), $.ENGINE = $.OS = $r([j, P]);
//#endregion
//#region src/uv/index.ts
var _i = () => {
	let e = new $();
	return {
		browser: e.getBrowser().name,
		os: e.getOS().name,
		device: e.getDevice().type || "desktop"
	};
}, vi = async (e) => {
	let n = _i(), r = await (await $n.load()).get(), i = {
		...n,
		anonymousId: r.visitorId
	};
	return (await t(e.baseUrl + e.uv.api, i)).data;
}, yi = async (t, n) => {
	let r = "BUTTON", i = n.baseUrl + n.event.api;
	document.addEventListener("click", (n) => {
		let a = n.target;
		(a.nodeName === r || a.nodeName === "SPAN" && a.parentElement?.nodeName === r) && (() => {
			let r = a.getBoundingClientRect();
			e(i, {
				visitorId: t,
				event: n.type,
				payload: {
					x: r.left.toFixed(2),
					y: r.top.toFixed(2),
					width: r.width.toFixed(2),
					height: r.height.toFixed(2),
					text: a.textContent
				},
				url: window.location.href
			});
		})();
	});
}, bi = (t, n) => {
	let r = n.baseUrl + n.error.api;
	window.addEventListener("error", (n) => {
		e(r, {
			visitorId: t,
			error: "js",
			message: n.message,
			stack: n.error.stack,
			url: n.filename
		});
	}), window.addEventListener("unhandledrejection", (n) => {
		let i = n.reason instanceof Error;
		e(r, {
			visitorId: t,
			error: "promise",
			message: i ? n.reason.message : JSON.stringify(n.reason),
			stack: i ? n.reason.stack : "Promise Rejection",
			url: window.location.href
		});
	});
}, xi = -1, Si = (e) => {
	addEventListener("pageshow", (t) => {
		t.persisted && (xi = t.timeStamp, e(t));
	}, !0);
}, Ci = (e, t, n, r) => {
	let i, a;
	return (o) => {
		t.value >= 0 && (o || r) && (a = t.value - (i ?? 0), (a || i === void 0) && (i = t.value, t.delta = a, t.rating = ((e, t) => e > t[1] ? "poor" : e > t[0] ? "needs-improvement" : "good")(t.value, n), e(t)));
	};
}, wi = (e) => {
	requestAnimationFrame(() => requestAnimationFrame(e));
}, Ti = () => {
	let e = performance.getEntriesByType("navigation")[0];
	if (e && e.responseStart > 0 && e.responseStart < performance.now()) return e;
}, Ei = () => Ti()?.activationStart ?? 0, Di = (e, t = -1) => {
	let n = Ti(), r = "navigate";
	return xi >= 0 ? r = "back-forward-cache" : n && (document.prerendering || Ei() > 0 ? r = "prerender" : document.wasDiscarded ? r = "restore" : n.type && (r = n.type.replace(/_/g, "-"))), {
		name: e,
		value: t,
		rating: "good",
		delta: 0,
		entries: [],
		id: `v5-${Date.now()}-${Math.floor(8999999999999 * Math.random()) + 0xe8d4a51000}`,
		navigationType: r
	};
}, Oi = /* @__PURE__ */ new WeakMap();
function ki(e, t) {
	return Oi.get(e) || Oi.set(e, new t()), Oi.get(e);
}
var Ai = class {
	t;
	i = 0;
	o = [];
	h(e) {
		if (e.hadRecentInput) return;
		let t = this.o[0], n = this.o.at(-1);
		this.i && t && n && e.startTime - n.startTime < 1e3 && e.startTime - t.startTime < 5e3 ? (this.i += e.value, this.o.push(e)) : (this.i = e.value, this.o = [e]), this.t?.(e);
	}
}, ji = (e, t, n = {}) => {
	try {
		if (PerformanceObserver.supportedEntryTypes.includes(e)) {
			let r = new PerformanceObserver((e) => {
				queueMicrotask(() => {
					t(e.getEntries());
				});
			});
			return r.observe({
				type: e,
				buffered: !0,
				...n
			}), r;
		}
	} catch {}
}, Mi = (e) => {
	let t = !1;
	return () => {
		t ||= (e(), !0);
	};
}, Ni = -1, Pi = /* @__PURE__ */ new Set(), Fi = () => document.visibilityState !== "hidden" || document.prerendering ? Infinity : 0, Ii = (e) => {
	if (document.visibilityState === "hidden") {
		if (e.type === "visibilitychange") for (let e of Pi) e();
		isFinite(Ni) || (Ni = e.type === "visibilitychange" ? e.timeStamp : 0, removeEventListener("prerenderingchange", Ii, !0));
	}
}, Li = () => {
	if (Ni < 0) {
		let e = Ei();
		Ni = (document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((t) => t.name === "hidden" && t.startTime >= e)?.startTime) ?? Fi(), addEventListener("visibilitychange", Ii, !0), addEventListener("prerenderingchange", Ii, !0), Si(() => {
			setTimeout(() => {
				Ni = Fi();
			});
		});
	}
	return {
		get firstHiddenTime() {
			return Ni;
		},
		onHidden(e) {
			Pi.add(e);
		}
	};
}, Ri = (e) => {
	document.prerendering ? addEventListener("prerenderingchange", e, !0) : e();
}, zi = [1800, 3e3], Bi = (e, t = {}) => {
	Ri(() => {
		let n = Li(), r, i = Di("FCP"), a = ji("paint", (e) => {
			for (let t of e) t.name === "first-contentful-paint" && (a.disconnect(), t.startTime < n.firstHiddenTime && (i.value = Math.max(t.startTime - Ei(), 0), i.entries.push(t), r(!0)));
		});
		a && (r = Ci(e, i, zi, t.reportAllChanges), Si((n) => {
			i = Di("FCP"), r = Ci(e, i, zi, t.reportAllChanges), wi(() => {
				i.value = performance.now() - n.timeStamp, r(!0);
			});
		}));
	});
}, Vi = [.1, .25], Hi = (e, t = {}) => {
	let n = Li();
	Bi(Mi(() => {
		let r, i = Di("CLS", 0), a = ki(t, Ai), o = (e) => {
			for (let t of e) a.h(t);
			a.i > i.value && (i.value = a.i, i.entries = a.o, r());
		}, s = ji("layout-shift", o);
		s && (r = Ci(e, i, Vi, t.reportAllChanges), n.onHidden(() => {
			o(s.takeRecords()), r(!0);
		}), Si(() => {
			a.i = 0, i = Di("CLS", 0), r = Ci(e, i, Vi, t.reportAllChanges), wi(r);
		}), setTimeout(r));
	}));
}, Ui = 0, Wi = Infinity, Gi = 0, Ki = (e) => {
	for (let t of e) t.interactionId && (Wi = Math.min(Wi, t.interactionId), Gi = Math.max(Gi, t.interactionId), Ui = Gi ? (Gi - Wi) / 7 + 1 : 0);
}, qi, Ji = () => qi ? Ui : performance.interactionCount ?? 0, Yi = () => {
	"interactionCount" in performance || qi || (qi = ji("event", Ki, { durationThreshold: 0 }));
}, Xi = 0, Zi = class {
	l = [];
	u = /* @__PURE__ */ new Map();
	m;
	p;
	v() {
		Xi = Ji(), this.l.length = 0, this.u.clear();
	}
	T() {
		let e = Math.min(this.l.length - 1, Math.floor((Ji() - Xi) / 50));
		return this.l[e];
	}
	h(e) {
		if (this.m?.(e), !e.interactionId && e.entryType !== "first-input") return;
		let t = this.l.at(-1), n = this.u.get(e.interactionId);
		if (n || this.l.length < 10 || e.duration > t.L) {
			if (n ? e.duration > n.L ? (n.entries = [e], n.L = e.duration) : e.duration === n.L && e.startTime === n.entries[0].startTime && n.entries.push(e) : (n = {
				id: e.interactionId,
				entries: [e],
				L: e.duration
			}, this.u.set(n.id, n), this.l.push(n)), this.l.sort((e, t) => t.L - e.L), this.l.length > 10) {
				let e = this.l.splice(10);
				for (let t of e) this.u.delete(t.id);
			}
			this.p?.(n);
		}
	}
}, Qi = (e) => {
	let t = globalThis.requestIdleCallback || setTimeout, n = globalThis.cancelIdleCallback || clearTimeout;
	if (document.visibilityState === "hidden") e();
	else {
		let r = Mi(e), i = -1, a = () => {
			n(i), r();
		};
		addEventListener("visibilitychange", a, {
			once: !0,
			capture: !0
		}), i = t(() => {
			removeEventListener("visibilitychange", a, { capture: !0 }), r();
		});
	}
}, $i = [200, 500], ea = (e, t = {}) => {
	if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
	let n = Li();
	Ri(() => {
		Yi();
		let r, i = Di("INP"), a = ki(t, Zi), o = (e) => {
			Qi(() => {
				for (let t of e) a.h(t);
				let t = a.T();
				t && t.L !== i.value && (i.value = t.L, i.entries = t.entries, r());
			});
		}, s = ji("event", o, { durationThreshold: t.durationThreshold ?? 40 });
		r = Ci(e, i, $i, t.reportAllChanges), s && (s.observe({
			type: "first-input",
			buffered: !0
		}), n.onHidden(() => {
			o(s.takeRecords()), r(!0);
		}), Si(() => {
			a.v(), i = Di("INP"), r = Ci(e, i, $i, t.reportAllChanges);
		}));
	});
}, ta = async (t, n) => {
	let r = n.baseUrl + n.performance.api, i = 0, a = 0, o = 0, s = 0, c = 0, l = performance.getEntriesByType("paint"), u = l.find((e) => e.name === "first-paint");
	u && (i = u.startTime);
	let d = l.find((e) => e.name === "first-contentful-paint");
	d && (a = d.startTime);
	let { lcpTime: f, lcpObserver: p } = await new Promise((e) => {
		let t = new PerformanceObserver((n) => {
			e({
				lcpTime: n.getEntries().at(-1).startTime || 0,
				lcpObserver: t
			});
		});
		t.observe({
			type: "largest-contentful-paint",
			buffered: !0
		});
	});
	p.disconnect(), o = f, ea((e) => {
		s = e.value;
	}), Hi((e) => {
		c = e.value;
	}), window.addEventListener("visibilitychange", () => {
		document.visibilityState === "hidden" && e(r, {
			visitorId: t,
			fp: i,
			fcp: a,
			lcp: o,
			inp: s,
			cls: c
		});
	}, { once: !0 });
}, na = class {
	config;
	visitorId = null;
	initPromise = null;
	constructor(e) {
		this.config = e, this.init();
	}
	async init() {
		return this.initPromise ||= (async () => {
			let e = this.config;
			this.visitorId = await vi(e), yi(this.visitorId, e), bi(this.visitorId, e), r(this.visitorId, e), ta(this.visitorId, e);
		})(), this.initPromise;
	}
	async setUserId(e) {
		await this.init(), await t(this.config.baseUrl + this.config.uv.updateApi, {
			visitorId: this.visitorId,
			userId: e
		});
	}
};
//#endregion
export { na as Tracker };
