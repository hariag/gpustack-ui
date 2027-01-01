import e from "../../hooks/useIntl.es.js";
import t from "../../hooks/useAccess.es.js";
import n from "lodash";
import r, { useMemo as i } from "react";
import { jsx as a } from "react/jsx-runtime";
import { Dropdown as o } from "antd";
//#region src/lib/components/drop-down-actions/index.tsx
var s = (s) => {
	let { menu: c, trigger: l = ["hover"], placement: u = "bottomRight", children: d, ...f } = s, p = e(), m = t();
	return /* @__PURE__ */ a(o, {
		menu: {
			items: i(() => c?.items?.map((e) => ({
				...n.omit(e, "locale"),
				icon: e.icon ? r.cloneElement(e.icon, { style: { fontSize: 14 } }) : null,
				label: e.locale ? p.formatMessage({ id: e.label }) : e.label
			})).filter((e) => e?.access ? m?.[e.access] : !0), [
				c?.items,
				p,
				m
			]),
			onClick: c?.onClick
		},
		trigger: l,
		placement: u,
		...f,
		children: d
	});
};
//#endregion
export { s as default };
