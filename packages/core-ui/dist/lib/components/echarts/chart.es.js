import e from "./index.es.js";
import t, { throttle as n } from "lodash";
import { forwardRef as r, useEffect as i, useImperativeHandle as a, useRef as o } from "react";
import { jsx as s } from "react/jsx-runtime";
//#region src/lib/components/echarts/chart.tsx
var c = r(({ options: r, width: c, height: l, chartHeight: u }, d) => {
	let f = o(null), p = o(), m = o(), h = o(!1);
	a(d, () => ({ get chart() {
		return p.current;
	} }));
	let g = () => {
		f.current && (p.current?.clear(), p.current = e.init(f.current));
	}, _ = () => {
		let e = f.current;
		!e || !p.current || !e.clientWidth || !e.clientHeight || p.current.resize({
			width: e.clientWidth,
			height: e.clientHeight
		});
	}, v = (e) => {
		p.current && (p.current.setOption(e, {
			notMerge: !0,
			lazyUpdate: !1
		}), _());
	};
	return i(() => {
		let e = () => {
			if (!p.current || h.current) return;
			let e = p.current, n = e.getOption()?.yAxis;
			if (!n || !Array.isArray(n) || n.length < 2) return;
			let r = e.getModel(), i = [r.getComponent("yAxis", 0), r.getComponent("yAxis", 1)];
			if (!i[0] || !i[1]) return;
			let a = i.map((e) => e.axis), o = a.map((e) => e.scale.getInterval()), s = a.map((e) => e.scale.getTicks()).map((e) => e.length), c = Math.max(s[0], s[1]), l = o[0] * (c - 1), u = o[1] * (c - 1);
			if (s[0] === s[1]) return;
			let d = [{}, {}];
			s[0] < c && (d[0].max = t.round(l, 2), d[0].interval = o[0], d[0].splitNumber = c), s[1] < c && (d[1].max = t.round(u, 2), d[1].interval = o[1], d[1].splitNumber = c), h.current = !0, e.setOption({ yAxis: d });
		};
		return f.current && (g(), p.current?.on("finished", e)), () => {
			p.current?.off("finished", e), p.current?.dispose();
		};
	}, []), i(() => {
		h.current = !1, v(r);
	}, [r]), i(() => {
		let e = n(_, 100);
		return f.current && (m.current = new ResizeObserver(e), m.current.observe(f.current)), () => {
			m.current?.disconnect(), m.current = void 0, e.cancel();
		};
	}, []), /* @__PURE__ */ s("div", {
		className: "chart-wrapper",
		style: {
			width: c,
			height: l
		},
		children: /* @__PURE__ */ s("div", {
			ref: f,
			style: {
				width: c,
				height: u || l
			}
		})
	});
});
//#endregion
export { c as default };
