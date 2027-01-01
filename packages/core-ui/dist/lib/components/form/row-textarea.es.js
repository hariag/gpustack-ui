import e from "../../hooks/use-add-image.es.js";
import t from "../../hooks/useIntl.es.js";
import n from "../image-url-input/index.es.js";
import r from "../small-close-button/index.es.js";
import i from "../thumb-image/index.es.js";
import a from "../upload-image-button/index.es.js";
/* empty css                       */
import o, { useState as s } from "react";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
import { Button as d, Input as f, Tooltip as p } from "antd";
import { DeleteOutlined as m } from "@ant-design/icons";
import h from "classnames";
//#region src/lib/components/form/row-textarea.tsx
var g = (g) => {
	let { data: _, onDeleteImage: v, onUploadImage: y, onChange: b, onSelect: x, onDelete: S, actions: C, showUpload: w = !0, style: T, label: E, placeholder: D, height: O = 46 } = g, k = t(), A = o.useRef(null), [j, M] = s({
		minRows: 1,
		maxRows: 1,
		focus: !1
	}), N = () => {
		M({
			minRows: 3,
			maxRows: 3,
			focus: !0
		}), setTimeout(() => {
			A.current?.focus?.({ cursor: "end" });
		}, 50);
	}, P = (e) => {
		M({
			minRows: 2,
			maxRows: 2,
			focus: !1
		});
	}, F = (e) => {
		b?.(e);
	}, I = (e) => {
		g.onPaste?.(e);
	}, L = (e) => {
		e.stopPropagation();
		let t = e.target.selectionStart, n = e.target.selectionEnd, r = _.content.substring(0, t), i = _.content.substring(n, _.content.length);
		x?.({
			start: t,
			end: n,
			beforeText: r,
			afterText: i
		});
	}, R = (e) => {
		y?.(e);
	}, { isFromUrl: z, dropDownOpen: B, openImgTips: V, inputImgRef: H, handleAddImgFromUrl: U, handleInputImageUrl: W, handleClose: G, handleOnEscape: K, handleOnOpenChange: q } = e({
		handleUpdateImgList: R,
		updateUidCount: () => `img-${Date.now()}`
	}), J = () => {
		b?.({ target: { value: "" } }), v?.([]);
	}, Y = (e) => {
		let t = (_.imgs || []).filter((t) => t.uid !== e);
		v?.(t);
	}, X = () => _.imgs?.length || z ? null : /* @__PURE__ */ u(c, { children: [E && /* @__PURE__ */ l("span", {
		className: "title",
		children: E
	}), _.content || /* @__PURE__ */ l("span", {
		style: { color: "var(--ant-color-text-tertiary)" },
		children: D
	})] }), Z = j.focus && !z && !_.imgs?.length;
	return /* @__PURE__ */ l("div", {
		className: h("row-textarea-wrapper", {
			dropDownOpen: B,
			expanded: Z,
			"from-url": z
		}),
		children: /* @__PURE__ */ u("div", {
			className: h("row-textarea", {
				expanded: Z,
				"text-mode": !_.imgs?.length
			}),
			style: {
				...T,
				"--row-collapsed-h": `${O}px`
			},
			children: [
				!_.imgs?.length && /* @__PURE__ */ u("div", {
					className: "textarea-wrapper",
					children: [E && /* @__PURE__ */ l("span", {
						className: "textarea-label",
						children: E
					}), /* @__PURE__ */ l(f.TextArea, {
						className: "custome-scrollbar",
						allowClear: !0,
						ref: A,
						placeholder: D,
						style: {
							borderRadius: "0",
							border: "none",
							width: "100%",
							boxShadow: "none"
						},
						value: _.content,
						autoSize: Z ? {
							minRows: 5,
							maxRows: 5
						} : {
							minRows: j.minRows,
							maxRows: j.maxRows
						},
						onFocus: N,
						onBlur: P,
						onChange: F,
						onSelect: L,
						onPaste: I,
						onClear: J
					})]
				}),
				/* @__PURE__ */ l("div", {
					className: h("content-wrap", { dropDownOpen: B }),
					onClick: N,
					children: /* @__PURE__ */ u("div", {
						className: "content",
						style: { height: O },
						children: [X(), !!_.imgs?.length && /* @__PURE__ */ u("div", {
							className: "flex-center",
							children: [E && /* @__PURE__ */ l("span", {
								className: "title",
								children: E
							}), /* @__PURE__ */ l(i, {
								editable: !0,
								dataList: _.imgs,
								onDelete: Y
							})]
						})]
					})
				}),
				/* @__PURE__ */ u("div", {
					className: h("actions-wrapper", { show: Z }),
					children: [z && /* @__PURE__ */ l(n, {
						ref: H,
						open: V,
						inputProps: { variant: "filled" },
						onSubmit: W,
						onClose: G,
						onEscape: K
					}), /* @__PURE__ */ u("div", {
						className: "actions",
						children: [
							!Z && (_.content || !!_.imgs?.length) && /* @__PURE__ */ l(r, { onClick: J }),
							w && /* @__PURE__ */ l(a, {
								size: "small",
								onOpenChange: q,
								onUpdateImgList: R,
								onAddFromUrl: U
							}),
							C,
							/* @__PURE__ */ l(p, {
								title: k.formatMessage({ id: "common.button.delete" }),
								children: /* @__PURE__ */ l(d, {
									danger: !0,
									size: "small",
									type: "text",
									icon: /* @__PURE__ */ l(m, {}),
									onClick: S,
									"aria-label": k.formatMessage({ id: "common.button.delete" })
								})
							})
						]
					})]
				})
			]
		})
	});
};
//#endregion
export { g as default };
