import e from "../auto-tooltip/index.es.js";
import t from "lodash";
import "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import i from "styled-components";
//#region src/lib/components/label-cell/index.tsx
var a = i.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`, o = ({ labels: i }) => /* @__PURE__ */ n(a, { children: t.map(i, (t, i) => /* @__PURE__ */ r(e, {
	className: "m-r-0",
	maxWidth: 155,
	style: {
		paddingInline: 8,
		borderRadius: 12
	},
	children: [/* @__PURE__ */ n("span", { children: i }), /* @__PURE__ */ r("span", { children: [":", t] })]
}, i)) });
//#endregion
export { o as default };
