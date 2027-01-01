import e from "../../hooks/useIntl.es.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import { Button as r, Space as i } from "antd";
//#region src/lib/components/form-buttons/index.tsx
var a = ({ onOk: a, onCancel: o, cancelText: s, okText: c, showCancel: l = !0, showOk: u = !0, htmlType: d = "button" }) => {
	let f = e();
	return /* @__PURE__ */ n(i, {
		size: 40,
		style: { marginTop: "80px" },
		children: [u && /* @__PURE__ */ t(r, {
			type: "primary",
			onClick: a,
			style: { width: "120px" },
			htmlType: d,
			children: c || f.formatMessage({ id: "common.button.save" })
		}), l && /* @__PURE__ */ t(r, {
			onClick: o,
			style: { width: "98px" },
			children: s || f.formatMessage({ id: "common.button.cancel" })
		})]
	});
};
//#endregion
export { a as default };
