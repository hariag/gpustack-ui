import e from "../overlay-scroller/index.es.js";
import { FiltersButton as t } from "../page-tools/index.es.js";
import { Children as n, useRef as r, useState as i } from "react";
import { jsx as a } from "react/jsx-runtime";
import { ConfigProvider as o, Flex as s, Popover as c } from "antd";
import { createStyles as l } from "antd-style";
//#region src/lib/components/responsive-filters/filter-popover.tsx
var u = l(({ css: e }) => ({
	menu: e`
    max-width: calc(100vw - 32px);
  `,
	controls: e`
    padding: var(--ant-padding-sm);
  `
})), d = ({ children: l, count: d, onClear: f, width: p = 220 }) => {
	let { styles: m } = u(), [h, g] = i(!1), _ = r(null), v = r(null), y = n.count(l) > 0, b = (e) => {
		e && !y || (g(e), !e && _.current?.contains(document.activeElement) && v.current?.querySelector("button")?.focus());
	};
	return /* @__PURE__ */ a(c, {
		open: h && y,
		onOpenChange: b,
		trigger: "click",
		arrow: !1,
		placement: "bottomLeft",
		content: /* @__PURE__ */ a("div", {
			ref: _,
			className: m.menu,
			style: { width: p },
			onKeyDown: (e) => {
				e.key === "Escape" && b(!1);
			},
			children: /* @__PURE__ */ a(e, {
				maxHeight: "min(400px, max(0px, calc(50vh - 32px)))",
				styles: { wrapper: { padding: 0 } },
				children: /* @__PURE__ */ a("div", { children: /* @__PURE__ */ a(s, {
					vertical: !0,
					gap: 8,
					className: m.controls,
					children: l
				}) })
			})
		}),
		styles: { container: {
			padding: 0,
			border: "1px solid var(--ant-color-border)",
			backgroundColor: "var(--ant-color-bg-container)",
			boxShadow: "var(--ant-box-shadow-secondary)",
			borderRadius: 6,
			overflow: "hidden"
		} },
		children: /* @__PURE__ */ a("div", {
			ref: v,
			onKeyDown: (e) => {
				e.key === "Escape" && b(!1);
			},
			children: /* @__PURE__ */ a(o, {
				componentDisabled: y ? void 0 : !0,
				children: /* @__PURE__ */ a(t, {
					onClick: () => {},
					count: d,
					onClear: () => {
						f(), b(!1);
					}
				})
			})
		})
	});
};
//#endregion
export { d as default };
