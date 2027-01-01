import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { Typography as n } from "antd";
import { CheckCircleFilled as r, CopyOutlined as i } from "@ant-design/icons";
import a from "styled-components";
//#region src/lib/components/error-message-content/index.tsx
var o = a.div`
  position: relative;
  .cp-btn {
    position: absolute;
    top: 0px;
    right: -4px;
    display: none;
  }
  &:hover .cp-btn {
    display: inline-block;
  }
  .msg {
    display: none;
  }
`, s = ({ errMsg: a }) => /* @__PURE__ */ t(o, { children: [/* @__PURE__ */ e(n.Text, {
	className: "cp-btn",
	copyable: {
		text: a,
		icon: [/* @__PURE__ */ e(i, { style: { fontSize: 14 } }, "copy"), /* @__PURE__ */ e(r, { style: {
			color: "var(--ant-color-success)",
			fontSize: 14
		} }, "copied")]
	},
	children: /* @__PURE__ */ e("span", {
		className: "msg",
		children: a
	})
}), a] });
//#endregion
export { s as default };
