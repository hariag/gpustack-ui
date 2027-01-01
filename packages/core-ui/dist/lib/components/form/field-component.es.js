import e from "../../hooks/useIntl.es.js";
import t from "./components/label-info2.es.js";
import n from "./config/components.es.js";
import r, { useCallback as i, useMemo as a } from "react";
import { jsx as o } from "react/jsx-runtime";
var s = r.memo((s) => {
	let c = e(), { type: l, label: u, attrs: d, style: f, value: p, ...m } = s, h = i((e) => {
		switch (e) {
			case "Checkbox": return /* @__PURE__ */ o(t, {
				required: s.required,
				label: u.isLocalized ? c.formatMessage({ id: u.text }) : u.text
			});
			default: return null;
		}
	}, [c, l]), g = a(() => l === "Checkbox" ? { checked: p } : { value: p }, [l, p]);
	return r.createElement(n[l], {
		...m,
		...d,
		...g,
		style: {
			...f,
			width: "100%"
		},
		label: u.isLocalized ? c.formatMessage({ id: u.text }) : u.text
	}, h(l));
});
//#endregion
export { s as default };
