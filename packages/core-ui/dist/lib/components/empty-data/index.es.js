import "react";
import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { Empty as n } from "antd";
//#region src/lib/components/empty-data/index.tsx
var r = ({ height: r, title: i }) => /* @__PURE__ */ t("div", {
	style: {
		width: "100%",
		height: r || "100%"
	},
	className: "flex-center  flex-column ",
	children: [i && /* @__PURE__ */ e("h3", {
		className: "justify-center font-size-12",
		style: {
			padding: "4px 0",
			marginBottom: 0
		},
		children: i
	}), /* @__PURE__ */ e("div", {
		className: "flex-center justify-center flex-column",
		style: { height: "100%" },
		children: /* @__PURE__ */ e(n, { image: n.PRESENTED_IMAGE_SIMPLE })
	})]
});
//#endregion
export { r as default };
