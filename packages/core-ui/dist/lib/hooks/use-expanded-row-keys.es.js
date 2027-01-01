import { useCallback as e, useState as t } from "react";
//#region src/lib/hooks/use-expanded-row-keys.ts
function n(n = []) {
	let [r, i] = t(n), [a, o] = t(null);
	return {
		expandedRowKeys: r,
		currentExpand: a,
		setCurrentExpand: o,
		clearExpandedRowKeys: () => {
			i([]), o(null);
		},
		updateExpandedRowKeys: (e) => {
			i(e);
		},
		removeExpandedRowKey: (e) => {
			i(r.filter((t) => !e.includes(t)));
		},
		handleExpandChange: e((e, t, n) => {
			e ? (i((e) => [...e, n]), o(n)) : (i((e) => e.filter((e) => e !== n)), o(null));
		}, []),
		handleExpandAll: e((e, t = []) => {
			e || (i([]), o(null)), e && i((e) => [...new Set([...e, ...t])]);
		}, [])
	};
}
//#endregion
export { n as default };
