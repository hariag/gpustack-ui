import { PageSize as e } from "./config.es.js";
import { useState as t } from "react";
//#region src/lib/components/logs-viewer/use-logs-pagination.ts
var n = () => {
	let [n, r] = t(e), [i, a] = t(1), [o, s] = t(1);
	return {
		nextPage: () => {
			a(i + 1);
		},
		resetPage: () => {
			a(1);
		},
		prePage: () => {
			let e = i - 1;
			e < 1 && (e = 1), a(e);
		},
		setPage: a,
		pageSize: n,
		setTotalPage: (e) => {
			s(e);
		},
		page: i,
		totalPage: o
	};
};
//#endregion
export { n as default };
