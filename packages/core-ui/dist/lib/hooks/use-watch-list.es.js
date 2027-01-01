import e from "./useCoreUIContext.es.js";
import t from "./use-chunk-request.es.js";
import n from "./use-page-visibility.es.js";
import r from "./use-update-chunk-list.es.js";
import i from "lodash";
import { useEffect as a, useLayoutEffect as o, useRef as s, useState as c } from "react";
import { useMemoizedFn as l } from "ahooks";
//#region src/lib/hooks/use-watch-list.ts
function u(u, d) {
	let { pauseOnHidden: f = !0, enabled: p = !0 } = d || {}, m = u, { services: h } = e(), { request: g } = h, [_, v] = c([]), y = s(null), b = s(null), { setChunkRequest: x, createAxiosToken: S } = t(), { updateChunkedList: C, cacheDataListRef: w } = r({
		dataList: _,
		limit: Infinity,
		setDataList: v
	}), T = (e) => {
		i.each(e, (e) => {
			C(e);
		});
	}, E = l(async () => {
		y.current?.current?.cancel?.();
		try {
			y.current = x({
				url: `${m}`,
				params: {},
				handler: T
			});
		} catch {}
	}), D = l(() => {
		y.current?.current?.cancel?.(), b.current?.cancel?.();
	}), O = async (e, t) => g(m, {
		params: e,
		method: "GET",
		cancelToken: t?.token
	}), k = (e) => {
		w.current = w.current.filter((t) => t.id !== e), v(w.current);
	}, A = l(async () => {
		try {
			b.current?.cancel?.(), b.current = S();
			let e = await O({ page: -1 }, { token: b.current.token });
			w.current = e.items || [], v(e.items || []);
		} catch {}
	}), j = l(() => {
		D(), w.current = [];
	}), M = l(async () => {
		await E();
	});
	return n({
		enabled: f && p,
		onHidden: j,
		onVisible: M
	}), a(() => {
		if (!p) {
			j(), v([]);
			return;
		}
		return E(), () => {
			D();
		};
	}, [p]), o(() => () => {
		j();
	}, []), {
		watchDataList: _,
		setWatchDataList: v,
		startWatch: E,
		cancelWatch: D,
		cancelRequestsOnPageInactive: j,
		resumeRequestsOnPageActive: M,
		getAllDataList: A,
		deleteItemFromCache: k
	};
}
//#endregion
export { u as default };
