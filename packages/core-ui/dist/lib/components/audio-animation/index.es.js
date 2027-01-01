import e from "../logs-viewer/use-size.es.js";
import t from "./style.module.es.js";
import n, { useEffect as r, useState as i } from "react";
import { jsx as a } from "react/jsx-runtime";
//#region src/lib/components/audio-animation/index.tsx
var o = (o) => {
	let { scaleFactor: s = 1.2, maxBarCount: c = 128, amplitude: l = 40, maxWidth: u, fixedHeight: d = !0, analyserData: f, width: p, height: m } = o, h = n.useRef(null), g = n.useRef(0), _ = n.useRef(!1), v = n.useRef(0), y = n.useRef(1), b = n.useRef(null), [x, S] = i(p), [C, w] = i(m), T = n.useRef(null), E = e(b), D = (e, t, n, r, i) => r + (Math.sin(t / 200 + e) * .5 + .5) * (i - r) * (n / c), O = () => {
		if (!h.current || !f.data?.length) return;
		let e = h.current, t = e.getContext("2d");
		if (!t) return;
		let n = e.width = x * 2, r = e.height = C * 2;
		_.current ||= (t.scale(2, 2), !0);
		let i = Math.floor(r / 2), a = l, o = 0, u = t.createLinearGradient(0, 0, 0, r);
		u.addColorStop(0, "#007BFF"), u.addColorStop(1, "#0069DA"), t.fillStyle = u;
		let d = (e) => {
			if (e - o < 16) {
				g.current = requestAnimationFrame(d);
				return;
			}
			o = e, f.analyser?.current?.getByteFrequencyData(f.data), t.clearRect(0, 0, n, r);
			let l = Math.min(c, f.data.length), u = l * 10 - 6, p = n / 2 - u / 2 + v.current;
			v.current += y.current, Math.abs(v.current) > 20 && (y.current *= -1);
			for (let n = 0; n < l; n++) {
				let r = Math.floor((f?.data?.[n] ?? 0) / 2) * s, o = D(n, e, r, 10, a), c = r + Math.round(o), l = Math.round(i - c / 2), u = Math.round(i + c / 2);
				t.beginPath(), t.moveTo(p, u), t.lineTo(p, l + 2), t.arcTo(p + 4, l + 2, p + 4, u, 2), t.lineTo(p + 4, u), t.closePath(), t.fill(), p += 10;
			}
			g.current = requestAnimationFrame(d);
		};
		d(performance.now());
	};
	return n.useEffect(() => {
		E && (S(u ? Math.min(E.width, u) : E?.width || 0), d || w(E?.height || 0));
	}, [E, u]), r(() => {
		if (!h.current) return;
		let e = () => {
			if (h.current) {
				let e = h.current.getContext("2d");
				e && e.clearRect(0, 0, x * 2, C * 2);
			}
		};
		if (!f.data?.length || !f.analyser?.current) {
			e(), cancelAnimationFrame(g.current), g.current = 0;
			return;
		}
		return O(), () => {
			cancelAnimationFrame(g.current), e();
		};
	}, [
		f,
		x,
		C
	]), /* @__PURE__ */ a("div", {
		className: t["scroller-wrapper"],
		ref: b,
		style: {
			width: "100%",
			height: "100%"
		},
		children: /* @__PURE__ */ a("div", {
			ref: T,
			className: t["canvas-wrap"],
			style: {
				width: "100%",
				height: "100%"
			},
			children: /* @__PURE__ */ a("canvas", {
				ref: h,
				style: { display: "block" },
				className: t.canvas
			})
		})
	});
};
//#endregion
export { o as default };
