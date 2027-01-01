//#region src/lib/components/image-editor/extract-image-colors.ts
function e(e, t) {
	let n = document.createElement("canvas");
	return n.width = e, n.height = t, {
		canvas: n,
		ctx: n.getContext("2d")
	};
}
function t(e, t, n, r) {
	let i = (n * r + t) * 4;
	return e[i] === 255 && e[i + 1] === 255 && e[i + 2] === 255;
}
function n(e, n, r, i, a, o, s) {
	let c = [[i, a]], l = [
		[1, 0],
		[-1, 0],
		[0, 1],
		[0, -1],
		[1, 1],
		[-1, -1],
		[1, -1],
		[-1, 1]
	];
	for (; c.length;) {
		let [i, a] = c.pop();
		i < 0 || a < 0 || i >= n || a >= r || o[a][i] || !t(e, i, a, n) || (o[a][i] = !0, s.push({
			x: i,
			y: a
		}), l.forEach(([e, t]) => c.push([i + e, a + t])));
	}
}
function r(e) {
	let { data: r, width: i, height: a } = e, o = Array.from({ length: a }, () => Array(i).fill(!1)), s = [];
	for (let e = 0; e < a; e++) for (let c = 0; c < i; c++) if (t(r, c, e, i) && !o[e][c]) {
		let t = [];
		n(r, i, a, c, e, o, t), s.push(t);
	}
	return s;
}
function i(e) {
	return new Promise((t, n) => {
		let r = new Image();
		r.src = e, r.onload = () => t(r), r.onerror = () => n(/* @__PURE__ */ Error("Image loading failed"));
	});
}
async function a(t) {
	let n = await i(t), { canvas: a, ctx: o } = e(n.width, n.height);
	o.drawImage(n, 0, 0);
	let s = r(o.getImageData(0, 0, n.width, n.height));
	return URL.revokeObjectURL(n.src), s;
}
//#endregion
export { a as processImage };
