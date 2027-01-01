import e from "./index.es.js";
/* empty css                */
import { round as t } from "lodash";
import n, { useCallback as r } from "react";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
import { Progress as s, Spin as c } from "antd";
import { CloseCircleOutlined as l, LoadingOutlined as u } from "@ant-design/icons";
import d from "classnames";
import f from "rc-resize-observer";
//#region src/lib/components/auto-image/single-image.tsx
var p = (p) => {
	let { editable: m, onDelete: h, onClick: g, autoSize: _, uid: v, loading: y, width: b, height: x, progress: S, maxHeight: C, maxWidth: w, dataUrl: T = "", label: E, style: D, styles: O, autoBgColor: k, preview: A = !0, loadingSize: j = "default" } = p, M = n.useRef(null), [N, P] = n.useState({
		width: b,
		height: x
	}), F = n.useMemo(() => y ? {
		width: "100%",
		height: "100%"
	} : {}, [y, N]), I = r(() => {
		g?.(p);
	}, [g, p]), L = r((e) => {
		if (!_ || !e.width || !e.height) return;
		let { width: t, height: n } = e, { width: r, height: i } = p;
		if (!r || !i) return;
		let a = t / r, o = n / i, s = Math.min(a, o, 1), c = r * s, l = i * s;
		c === N.width && l === N.height || P({
			width: c,
			height: l
		});
	}, [
		_,
		p.width,
		p.height
	]), R = n.useCallback(async () => {}, []), z = (e, t) => {
		t.stopPropagation(), h(e);
	};
	return /* @__PURE__ */ a(f, {
		onResize: L,
		children: /* @__PURE__ */ o("div", {
			style: { ...D },
			className: d("single-image", {
				"auto-bg-color": k,
				"auto-size": _,
				loading: y
			}),
			children: [k && /* @__PURE__ */ a("div", {
				className: "mask",
				style: { background: `url(${T}) center center / cover no-repeat` }
			}), /* @__PURE__ */ o("span", {
				className: "thumb-img",
				style: { ...F },
				ref: M,
				children: [/* @__PURE__ */ o(i, { children: [E && /* @__PURE__ */ a("div", {
					className: "label",
					children: E
				}), y ? /* @__PURE__ */ a("span", {
					className: "progress-wrap",
					style: {
						width: "100%",
						height: "100%",
						display: "flex",
						border: "1px solid var(--ant-color-split)",
						borderRadius: "var(--border-radius-base)",
						justifyContent: "center",
						alignItems: "center",
						padding: "10px",
						overflow: "hidden"
					},
					children: /* @__PURE__ */ a(c, {
						size: "middle",
						indicator: /* @__PURE__ */ a(u, {
							style: { fontSize: 32 },
							spin: !0
						})
					})
				}) : /* @__PURE__ */ o("span", {
					onClick: I,
					className: "img",
					style: {
						maxHeight: `min(${C}, 100%)`,
						maxWidth: `min(${w}, 100%)`
					},
					children: [/* @__PURE__ */ a(e, {
						style: {
							objectFit: "cover",
							...O?.image
						},
						preview: A,
						autoSize: _,
						src: T,
						width: N.width || "100%",
						height: N.height || 100,
						onLoad: R
					}), S && S < 100 && /* @__PURE__ */ a("span", {
						className: "small-progress-wrap",
						children: /* @__PURE__ */ a(s, {
							percent: t(S, 0),
							type: "dashboard",
							size: "small",
							steps: {
								count: 25,
								gap: 3
							},
							format: () => /* @__PURE__ */ o("span", {
								className: "font-size-12",
								children: [t(S, 0), "%"]
							}),
							strokeColor: "var(--color-white-secondary)",
							railColor: "var(--ant-color-fill-secondary)"
						})
					})]
				})] }), m && /* @__PURE__ */ a("span", {
					className: "del",
					onClick: (e) => z(v, e),
					children: /* @__PURE__ */ a(l, {})
				})]
			})]
		}, v)
	});
};
//#endregion
export { p as default };
