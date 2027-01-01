import e from "../../hooks/useIntl.es.js";
import t from "../icon-font/index.es.js";
import n from "../drop-down-actions/index.es.js";
import r from "../form/base/select.es.js";
import i from "./filters-button.module.es.js";
import a from "./index.module.es.js";
import { useMemo as o } from "react";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
import { Button as l, ConfigProvider as u, Input as d, Space as f } from "antd";
import { CloseCircleFilled as p, DeleteOutlined as m, DownOutlined as h, PlusOutlined as g, SearchOutlined as _, SyncOutlined as v } from "@ant-design/icons";
import y from "classnames";
//#region src/lib/components/page-tools/index.tsx
var b = ({ onClick: n, onClear: r, count: a }) => {
	let o = (e) => {
		e.stopPropagation(), r();
	}, u = e();
	return /* @__PURE__ */ s("div", {
		className: i.buttonWrapper,
		children: /* @__PURE__ */ s(l, {
			onClick: n,
			style: { color: "var(--ant-color-text-tertiary)" },
			icon: /* @__PURE__ */ s(t, {
				type: "icon-filter-list",
				style: { fontSize: 14 }
			}),
			children: /* @__PURE__ */ c("span", {
				className: i.wrapper,
				children: [
					/* @__PURE__ */ s("span", { children: u.formatMessage({ id: "common.filter.label" }) }),
					!!a && /* @__PURE__ */ s("span", {
						className: i.count,
						children: a
					}),
					!!a && /* @__PURE__ */ s("span", {
						className: i["close-btn"],
						onClick: o,
						children: /* @__PURE__ */ s(p, {})
					})
				]
			})
		})
	});
}, x = { token: { controlHeightLG: 36 } }, S = (e) => {
	let { left: t, right: n, marginBottom: r = 0, marginTop: i = 30, style: l, classNames: d, styles: f } = e, p = o(() => {
		let e = {};
		return e.marginBottom = `${r}px`, e.marginTop = `${i}px`, l && Object.assign(e, l), e;
	}, [
		r,
		i,
		l
	]);
	return /* @__PURE__ */ s(u, {
		theme: x,
		children: /* @__PURE__ */ c("div", {
			className: y(a["page-tools"], d?.root),
			style: {
				"--ant-control-height-lg": "36px",
				...p,
				...f?.root
			},
			children: [/* @__PURE__ */ s("div", {
				className: y(a.left, d?.left),
				style: f?.left,
				children: t
			}), /* @__PURE__ */ s("div", {
				className: y(a.right, d?.right),
				style: f?.right,
				children: n
			})]
		})
	});
}, C = (t) => {
	let { handleInputChange: i, handleSelectChange: a, handleSearch: o, handleDeleteByBatch: u = null, handleClickPrimary: p = null, rowSelection: y, actionItems: x = [], selectOptions: C, showSelect: w, buttonText: T, buttonIcon: E, actionType: D = "button", marginBottom: O = 16, inputHolder: k, selectHolder: A, select: j, right: M, left: N, widths: P, filtersButtonProps: F, classNames: I, styles: L, inputProps: R, selectProps: z, refreshButtonProps: B, leftSpaceProps: V } = t, H = e();
	return /* @__PURE__ */ s(S, {
		classNames: I,
		styles: L,
		marginBottom: O,
		marginTop: 0,
		left: N || /* @__PURE__ */ c(f, {
			...V,
			children: [
				F?.show && /* @__PURE__ */ s(b, {
					onClear: F.onClear,
					onClick: F.onClick,
					count: F.count
				}),
				/* @__PURE__ */ s(d, {
					prefix: /* @__PURE__ */ s(_, { style: { color: "var(--ant-color-text-placeholder)" } }),
					placeholder: k || H.formatMessage({ id: "common.filter.name" }),
					allowClear: !0,
					...R,
					style: {
						width: P?.input || 230,
						...R?.style
					},
					onChange: i
				}),
				w && /* @__PURE__ */ s(r, {
					allowClear: !0,
					showSearch: j?.showSearch,
					placeholder: A,
					...z,
					style: {
						width: P?.select || 230,
						...z?.style
					},
					onChange: a,
					options: C
				}),
				/* @__PURE__ */ s(l, {
					type: "text",
					"aria-label": H.formatMessage({ id: "common.button.refresh" }),
					title: H.formatMessage({ id: "common.button.refresh" }),
					icon: /* @__PURE__ */ s(v, {}),
					...B,
					style: {
						color: "var(--ant-color-text-tertiary)",
						...B?.style
					},
					onClick: o
				})
			]
		}),
		right: M || (!p && !u ? null : /* @__PURE__ */ c(f, {
			size: 12,
			children: [p ? D === "dropdown" ? /* @__PURE__ */ s(n, {
				styles: { root: { minWidth: "140px" } },
				menu: {
					items: x,
					onClick: p
				},
				children: /* @__PURE__ */ s(l, {
					icon: /* @__PURE__ */ s(h, {}),
					type: "primary",
					iconPlacement: "end",
					children: T
				})
			}) : /* @__PURE__ */ s(l, {
				icon: E ?? /* @__PURE__ */ s(g, {}),
				type: "primary",
				onClick: p,
				children: T
			}) : null, u && /* @__PURE__ */ s(l, {
				icon: /* @__PURE__ */ s(m, {}),
				danger: !0,
				onClick: u,
				disabled: !y?.selectedRowKeys?.length,
				children: /* @__PURE__ */ c("span", { children: [H?.formatMessage?.({ id: "common.button.delete" }), y?.selectedRowKeys?.length > 0 && /* @__PURE__ */ c("span", { children: [
					"(",
					y?.selectedRowKeys?.length,
					")"
				] })] })
			})]
		}))
	});
};
//#endregion
export { C as FilterBar, b as FiltersButton, S as default };
