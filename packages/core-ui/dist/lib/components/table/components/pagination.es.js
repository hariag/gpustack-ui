import e from "../../../hooks/useIntl.es.js";
import { isPaginationHidden as t } from "../hooks/use-sticky-pagination.es.js";
/* empty css                      */
import { useMemo as n } from "react";
import { jsx as r } from "react/jsx-runtime";
import { Pagination as i } from "antd";
import a from "classnames";
//#region src/lib/components/table/components/pagination.tsx
var o = (o) => {
	let { sticky: s = !1, className: c, style: l, ...u } = o, d = e(), f = n(() => (e) => {
		let t = e.toLocaleString();
		try {
			let e = d.formatMessage({ id: "common.table.total" }, { total: t });
			if (e && e !== "common.table.total") return e;
		} catch {}
		return d.locale?.toLowerCase().startsWith("zh") ? `共 ${t} 条` : `Total ${t}`;
	}, [d]);
	if (t(u)) return null;
	let p = "showTotal" in u ? u.showTotal : f;
	return /* @__PURE__ */ r("div", {
		className: a("pagination-wrapper", { "pagination-wrapper-sticky": s }, c),
		style: l,
		children: /* @__PURE__ */ r(i, {
			...u,
			showTotal: p
		})
	});
};
//#endregion
export { o as default };
