import { throttle as e } from "lodash";
import t from "query-string";
//#region src/lib/utils/fetch-chunk-data.ts
var n = (e) => {
	try {
		return JSON.parse(e);
	} catch {
		return;
	}
}, r = (e) => {
	let t = [], r = !1;
	for (let n of e.split("\n")) {
		let e = n.indexOf(":"), i = e < 0 ? n : n.slice(0, e), a = e < 0 ? "" : n.slice(e + 1).replace(/^ /, "");
		i === "event" ? r = a === "error" : (i === "data" || i === "error") && (t.push(a), i === "error" && (r = !0));
	}
	let i = t.join("\n").trim();
	if (!i || i === "[DONE]") return;
	let a = n(i);
	return a === void 0 ? r ? { error: i } : void 0 : r ? { error: a } : a;
}, i = async (e) => {
	try {
		return {
			error: !0,
			data: await e.json()
		};
	} catch {
		return {
			error: !0,
			message: e.statusText
		};
	}
}, a = async (e) => {
	let n = e.method || "POST", r = e.url;
	e.params && (r = `${r}?${t.stringify(e.params)}`);
	let a = await fetch(r, {
		method: n,
		body: n === "POST" ? JSON.stringify(e.data) : null,
		signal: e.signal,
		headers: {
			"Content-Type": "application/json",
			...e.headers || {}
		}
	});
	return a.ok ? {
		reader: a?.body?.getReader(),
		decoder: new TextDecoder("utf-8", { fatal: !0 })
	} : await i(a);
}, o = (e) => {
	let t = new FormData(), n = (e, n) => {
		n instanceof File ? t.append(e, n) : typeof n == "object" && n ? t.append(e, JSON.stringify(n)) : n != null && t.append(e, n);
	};
	for (let t in e) Object.prototype.hasOwnProperty.call(e, t) && n(t, e[t]);
	return t;
}, s = async (e) => {
	let { url: t } = e, n = new Headers(e.headers ?? void 0);
	n.delete("content-type");
	let r = await fetch(t, {
		method: "POST",
		body: o(e.data),
		signal: e.signal,
		headers: n
	});
	return r.ok ? {
		reader: r?.body?.getReader(),
		decoder: new TextDecoder("utf-8", { fatal: !0 })
	} : await i(r);
}, c = (e, t) => t?.aborted ? !0 : !e || typeof e != "object" ? !1 : e.name === "AbortError", l = async (t, i, a, o = 200, s) => {
	let l = [], u = !1, d, f = (e = !0) => {
		for (let n of l.splice(0)) {
			if (u) return;
			try {
				a(n);
			} catch (n) {
				u = !0, d = n, p.cancel(), e && t.cancel?.(n).catch(() => {});
				return;
			}
		}
	}, p = e(() => f(!0), o), m = (e) => {
		let t = r(e);
		t !== void 0 && l.push(t);
	}, h = "", g = !1, _;
	try {
		for (;;) {
			let { done: e, value: r } = await t.read();
			if (u) throw d;
			let a = i.decode(r, { stream: !e });
			if (_ === void 0) {
				let e = a.trimStart()[0];
				e && (_ = e === "{" || e === "[" || e === "\"");
			}
			if (_) {
				if (h += a, /[}\]"]\s*$/.test(a)) {
					let e = n(h);
					e !== void 0 && (l.push({ error: e }), h = "", _ = void 0);
				}
			} else if (a) {
				let e = Math.max(0, h.length - 1), t = g && a[0] === "\n" ? a.slice(1) : a;
				g = a.endsWith("\r"), h += t.replace(/\r\n?/g, "\n");
				let n = h.indexOf("\n\n", e);
				for (; n !== -1;) m(h.slice(0, n)), h = h.slice(n + 2), n = h.indexOf("\n\n");
			}
			if (e) {
				if (h) {
					let e = n(h);
					e === void 0 ? _ || m(h) : l.push({ error: e });
				}
				if (p.cancel(), f(!1), u) throw d;
				break;
			}
			if (l.length && (p(), u)) throw d;
		}
	} catch (e) {
		throw p.cancel(), u ? d : (c(e, s) || f(!1), e);
	} finally {
		p.cancel();
	}
}, u = async (e, t, n) => {
	if (!e) return;
	let r = e.split("\n");
	for (let e of r) {
		let r = e.trim();
		if (r.startsWith("data: ")) {
			let e = r.slice(6).trim();
			try {
				e !== "[DONE]" && t(JSON.parse(e), n);
			} catch (t) {
				console.error("Failed to parse JSON from line:", e, t);
			}
		} else if (r.startsWith("error:")) {
			let e = r.slice(7).trim();
			try {
				t({
					error: JSON.parse(e),
					done: n
				});
			} catch (t) {
				console.error("Failed to parse error JSON from line:", e, t);
			}
		}
	}
}, d = async (t, n, r, i = 200) => {
	let a = "";
	class o {
		buffer = [];
		failed = !1;
		isFlushing = !1;
		callback;
		constructor(e) {
			this.callback = e;
		}
		add(e) {
			this.buffer.push(e);
		}
		async flush(e) {
			if (this.buffer.length === 0 && e) {
				this.callback({}, e);
				return;
			}
			if (!(this.buffer.length === 0 || this.isFlushing)) {
				for (this.failed = !1, this.isFlushing = !0; this.buffer.length > 0;) {
					let t = this.buffer.shift();
					try {
						u(t, this.callback, e);
					} catch (e) {
						console.error("Error processing buffer:", e), this.failed = !0, this.buffer.unshift(t);
						break;
					}
				}
				e && this.callback({}, e), this.isFlushing = !1;
			}
		}
		getBuffer() {
			return this.buffer;
		}
	}
	let s = new o(r), c = e(async () => {
		s.flush();
	}, i);
	for (;;) {
		let { done: e, value: r } = await t?.read?.() || {
			done: !0,
			value: null
		};
		if (console.log("done:", e, "value:", r), e) {
			a && s.add(a), s.flush(e);
			break;
		}
		try {
			a += n.decode(r, { stream: !0 });
			let e = a.split("\n");
			a = e.pop() || "", console.log("buffer>>>>>>>>>>>>>:", a);
			for (let t of e) s.add(t);
			c();
		} catch (e) {
			console.log("Error reading stream data:", e);
		}
	}
};
//#endregion
export { o as createFormData, i as errorHandler, a as fetchChunkedData, s as fetchChunkedDataPostFormData, d as readLargeStreamData, l as readStreamData };
