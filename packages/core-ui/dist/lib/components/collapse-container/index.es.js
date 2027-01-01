import e from "../icon-font/index.es.js";
import { useEffect as t, useRef as n, useState as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import { Card as o } from "antd";
import { createStyles as s } from "antd-style";
import c from "classnames";
import l from "styled-components";
//#region src/lib/components/collapse-container/index.tsx
var u = l(o)`
  box-shadow: none !important;
  background-color: none;
  border: 1px solid var(--ant-color-border);
  &.isOpen {
    .ant-card-head {
      border-bottom: 1px solid var(--ant-color-border-secondary);
      border-radius: var(--ant-border-radius) var(--ant-border-radius) 0 0;
    }
  }
  .ant-card-head {
    cursor: pointer;
    background-color: var(--ant-color-fill-quaternary);
    border-bottom: none;
    border-radius: var(--ant-border-radius);
    padding: 0 16px;
    margin-bottom: 0;
    &:hover {
      background-color: var(--ant-color-fill-secondary);
      .del-btn {
        display: block;
      }
    }
  }
  &.disabled {
    .ant-card-head {
      cursor: not-allowed;
      background-color: var(--ant-color-fill-quaternary) !important;
    }
  }
`, d = s(({ css: e, token: t }) => ({
	title: e`
      font-weight: 400;
      min-height: var(--ant-card-header-height);
      font-size: var(--font-size-base);
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
    `,
	expandIcon: e`
      display: flex;
      align-items: center;
      gap: 8px;
    `,
	subtitle: e`
      font-size: 14px;
      color: ${t.colorTextSecondary};
    `,
	content: e`
      padding-top: 8px;
    `,
	left: e`
      flex: 1;
    `,
	right: e`
      display: flex;
      align-items: center;
      gap: 8px;
      .del-btn {
        display: none;
      }
    `
}));
function f({ title: o, subtitle: s, right: l, deleteBtn: f, defaultOpen: p = !0, open: m, onToggle: h, disabled: g = !1, showExpandIcon: _ = !0, variant: v = "borderless", className: y = "", collapsible: b, iconPlacement: x = "left", styles: S, children: C }) {
	let { styles: w } = d(), T = typeof m == "boolean", [E, D] = r(p), O = b ? T ? m : E : !0, k = () => {
		if (g || !b) return;
		let e = !O;
		T || D(e), h?.(e);
	}, A = n(null), [j, M] = r(O ? "auto" : "0px"), N = () => _ ? /* @__PURE__ */ i(e, {
		rotate: O ? 180 : 0,
		type: "icon-down",
		style: {
			cursor: g ? "not-allowed" : "pointer",
			fontSize: 12
		}
	}) : null, P = () => b ? /* @__PURE__ */ a("div", {
		className: w.title,
		onClick: k,
		children: [/* @__PURE__ */ a("div", {
			className: w.left,
			children: [/* @__PURE__ */ a("div", {
				className: w.expandIcon,
				children: [x === "left" && N(), o && /* @__PURE__ */ i("div", { children: o })]
			}), s && /* @__PURE__ */ i("div", {
				className: w.subtitle,
				children: s
			})]
		}), /* @__PURE__ */ a("div", {
			className: w.right,
			children: [
				l && /* @__PURE__ */ i("span", { children: l }),
				f && /* @__PURE__ */ i("span", {
					className: "del-btn",
					children: f
				}),
				x === "right" && N()
			]
		})]
	}) : null;
	return t(() => {
		if (!b) {
			M("auto");
			return;
		}
		if (O) {
			M((A.current?.scrollHeight || 0) + "px");
			let e = setTimeout(() => M("auto"), 200);
			return () => clearTimeout(e);
		} else return M((A.current?.scrollHeight || 0) + "px"), requestAnimationFrame(() => M("0px")), () => {};
	}, [O, b]), /* @__PURE__ */ i(u, {
		className: c(y, {
			collapsible: b,
			disabled: g,
			isOpen: O
		}),
		variant: v,
		styles: {
			root: { ...S?.root },
			body: {
				padding: 0,
				...S?.body
			},
			header: { ...S?.header }
		},
		title: P(),
		children: /* @__PURE__ */ i("div", {
			ref: A,
			style: {
				height: j,
				overflow: "hidden"
			},
			children: /* @__PURE__ */ i("div", {
				style: {
					paddingTop: 8,
					...S?.content
				},
				children: C
			})
		})
	});
}
//#endregion
export { f as default };
