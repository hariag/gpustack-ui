import { StatusColorMap as e } from "../../config/index.es.js";
import t from "../icon-font/index.es.js";
import "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { Tooltip as i } from "antd";
import { createStyles as a } from "antd-style";
import o from "classnames";
//#region src/lib/components/status-dot/index.tsx
var s = a(({ css: e }) => ({
	statusDot: e`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: inherit;
    line-height: 1;
    max-width: 100%;
  `,
	icon: e`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
  `,
	dot: e`
    width: 8px;
    height: 8px;
    border-radius: 50%;
  `,
	text: e`
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
	withMessage: e`
    --status-dot-warning-color: var(
      --color-status-warning-dot,
      var(--ant-color-warning)
    );
    cursor: help;

    .status-dot-message-text {
      border-block-end: 1px dashed var(--ant-color-text-quaternary);
      padding-block-end: 2px;
    }

    &:hover .status-dot-message-text,
    &:focus-visible .status-dot-message-text {
      border-block-end-color: var(--status-dot-warning-color);
    }
  `,
	warningIcon: e`
    color: var(--status-dot-warning-color);
  `
})), c = ({ statusValue: a, message: c, icon: l, style: u, styles: d }) => {
	let { styles: f } = s(), { status: p, text: m } = a, h = c === 0 || !!c && c !== !0, g = l == null && !h, _ = e[p], v = p === "inactive" ? "var(--ant-color-text-quaternary)" : _?.dot ?? _?.text, y = /* @__PURE__ */ r("span", {
		className: o(f.statusDot, h && f.withMessage),
		style: {
			...u,
			...d?.root
		},
		tabIndex: h ? 0 : void 0,
		children: [/* @__PURE__ */ n("span", {
			"aria-hidden": !0,
			className: o(f.icon, g && f.dot, h && f.warningIcon),
			style: {
				backgroundColor: g ? v : void 0,
				...d?.icon
			},
			children: l ?? (h ? /* @__PURE__ */ n(t, { type: "icon-warning-outlined" }) : null)
		}), /* @__PURE__ */ n("span", {
			className: o(f.text, h && "status-dot-message-text"),
			style: d?.text,
			children: m
		})]
	});
	return h ? /* @__PURE__ */ n(i, {
		title: c,
		trigger: ["hover", "focus"],
		children: y
	}) : y;
};
//#endregion
export { c as default };
