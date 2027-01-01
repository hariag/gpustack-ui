import e from "../../hooks/useIntl.es.js";
import t from "../form/components/label-info2.es.js";
import "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { Button as i } from "antd";
import { PlusOutlined as a } from "@ant-design/icons";
import o from "styled-components";
//#region src/lib/components/label-selector/wrapper.tsx
var s = o.div`
  position: relative;
  padding: 14px;
  padding-top: 34px;
  border: 1px solid var(--ant-color-border);
  border-radius: var(--ant-border-radius-lg);
  display: flex;
  width: 100%;
  flex-direction: column;
  .label {
    position: absolute;
    left: 16px;
    line-height: 1;
    top: 12px;
    color: var(--ant-color-text-tertiary);
  }
`, c = o.div`
  margin-top: 8px;
`, l = ({ required: o, children: l, label: u, description: d, labelExtra: f, onAdd: p, btnText: m, disabled: h, button: g, styles: _ }) => {
	let v = e();
	return /* @__PURE__ */ r(s, {
		style: _?.wrapper,
		children: [
			u && /* @__PURE__ */ n("span", {
				className: "label",
				children: /* @__PURE__ */ n(t, {
					required: o,
					label: u,
					description: d,
					labelExtra: f
				})
			}),
			l,
			!h && /* @__PURE__ */ n(c, { children: g || /* @__PURE__ */ r(i, {
				variant: "filled",
				color: "default",
				block: !0,
				onClick: p,
				style: { borderRadius: "var(--border-radius-base)" },
				children: [/* @__PURE__ */ n(a, { className: "font-size-14" }), m || v.formatMessage({ id: "common.button.addSelector" })]
			}) })
		]
	});
};
//#endregion
export { l as default };
