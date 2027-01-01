import { useState as e } from "react";
//#region src/lib/components/scroll-spy-tabs/use-scroll-active-change.ts
var t = (t) => {
	let [n, r] = e(t.initalActiveKeys), [i, a] = e(t.initialCollapseKeys || t.initalActiveKeys);
	return {
		activeKey: n,
		collapseKeys: i,
		setCollapseKeys: a,
		handleActiveChange: (e) => {
			r(e), a(e);
		},
		handleOnCollapseChange: (e) => {
			let t = Array.isArray(e) ? e : [e];
			r(t), a(t);
		},
		updateActiveKey: (e) => {
			r((t) => [...new Set([...t, ...e])]), a((t) => [...new Set([...t, ...e])]);
		}
	};
};
//#endregion
export { t as default };
