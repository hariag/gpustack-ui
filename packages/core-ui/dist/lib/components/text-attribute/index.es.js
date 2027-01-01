import "react";
import { jsx as e } from "react/jsx-runtime";
import { createStyles as t } from "antd-style";
//#region src/lib/components/text-attribute/index.tsx
var n = t(({ css: e }) => ({
	attr: e`
    display: inline-flex;
    align-items: center;
    padding: 1px 7px;
    border-radius: 12px;
    color: var(--ant-color-text-tertiary);
    font-size: 11px;
    line-height: 18px;
    white-space: nowrap;
  `,
	filled: e`
    background-color: var(--ant-color-fill-tertiary);
  `,
	outlined: e`
    border: 1px solid var(--ant-color-border-secondary);
  `
})), r = ({ children: t, variant: r = "outlined", className: i, style: a }) => {
	let { styles: o, cx: s } = n();
	return /* @__PURE__ */ e("span", {
		className: s(o.attr, o[r], i),
		style: a,
		children: t
	});
};
//#endregion
export { r as default };
