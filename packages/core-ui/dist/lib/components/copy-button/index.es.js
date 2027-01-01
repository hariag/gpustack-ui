import e from "../../hooks/useIntl.es.js";
import t from "../auto-tooltip/index.es.js";
import { useEffect as n, useMemo as r, useRef as i, useState as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { Button as c, Tooltip as l, message as u } from "antd";
import { CheckCircleFilled as d, CopyOutlined as f } from "@ant-design/icons";
//#region src/lib/components/copy-button/index.tsx
var p = ({ children: p, btnText: m, tips: h, text: g, type: _ = "text", shape: v = "default", fontSize: y = "14px", style: b, btnStyle: x, placement: S, size: C = "small" }) => {
	let w = e(), [T, E] = a(!1), D = i(), O = () => {
		window.clearTimeout(D.current), D.current = window.setTimeout(() => {
			E(!1);
		}, 3e3);
	}, k = async (e) => {
		if (!navigator.clipboard?.writeText || typeof window.isSecureContext == "boolean" && !window.isSecureContext) return !1;
		try {
			return document.hasFocus() || window.focus(), await navigator.clipboard.writeText(e), !0;
		} catch {
			return !1;
		}
	}, A = (e) => {
		let t = document.createElement("textarea");
		t.value = e, t.setAttribute("readonly", ""), t.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:none;outline:none;box-shadow:none;background:transparent;opacity:0;pointer-events:none;", t.style.fontSize = "12pt";
		let n = document.getSelection(), r = n && n.rangeCount > 0 ? n.getRangeAt(0) : null, i = document.activeElement;
		document.body.appendChild(t);
		let a = !1;
		try {
			let r = document.createRange();
			r.selectNodeContents(t), n?.removeAllRanges(), n?.addRange(r), t.setSelectionRange(0, e.length), t.focus(), a = document.execCommand("copy");
		} catch {
			a = !1;
		} finally {
			document.body.removeChild(t);
			try {
				n && (n.removeAllRanges(), r && n.addRange(r)), i?.focus?.();
			} catch {}
		}
		return a;
	}, j = async () => {
		if (await k(g)) {
			E(!0);
			return;
		}
		if (A(g)) {
			E(!0);
			return;
		}
		u.error(w.formatMessage({ id: "common.copy.fail" }));
	}, M = r(() => T ? w.formatMessage({ id: "common.button.copied" }) : h ?? w.formatMessage({ id: "common.button.copy" }), [
		T,
		h,
		w
	]);
	return n(() => (O(), () => {
		window.clearTimeout(D.current);
	}), [T]), /* @__PURE__ */ s("div", {
		className: "flex-center gap-4",
		style: { minWidth: 16 },
		children: [p && /* @__PURE__ */ o(t, {
			minWidth: 20,
			ghost: !0,
			children: p
		}), /* @__PURE__ */ o(l, {
			title: M,
			placement: S,
			children: /* @__PURE__ */ o("span", { children: /* @__PURE__ */ o(c, {
				className: "copy-button",
				type: _,
				shape: v,
				size: C,
				onClick: j,
				style: { ...x },
				"aria-label": m || M,
				icon: T ? /* @__PURE__ */ o(d, { style: {
					color: "var(--ant-color-success)",
					fontSize: y
				} }) : /* @__PURE__ */ o(f, { style: {
					fontSize: y,
					...b
				} }),
				children: m
			}) })
		})]
	});
};
//#endregion
export { p as default };
