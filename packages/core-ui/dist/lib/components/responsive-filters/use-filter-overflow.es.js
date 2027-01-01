import { getVisibleFilterCount as e } from "./filter-overflow.es.js";
import { useLayoutEffect as t, useRef as n, useState as r } from "react";
import { useMemoizedFn as i } from "ahooks";
//#region src/lib/components/responsive-filters/use-filter-overflow.ts
var a = ({ widths: a, locked: o }) => {
	let s = n(null), c = n(null), [l, u] = r(a.length), d = n(a.length), f = a.join(","), p = i(() => {
		let t = s.current, n = c.current;
		if (!t || !n || o) return;
		let r = parseFloat(getComputedStyle(t).columnGap) || 0, i = e({
			widths: a,
			availableWidth: t.getBoundingClientRect().width,
			reservedWidth: n.getBoundingClientRect().width,
			gap: r,
			visibleCount: d.current
		});
		i !== d.current && (d.current = i, u(i));
	});
	return t(() => {
		let e = new ResizeObserver(p);
		return s.current && e.observe(s.current), c.current && e.observe(c.current), () => e.disconnect();
	}, [p]), t(() => {
		p();
	}, [
		f,
		o,
		p
	]), {
		containerRef: s,
		reservedRef: c,
		visibleCount: l
	};
};
//#endregion
export { a as default };
