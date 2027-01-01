import e from "../../hooks/useIntl.es.js";
import t from "../icon-font/index.es.js";
import { KeyMap as n } from "../../config/hotkeys.es.js";
import r from "../upload-image/index.es.js";
import i from "./index.module.es.js";
import "react";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import { Button as c, Checkbox as l, Slider as u, Tooltip as d } from "antd";
import { ClearOutlined as f, DownloadOutlined as p, ExpandOutlined as m, FormatPainterOutlined as h, UndoOutlined as g } from "@ant-design/icons";
import "antd/es/checkbox";
//#region src/lib/components/image-editor/tools-bar.tsx
var _ = (a) => {
	let { disabled: l, loading: p, lineWidth: _, invertMask: v, accept: y, tooltipStyles: b, handleBrushSizeChange: x, undo: S, onClear: C, handleFitView: w, handleUpdateImageList: T, handleUpdateMaskList: E } = a, D = e();
	return /* @__PURE__ */ s("div", {
		className: i.tools,
		children: [
			/* @__PURE__ */ o(d, {
				placement: "bottomLeft",
				arrow: !1,
				styles: { ...b },
				title: /* @__PURE__ */ s("div", {
					className: "flex-column",
					style: { width: "100%" },
					children: [/* @__PURE__ */ o("span", {
						className: "text-secondary",
						children: D.formatMessage({ id: "playground.image.brushSize" })
					}), /* @__PURE__ */ o(u, {
						disabled: l,
						style: {
							marginBlock: "4px 6px",
							marginLeft: 0,
							flex: 1
						},
						vertical: !1,
						defaultValue: _,
						min: 10,
						max: 100,
						onChange: x
					})]
				}),
				children: /* @__PURE__ */ o(c, {
					size: "middle",
					type: "text",
					"aria-label": D.formatMessage({ id: "playground.image.brushSize" }),
					children: /* @__PURE__ */ o(h, { className: "font-size-14" })
				})
			}),
			/* @__PURE__ */ o(d, {
				title: /* @__PURE__ */ s("span", { children: [
					"[",
					n.UNDO.textKeybinding,
					"]",
					/* @__PURE__ */ o("span", {
						className: "m-l-5",
						children: D.formatMessage({ id: "common.button.undo" })
					})
				] }),
				children: /* @__PURE__ */ o(c, {
					onClick: S,
					size: "middle",
					type: "text",
					disabled: l,
					"aria-label": D.formatMessage({ id: "common.button.undo" }),
					children: /* @__PURE__ */ o(g, { className: "font-size-14" })
				})
			}),
			/* @__PURE__ */ o(d, {
				title: D.formatMessage({ id: "common.button.clear" }),
				children: /* @__PURE__ */ o(c, {
					onClick: C,
					size: "middle",
					type: "text",
					disabled: l,
					"aria-label": D.formatMessage({ id: "common.button.clear" }),
					children: /* @__PURE__ */ o(f, { className: "font-size-14" })
				})
			}),
			/* @__PURE__ */ o(r, {
				disabled: p || v,
				handleUpdateImgList: T,
				size: "middle",
				accept: y
			}),
			/* @__PURE__ */ o(r, {
				title: D.formatMessage({ id: "playground.image.mask.upload" }),
				icon: /* @__PURE__ */ o(t, { type: "icon-mosaic-2" }),
				disabled: p || v,
				handleUpdateImgList: E,
				size: "middle",
				accept: y
			}),
			/* @__PURE__ */ o(d, {
				title: D.formatMessage({ id: "playground.image.fitview" }),
				children: /* @__PURE__ */ o(c, {
					onClick: w,
					size: "middle",
					type: "text",
					disabled: p,
					"aria-label": D.formatMessage({ id: "playground.image.fitview" }),
					children: /* @__PURE__ */ o(m, { className: "font-size-14" })
				})
			})
		]
	});
}, v = (n) => {
	let r = e(), { disabled: i, isOriginal: u, invertMask: f, handleOnChangeMask: m, downloadMask: h, download: g } = n;
	return /* @__PURE__ */ s("div", {
		className: "tools",
		children: [u && /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(d, {
			title: /* @__PURE__ */ o("span", {
				style: { whiteSpace: "pre-wrap" },
				children: r.formatMessage({ id: "playground.image.negativeMask.tips" })
			}),
			children: /* @__PURE__ */ o(l, {
				onChange: m,
				className: "flex-center",
				checked: f,
				disabled: i,
				children: /* @__PURE__ */ o("span", {
					className: "font-size-12",
					children: r.formatMessage({ id: "playground.image.negativeMask" })
				})
			})
		}), /* @__PURE__ */ o(d, {
			title: r.formatMessage({ id: "playground.image.saveMask" }),
			children: /* @__PURE__ */ o(c, {
				onClick: h,
				size: "middle",
				type: "text",
				"aria-label": r.formatMessage({ id: "playground.image.saveMask" }),
				children: /* @__PURE__ */ o(t, {
					className: "font-size-14",
					type: "icon-save1"
				})
			})
		})] }), !u && /* @__PURE__ */ o(d, {
			title: r.formatMessage({ id: "playground.image.download" }),
			children: /* @__PURE__ */ o(c, {
				onClick: g,
				size: "middle",
				type: "text",
				"aria-label": r.formatMessage({ id: "playground.image.download" }),
				children: /* @__PURE__ */ o(p, { className: "font-size-14" })
			})
		})]
	});
};
//#endregion
export { v as ImageActionsBar, _ as ToolsBar };
