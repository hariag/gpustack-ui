import e from "../../hooks/use-responsive.es.js";
import { jsx as t } from "react/jsx-runtime";
import { Col as n, Row as r } from "antd";
import i from "rc-resize-observer";
//#region src/lib/components/resize-container/index.tsx
var a = ({ defaultSpan: a = 8, dataList: o, renderItem: s, span: c, resizable: l = !0 }) => {
	let { span: u, handleResize: d } = e({
		defaultSpan: a,
		span: c
	});
	return /* @__PURE__ */ t(i, {
		onResize: d,
		disabled: !l,
		children: /* @__PURE__ */ t(r, {
			gutter: [16, 16],
			children: o.map((e, r) => /* @__PURE__ */ t(n, {
				span: u,
				children: s(e)
			}, e.id || r))
		})
	});
};
//#endregion
export { a as default };
