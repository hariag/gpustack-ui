import e from "../../hooks/useIntl.es.js";
import { useInfiniteScroll as t } from "./use-infinite-scroll.es.js";
import "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { Button as i, FloatButton as a } from "antd";
import { DoubleRightOutlined as o } from "@ant-design/icons";
//#region src/lib/components/infinite-scroller/index.tsx
var s = (s) => {
	let { children: c, ...l } = s, u = e(), { observerRef: d, throttledLoadMore: f } = t(l);
	return /* @__PURE__ */ r("div", {
		className: "relative",
		style: { width: "100%" },
		children: [
			c,
			/* @__PURE__ */ n("div", {
				ref: d,
				style: { height: 1 },
				children: l.current < l.total && /* @__PURE__ */ n("div", {
					style: {
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						marginTop: 24
					},
					children: /* @__PURE__ */ r(i, {
						onClick: f,
						type: "text",
						size: "small",
						disabled: l.loading,
						children: [u.formatMessage({ id: "common.button.more" }), /* @__PURE__ */ n(o, { rotate: 90 })]
					})
				})
			}),
			/* @__PURE__ */ n(a.BackTop, { visibilityHeight: 1e3 })
		]
	});
};
//#endregion
export { s as default };
