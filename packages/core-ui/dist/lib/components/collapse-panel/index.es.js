import e from "../icon-font/index.es.js";
import "react";
import { jsx as t } from "react/jsx-runtime";
import { Collapse as n } from "antd";
import r from "styled-components";
//#region src/lib/components/collapse-panel/index.tsx
var i = r(n)`
  .ant-collapse-header {
    display: flex;
    align-items: center;
    margin-bottom: 10px !important;
    padding-inline: 5px !important;
    padding-block: 8px !important;
    border-radius: var(--border-radius-base) !important;
    /* 500, not the 600 this used to hardcode. These headers sit INSIDE a
       drawer, and GSDrawer's own title is 14px/500 — the SAME size. So at
       600 the child heading was simply heavier than the title it lives under,
       with no size difference to justify it: a straight inversion.
       Both are structural titles, so both are 500. Note this leaves the two
       typographically identical, separated only by position and the rule under
       the drawer title; if that turns out to be too flat, the fix is to raise
       the DRAWER title to --font-size-large, not to put weight back here. */
    font-size: var(--font-size-base) !important;
    font-weight: var(--font-weight-medium) !important;
    &:hover {
      background-color: var(--ant-color-fill-tertiary) !important;
    }
  }

  .ant-collapse-body {
    padding-inline: 0 !important;
    padding-block: 0 !important;
  }
  .ant-collapse-header-text {
    display: flex;
    align-items: center;
    height: 24px;
  }
`, a = ({ items: n, activeKey: r, accordion: a, defaultActiveKey: o, onChange: s, styles: c }) => /* @__PURE__ */ t(i, {
	expandIconPlacement: "start",
	bordered: !1,
	ghost: !0,
	accordion: a,
	activeKey: r,
	defaultActiveKey: o,
	onChange: s,
	destroyOnHidden: !1,
	styles: {
		...c,
		header: { backgroundColor: "var(--ant-collapse-header-bg)" }
	},
	expandIcon: ({ isActive: n }) => /* @__PURE__ */ t(e, {
		type: "icon-down",
		rotate: n ? 0 : -90,
		style: { fontSize: "14px" }
	}),
	items: n
});
//#endregion
export { a as default };
