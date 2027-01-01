import { convertFileSize as e } from "./index.es.js";
import { message as t } from "antd";
//#region src/lib/utils/load-audio-file.ts
var n = (e) => new Promise((t, n) => {
	let r = new FileReader();
	r.readAsDataURL(e), r.onload = () => t(r.result), r.onerror = (e) => n(e);
}), r = async (n, r) => new Promise((i, a) => {
	let o = new Blob([n], { type: r }), s = e(o.size), c = document.createElement("audio"), l = URL.createObjectURL(o);
	c.src = l, c.addEventListener("loadedmetadata", () => {
		let e = c.duration;
		i({
			data: o,
			size: s,
			type: r,
			duration: Math.ceil(e),
			url: l
		});
	}), c.addEventListener("ended", () => {
		URL.revokeObjectURL(c.src);
	}), c.addEventListener("error", () => {
		URL.revokeObjectURL(l), t.error("Failed to load audio metadata invalid file"), a(/* @__PURE__ */ Error("Failed to load audio metadata invalid file"));
	});
}), i = async (e) => new Promise((t, n) => {
	let i = new FileReader();
	i.onload = async function(i) {
		try {
			let n = i.target.result;
			t({
				...await r(n, e.type) || {},
				name: e.name
			});
		} catch (e) {
			n(e);
		}
	}, i.onerror = (e) => n(e), i.readAsArrayBuffer(e);
});
//#endregion
export { n as convertFileToBase64, r as loadAudioData, i as readAudioFile };
