import e from "../../../hooks/useIntl.es.js";
import "react";
import { jsx as t } from "react/jsx-runtime";
import { Empty as n, Typography as r } from "antd";
import { LoadingOutlined as i } from "@ant-design/icons";
import a from "styled-components";
//#region src/lib/components/form/components/not-found-content.tsx
var { Link: o } = r, s = a.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding-block: 12px;
`, c = () => /* @__PURE__ */ t(s, { children: /* @__PURE__ */ t(o, { children: /* @__PURE__ */ t(i, {}) }) }), l = ({ loading: r, notFoundContent: i }) => {
	let a = e();
	return r ? /* @__PURE__ */ t(c, {}) : /* @__PURE__ */ t(s, { children: i || /* @__PURE__ */ t(n, {
		style: { marginBlock: 0 },
		description: a.formatMessage({ id: "common.data.empty" }),
		image: n.PRESENTED_IMAGE_SIMPLE
	}) });
};
//#endregion
export { c as LoadingContent, l as default };
