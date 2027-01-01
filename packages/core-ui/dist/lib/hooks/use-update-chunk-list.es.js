import { WatchEventType as e } from "../config/index.es.js";
import { useEffect as t, useRef as n } from "react";
//#region src/lib/hooks/use-update-chunk-list.ts
function r(r) {
	let { events: i = [
		"CREATE",
		"DELETE",
		"UPDATE",
		"INSERT"
	] } = r, a = n(/* @__PURE__ */ new Set()), o = n(r.dataList || []), s = n(null), c = r.limit || 10;
	t(() => {
		o.current = [...r.dataList || []];
	}, [r.dataList]);
	let l = (e) => {
		a.current = new Set([...a.current, ...e]);
	}, u = () => {
		clearTimeout(s.current), s.current = setTimeout(() => {
			r.setDataList?.([...o.current]);
		}, 200);
	};
	return {
		updateChunkedList: (t) => {
			let n = t?.collection || [];
			r?.computedID && (n = n?.map((e) => (e.id = r?.computedID?.(e), e))), r?.filterFun && (n = t?.collection?.filter(r?.filterFun)), r?.mapFun && (n = t?.collection?.map(r?.mapFun));
			let s = t?.ids || [];
			if (t?.type === e.CREATE && i.includes("CREATE")) {
				let e = [], t = n.reduce((t, n) => {
					let i = o.current?.findIndex((e) => e.id === n.id), a = { ...n };
					return i === -1 ? t.push(a) : o.current[i] = a, r.isNewItem?.(n) && e.push(a), t;
				}, []);
				o.current = [...t, ...o.current].slice(0, c), r.setDataList?.([...o.current], { createdIds: t.map((e) => e.id) }), r.onCreate?.(e);
			}
			if (t?.type === e.DELETE && i.includes("DELETE")) {
				let e = [];
				o.current = o.current?.filter((t) => (s?.includes(t.id) && e.push(t), !s?.includes(t.id))), l(s), r.setDataList?.([...o.current], { deletedIds: [...a.current] }), r.onDelete?.(e);
			}
			t?.type === e.UPDATE && i.includes("UPDATE") && n?.forEach((e) => {
				let t = o.current?.findIndex((t) => t.id === e.id), n = { ...e };
				t > -1 ? o.current[t] = n : t === -1 && i.includes("INSERT") && (o.current = [n, ...o.current.slice(0, c - 1)], r.onUpdate && r.isNewItem?.(e) && r.onUpdate?.([n]));
			}), u(), r?.callback && r?.callback(o.current);
		},
		cacheDataListRef: o,
		deletedIdsRef: a
	};
}
//#endregion
export { r as default };
