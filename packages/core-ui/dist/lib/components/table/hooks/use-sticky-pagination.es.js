import { HeaderSlotContext as e } from "../../page-container/header-slot.es.js";
import { useContext as t, useLayoutEffect as n, useState as r } from "react";
//#region src/lib/components/table/hooks/use-sticky-pagination.ts
var i = 10;
function a(e) {
	return e ? e.hideOnSinglePage ? (e.total ?? 0) <= (e.pageSize ?? e.defaultPageSize ?? i) : !1 : !0;
}
function o(e, t) {
	if (!e || !e.isConnected || t && !t.contains(e)) return !1;
	let n = t ?? e.ownerDocument?.body ?? null, r = e;
	for (; r;) {
		if (r.hidden || r.classList?.contains("ant-tabs-tabpane-hidden") || r.style?.display === "none") return !1;
		if (typeof window < "u" && typeof window.getComputedStyle == "function") {
			let e = window.getComputedStyle(r);
			if (e.display === "none" || e.visibility === "hidden") return !1;
		}
		if (r === n) break;
		r = r.parentElement;
	}
	return !0;
}
function s({ containerRef: i, enabled: s, pagination: c }) {
	let l = t(e), u = l?.footerEl ?? null, d = l?.contentEl ?? null, f = a(c), p = s && !f && !!u, [m, h] = r(!1);
	return n(() => {
		if (!p) {
			h(!1);
			return;
		}
		let e = i.current;
		if (!e) {
			h(!1);
			return;
		}
		let t = () => {
			let e = o(i.current, d);
			h((t) => t === e ? t : e);
		};
		t();
		let n = [];
		if (typeof MutationObserver < "u") {
			let r = new MutationObserver(t), i = d ?? e.ownerDocument?.body ?? null, a = e;
			for (; a && (r.observe(a, {
				attributes: !0,
				attributeFilter: [
					"style",
					"class",
					"hidden"
				]
			}), a !== i);) a = a.parentElement;
			n.push(() => r.disconnect());
		}
		if (typeof ResizeObserver < "u") {
			let r = new ResizeObserver(t);
			r.observe(e), n.push(() => r.disconnect());
		}
		return () => {
			n.forEach((e) => e());
		};
	}, [
		p,
		d,
		u,
		i
	]), {
		hidden: f,
		portalTarget: p && m ? u : null
	};
}
//#endregion
export { a as isPaginationHidden, s as useStickyPagination };
