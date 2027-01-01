import { ChunkRequestError as e } from "./chunk-request-error.es.js";
import t from "./useCoreUIContext.es.js";
import { convertFileSize as n } from "../utils/index.es.js";
import { throttle as r } from "lodash";
import { useEffect as i, useLayoutEffect as a, useRef as o } from "react";
import { useMemoizedFn as s } from "ahooks";
import c from "query-string";
//#region src/lib/hooks/use-chunk-fetch.ts
async function l(e) {
	try {
		return (e.headers.get("content-type") || "").includes("application/json") ? await e.json() : { message: await e.text() || "Unknown error" };
	} catch {
		return { message: "Failed to parse error response" };
	}
}
function u(e, t) {
	if (!e) return t;
	if (typeof e == "string") return e;
	let n = e.message || e.error || e.detail || e.reason || e.statusText;
	if (n) return String(n);
	try {
		return JSON.stringify(e);
	} catch {
		return t;
	}
}
function d(e) {
	return e.endsWith("\n") ? e : `${e}\n`;
}
var f = class {
	buffer = [];
	contentLength = null;
	progress = 0;
	percent = 0;
	speedHistory = [];
	maxHistory = 5;
	lastTime = performance.now();
	lastBytes = 0;
	totalBytes = 0;
	avgSpeed = 0;
	callback;
	constructor(e) {
		this.callback = e.callback, this.contentLength = e.contentLength ? parseInt(e.contentLength, 10) : null;
	}
	updateProgress(e) {
		this.contentLength && (this.progress += new TextEncoder().encode(e).length, this.percent = Math.floor(this.progress / this.contentLength * 100));
	}
	logSpeed(e) {
		this.speedHistory.push(e), this.speedHistory.length > this.maxHistory && this.speedHistory.shift(), this.avgSpeed = this.speedHistory.reduce((e, t) => e + t, 0) / this.speedHistory.length, console.log(`瞬时均值: ${n(this.avgSpeed)}/s`);
	}
	updateSpeed(e) {
		let t = performance.now(), n = (t - this.lastTime) / 1e3;
		if (n > .3) {
			let r = (this.totalBytes + e - this.lastBytes) / n;
			this.logSpeed(r), this.lastTime = t, this.lastBytes = this.totalBytes + e;
		}
	}
	add(e) {
		this.buffer.push(e), this.updateProgress(e);
	}
	async flush(e) {
		if (this.buffer.length > 0) for (; this.buffer.length > 0;) {
			let t = this.buffer.shift(), n = this.buffer.length === 0 && e;
			await new Promise((e) => {
				this.callback(t, {
					isComplete: n || this.percent === 100,
					percent: this.percent,
					progress: this.progress,
					contentLength: this.contentLength
				}), e();
			});
		}
	}
	getBuffer() {
		return this.buffer;
	}
}, p = () => {
	let { config: n } = t(), { apiBaseUrl: p } = n, m = o(null), h = o({}), g = o(null), _ = async (e, t, n, i = 100) => {
		let a = e?.body?.getReader(), o = new TextDecoder("utf-8"), s = new f({
			contentLength: e.headers.get("content-length"),
			callback: (e, r) => {
				n.aborted || t(e, r);
			}
		}), c = r(async () => {
			await s.flush();
		}, i);
		g.current = c;
		try {
			for (;;) {
				let { done: e, value: t } = await a.read();
				if (n.aborted) return;
				try {
					let e = o.decode(t, { stream: !0 });
					s.add(e), c();
				} catch {}
				if (e) {
					await s.flush(!0), c.cancel(), a.releaseLock();
					break;
				}
			}
		} finally {
			c.cancel(), g.current === c && (g.current = null);
			try {
				a.releaseLock();
			} catch {}
		}
	}, v = async ({ url: t, handler: n, errorHandler: r, onRequestError: i, onStreamEnd: a, watch: o, watchable: s = !0, params: f = {} }) => {
		m.current?.abort?.(), g.current?.cancel?.(), g.current = null;
		let h = new AbortController();
		m.current = h;
		let { signal: v } = h;
		try {
			let a = await fetch(`${p}${t}?${c.stringify({
				...f,
				...s ? { watch: o ?? !0 } : {}
			})}`, {
				method: "GET",
				body: null,
				headers: { "Content-Type": "application/octet-stream" },
				signal: v
			});
			if (v.aborted) return;
			if (!a.ok) {
				if (i) throw await e.fromResponse(a);
				let t = await l(a);
				if (v.aborted) return;
				r ? r(t) : n(d(u(t, `Request failed: ${a.status} ${a.statusText}`)));
				return;
			}
			a.body && await _(a, n, v);
		} catch (t) {
			if (v.aborted || !i && t?.name === "AbortError") return;
			i ? i(e.from(t)) : r ? r(t) : n(d(u(t, "Network request failed")));
			return;
		}
		v.aborted || a?.();
	}, y = s((e) => (h.current = { ...e }, v(h.current), m));
	return i(() => {
		let e = () => {
			m.current?.abort?.(), g.current?.cancel?.();
		};
		return window.addEventListener("beforeunload", e), () => {
			m.current?.abort?.(), g.current?.cancel?.(), window.removeEventListener("beforeunload", e);
		};
	}, []), a(() => () => {
		m.current?.abort?.(), g.current?.cancel?.();
	}, []), { setChunkFetch: y };
};
//#endregion
export { p as default };
