import { jsx as e } from "react/jsx-runtime";
import { Button as t } from "antd";
import { CloseCircleFilled as n } from "@ant-design/icons";
import r from "styled-components";
//#region src/lib/components/small-close-button/index.tsx
var i = r(t)`
  background-color: transparent !important;
  padding: 0;
  .anticon {
    color: var(--ant-color-text-quaternary);
    font-size: 12px !important;
    transition: color 0.3s ease;
  }
  &:hover {
    .anticon {
      color: var(--ant-color-text-tertiary);
    }
  }
`, a = ({ onClick: t }) => /* @__PURE__ */ e(i, {
	icon: /* @__PURE__ */ e(n, {}),
	shape: "circle",
	type: "text",
	onClick: t,
	size: "small"
});
//#endregion
export { a as default };
