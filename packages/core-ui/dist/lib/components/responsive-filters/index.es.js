import "./filter-option-group.es.js";
import e from "./filter-control.es.js";
import t from "./filter-popover.es.js";
import { getFilterClearPatch as n, isFilterActive as r } from "./filter-values.es.js";
import i from "./use-filter-overflow.es.js";
import "./responsive-filter-bar.es.js";
import { useState as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { Flex as c } from "antd";
import { createStyles as l } from "antd-style";
//#region src/lib/components/responsive-filters/index.tsx
var u = l(({ css: e }) => ({
	row: e`
    width: 100%;
    min-width: 0;
  `,
	fixed: e`
    flex-shrink: 0;
  `
})), d = ({ filters: l, values: d, onChange: f, suffix: p, popoverWidth: m }) => {
	let { styles: h } = u(), [g, _] = a(null), [v, y] = a([]), [b, x] = a(!1), S = l.filter((e) => e.placement !== "popover"), { containerRef: C, reservedRef: w, visibleCount: T } = i({
		widths: S.map((e) => e.width ?? 160),
		locked: b || l.some((e) => e.key === g || v.includes(e.key))
	}), E = new Set(S.slice(T).map((e) => e.key)), D = l.filter((e) => e.placement === "popover" || E.has(e.key)), O = (t, n = !1) => /* @__PURE__ */ o("div", {
		style: {
			width: n ? "100%" : t.width ?? 160,
			flexShrink: 0
		},
		onFocusCapture: () => _(t.key),
		onBlurCapture: (e) => {
			e.currentTarget.contains(e.relatedTarget) || _(null);
		},
		children: /* @__PURE__ */ o(e, {
			filter: t,
			context: {
				value: d[t.key],
				onChange: (e) => f({ [t.key]: e }, {
					reason: "change",
					filter: t
				}),
				onOpenChange: (e) => y((n) => e ? n.includes(t.key) ? n : [...n, t.key] : n.filter((e) => e !== t.key))
			}
		})
	}, t.key);
	return /* @__PURE__ */ s(c, {
		ref: C,
		align: "center",
		gap: 8,
		className: h.row,
		children: [S.slice(0, T).map((e) => O(e)), /* @__PURE__ */ s(c, {
			ref: w,
			align: "center",
			gap: 8,
			className: h.fixed,
			onPointerDownCapture: (e) => {
				e.button === 0 && e.target instanceof Element && e.currentTarget.contains(e.target) && !e.target.closest("button:disabled") && x(!0);
			},
			onClickCapture: () => x(!1),
			onPointerCancel: () => x(!1),
			onPointerLeave: () => x(!1),
			children: [/* @__PURE__ */ o(t, {
				width: m,
				count: D.filter((e) => r(e, d)).length,
				onClear: () => f(n(D), {
					reason: "clear",
					filters: D
				}),
				children: D.map((e) => O(e, !0))
			}), p]
		})]
	});
};
//#endregion
export { d as default };
