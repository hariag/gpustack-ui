import e from "../../hooks/useIntl.es.js";
import "react";
import { Fragment as t, jsx as n } from "react/jsx-runtime";
import { Button as r } from "antd";
import { DoubleRightOutlined as i } from "@ant-design/icons";
import a from "styled-components";
//#region src/lib/components/more-button/index.tsx
var o = a.div`
  display: flex;
  justify-content: center;
  margin-block: 16px;
  opacity: 1;
  transition: opacity 0.3s;
  &.loading {
    opacity: 0;
    transition: opacity 0.3s ease-in-out;
  }
`, s = (a) => {
	let { show: s, loading: c, loadMore: l } = a, u = e();
	return /* @__PURE__ */ n(t, { children: s ? /* @__PURE__ */ n(o, {
		className: c ? "loading" : "",
		children: /* @__PURE__ */ n(r, {
			onClick: l,
			size: "middle",
			type: "text",
			icon: /* @__PURE__ */ n(i, { rotate: 90 }),
			children: u.formatMessage({ id: "common.button.more" })
		})
	}) : null });
};
//#endregion
export { s as default };
