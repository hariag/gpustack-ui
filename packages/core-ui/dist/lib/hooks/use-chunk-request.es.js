import e from "./useCoreUIContext.es.js";
import { WatchEventType as t } from "../config/index.es.js";
import { cancelWatchRequest as n, clearWatchRequestId as r, updateWatchIDValue as i, updateWatchRequest as a } from "../utils/watch-request.es.js";
import o from "lodash";
import { useEffect as s, useLayoutEffect as c, useRef as l, useState as u } from "react";
import d from "axios";
//#region src/lib/hooks/use-chunk-request.ts
var f = (e) => {
	if (!e) return [];
	let t = [];
	for (let n = 0, r = 0, i = 0; n < e.length; n += 1) e.charAt(n) === "{" && (r += 1), e.charAt(n) === "}" && --r, r === 0 && n !== i && (t.push(e.slice(i, n + 1)), i = n + 1);
	return t;
}, p = () => {
	let { CancelToken: e } = d;
	return e.source();
}, m = (e, t, n) => {
	let r = e.slice(n.current);
	return n.current = e.length, r;
}, h = () => {
	let { services: f } = e(), { request: p } = f, [h, g] = u(0), _ = l(null), v = l({}), y = l(0), b = l(0), x = l(5), S = {
		params: {},
		contentType: "json"
	}, C = l(null), w = l(0), T = l(null), E = l(!1), D = () => {
		y.current = 0, b.current = 0, w.current = 0, g(0);
	}, O = () => {
		let { CancelToken: e } = d, t = e.source(), n = i();
		return {
			id: n,
			token: t.token,
			cancel() {
				t.cancel(), r(n);
			}
		};
	}, k = (e) => o.map(e, (e) => (e.type === t.DELETE && (e.ids = e.data?.id ? [e.data.id] : []), e.collection = e.data ? [e.data] : [], e)), A = async ({ url: e, handler: t, beforeReconnect: r, params: i = {}, contentType: o = "json" }) => {
		D(), _.current?.cancel?.(), _.current = O(), a(_.current);
		let s = window.__TOKENFLASH_WATCH_REQUEST_CLEAR__.requestList;
		s.length > 4 && n(s.length - 4), o === "json" && (T.current?.terminate(), T.current = new Worker(new URL(
			/* @vite-ignore */
			"" + new URL("../../assets/json-parser-worker-DNgcg2LJ.js", import.meta.url).href,
			"" + import.meta.url
		)), T.current.onmessage = function(e) {
			let n = e.data;
			n.length > 0 && t(k(n));
		});
		try {
			let { request: n } = await p(e, {
				params: {
					...i,
					watch: !0
				},
				skipErrorHandler: !0,
				getResponse: !0,
				cancelToken: _.current.token,
				async onDownloadProgress(e) {
					let { response: n, readyState: r } = e.currentTarget;
					if (g(r), y.current = e.loaded || 0, b.current = e.total || 0, o === "json") {
						let t = m(n, e.loaded, w);
						T.current?.postMessage(t);
					} else t(n);
				}
			});
			g(n?.readyState), x.current > 0 && --x.current;
		} catch (e) {
			d.isCancel(e) || (g(4), x.current > 0 && --x.current);
		}
		return _.current;
	};
	return s(() => {
		let e = () => {
			_.current?.cancel?.();
		};
		return window.addEventListener("beforeunload", e), () => {
			D(), v.current.beforeReconnect = null, _.current?.cancel?.(), clearTimeout(C.current), window.removeEventListener("beforeunload", e);
		};
	}, []), s(() => {
		if (h === 4 && !E.current) {
			if (x.current > 0) {
				v.current.beforeReconnect?.(), clearTimeout(C.current), C.current = setTimeout(() => {
					A(v.current);
				}, 2 ** (5 - x.current) * 1e3);
				return;
			}
			_.current?.cancel?.();
		}
	}, [h]), c(() => (E.current && (E.current = !1, v.current?.url && (x.current = 5, A(v.current))), () => {
		E.current = !0, _.current?.cancel?.(), T.current?.terminate(), T.current = null, clearTimeout(C.current);
	}), []), {
		setChunkRequest: (e) => (v.current = {
			...S,
			...e
		}, x.current = 5, clearTimeout(C.current), A(v.current), _),
		createAxiosToken: O
	};
};
//#endregion
export { p as createAxiosToken, h as default, m as sliceData, f as sliceJsonStr };
