import e, { memo as t, useEffect as n, useMemo as r } from "react";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
import { Progress as s, Tooltip as c } from "antd";
//#region src/lib/components/progress-bar/index.tsx
var l = t((t) => {
	let { defaultOpen: l, percent: u, download: d, label: f, successPercent: p, tooltipStyles: m } = t, [h, g] = e.useState(!1), _ = typeof u == "number" && Number.isFinite(u) ? u : 0, v = r(() => d ? "var(--ant-color-primary)" : _ <= 50 ? "var(--ant-color-success)" : _ <= 80 ? "var(--ant-color-warning)" : "var(--ant-color-error)", [d, _]);
	n(() => {
		g(l || !1);
	}, [l]);
	let y = r(() => /* @__PURE__ */ a(s, {
		percentPosition: {
			align: "center",
			type: "inner"
		},
		size: ["", 16],
		format: () => /* @__PURE__ */ o("span", {
			style: {
				fontSize: 12,
				color: "var(--color-progress-text)"
			},
			children: [_, "%"]
		}),
		percent: _,
		success: {
			percent: p,
			strokeColor: "var(--ant-geekblue-3)"
		},
		strokeColor: v
	}), [
		_,
		p,
		v
	]);
	return /* @__PURE__ */ a(i, { children: f ? /* @__PURE__ */ a(c, {
		title: f,
		open: h,
		onOpenChange: g,
		styles: { ...m },
		children: y
	}) : y });
});
//#endregion
export { l as default };
