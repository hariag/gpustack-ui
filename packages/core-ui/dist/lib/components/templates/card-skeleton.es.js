import e from "../resize-container/index.es.js";
import "react";
import { jsx as t } from "react/jsx-runtime";
import { Skeleton as n } from "antd";
import r from "styled-components";
//#region src/lib/components/templates/card-skeleton.tsx
var i = r.div`
  .ant-skeleton-paragraph {
    margin-bottom: 0;
  }
`, a = (r) => /* @__PURE__ */ t(e, {
	dataList: [
		,
		,
		,
		,
		,
		,
	].fill({ label: "skeleton" }),
	renderItem: () => /* @__PURE__ */ t(i, { children: /* @__PURE__ */ t(n, {
		avatar: { size: 32 },
		paragraph: { rows: 2 },
		style: {
			border: "1px solid var(--ant-color-border)",
			borderRadius: "var(--ant-border-radius-lg)",
			padding: "16px 16px",
			...r.skeletonStyle
		},
		...r.skeletonProps || {}
	}) })
});
//#endregion
export { a as default };
