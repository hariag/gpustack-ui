import "react";
//#region src/lib/components/table/scroll.ts
var e = 80, t = (e) => typeof e == "number" ? `${e}px` : e, n = (t = [], n, r = !1) => t.reduce((t, i) => {
	let a = i.resizable !== !1 && i.dataIndex ? n?.[i.dataIndex] : void 0;
	return a && a > 0 ? t + Math.round(a) : i.width === void 0 ? i.minWidth === void 0 ? t + (r ? e : 0) : t + i.minWidth : t + i.width;
}, 0), r = (e, r = {}) => {
	let i = e?.x, a = e?.y, o = r.hasRows ?? !0, s = !!(r.columnWidths && (r.columns ? r.columns.some((e) => {
		if (e.resizable === !1 || !e.dataIndex) return !1;
		let t = r.columnWidths?.[e.dataIndex];
		return typeof t == "number" && t > 0;
	}) : Object.values(r.columnWidths).some((e) => typeof e == "number" && e > 0))), c = i === void 0 ? r.resizable || s ? !0 : void 0 : i, l = c !== void 0 && o, u = a !== void 0;
	if (!l && !u) return {
		hasX: !1,
		hasY: !1
	};
	let d = {};
	if (l) {
		let e = (r.prefixWidth ?? 0) + n(r.columns, r.columnWidths, s);
		c === !0 ? d["--seal-table-scroll-x"] = `${e}px` : typeof c == "number" ? d["--seal-table-scroll-x"] = `${s ? Math.max(c, e) : c}px` : d["--seal-table-scroll-x"] = t(c);
	}
	return u && (d.maxHeight = `calc(${t(a)} + var(--seal-table-header-height))`), {
		hasX: l,
		hasY: u,
		style: d
	};
};
//#endregion
export { r as resolveScroll };
