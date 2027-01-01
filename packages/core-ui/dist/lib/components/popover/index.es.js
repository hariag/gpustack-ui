import e from "./index.module.es.js";
import { jsx as t } from "react/jsx-runtime";
import { Popover as n } from "antd";
import r from "classnames";
//#region src/lib/components/popover/index.tsx
var i = (i) => {
	let { className: a, children: o, style: s, ...c } = i;
	return /* @__PURE__ */ t("div", {
		className: "popover-wrapper",
		children: /* @__PURE__ */ t(n, {
			...c,
			style: { ...s },
			"data-maxHeight": "300px",
			classNames: { root: r(a, e.seal_custom_popover) },
			children: o
		})
	});
};
//#endregion
export { i as default };
