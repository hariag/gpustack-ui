import e from "lodash";
import { useState as t } from "react";
//#region src/lib/components/image-editor/hooks/use-zoom.ts
function n(n) {
	let r = .2, i = .1, { overlayCanvasRef: a, canvasRef: o, offscreenCanvasRef: s, cursorRef: c, lineWidth: l, translatePos: u, autoScale: d, baseScale: f, isLoadingMaskRef: p } = n, [m, h] = t(1), g = (e) => {
		if (d.current <= r || d.current >= 8) return;
		let t = a.current.getBoundingClientRect(), n = e.clientX - t.left, i = e.clientY - t.top, c = n / t.width, l = i / t.height;
		a.current.style.transformOrigin = `${c * 100}% ${l * 100}%`, o.current.style.transformOrigin = `${c * 100}% ${l * 100}%`, s.current.style.transformOrigin = `${c * 100}% ${l * 100}%`;
	}, _ = (t, n, i) => {
		let a = e.round(d.current + t, 2);
		if (a < r || a > 8) return;
		let { current: o } = d, { x: s, y: c } = u.current, l = (n - s) / o, f = (i - c) / o;
		d.current = a, u.current = {
			x: n - l * a,
			y: i - f * a
		};
	}, v = () => {
		let e = `scale(${d.current})`;
		a.current.style.transform = e, o.current.style.transform = e, s.current.style.transform = e;
	}, y = (e) => {
		let t = e.deltaY > 0 ? -i : i, n = a.current.getBoundingClientRect(), r = e.clientX - n.left, o = e.clientY - n.top;
		v(), g(e), _(t, r, o);
	}, b = () => {
		c.current.style.width = `${l * d.current}px`, c.current.style.height = `${l * d.current}px`;
	}, x = (e) => {
		c.current.style.top = `${e.clientY - l / 2 * d.current}px`, c.current.style.left = `${e.clientX - l / 2 * d.current}px`;
	}, S = (e) => {
		p.current || (y(e), b(), x(e), h(d.current));
	};
	return e.throttle((e) => {
		S(e);
	}, 16), {
		handleOnWheel: S,
		setActiveScale: h,
		activeScale: m,
		autoScale: d,
		baseScale: f
	};
}
//#endregion
export { n as default };
