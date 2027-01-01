import e from "lodash";
import { useCallback as t, useMemo as n, useRef as r } from "react";
//#region src/lib/components/image-editor/hooks/use-drawing.ts
var i = "rgba(0, 0, 255, 0.3)";
function a(a) {
	let { isDisabled: o, invertMask: s, maskUpload: c, lineWidth: l, translatePos: u, onSave: d } = a, f = r(!1), p = r(null), m = r(null), h = r(null), g = r([]), _ = r([]), v = r(!1), y = r(null), b = r(1), x = r(1), S = r({
		x: 0,
		y: 0
	}), C = r([]), w = r(!1), T = n(() => o || s || !!c?.length, [
		o,
		s,
		c
	]), E = (e) => {
		_.current = e;
	}, D = (e) => {
		C.current = e;
	}, O = () => {
		f.current = !0;
	}, k = () => {
		f.current = !1;
	}, A = t((e) => {
		for (let t = 0; t < e.length; t += 4) e[t + 3] > 0 && (e[t] = 255, e[t + 1] = 255, e[t + 2] = 255, e[t + 3] = 255);
	}, []), j = t(() => p.current.toDataURL("image/png"), []), M = t(() => {
		if (_.current.length === 0 && C.current.length === 0) return null;
		let e = m.current, t = document.createElement("canvas");
		t.width = e.width, t.height = e.height;
		let n = t.getContext("2d"), r = e.getContext("2d").getImageData(0, 0, e.width, e.height), i = r.data;
		return A(i), n.putImageData(r, 0, 0), n.globalCompositeOperation = "destination-over", n.fillStyle = "black", n.fillRect(0, 0, t.width, t.height), t.toDataURL("image/png");
	}, []), N = () => {
		d({
			mask: M(),
			img: j()
		});
	}, P = t(() => {
		h.current ||= document.createElement("canvas");
	}, []), F = t(() => {
		P();
		let e = p.current?.getContext("2d"), t = m.current?.getContext("2d"), n = h.current?.getContext("2d");
		if (!e || !t) return;
		e.resetTransform(), t.resetTransform(), n.resetTransform();
		let { current: r } = b, { x: i, y: a } = u.current;
		e.setTransform(r, 0, 0, r, i, a), t.setTransform(r, 0, 0, r, i, a), n.setTransform(r, 0, 0, r, i, a);
	}, []), I = (e, t) => {
		let { current: n } = b;
		console.log("lineWidth:----------", l, b.current);
		let { x: r, y: i } = u.current;
		return {
			x: (e - r) / n,
			y: (t - i) / n
		};
	}, L = (e = 1) => (console.log("lineWidth:", l, b.current), (e || l) / b.current), R = t((e, t, n) => {
		let { lineWidth: r, color: i, compositeOperation: a } = n;
		e.lineWidth = L(r), e.lineCap = "round", e.lineJoin = "round", e.globalCompositeOperation = a;
		let { x: o, y: s } = I(t.x, t.y);
		e.lineTo(o, s), a === "source-over" && (e.strokeStyle = i), e.stroke();
	}, [L]), z = t((e, t, n) => {
		let { color: r, compositeOperation: i } = n;
		e.lineCap = "round", e.lineJoin = "round", e.globalCompositeOperation = i, e.save(), e.beginPath(), t.forEach((t, n) => {
			let { x: r, y: i } = I(t.x, t.y);
			e.lineWidth = L(t.lineWidth), n === 0 ? e.moveTo(r, i) : e.lineTo(r, i);
		}), i === "source-over" && (e.strokeStyle = r), e.stroke(), e.restore();
	}, [L, I]), B = (e) => {
		if (T || (console.log("Drawing:", v.current, g.current, _.current), !v.current || !f.current)) return;
		let { offsetX: t, offsetY: n } = e.nativeEvent, r = t, a = n;
		console.log("currentStroke:", g.current), g.current.push({
			x: r,
			y: a,
			lineWidth: l
		});
		let o = m.current.getContext("2d");
		o.save(), R(o, {
			x: r,
			y: a,
			lineWidth: l
		}, {
			lineWidth: l,
			color: i,
			compositeOperation: "destination-out"
		}), R(o, {
			x: r,
			y: a,
			lineWidth: l
		}, {
			lineWidth: l,
			color: i,
			compositeOperation: "source-over"
		}), o.restore();
	}, V = (e) => {
		if (T) return;
		v.current = !0, g.current = [];
		let { offsetX: t, offsetY: n } = e.nativeEvent, r = t, i = n;
		g.current.push({
			x: r,
			y: i,
			lineWidth: l
		});
		let a = m.current.getContext("2d");
		F();
		let { x: o, y: s } = I(r, i);
		a.beginPath(), a.moveTo(o, s), B(e);
	}, H = (t) => {
		T || v.current && (console.log("End Drawing:", t), v.current = !1, _.current.push(e.cloneDeep(g.current)), g.current = [], N());
	}, U = (e) => {
		T || (m.current.style.cursor = "none", y.current.style.display = "block", y.current.style.top = `${e.clientY - l / 2 * b.current}px`, y.current.style.left = `${e.clientX - l / 2 * b.current}px`);
	}, W = () => {
		T || (v.current = !1, m.current.style.cursor = "default", y.current.style.display = "none");
	}, G = (e) => {
		if (console.log("mouse enter:", f.current), T) {
			m.current.style.cursor = "default";
			return;
		}
		m.current.style.cursor = "none", y.current.style.display = "block", y.current.style.top = `${e.clientY - l / 2 * b.current}px`, y.current.style.left = `${e.clientX - l / 2 * b.current}px`;
	}, K = t(() => {
		let e = m.current.getContext("2d"), t = h.current?.getContext("2d");
		t.resetTransform(), e.resetTransform(), e.clearRect(0, 0, m.current.width, m.current.height), t.clearRect(0, 0, m.current.width, m.current.height);
	}, []), q = t(() => {
		let e = p.current, t = p.current.getContext("2d"), n = h.current?.getContext("2d");
		t.resetTransform(), t.clearRect(0, 0, e.width, e.height), n.resetTransform(), n.clearRect(0, 0, e.width, e.height);
	}, []), J = t(() => {
		let e = p.current, t = m.current, n = h.current, r = e.getContext("2d"), i = t.getContext("2d"), a = h.current?.getContext("2d");
		b.current = 1, x.current = 1, u.current = {
			x: 0,
			y: 0
		}, S.current = {
			x: 0,
			y: 0
		}, e.style.transform = "scale(1)", t.style.transform = "scale(1)", n.style.transform = "scale(1)", y.current.style.width = `${l}px`, y.current.style.height = `${l}px`, r.resetTransform(), i.resetTransform(), a.resetTransform();
	}, []);
	return {
		canvasRef: p,
		overlayCanvasRef: m,
		offscreenCanvasRef: h,
		cursorRef: y,
		strokesRef: _,
		currentStroke: g,
		isDrawing: v,
		mouseDownState: f,
		handleMouseDown: O,
		handleMouseUp: k,
		autoScale: b,
		baseScale: x,
		maskStorkeRef: C,
		isLoadingMaskRef: w,
		creatOffscreenCanvas: P,
		setMaskStrokes: D,
		fitView: () => {
			J(), b.current = x.current, u.current = {
				x: 0,
				y: 0
			}, F(), m.current.style.transform = `scale(${b.current})`, p.current.style.transform = `scale(${b.current})`, h.current.style.transform = `scale(${b.current})`;
		},
		setStrokes: E,
		resetCanvas: J,
		draw: B,
		getTransformLineWidth: L,
		getTransformedPoint: I,
		drawStroke: z,
		startDrawing: V,
		endDrawing: H,
		handleMouseMove: U,
		handleMouseLeave: W,
		handleMouseEnter: G,
		saveImage: N,
		generateMask: M,
		generateImage: j,
		setTransform: F,
		clearOverlayCanvas: K,
		clearCanvas: q
	};
}
//#endregion
export { a as default };
