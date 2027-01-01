import { createAxiosToken as e } from "../../../hooks/use-chunk-request.es.js";
import t from "../row-context.es.js";
import n from "../table-context.es.js";
import r from "./row-prefix.es.js";
import i from "./table-cell.es.js";
import a from "lodash";
import o, { useEffect as s, useMemo as c, useRef as l, useState as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
import { Spin as p } from "antd";
import { useMemoizedFn as m } from "ahooks";
import h from "classnames";
//#region src/lib/components/table/components/table-row.tsx
var g = (g) => {
	let { record: _, rowIndex: v, expandable: y, rowSelection: b, expandedRowKeys: x = [], rowKey: S, childParentKey: C, columns: w, visibleColumnKeys: T, gridTemplate: E, prefixWidth: D, showRowNumber: O, rowNumber: k, rowNumberWidth: A, pollingChildren: j, watchChildren: ee, onCell: M, onExpand: te, renderChildren: N, loadChildren: P, loadChildrenAPI: ne } = g, F = o.useContext(n), [I, L] = u([]), [R, z] = u(!1), B = l(null), V = l(null), H = l([]);
	H.current = I;
	let U = l(null), [W, G] = u(!0), [K, q] = u(!1);
	s(() => () => {
		B.current && clearInterval(B.current), V.current?.current?.cancel?.(), U.current?.cancel?.();
	}, []);
	let J = c(() => x?.includes(_[S]), [x]), Y = c(() => b?.selectedRowKeys?.includes(_[S]), [
		b?.selectedRowKeys,
		_,
		S
	]);
	s(() => {
		x?.length === 0 && q(!1);
	}, [x.length]);
	let X = () => I.length === 0 ? null : N?.(I, {
		parent: _,
		currentExpanded: K,
		gridTemplate: E,
		prefixWidth: D,
		columns: w,
		visibleColumnKeys: T
	}), Z = async () => {
		if (j) try {
			L(await P?.(_) || []);
		} catch {
			L([]);
		}
	}, Q = m(async () => {
		try {
			U.current?.cancel?.(), U.current = e(), z(!0), L(await P?.(_, { token: U.current?.token }) || []), z(!1);
		} catch {
			L([]), z(!1);
		}
	}), re = () => {
		L(a.filter(F.allChildren, (e) => a.get(e, [C]) === a.get(_, [S])));
	}, ie = async () => {
		if (te?.(!J, _, _[S]), q(!J), B.current && clearInterval(B.current), J) {
			U.current?.cancel?.();
			return;
		}
		j ? (await Q(), B.current = setInterval(() => {
			Z();
		}, 1e3)) : Q();
	}, ae = (e) => {
		e.target.checked ? b?.onChange(a.uniq([...b?.selectedRowKeys ?? [], _[S]]), a.uniqBy([...b?.selectedRows ?? [], _], S)) : b?.onChange(b?.selectedRowKeys.filter((e) => e !== _[S]), b?.selectedRows.filter((e) => e[S] !== _[S]));
	}, $ = c(() => F.setDisableExpand?.(_), [F.setDisableExpand, _]);
	return s(() => {
		let e = async () => {
			document.visibilityState === "hidden" ? G(!1) : G(!0);
		};
		return document.addEventListener("visibilitychange", e), () => {
			document.removeEventListener("visibilitychange", e);
		};
	}, []), s(() => (W && re(), () => {
		V.current?.current?.cancel?.();
	}), [W, F.allChildren]), /* @__PURE__ */ d(t.Provider, {
		value: {
			row: {
				..._,
				rowIndex: v
			},
			onCell: M
		},
		children: /* @__PURE__ */ f("div", {
			className: "row-box",
			children: [/* @__PURE__ */ f("div", {
				className: h("row-wrapper", { "row-wrapper-selected": Y }),
				children: [/* @__PURE__ */ d(r, {
					expandable: y,
					enableSelection: b?.enableSelection,
					showRowNumber: O,
					rowNumber: k,
					rowNumberWidth: A,
					expanded: J,
					checked: Y,
					prefixWidth: D,
					handleRowExpand: ie,
					handleSelectChange: ae,
					disableExpand: $
				}), /* @__PURE__ */ d("div", {
					className: "seal-table-row",
					style: { gridTemplateColumns: E ? `var(--seal-table-grid-template, ${E})` : void 0 },
					children: w?.map(({ key: e, ...t }) => /* @__PURE__ */ d(i, { ...t }, `${t.dataIndex}-${v}`))
				})]
			}), J && !$ && /* @__PURE__ */ d("div", {
				className: "expanded-row",
				children: /* @__PURE__ */ d(p, {
					spinning: R,
					size: "middle",
					children: X()
				})
			})]
		})
	});
};
//#endregion
export { g as default };
