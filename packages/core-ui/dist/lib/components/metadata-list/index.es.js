import e from "../label-selector/wrapper.es.js";
import "react";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import { Button as r } from "antd";
import { MinusOutlined as i } from "@ant-design/icons";
import a from "styled-components";
//#region src/lib/components/metadata-list/index.tsx
var o = a.div`
  display: flex;
  margin-bottom: 12px;
  align-items: center;
  justify-content: flex-start;

  .seprator {
    display: flex;
    flex: none;
    width: 12px;
    align-items: center;
    justify-content: center;
    color: var(--ant-color-text-tertiary);
  }

  .btn {
    width: 24px;
    margin-left: 10px;
    flex: none;
  }
`, s = ({ dataList: a, label: s, description: c, disabled: l, btnText: u, children: d, onDelete: f, onAdd: p, styles: m }) => /* @__PURE__ */ t(e, {
	styles: { wrapper: m?.wrapper },
	label: s,
	description: c,
	onAdd: p,
	disabled: l,
	btnText: u,
	children: a.map((e, s) => /* @__PURE__ */ n(o, {
		className: "item-container",
		style: {
			...m?.item,
			...l && s === a.length - 1 ? { marginBottom: 0 } : {}
		},
		children: [d?.(e, s), !l && /* @__PURE__ */ t(r, {
			size: "small",
			className: "btn",
			type: "default",
			shape: "circle",
			style: m?.delBtn,
			onClick: () => f?.(s, e),
			children: /* @__PURE__ */ t(i, {})
		})]
	}, s))
});
//#endregion
export { s as default };
