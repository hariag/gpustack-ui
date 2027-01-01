import { buildGridTemplate as e } from "../grid-template.es.js";
import { resolveScroll as t } from "../scroll.es.js";
import { useEffect as n, useRef as r, useState as i } from "react";
//#region src/lib/components/table/hooks/use-column-resize.ts
var a = 60, o = 1200, s = (e) => Math.min(Math.max(Math.round(e), a), o), c = (e, t, n) => {
	let r = { ...t };
	return e.forEach((e, t) => {
		if (!e.dataIndex || e.resizable === !1) return;
		let i = r[e.dataIndex];
		if (i && i > 0) return;
		let a = n[t];
		a && a > 0 ? r[e.dataIndex] = s(a) : e.width && e.width > 0 ? r[e.dataIndex] = s(e.width) : e.minWidth && e.minWidth > 0 && (r[e.dataIndex] = s(e.minWidth));
	}), r;
}, l = ({ containerRef: a, columns: o, columnWidths: l, prefixWidth: u, hasRows: d, scroll: f, resizable: p, onCommitWidths: m }) => {
	let [h, g] = i(null), _ = r(null), v = r(null);
	return n(() => {
		!p && _.current && (_.current(), _.current = null, g(null));
	}, [p]), n(() => () => {
		_.current?.(), _.current = null;
	}, []), {
		resizingColumn: h,
		previewRef: v,
		handleResizeStart: (n, r) => {
			if (!p || r.button !== 0) return;
			let i = o.find((e) => e.dataIndex === n);
			if (!i || i.resizable === !1) return;
			r.preventDefault(), r.stopPropagation(), _.current?.();
			let h = r.currentTarget.parentElement, y = h?.parentElement, b = y ? Array.from(y.children) : [], x = c(o, l, o.map((e, t) => b[t]?.getBoundingClientRect().width)), S = h?.getBoundingClientRect().width, C = S && S > 0 ? S : x[n] ?? i.width ?? i.minWidth ?? 120, w = r.clientX, T = s(C), E = !1, D = null;
			g(n);
			let O = (n, r = !0) => {
				let i = a.current;
				if (!i) return;
				let s = e(o, {
					hasRows: d,
					columnWidths: n
				});
				i.style.setProperty("--seal-table-grid-template", s);
				let c = t(f, {
					columns: o,
					prefixWidth: u,
					hasRows: d,
					columnWidths: n,
					resizable: p,
					isResizing: r
				}).style?.["--seal-table-scroll-x"];
				c && i.style.setProperty("--seal-table-scroll-x", c), v.current = r ? {
					gridTemplate: s,
					scrollX: c
				} : null;
			}, k = (e) => {
				let t = e.clientX - w;
				!E && Math.abs(t) < 2 || (E = !0, T = s(C + t), D === null && (D = window.requestAnimationFrame(() => {
					D = null, O({
						...x,
						[n]: T
					}, !0);
				})));
			}, A = (e) => {
				if (D !== null && (window.cancelAnimationFrame(D), D = null), window.removeEventListener("pointermove", k), window.removeEventListener("pointerup", j), window.removeEventListener("pointercancel", M), _.current = null, v.current = null, g(null), e && E) {
					let e = {
						...x,
						[n]: T
					};
					O(e, !1), m(e);
				} else E && O(l, !1);
			}, j = () => A(!0), M = () => A(!1);
			window.addEventListener("pointermove", k), window.addEventListener("pointerup", j), window.addEventListener("pointercancel", M), _.current = () => {
				D !== null && (window.cancelAnimationFrame(D), D = null), v.current = null, window.removeEventListener("pointermove", k), window.removeEventListener("pointerup", j), window.removeEventListener("pointercancel", M);
			};
		}
	};
};
//#endregion
export { l as default };
