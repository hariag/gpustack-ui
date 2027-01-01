import e from "../overlay-scroller/index.es.js";
import t from "../auto-tooltip/index.es.js";
import "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { Checkbox as i } from "antd";
import a from "styled-components";
//#region src/lib/components/select-panel/list.tsx
var o = a.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`, s = a.li`
  display: flex;
  align-items: center;
  padding: 5px 12px;
  cursor: pointer;
  border-radius: 2px;
  gap: 8px;
  &:hover {
    background-color: var(--ant-control-item-bg-hover);
  }
`, c = ({ maxHeight: a, dataList: c, value: l = [], onChange: u, renderTitle: d }) => {
	let f = (e) => {
		let t = e.key;
		u(l.includes(t) ? l.filter((e) => e !== t) : [...l, t]);
	};
	return /* @__PURE__ */ n(e, {
		style: { paddingInline: 0 },
		maxHeight: a,
		children: /* @__PURE__ */ n(o, { children: c.map((e) => /* @__PURE__ */ r(s, {
			selected: l.includes(e.key),
			onClick: () => f(e),
			children: [/* @__PURE__ */ n(i, { checked: l.includes(e.key) }), d ? d(e) : /* @__PURE__ */ n(t, {
				ghost: !0,
				children: e.title
			})]
		}, e.key)) })
	});
};
//#endregion
export { c as default };
