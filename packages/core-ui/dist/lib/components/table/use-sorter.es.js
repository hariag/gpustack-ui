import { isBoolean as e } from "lodash";
import { useRef as t, useState as n } from "react";
//#region src/lib/components/table/use-sorter.ts
var r = (e) => {
	let t = e.filter((e) => e.defaultSortOrder);
	return t.length === 0 ? [] : t.map((e) => ({
		columnKey: e.key || e.dataIndex,
		field: e.dataIndex,
		order: e.defaultSortOrder || null
	}));
};
function i(i) {
	let { onTableSort: a, columns: o } = i, s = t(r(o || [])), [c, l] = n(r(o || []));
	return {
		sorterListRef: s,
		sorterList: c,
		handleOnTableSort: (t, n) => {
			let r = { ...t };
			if (t.order === null && (r = {
				columnKey: void 0,
				field: void 0,
				order: null
			}), e(n)) {
				l(r), s.current = r, a?.(s.current);
				return;
			}
			if (n && typeof n == "object" && n.multiple) {
				if (!Array.isArray(s.current)) s.current.columnKey === r.columnKey || s.current.field === r.field ? s.current = { ...r } : s.current = [s.current, { ...r }];
				else if (Array.isArray(s.current)) {
					let e = s.current.findIndex((e) => e.columnKey === t.columnKey || e.field === t.field);
					e === -1 || s.current.splice(e, 1), s.current.push({ ...r });
				}
			}
			l(s.current), a?.(s.current);
		}
	};
}
//#endregion
export { i as default };
