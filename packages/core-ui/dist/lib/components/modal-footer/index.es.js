import e from "../../hooks/useIntl.es.js";
import "react";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import { Button as r, Space as i } from "antd";
import a from "styled-components";
//#region src/lib/components/modal-footer/index.tsx
var o = a.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* Across-group: the description/extra slot on the left vs the button group on
     the right. Has to stay clearly wider than the 16 inside the button group,
     which 20 no longer was. */
  gap: 24px;
`, s = ({ onOk: a, onCancel: s, cancelText: c, okText: l, okBtnProps: u, cancelBtnProps: d, loading: f, htmlType: p = "button", style: m, showOkBtn: h = !0, styles: g, description: _, extra: v, showCancelBtn: y = !0, form: b }) => {
	let x = e();
	return /* @__PURE__ */ n(o, {
		style: { ...g?.wrapper },
		children: [/* @__PURE__ */ t("div", { children: _ }), /* @__PURE__ */ n(i, {
			size: 16,
			style: { ...m },
			children: [
				y && /* @__PURE__ */ t(r, {
					onClick: s,
					style: { minWidth: "88px" },
					...d,
					children: c || x.formatMessage({ id: "common.button.cancel" })
				}),
				v,
				h && /* @__PURE__ */ t(r, {
					type: "primary",
					onClick: a,
					style: { minWidth: "88px" },
					loading: f,
					htmlType: p,
					...u,
					children: l || x.formatMessage({ id: "common.button.save" })
				})
			]
		})]
	});
};
//#endregion
export { s as default };
