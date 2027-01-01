import e from "../icon-font/index.es.js";
import t from "../column-wrapper/index.es.js";
import n from "./styles.module.es.js";
import r from "react";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
import { Button as s, Tag as c } from "antd";
import { useMemoizedFn as l } from "ahooks";
import u from "classnames";
import { createPortal as d } from "react-dom";
//#region src/lib/components/sub-drawer/index.tsx
var f = !0, p = ({ title: p, open: m, onCancel: h, onSubmit: g, children: _, subTitle: v, footer: y, width: b = 600, className: x, style: S, maskClosable: C = !1, floating: w = f, styles: T, getContainer: E }) => {
	let [D, O] = r.useState(null), [k, A] = r.useState(!1), [j, M] = r.useState(!1), N = l(() => {
		let e = document.querySelectorAll(".ant-layout-content");
		return e[e.length - 1] ?? null;
	});
	r.useEffect(() => {
		if (m) {
			O(E?.() ?? N()), A(!0);
			return;
		}
		M(!1);
	}, [
		E,
		N,
		m
	]), r.useEffect(() => {
		if (!k || !D) return;
		let e = requestAnimationFrame(() => M(!0));
		return () => cancelAnimationFrame(e);
	}, [k, D]);
	let P = (e) => {
		e.target !== e.currentTarget || e.propertyName !== "transform" || !m && !j && (A(!1), O(null));
	};
	return !k || !D ? null : d(/* @__PURE__ */ o(i, { children: [/* @__PURE__ */ a("div", {
		className: u(n.mask, j && n.maskOpen),
		style: T?.mask,
		onClick: C ? h : void 0
	}), /* @__PURE__ */ o("div", {
		className: u(n.overlay, w && n.overlayFloating, j && n.overlayOpen, x),
		style: {
			width: b,
			...S,
			...T?.overlay
		},
		role: "dialog",
		"aria-modal": "true",
		onTransitionEnd: P,
		children: [/* @__PURE__ */ o("div", {
			className: n.header,
			style: T?.header,
			children: [/* @__PURE__ */ a(s, {
				type: "text",
				size: "small",
				style: {
					fontWeight: 600,
					fontSize: 16
				},
				icon: /* @__PURE__ */ a(e, {
					type: "icon-down2",
					rotate: 90
				}),
				onClick: h
			}), /* @__PURE__ */ o("div", {
				className: n.title,
				style: T?.title,
				children: [p, v && /* @__PURE__ */ a(c, {
					variant: "outlined",
					className: n.subTitle,
					style: T?.subTitle,
					children: v
				})]
			})]
		}), /* @__PURE__ */ a(t, {
			styles: { container: {
				paddingBlock: 16,
				...T?.container
			} },
			footer: y,
			children: _
		})]
	})] }), D);
};
//#endregion
export { p as default };
