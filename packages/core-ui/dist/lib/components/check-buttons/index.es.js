import e from "react";
import { jsx as t } from "react/jsx-runtime";
import { Button as n } from "antd";
//#region src/lib/components/check-buttons/index.tsx
var r = (r) => {
	let [i, a] = e.useState(r.type || "text"), [o, s] = e.useState(null), c = (e) => {
		r.onChange(e), r.cancelable && o === e ? s(null) : s(e);
	};
	return /* @__PURE__ */ t("div", {
		className: "flex-center gap-6",
		children: r.options?.map?.((e, a) => /* @__PURE__ */ t(n, {
			size: r.size,
			onClick: () => c(e.value),
			variant: "filled",
			color: o === e.value ? "default" : void 0,
			type: i,
			children: e.label
		}, e.value))
	});
};
//#endregion
export { r as default };
