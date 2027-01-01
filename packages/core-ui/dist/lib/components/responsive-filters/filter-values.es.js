//#region src/lib/components/responsive-filters/filter-values.ts
var e = (e, t) => {
	let n = t[e.key];
	return e.isActive ? e.isActive(n) : Array.isArray(n) ? n.length > 0 : n != null && n !== "";
}, t = (e) => Object.fromEntries(e.map((e) => [e.key, "clearValue" in e ? e.clearValue : e.type === "input" ? "" : void 0]));
//#endregion
export { t as getFilterClearPatch, e as isFilterActive };
