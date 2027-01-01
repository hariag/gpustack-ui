import e from "react";
//#region src/lib/hooks/use-body-scroll.ts
var t = /* @__PURE__ */ new WeakMap(), n = (e) => {
	let n = t.get(e);
	return n || (n = {
		locks: /* @__PURE__ */ new Set(),
		timer: null
	}, t.set(e, n)), n;
}, r = (e) => {
	e.timer !== null && (clearTimeout(e.timer), e.timer = null);
}, i = (e) => {
	e?.options?.({ overflow: {
		x: "hidden",
		y: "scroll"
	} });
};
function a() {
	let t = e.useRef(0), a = e.useRef({}), o = e.useRef(null), s = e.useRef(null), c = e.useRef(null), l = e.useRef(Symbol("body-scroll-lock")), u = e.useRef(!0), d = e.useCallback(() => {
		let e = typeof window < "u" && typeof window.__TOKENFLASH_BODY_SCROLLER__ == "object" ? window.__TOKENFLASH_BODY_SCROLLER__ : null;
		return o.current = e?.elements?.()?.scrollEventElement ?? null, s.current = e ?? null, e ?? null;
	}, []), f = e.useCallback((e) => {
		let t = c.current, a = t || s.current || d();
		if (!a) {
			c.current = null;
			return;
		}
		let o = n(a);
		if (t === a) o.locks.delete(l.current), c.current = null;
		else if (!u.current) return;
		if (!(o.locks.size > 0)) {
			if (r(o), e) {
				i(a);
				return;
			}
			o.timer = setTimeout(() => {
				o.timer = null, o.locks.size === 0 && i(a);
			}, 650);
		}
	}, [d]), p = e.useCallback(() => {
		let e = d();
		if (!e) return;
		c.current && c.current !== e && f(!0);
		let i = n(e);
		r(i), i.locks.add(l.current), c.current = e, a.current = e.state?.(), t.current = a.current?.overflowAmount?.y, e.options?.({ overflow: {
			x: "hidden",
			y: "hidden"
		} });
	}, [d, f]), m = e.useCallback(() => {
		f(!1);
	}, [f]);
	return e.useEffect(() => (u.current = !0, d(), () => {
		u.current = !1, c.current && f(!0), o.current = null, s.current = null;
	}), [d, f]), {
		saveScrollHeight: p,
		restoreScrollHeight: m,
		bodyScroller: o.current
	};
}
//#endregion
export { a as default };
