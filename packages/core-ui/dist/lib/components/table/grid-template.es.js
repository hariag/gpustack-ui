//#region src/lib/components/table/grid-template.ts
var e = (e = [], t = {}) => {
	let n = t.hasRows ?? !0, r = t.columnWidths;
	return e.map((e) => {
		let t = n && e.resizable !== !1 && e.dataIndex ? r?.[e.dataIndex] : void 0;
		return t && t > 0 ? `${Math.round(t)}px` : e.width ? `${e.width}px` : `minmax(${n && e.minWidth ? `${e.minWidth}px` : "0"}, ${n && e.maxWidth ? `${e.maxWidth}px` : `${e.span ?? 1}fr`})`;
	}).join(" ");
};
//#endregion
export { e as buildGridTemplate };
