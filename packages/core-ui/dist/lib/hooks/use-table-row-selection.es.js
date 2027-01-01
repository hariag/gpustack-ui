import { useState as e } from "react";
//#region src/lib/hooks/use-table-row-selection.ts
function t() {
	let [t, n] = e([]), [r, i] = e([]);
	return {
		selectedRowKeys: t,
		selectedRows: r,
		enableSelection: !0,
		getCheckboxProps: (e) => ({ disabled: e.disabled }),
		clearSelections: () => {
			n([]), i([]);
		},
		onChange: (e, t) => {
			n(e), i(t);
		},
		removeSelectedKeys: (e) => {
			let r = t.filter((t) => !e.includes(t));
			return n(r), i((t) => t.filter((t) => !e.includes(t.id))), r;
		},
		removeSelectedKey: (e) => {
			if (Array.isArray(e)) {
				let r = t.filter((t) => !e.includes(t));
				return n(r), i((t) => t.filter((t) => !e.includes(t.id))), r;
			}
			let r = t.filter((t) => t !== e);
			return n(r), i((t) => t.filter((t) => t.id !== e)), r;
		}
	};
}
//#endregion
export { t as default };
