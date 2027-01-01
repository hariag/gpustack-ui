import { escapeFieldSelector as e, getScrollParent as t, getViewportTop as n, isDocumentScroller as r, overlayViewportAttribute as i } from "./scroll-utils.es.js";
import { useEffect as a, useRef as o, useState as s } from "react";
import { useMemoizedFn as c } from "ahooks";
var l = .28, u = 33, d = 1500, f = 1e3, p = 140, m = 2, h = new Set([
	"ArrowUp",
	"ArrowDown",
	"PageUp",
	"PageDown",
	"Home",
	"End",
	" "
]), g = (e, t) => {
	let n = e;
	for (; n;) {
		if (n.hidden || n.classList.contains("ant-collapse-content-hidden") || getComputedStyle(n).display === "none") return !0;
		if (n === t) break;
		n = n.parentElement;
	}
	return !1;
}, _ = (e, t) => !(t.width === 0 && t.height === 0 || e.hidden || e.style.display === "none" || e.closest(".ant-collapse-content-hidden")), v = (t, n, r) => {
	let i = r?.get(n);
	if (i && i.isConnected && t.contains(i)) return i;
	let a = t.querySelector(`[data-field="${e(n)}"]`);
	return a ? r?.set(n, a) : r?.delete(n), a;
}, y = (e, t, n) => {
	let r = v(e, t, n);
	if (!r || !r.isConnected) return null;
	let i = r.closest(".ant-collapse-item");
	if (i && e.contains(i)) {
		let t = !i.classList.contains("ant-collapse-item-active"), n = i.querySelector(":scope > .ant-collapse-header") ?? i, r = n.getBoundingClientRect();
		return _(n, r) ? {
			element: n,
			rect: r,
			collapsed: t
		} : g(n, e) ? null : {
			element: n,
			rect: r,
			collapsed: t
		};
	}
	let a = r.getBoundingClientRect();
	return _(r, a) ? {
		element: r,
		rect: a,
		collapsed: !1
	} : g(r, e) ? null : {
		element: r,
		rect: a,
		collapsed: !1
	};
}, b = (e, t, r) => {
	if (t && t.isConnected) {
		let e = t.getBoundingClientRect();
		if (e.height > 0 || e.bottom > 0) return e.bottom;
	}
	return n(e) + r + u;
}, x = (e) => r(e) ? window.innerHeight : e.getBoundingClientRect().bottom, S = ({ container: e, viewport: t, headerEl: n, segmentOptions: r, segmentedTopTop: i = 0, epsilon: a = 8, bottomThreshold: o = 4, baseTriggerDistance: s = 16, maxTriggerDistance: c = 180, triggerViewportRatio: u = l, rampScrollDistance: d = 150, anchorCache: f }) => {
	let p = b(t, n, i), m = x(t), h = Math.max(1, m - p), g = t.scrollHeight - t.clientHeight;
	if (g > 1 && t.scrollTop > 0 && t.scrollTop >= g - o) for (let n = r.length - 1; n >= 0; --n) {
		let i = r[n];
		if (!i?.field) continue;
		let a = y(e, i.field, f);
		if (!(!a || a.collapsed)) {
			if (m - Math.max(p, a.rect.top) >= h * .3 || t.scrollTop >= d) return i.value;
			break;
		}
	}
	let _ = Math.min(c, h * u), v = d > 0 ? Math.min(1, Math.max(0, t.scrollTop) / d) : 1, S = s + Math.max(0, _ - s) * v + a, C = null, w = null;
	for (let t of r) {
		if (!t.field) continue;
		let n = y(e, t.field, f);
		!n || n.collapsed || (C === null && (C = t.value), n.rect.top - p <= S && (w = t.value));
	}
	return w ?? C;
};
function C({ enabled: e, containerRef: n, headerRef: l, viewportElement: u, segmentOptions: g, segmentedTop: _, activeTarget: v, onSyncTarget: y }) {
	let [b, x] = s(0), C = o({ kind: "idle" }), w = o(0), T = o(null), E = o(/* @__PURE__ */ new Map()), D = o(null), O = o(null), k = o(null), A = o(null), j = o(g);
	j.current = g;
	let M = o(_);
	M.current = _;
	let N = o(v);
	N.current = v;
	let P = c(() => {
		A.current !== null && (clearTimeout(A.current), A.current = null);
	}), F = c(() => {
		O.current !== null && (clearTimeout(O.current), O.current = null), k.current !== null && (clearTimeout(k.current), k.current = null), P();
	}), I = c(() => {
		D.current !== null && (cancelAnimationFrame(D.current), D.current = null);
	}), L = c((e, t) => {
		F(), C.current = {
			kind: "pinned",
			target: e,
			expectedTop: t
		};
	}), R = c(() => {
		F(), C.current = { kind: "idle" };
	}), z = c((e) => {
		if (C.current.kind === "locked" && C.current.target === e) return;
		F();
		let t = T.current;
		C.current = {
			kind: "pinned",
			target: e,
			expectedTop: t ? t.scrollTop : null
		};
	}), B = c((t) => {
		if (!e) return;
		F();
		let n = ++w.current;
		C.current = {
			kind: "locked",
			token: n,
			target: t,
			expectedTop: null,
			scrollDispatched: !1
		}, O.current = setTimeout(() => {
			C.current.kind === "locked" && C.current.token === n && L(C.current.target, C.current.expectedTop);
		}, d);
	}), V = c(({ target: t, expectedTop: n, viewport: r }) => {
		if (!e) return;
		T.current = r;
		let i = C.current;
		if (i.kind !== "locked" || i.target !== t) return;
		if (Math.abs(r.scrollTop - n) < 1) {
			L(t, n);
			return;
		}
		F();
		let a = i.token;
		C.current = {
			kind: "locked",
			token: a,
			target: t,
			expectedTop: n,
			scrollDispatched: !0
		}, O.current = setTimeout(() => {
			C.current.kind === "locked" && C.current.token === a && L(t, n);
		}, f);
	}), H = c(({ target: e }) => {
		C.current.kind === "locked" && C.current.target === e && R();
	}), U = c(() => {
		let e = n.current, t = T.current;
		if (!e || !t || !e.isConnected) return;
		let { top: r } = M.current, i = S({
			container: e,
			viewport: t,
			headerEl: l?.current,
			segmentOptions: j.current,
			segmentedTopTop: r,
			anchorCache: E.current
		});
		i && i !== N.current && y(i);
	}), W = c(() => {
		P(), D.current === null && (D.current = requestAnimationFrame(() => {
			D.current = null, U();
		}));
	}), G = c(() => {
		P(), A.current = setTimeout(() => {
			A.current = null, W();
		}, 100);
	});
	return a(() => {
		E.current.clear();
	}, [g.map((e) => e.field).join("\0"), n]), a(() => {
		if (!(!e || g.length === 0) && !g.some((e) => e.value === v)) {
			let e = C.current;
			(e.kind === "locked" && !g.some((t) => t.value === e.target) || e.kind === "pinned") && R(), C.current.kind === "idle" && W();
		}
	}, [
		e,
		g,
		v,
		R,
		W
	]), a(() => {
		if (!e) {
			F(), I(), E.current.clear(), C.current = { kind: "idle" };
			return;
		}
		let a = n.current;
		if (!a) return;
		let o = u && u.isConnected ? u : t(a);
		T.current = o;
		let s = r(o), c = s ? window : o, l = o.hasAttribute(i), d = s ? window : l && o.parentElement ? o.parentElement : o, f = () => {
			C.current.kind !== "idle" && R();
		}, g = (e) => {
			let t = e.key;
			h.has(t) && f();
		}, _ = () => {
			let e = C.current;
			if (e.kind === "locked") {
				if (e.scrollDispatched) {
					k.current !== null && clearTimeout(k.current);
					let t = e.token, n = e.target, r = e.expectedTop;
					k.current = setTimeout(() => {
						C.current.kind === "locked" && C.current.token === t && L(n, r);
					}, p);
				}
				return;
			}
			if (e.kind === "pinned") {
				(e.expectedTop === null || Math.abs(o.scrollTop - e.expectedTop) > m) && (C.current = { kind: "idle" }, G());
				return;
			}
			G();
		}, v = () => {
			let e = C.current;
			if (e.kind === "locked" && e.scrollDispatched) {
				L(e.target, e.expectedTop);
				return;
			}
			e.kind === "idle" && A.current !== null && W();
		};
		c.addEventListener("scroll", _, { passive: !0 }), c.addEventListener("scrollend", v, { passive: !0 }), d.addEventListener("wheel", f, { passive: !0 }), d.addEventListener("touchstart", f, { passive: !0 }), d.addEventListener("pointerdown", f, { passive: !0 }), d.addEventListener("keydown", g);
		let y = null;
		typeof ResizeObserver < "u" && (y = new ResizeObserver(() => {
			C.current.kind === "idle" && W();
		}), y.observe(a), !s && o !== a && y.observe(o));
		let b = null;
		return !l && !s && typeof MutationObserver < "u" && (b = new MutationObserver(() => {
			t(a) !== o && (b?.disconnect(), x((e) => e + 1));
		}), b.observe(o, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: [i]
		})), () => {
			c.removeEventListener("scroll", _), c.removeEventListener("scrollend", v), d.removeEventListener("wheel", f), d.removeEventListener("touchstart", f), d.removeEventListener("pointerdown", f), d.removeEventListener("keydown", g), y?.disconnect(), b?.disconnect(), I(), F(), C.current.kind === "locked" && (C.current = { kind: "idle" });
		};
	}, [
		e,
		n,
		u,
		b,
		F,
		I,
		R,
		L,
		W,
		G
	]), {
		lockForNavigation: B,
		notifyScrollCommit: V,
		notifyScrollAbort: H,
		pinTarget: z,
		releaseLock: R
	};
}
//#endregion
export { C as default };
