import e from "../infinite-scroller/index.es.js";
import { useScrollerContext as t } from "../infinite-scroller/use-scroller-context.es.js";
import n from "../resize-container/index.es.js";
import r from "./card-skeleton.es.js";
import "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import { Spin as o } from "antd";
import s from "styled-components";
//#region src/lib/components/templates/card-list.tsx
var c = s.div`
  width: 100%;
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  top: 0;
  left: 0;
  max-height: 400px;
  right: 0;
  .skelton-wrapper {
    width: 100%;
  }
`, l = ({ loading: e, isFirst: t }) => /* @__PURE__ */ i("div", { children: e && /* @__PURE__ */ i(c, { children: /* @__PURE__ */ i(o, {
	size: "middle",
	spinning: e,
	style: { width: "100%" },
	classNames: { root: "skelton-wrapper" },
	children: t && /* @__PURE__ */ i(r, {})
}) }) }), u = (r) => {
	let { dataList: o, loading: s, isFirst: c, defaultSpan: u = 8, resizable: d = !0, renderItem: f } = r, { total: p, current: m, loading: h, refresh: g } = t();
	return /* @__PURE__ */ a(e, {
		total: p,
		current: m,
		loading: h,
		refresh: g,
		children: [/* @__PURE__ */ i(n, {
			dataList: o,
			renderItem: f,
			defaultSpan: u,
			resizable: d
		}), /* @__PURE__ */ i(l, {
			loading: s,
			isFirst: c
		})]
	});
};
//#endregion
export { u as default };
