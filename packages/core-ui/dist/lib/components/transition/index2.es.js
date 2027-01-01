/* empty css         */
import { forwardRef as e, useEffect as t, useImperativeHandle as n, useRef as r, useState as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
import s from "classnames";
//#region src/lib/components/transition/index.tsx
var c = e((e, c) => {
	let { minHeight: l = 50, header: u, variant: d = "bordered", children: f, setCollapsed: p } = e, [m, h] = i(!0), g = r(null);
	t(() => {
		g?.current && (g.current.style.minHeight = m ? `${g.current.scrollHeight || 0}px` : "0px");
	}, [m]);
	let _ = () => {
		h(!m), p?.(!m);
	}, v = () => {
		g?.current && (g.current.style.minHeight = `${g.current.scrollHeight || 0}px`);
	};
	return n(c, () => ({ setHeightByContent: v })), /* @__PURE__ */ o("div", {
		className: s("transition-wrapper", {
			bordered: d === "bordered",
			filled: d === "filled"
		}),
		children: [/* @__PURE__ */ a("div", {
			onClick: _,
			className: "header",
			style: { height: l },
			children: u
		}), /* @__PURE__ */ a("div", {
			className: "transition-content-wrapper",
			style: {
				height: m ? "auto" : 0,
				padding: m ? "8px" : "0 8px"
			},
			ref: g,
			children: /* @__PURE__ */ a("div", {
				className: "transition-content",
				children: f
			})
		})]
	});
});
//#endregion
export { c as default };
