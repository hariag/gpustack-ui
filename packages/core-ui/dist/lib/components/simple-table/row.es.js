import { useMemo as e } from "react";
import { jsx as t } from "react/jsx-runtime";
//#region src/lib/components/simple-table/row.tsx
var n = (n) => {
	let { row: r, column: i, rowIndex: a, colIndex: o, dataList: s } = n;
	return e(() => i.render ? i.render({
		dataIndex: i.key,
		dataList: s,
		row: r,
		rowIndex: a,
		colIndex: o
	}) : r[i.key], [
		i,
		r,
		a,
		o,
		s
	]) === null && (i.colSpan || i.rowSpan) ? null : /* @__PURE__ */ t("td", {
		width: i.width,
		rowSpan: i.rowSpan?.({
			row: r,
			rowIndex: a,
			colIndex: o,
			dataIndex: i.key,
			dataList: s
		}),
		colSpan: i.colSpan?.({
			row: r,
			rowIndex: a,
			colIndex: o,
			dataIndex: i.key,
			dataList: s
		}),
		children: /* @__PURE__ */ t("span", {
			className: "cell-span",
			style: i.style,
			children: i.render ? i.render({
				dataIndex: i.key,
				dataList: s,
				row: r,
				rowIndex: a,
				colIndex: o
			}) : r[i.key]
		})
	}, o);
}, r = ({ row: e, columns: r, rowIndex: i, dataList: a }) => /* @__PURE__ */ t("tr", { children: r.map((r, o) => /* @__PURE__ */ t(n, {
	rowIndex: i,
	colIndex: o,
	dataList: a,
	row: e,
	column: r
}, o)) });
//#endregion
export { r as default };
