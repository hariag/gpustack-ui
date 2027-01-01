//#region src/lib/components/logs-viewer/ansi.ts
var e = {
	30: "#5c6370",
	31: "#e06c75",
	32: "#98c379",
	33: "#e5c07b",
	34: "#61afef",
	35: "#c678dd",
	36: "#56b6c2",
	37: "#abb2bf",
	90: "#6b7280",
	91: "#ff7b72",
	92: "#7ee787",
	93: "#e3b341",
	94: "#79c0ff",
	95: "#d2a8ff",
	96: "#56d4dd",
	97: "#ffffff"
}, t = new RegExp([
	"\\x1b\\[([\\d;]*)m",
	"\\x1b\\[[\\x30-\\x3f]*[\\x20-\\x2f]*[\\x40-\\x7e]",
	"\\x1b\\][^\\x07\\x1b]*(?:\\x07|\\x1b\\\\)",
	"\\x1b[@-_]"
].join("|"), "g");
function n(t, n) {
	let r = t.length === 0 ? [0] : t.split(";").map((e) => Number(e) || 0);
	for (let t = 0; t < r.length; t++) {
		let i = r[t];
		if (i === 38 || i === 48) {
			let e = r[t + 1];
			e === 5 ? t += 2 : e === 2 && (t += 4);
			continue;
		}
		i === 0 ? (n.bold = void 0, n.color = void 0) : i === 1 ? n.bold = !0 : i === 22 ? n.bold = void 0 : i === 39 ? n.color = void 0 : e[i] && (n.color = e[i]);
	}
	return n;
}
function r(e, r = {}) {
	let i = e.includes("\x1B");
	if (!i && !r.color && !r.bold) return null;
	let a = [], o = 0;
	t.lastIndex = 0;
	let s = (e) => {
		if (!e) return;
		let t = a[a.length - 1];
		if (t && t.color === r.color && t.bold === r.bold) {
			t.text += e;
			return;
		}
		let n = { text: e };
		r.color && (n.color = r.color), r.bold && (n.bold = !0), a.push(n);
	}, c;
	for (; i && (c = t.exec(e)) !== null;) s(e.slice(o, c.index)), c[1] !== void 0 && (r = n(c[1], r)), o = t.lastIndex;
	return s(e.slice(o)), a.length > 0 ? a : [{ text: "" }];
}
//#endregion
export { r as ansiToSpans };
