import { createAxiosToken as e } from "./use-chunk-request.es.js";
import { useEffect as t, useRef as n, useState as r } from "react";
import "axios";
import { useRequest as i } from "ahooks";
//#region src/lib/hooks/use-query-data-list.ts
function a(a) {
	let { key: o, fetchList: s, getLabel: c, getValue: l, manual: u = !0, responseType: d = "array", errorMsg: f } = a, p = n(null), [m, h] = r([]), { runAsync: g, loading: _, cancel: v } = i(async (t, n) => {
		p.current?.cancel(), p.current = e();
		let r = await s(t, {
			token: p.current?.token,
			...n || {}
		});
		return h(r?.items?.map((e) => ({
			...e,
			label: c ? c(e) : e.name,
			value: l ? l(e) : e.id
		})) || []), d === "array" ? r?.items || [] : r;
	}, {
		manual: u,
		debounceWait: a.debounceWait || 300,
		onError: (e) => {
			h([]);
		}
	});
	return t(() => () => {
		v(), p.current?.cancel();
	}, [v]), {
		loading: _,
		dataList: m,
		cancelRequest: () => {
			v(), p.current?.cancel();
		},
		fetchData: (e, t) => g(e, t)
	};
}
function o(a) {
	let { key: o, fetchDetail: s, getData: c, errorMsg: l, delay: u, manual: d = !0 } = a, f = n(null), [p, m] = r({}), { runAsync: h, loading: g, cancel: _ } = i(async (t, n) => {
		f.current?.cancel(), f.current = e();
		let r = await s(t, {
			token: f.current?.token,
			...n || {}
		});
		return u && await new Promise((e) => {
			setTimeout(e, u);
		}), m(c ? c(r, t) : r), r;
	}, {
		manual: d,
		onSuccess: () => {},
		onError: (e) => {
			m({});
		}
	}), v = () => {
		_(), f.current?.cancel();
	};
	return t(() => () => {
		v();
	}, []), {
		loading: g,
		detailData: p,
		cancelRequest: v,
		fetchData: h
	};
}
//#endregion
export { o as useQueryData, a as useQueryDataList };
