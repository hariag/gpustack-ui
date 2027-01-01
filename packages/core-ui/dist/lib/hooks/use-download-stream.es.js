import e from "./use-chunk-fetch.es.js";
import { useEffect as t, useRef as n } from "react";
import { message as r } from "antd";
//#region src/lib/hooks/use-download-stream.ts
function i() {
	let i = n(null), a = n(null), o = n(!1), s = n("log"), c = n(null), { setChunkFetch: l } = e(), u = (e) => {
		let t = new Blob([e], { type: "text/plain" }), n = URL.createObjectURL(t), r = document.createElement("a");
		r.href = n, r.download = s.current, document.body.appendChild(r), r.click(), document.body.removeChild(r), URL.revokeObjectURL(n);
	}, d = (e, t) => {
		let { isComplete: n, percent: r } = t || {};
		a.current?.postMessage({
			inputStr: e,
			reset: o.current,
			isComplete: n,
			percent: r,
			chunked: !1
		}), o.current = !1;
	}, f = (e) => {
		let t = e?.message || e, n = typeof t == "string" ? t : JSON.stringify(t);
		r.error(n), c.current?.({
			duration: 1,
			percent: 0,
			filename: s.current
		});
	};
	return t(() => (a.current?.terminate?.(), a.current = new Worker(new URL(
		/* @vite-ignore */
		"" + new URL("../../assets/parse-worker-BUKpMXQ6.js", import.meta.url).href,
		"" + import.meta.url
	), { type: "module" }), a.current.onmessage = (e) => {
		let { result: t, isComplete: n, percent: r } = e.data, a = i.current?.current?.signal?.aborted;
		!n && !a ? c.current?.({
			percent: r,
			duration: null,
			filename: s.current,
			chunkRequestRef: i.current
		}) : n && !a && (c.current?.({
			duration: 1,
			percent: 100,
			filename: s.current
		}), u(t));
	}, () => {
		a.current && a.current.terminate();
	}), []), { downloadStream: async (e) => {
		try {
			o.current = !0, s.current = e.filename || "log", c.current = e.downloadNotification;
			let { params: t, url: n } = e;
			i.current?.current?.abort?.(), i.current = l({
				url: n,
				params: t,
				watch: !1,
				contentType: "text",
				errorHandler: f,
				handler: d
			}), c.current?.({
				filename: s.current,
				duration: null,
				chunkRequestRef: i.current
			});
		} catch {
			c.current?.({
				duration: 1,
				percent: 0,
				filename: s.current
			});
		}
	} };
}
//#endregion
export { i as default };
