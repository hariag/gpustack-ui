import e from "../../../hooks/useIntl.es.js";
import t from "../../overlay-scroller/index.es.js";
import n from "../../auto-tooltip/index.es.js";
import { formatTableMessage as r, isColumnHidden as i, isRowNumberVisible as a } from "../preferences.es.js";
import { useMemo as o, useState as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
import { Button as u, Checkbox as d, Col as f, Popover as p, Row as m, Tooltip as h } from "antd";
import { SettingOutlined as g } from "@ant-design/icons";
//#region src/lib/components/table/components/table-column-settings.tsx
var _ = ({ columns: _, prefs: v, showRowNumberEnabled: y, config: b, onToggleColumn: x, onShowAll: S, onReset: C }) => {
	let w = e(), T = o(() => _.filter((e) => !!e.dataIndex), [_]), [E, D] = s(!1), [O, k] = s(!1), A = (e) => {
		D(e), k(!1);
	}, j = (e) => {
		k(E ? !1 : e);
	}, M = b?.groups, N = !!(M && M.length > 0), P = N || T.length >= 8, F = b?.width ?? (P ? 380 : 240), I = b?.maxHeight ?? 360, L = r(w, "common.table.columnSettings", "Column Settings"), R = r(w, "common.table.rowNumber", "No."), z = r(w, "common.button.resetdefault", "Reset to Default"), B = r(w, "common.checkbox.all", "Select All"), V = o(() => T.filter((e) => !i(e, v)).length, [T, v]), H = a(y, v), U = o(() => {
		let e = /* @__PURE__ */ new Map();
		return T.forEach((t) => {
			t.dataIndex && e.set(t.dataIndex, t);
		}), e;
	}, [T]), W = o(() => {
		if (!N || !M) return [];
		let e = /* @__PURE__ */ new Set();
		return M.forEach((t) => {
			t.columnKeys.forEach((t) => e.add(t));
		}), T.filter((t) => !e.has(t.dataIndex));
	}, [
		T,
		M,
		N
	]), G = (e, t, r, i) => /* @__PURE__ */ c(f, {
		span: P ? 12 : 24,
		children: /* @__PURE__ */ c("div", {
			className: "seal-table-settings-item",
			children: /* @__PURE__ */ c(d, {
				checked: r,
				disabled: i,
				onChange: (t) => x(e, t.target.checked),
				children: /* @__PURE__ */ c("span", {
					className: "seal-table-settings-label",
					children: /* @__PURE__ */ c(n, {
						ghost: !0,
						minWidth: 20,
						children: /* @__PURE__ */ c("span", { children: t })
					})
				})
			})
		})
	}, e), K = (e) => {
		let t = !i(e, v), n = e.hideable === !1 || t && V <= 1, r = e.settingTitle ?? e.title;
		return G(e.dataIndex, r, t, n);
	};
	return /* @__PURE__ */ c(p, {
		open: E,
		onOpenChange: A,
		trigger: "click",
		arrow: !1,
		placement: "bottomRight",
		content: /* @__PURE__ */ l("div", {
			className: "seal-table-settings-popover",
			onClick: (e) => e.stopPropagation(),
			children: [
				!N && /* @__PURE__ */ c("div", {
					className: "seal-table-settings-title",
					children: L
				}),
				/* @__PURE__ */ c(t, {
					maxHeight: I,
					styles: { wrapper: { paddingInlineStart: 0 } },
					children: N && M ? /* @__PURE__ */ l("div", {
						className: "seal-table-settings-groups",
						children: [
							y && /* @__PURE__ */ c(m, {
								gutter: [8, 0],
								children: G("__row_number__", R, H, !1)
							}),
							M.map((e, t) => {
								let n = e.columnKeys.map((e) => U.get(e)).filter((e) => !!e);
								return n.length ? /* @__PURE__ */ l("div", {
									className: "seal-table-settings-group",
									children: [/* @__PURE__ */ c("div", {
										className: "seal-table-settings-group-title",
										children: e.title
									}), /* @__PURE__ */ c(m, {
										gutter: [8, 0],
										children: n.map((e) => K(e))
									})]
								}, t) : null;
							}),
							W.length > 0 && /* @__PURE__ */ c("div", {
								className: "seal-table-settings-group",
								children: /* @__PURE__ */ c(m, {
									gutter: [8, 0],
									children: W.map((e) => K(e))
								})
							})
						]
					}) : /* @__PURE__ */ l(m, {
						gutter: [8, 0],
						children: [y && G("__row_number__", R, H, !1), T.map((e) => K(e))]
					})
				}),
				/* @__PURE__ */ l("div", {
					className: "seal-table-settings-footer",
					children: [/* @__PURE__ */ c(u, {
						size: "small",
						onClick: C,
						children: z
					}), /* @__PURE__ */ c(u, {
						size: "small",
						type: "link",
						onClick: S,
						children: B
					})]
				})
			]
		}),
		styles: { root: { width: F } },
		children: /* @__PURE__ */ c(h, {
			title: L,
			trigger: "hover",
			open: E ? !1 : O,
			onOpenChange: j,
			children: /* @__PURE__ */ c(u, {
				type: "text",
				size: "small",
				className: "seal-table-settings-trigger",
				icon: /* @__PURE__ */ c(g, {}),
				"aria-label": L,
				onClick: (e) => {
					e.stopPropagation(), k(!1);
				}
			})
		})
	});
};
//#endregion
export { _ as default };
