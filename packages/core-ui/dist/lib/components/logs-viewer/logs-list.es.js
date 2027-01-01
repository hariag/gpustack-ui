import e from "../../hooks/use-overlay-scroller.es.js";
/* empty css                    */
import t, { throttle as n } from "lodash";
import r, { forwardRef as i, useCallback as a, useEffect as o, useImperativeHandle as s, useRef as c, useState as l } from "react";
import { jsx as u } from "react/jsx-runtime";
import d from "classnames";
//#region src/lib/components/logs-viewer/logs-list.tsx
var f = r.memo(function({ content: e, spans: t }) {
	return t ? t.map((e, t) => /* @__PURE__ */ u("span", {
		style: {
			color: e.color,
			fontWeight: e.bold ? 700 : void 0
		},
		children: e.text
	}, t)) : e;
}), p = i((r, i) => {
	let { dataList: p, height: m, showNum: h, onScroll: g, diffHeight: _ = 96 } = r, { initialize: v, updateScrollerPosition: y, updateScrollerPositionToTop: b, generateInstance: x, scrollEventElement: S, instance: C, initialized: w } = e({ options: { scrollbars: { theme: "os-theme-light" } } }), [T, E] = l(window.innerHeight - _), D = c({}), O = c(!1), k = a(() => {
		y(0);
	}, [y]), A = t.debounce(() => {
		O.current = !1;
	}, 3e4), j = a(() => {
		O.current = !0, b(), A();
	}, [b]);
	s(i, () => ({
		scrollToBottom: k,
		scrollToTop: j,
		scroller: D.current
	}));
	let M = (e) => {
		let t = S?.current?.scrollTop, n = S?.current?.scrollHeight, r = S?.current?.clientHeight;
		O.current = t + r <= n;
		let i = t + r + 150 >= n;
		t <= 10 ? g?.({
			isTop: !0,
			isBottom: !1
		}) : i ? (g?.({
			isTop: !1,
			isBottom: !0
		}), O.current = !1) : g?.({
			isTop: !1,
			isBottom: !1
		});
	}, N = t.debounce(() => {
		x(), y(0);
	}, 200);
	return o(() => {
		let e = n(() => {
			E(window.innerHeight - _);
		}, 100);
		return window.addEventListener("resize", e), () => {
			window.removeEventListener("resize", e);
		};
	}, [_]), o(() => {
		D.current && v(D.current);
	}, [v]), o(() => {
		p.length && !O.current && C ? y(0) : p.length && !O.current && D.current && (w || v(D.current), C ? y(0) : N());
	}, [
		p,
		O.current,
		C,
		D.current
	]), /* @__PURE__ */ u("div", {
		className: "logs-wrap",
		style: { height: T },
		ref: D,
		onWheel: M,
		children: /* @__PURE__ */ u("div", {
			className: d("content"),
			children: t.map(p, (e) => /* @__PURE__ */ u("div", {
				className: d("text"),
				"data-uid": e.uid,
				children: /* @__PURE__ */ u(f, {
					content: e.content,
					spans: e.spans
				})
			}, e.uid))
		})
	});
}), m = r.memo(p);
//#endregion
export { m as default };
