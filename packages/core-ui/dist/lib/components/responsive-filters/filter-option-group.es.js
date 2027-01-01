import e from "../form/base/select.es.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import { Flex as r } from "antd";
import { CheckOutlined as i } from "@ant-design/icons";
import { createStyles as a } from "antd-style";
//#region src/lib/components/responsive-filters/filter-option-group.tsx
var o = a(({ css: e }) => ({
	heading: e`
    padding: 0 var(--ant-padding-xs) var(--ant-padding-xs);
    color: var(--ant-color-text-tertiary);
    font-size: 14px;
  `,
	item: e`
    width: 100%;
    min-height: 40px;
    padding: var(--ant-padding-xs);
    border: 0;
    border-radius: var(--ant-border-radius);
    background: transparent;
    color: var(--ant-color-text);
    text-align: left;
    cursor: pointer;

    &:hover:not(:disabled),
    &:focus-visible {
      background: var(--ant-color-fill-tertiary);
    }

    &:focus-visible {
      outline: 2px solid var(--ant-color-primary);
      outline-offset: -2px;
    }

    &:disabled {
      color: var(--ant-color-text-disabled);
      cursor: not-allowed;
    }
  `,
	label: e`
    min-width: 0;
    overflow-wrap: anywhere;
  `,
	check: e`
    flex-shrink: 0;
    width: 16px;
    color: var(--ant-color-text-secondary);
  `
})), s = ({ label: a, placeholder: s = a, options: c, value: l, onChange: u, mode: d = "list" }) => {
	let { styles: f } = o();
	return d === "select" ? /* @__PURE__ */ t(e, {
		allowClear: !0,
		"aria-label": a,
		placeholder: s,
		style: { width: "100%" },
		value: l,
		options: c,
		onChange: u
	}) : /* @__PURE__ */ n("div", {
		role: "group",
		"aria-label": a,
		children: [/* @__PURE__ */ t("div", {
			className: f.heading,
			children: a
		}), c.map((e) => /* @__PURE__ */ t("button", {
			type: "button",
			className: f.item,
			disabled: e.disabled,
			"aria-pressed": l === e.value,
			onClick: () => u(l === e.value ? void 0 : e.value),
			children: /* @__PURE__ */ n(r, {
				align: "center",
				justify: "space-between",
				gap: "small",
				children: [/* @__PURE__ */ t("span", {
					className: f.label,
					children: e.label
				}), /* @__PURE__ */ t("span", {
					className: f.check,
					"aria-hidden": "true",
					children: l === e.value && /* @__PURE__ */ t(i, {})
				})]
			})
		}, e.value))]
	});
};
//#endregion
export { s as default };
