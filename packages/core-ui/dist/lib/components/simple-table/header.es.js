import e from "../../hooks/useIntl.es.js";
import t from "react";
import { jsx as n } from "react/jsx-runtime";
var r = t.memo(({ columns: t }) => {
	let r = e();
	return /* @__PURE__ */ n("tr", { children: t.map((e, t) => /* @__PURE__ */ n("th", { children: /* @__PURE__ */ n("span", {
		className: "cell-span cell-header",
		children: e.locale ? r.formatMessage({ id: e.title }) : e.title
	}) }, t)) });
});
//#endregion
export { r as default };
