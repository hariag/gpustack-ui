import e from "../../hooks/use-overlay-scroller.es.js";
import t from "./index.module.es.js";
import n from "react";
import { jsx as r } from "react/jsx-runtime";
import { Tooltip as i } from "antd";
import a from "classnames";
//#region src/lib/components/overlay-scroller/index.tsx
var o = ({ children: i, maxHeight: o, scrollbars: s, oppositeTheme: c, style: l, styles: u, onScroll: d }) => {
	let f = n.useRef(null), { initialize: p } = e({ options: {
		scrollbars: s,
		oppositeTheme: c
	} });
	return n.useEffect(() => {
		f.current && p(f.current);
	}, []), /* @__PURE__ */ r("div", {
		ref: f,
		"data-overlayscrollbars-initialize": !0,
		className: a(t.wrapper, "overlay-scroller-wrapper"),
		hidden: !1,
		onWheel: d,
		style: {
			maxHeight: o || 200,
			...l,
			...u?.wrapper
		},
		children: i
	});
}, s = ({ children: e, maxHeight: t, title: n, toolTipProps: a, scrollbars: s, oppositeTheme: c }) => {
	let { styles: l, ...u } = a || {}, d = typeof l == "function" ? void 0 : l;
	return /* @__PURE__ */ r(i, {
		styles: {
			...d,
			container: {
				paddingInline: 0,
				...d?.container
			}
		},
		title: n && /* @__PURE__ */ r(o, {
			scrollbars: {
				...s,
				theme: "os-theme-light"
			},
			maxHeight: t,
			oppositeTheme: c,
			children: n
		}),
		...u,
		children: e
	});
};
//#endregion
export { s as TooltipOverlayScroller, o as default };
