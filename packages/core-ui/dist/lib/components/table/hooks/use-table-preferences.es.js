import e from "../../../hooks/useCoreUIContext.es.js";
import { EMPTY_TABLE_PREFERENCES as t, clearColumnWidth as n, getTablePrefsStorageKey as r, getVisibleColumns as i, isRowNumberVisible as a, parseTablePreferences as o, resetTablePreferences as s, setColumnVisibility as c, setColumnWidth as l, setColumnWidths as u, showAllColumns as d } from "../preferences.es.js";
import { useEffect as f, useMemo as p, useRef as m, useState as h } from "react";
//#region src/lib/components/table/hooks/use-table-preferences.ts
var g = ({ tableName: g, columns: _, showRowNumberEnabled: v, columnSettingsEnabled: y, resizableEnabled: b }) => {
	let { localStore: x } = e(), [S, C] = h(t), w = m(!1);
	f(() => {
		if (w.current = !1, !g || !x?.readState) {
			C(t);
			return;
		}
		let e = !1, n = r(g);
		return (async () => {
			try {
				let t = await x.readState(n);
				!e && !w.current && C(o(t));
			} catch {
				!e && !w.current && C(t);
			}
		})(), () => {
			e = !0;
		};
	}, [g, x]);
	let T = (e) => {
		w.current = !0, C(e), g && x?.writeState && x.writeState(r(g), e);
	}, E = p(() => y ? i(_, S) : _, [
		y,
		_,
		S
	]);
	return {
		prefs: S,
		visibleColumns: E,
		visibleColumnKeys: p(() => new Set(E.map((e) => e.dataIndex)), [E]),
		rowNumberVisible: a(v, S),
		columnWidths: p(() => b ? S.columnWidths : {}, [b, S.columnWidths]),
		handleToggleColumn: (e, t) => {
			let n = c(_, S, e, t);
			n !== S && T(n);
		},
		handleShowAll: () => {
			T(d(_, S));
		},
		handleReset: () => {
			T(s());
		},
		handleCommitColumnWidth: (e, t) => {
			let n = l(S, e, t);
			n !== S && T(n);
		},
		handleCommitColumnWidths: (e) => {
			let t = u(S, e);
			t !== S && T(t);
		},
		handleResetColumnWidth: (e) => {
			let t = n(S, e);
			t !== S && T(t);
		}
	};
};
//#endregion
export { g as default };
