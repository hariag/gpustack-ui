//#region src/lib/components/table/preferences.ts
var e = "__row_number__", t = "seal_table_prefs:", n = {
	version: 1,
	hiddenColumns: [],
	shownDefaultHiddenColumns: [],
	columnWidths: {}
}, r = (e) => `${t}${e}`, i = (e) => typeof e == "object" && !!e && !Array.isArray(e), a = (e) => {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) typeof r == "string" && r.length > 0 && !t.has(r) && (t.add(r), n.push(r));
	return n;
}, o = (e) => {
	if (!i(e)) return {};
	let t = {};
	for (let [n, r] of Object.entries(e)) n.length > 0 && typeof r == "number" && Number.isFinite(r) && r > 0 && (t[n] = Math.round(r));
	return t;
}, s = (e) => !i(e) || e.version !== 1 ? {
	version: 1,
	hiddenColumns: [],
	shownDefaultHiddenColumns: [],
	columnWidths: {}
} : {
	version: 1,
	hiddenColumns: a(e.hiddenColumns),
	shownDefaultHiddenColumns: a(e.shownDefaultHiddenColumns),
	columnWidths: o(e.columnWidths)
}, c = (e, t) => e.hideable === !1 ? !1 : e.defaultHidden ? !t.shownDefaultHiddenColumns.includes(e.dataIndex) : t.hiddenColumns.includes(e.dataIndex), l = (e, t) => {
	if (!e.length) return e;
	let n = e.filter((e) => !c(e, t));
	return n.length > 0 ? n : e.slice(0, 1);
}, u = (e, t) => e && !t.hiddenColumns.includes("__row_number__"), d = (t, n, r, i) => {
	if (r === "__row_number__") {
		let t = i ? n.hiddenColumns.filter((t) => t !== e) : n.hiddenColumns.includes("__row_number__") ? n.hiddenColumns : [...n.hiddenColumns, e];
		return {
			...n,
			hiddenColumns: t
		};
	}
	let a = t.find((e) => e.dataIndex === r);
	if (!a || a.hideable === !1) return n;
	let o;
	if (a.defaultHidden) {
		let e = i ? n.shownDefaultHiddenColumns.includes(r) ? n.shownDefaultHiddenColumns : [...n.shownDefaultHiddenColumns, r] : n.shownDefaultHiddenColumns.filter((e) => e !== r);
		o = {
			...n,
			shownDefaultHiddenColumns: e
		};
	} else {
		let e = i ? n.hiddenColumns.filter((e) => e !== r) : n.hiddenColumns.includes(r) ? n.hiddenColumns : [...n.hiddenColumns, r];
		o = {
			...n,
			hiddenColumns: e
		};
	}
	return !i && t.filter((e) => !!e.dataIndex && !c(e, o)).length === 0 ? n : o;
}, f = (e, t) => ({
	...t,
	hiddenColumns: [],
	shownDefaultHiddenColumns: e.filter((e) => e.defaultHidden).map((e) => e.dataIndex)
}), p = () => ({
	version: 1,
	hiddenColumns: [],
	shownDefaultHiddenColumns: [],
	columnWidths: {}
}), m = (e, t, n) => {
	let r = Math.round(n);
	return !Number.isFinite(r) || r <= 0 || e.columnWidths[t] === r ? e : {
		...e,
		columnWidths: {
			...e.columnWidths,
			[t]: r
		}
	};
}, h = (e, t) => {
	let n = !1, r = { ...e.columnWidths };
	for (let [e, i] of Object.entries(t)) {
		if (!e) continue;
		let t = Math.round(i);
		!Number.isFinite(t) || t <= 0 || r[e] !== t && (r[e] = t, n = !0);
	}
	return n ? {
		...e,
		columnWidths: r
	} : e;
}, g = (e, t) => {
	if (!(t in e.columnWidths)) return e;
	let n = { ...e.columnWidths };
	return delete n[t], {
		...e,
		columnWidths: n
	};
}, _ = (e, t) => {
	let n = Number(t?.current), r = Number(t?.pageSize), i = Number.isFinite(n) && n > 0 ? n : 1, a = Number.isFinite(r) && r > 0 ? r : 0;
	return a > 0 ? (i - 1) * a + e + 1 : e + 1;
}, v = (e, t, n) => {
	try {
		let n = e.formatMessage({ id: t });
		if (n && n !== t) return n;
	} catch {}
	return n;
};
//#endregion
export { n as EMPTY_TABLE_PREFERENCES, e as ROW_NUMBER_COLUMN_KEY, g as clearColumnWidth, _ as computeRowNumber, v as formatTableMessage, r as getTablePrefsStorageKey, l as getVisibleColumns, c as isColumnHidden, u as isRowNumberVisible, s as parseTablePreferences, p as resetTablePreferences, d as setColumnVisibility, m as setColumnWidth, h as setColumnWidths, f as showAllColumns };
