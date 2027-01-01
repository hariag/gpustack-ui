import { useState as e } from "react";
//#region src/lib/hooks/use-table-sort.ts
function t({ defaultSortOrder: t = "descend" }) {
	let [n, r] = e(t);
	return {
		sortOrder: n,
		setSortOrder: (e) => {
			e ? r(e) : t === "descend" ? r("ascend") : t === "ascend" && r("descend");
		}
	};
}
function n() {
	let [t, n] = e([]);
	return {
		sortOrder: t,
		handleMultiSortChange: (e) => {
			let t = Array.isArray(e) ? e : [e], r = [];
			return t.forEach((e) => {
				let t = e.columnKey || e.field;
				t && r.push(e.order === "descend" ? `-${t}` : t);
			}), n(r), r;
		}
	};
}
//#endregion
export { t as default, n as useTableMultiSort };
