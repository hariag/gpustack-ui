/* empty css         */
import "react";
import { jsx as e } from "react/jsx-runtime";
import { Space as t } from "antd";
import n from "classnames";
//#region src/lib/components/radio-buttons/index.tsx
var r = (r) => {
	let { options: i, value: a, onChange: o, gap: s = 12 } = r;
	return /* @__PURE__ */ e(t, {
		className: "radio-button-wrap",
		size: s,
		children: i.map((t) => /* @__PURE__ */ e("span", {
			onClick: () => o({ target: { value: t.value } }),
			className: n("item", { active: a === t.value }),
			children: t.label
		}, t.value))
	});
};
//#endregion
export { r as default };
