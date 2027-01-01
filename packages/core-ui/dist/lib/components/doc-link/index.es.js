import e from "../../hooks/useIntl.es.js";
import t from "../icon-font/index.es.js";
import "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { Button as i } from "antd";
import a from "styled-components";
//#region src/lib/components/doc-link/index.tsx
var o = a.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  .title {
    margin-right: 8px;
  }
`, s = ({ link: a, title: s }) => {
	let c = e();
	return /* @__PURE__ */ r(o, { children: [s && /* @__PURE__ */ n("span", {
		className: "title",
		children: s
	}), /* @__PURE__ */ r(i, {
		size: "small",
		type: "link",
		target: "_blank",
		href: a,
		style: { padding: 0 },
		children: [c.formatMessage({ id: "playground.audio.enablemic.doc" }), /* @__PURE__ */ n(t, {
			type: "icon-external-link",
			className: "font-size-14"
		})]
	})] });
};
//#endregion
export { s as default };
