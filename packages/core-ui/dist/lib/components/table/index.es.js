import { computeRowNumber as e } from "./preferences.es.js";
import t from "./components/header.es.js";
import n from "./components/header-prefix.es.js";
import { useStickyPagination as r } from "./hooks/use-sticky-pagination.es.js";
import i from "./components/pagination.es.js";
import a from "./components/row-children.es.js";
import ee from "./components/table-body.es.js";
import te from "./components/table-column-settings.es.js";
import { buildGridTemplate as ne } from "./grid-template.es.js";
import { resolveScroll as re } from "./scroll.es.js";
import ie from "./hooks/use-column-resize.es.js";
import ae from "./hooks/use-table-preferences.es.js";
/* empty css                */
import oe from "./use-sorter.es.js";
import se from "lodash";
import o, { useMemo as s, useRef as ce, useState as c } from "react";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
import { Spin as le, theme as ue } from "antd";
import de from "classnames";
import { createPortal as fe } from "react-dom";
//#region src/lib/components/table/index.tsx
var pe = 35, me = 24, he = 56, ge = 68, f = (a) => {
	let { columns: f, children: p, rowKey: m, childParentKey: _e, onExpand: ve, onExpandAll: ye, onTableSort: be, onCell: xe, expandedRowKeys: h, loading: Se, loadend: Ce, expandable: g, pollingChildren: we, watchChildren: Te, rowSelection: _, pagination: v, empty: Ee, emptyMinHeight: De, sortDirections: Oe, showSorterTooltip: y, scroll: b, renderChildren: x, loadChildren: S, loadChildrenAPI: C, tableName: w, resizable: T, columnSettings: E, showRowNumber: ke, stickyPagination: Ae = !0 } = a, D = ce(null), [O, je] = c(!1), { hidden: Me, portalTarget: k } = r({
		containerRef: D,
		enabled: Ae,
		pagination: v
	}), { handleOnTableSort: Ne, sorterList: Pe } = oe({
		onTableSort: be,
		columns: f
	}), { token: A } = ue.useToken(), j = s(() => (f || o.Children.toArray(p).filter(o.isValidElement).map((e) => {
		let { title: t, dataIndex: n, key: r, render: i, ...a } = e.props;
		return {
			title: t,
			dataIndex: n,
			key: r || n,
			render: i,
			...a
		};
	})).filter((e) => !e.hidden), [f, p]), M = !!w, N = T ?? M, P = ke ?? M, F = typeof E == "object" ? E : void 0, I = typeof E == "boolean" ? E : F?.enabled ?? M, { prefs: Fe, visibleColumns: L, visibleColumnKeys: Ie, rowNumberVisible: R, columnWidths: z, handleToggleColumn: Le, handleShowAll: Re, handleReset: ze, handleCommitColumnWidths: Be, handleResetColumnWidth: Ve } = ae({
		tableName: w,
		columns: j,
		showRowNumberEnabled: P,
		columnSettingsEnabled: I,
		resizableEnabled: N
	}), B = !!a.dataSource?.length, V = (R ? e(Math.max((a.dataSource?.length ?? 1) - 1, 0), v) : 0) >= 1e3 ? ge : he, H = (() => {
		let e = !!g, t = !!_?.enableSelection, n = e || t;
		if (!n && !R) return 0;
		let r = A.Table?.cellPaddingInline ?? 16;
		return (n ? r : 0) + (e ? pe : 0) + (t ? me : 0) + (R ? V : 0);
	})(), U = s(() => ne(L, {
		hasRows: B,
		columnWidths: z
	}), [
		L,
		B,
		z
	]), W = N && B, { resizingColumn: G, previewRef: He, handleResizeStart: Ue } = ie({
		containerRef: D,
		columns: L,
		columnWidths: z,
		prefixWidth: H,
		hasRows: B,
		scroll: b,
		resizable: W,
		onCommitWidths: Be
	}), K = re(b, {
		columns: L,
		prefixWidth: H,
		hasRows: B,
		columnWidths: z,
		resizable: W,
		isResizing: !!G
	}), We = (() => {
		let e = a.dataSource, t = h;
		if (!t?.length || !e?.length) return !1;
		let n = new Set(t);
		for (let t = 0; t < e.length; t++) {
			let r = e[t][m];
			if (!n.has(r)) return !1;
		}
		return !0;
	})(), q = s(() => {
		let e = _?.selectedRowKeys || [], t = new Set(e), n = a.dataSource.map((e) => e[m]);
		return e?.length ? n.every((e) => t.has(e)) ? {
			selectAll: !0,
			indeterminate: !1
		} : {
			selectAll: !1,
			indeterminate: !0
		} : {
			selectAll: !1,
			indeterminate: !1
		};
	}, [
		_?.selectedRowKeys,
		a.dataSource,
		m
	]), Ge = () => {
		let e = new Set([...a.dataSource.map((e) => e[m]), ..._?.selectedRowKeys || []]), t = se.uniqBy([...a.dataSource, ..._?.selectedRows || []], (e) => e[m]);
		_?.onChange([...e], t);
	}, Ke = () => {
		let e = a.dataSource.map((e) => e[m]);
		_?.removeSelectedKeys?.(e);
	}, J = (e) => {
		e.target.checked ? Ge() : Ke();
	}, qe = (e) => {
		ye?.(e);
	}, Je = (e, t) => {
		v?.onChange?.(e, t);
	}, Ye = (e, t) => {
		v?.onShowSizeChange?.(e, t);
	}, Y = A.Table ?? {}, Xe = {
		width: "100%",
		"--ant-table-cell-padding-inline": `${Y.cellPaddingInline}px`,
		"--ant-table-cell-padding-block": `${Y.cellPaddingBlock}px`,
		"--ant-table-header-border-radius": `${Y.headerBorderRadius}px`,
		"--ant-table-header-split-color": Y.headerSplitColor,
		"--ant-table-row-selected-bg": Y.rowSelectedBg,
		"--ant-table-row-selected-hover-bg": Y.rowSelectedHoverBg,
		"--ant-table-row-hover-bg": Y.rowHoverBg,
		"--ant-table-header-icon-color": A.colorTextQuaternary,
		"--ant-table-header-icon-hover-color": A.colorTextSecondary
	}, X = G ? He.current : null, Ze = (() => {
		let e = { ...K.style || {} };
		X?.scrollX && (e["--seal-table-scroll-x"] = X.scrollX);
		let t = X?.gridTemplate || U;
		return t && (e["--seal-table-grid-template"] = t), Object.keys(e).length > 0 ? e : void 0;
	})(), Z = I && j.length > 0, Q = /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ d("div", {
		className: "header-row-wrapper",
		children: [
			/* @__PURE__ */ u(n, {
				prefixWidth: H,
				selectAll: q.selectAll,
				indeterminate: q.indeterminate,
				onSelectAll: J,
				onExpandAll: qe,
				expandAll: We,
				expandable: g,
				enableSelection: _?.enableSelection,
				showRowNumber: R,
				rowNumberWidth: V,
				disabled: !a.dataSource?.length,
				hasColumns: L.length > 0
			}),
			/* @__PURE__ */ u(t, {
				onSort: Ne,
				columns: L,
				gridTemplate: U,
				sortDirections: Oe,
				sorterList: Pe,
				showSorterTooltip: y,
				resizable: W,
				resizingColumn: G,
				hasColumnSettings: Z,
				onResizeStart: Ue,
				onResizeReset: Ve
			}),
			Z && /* @__PURE__ */ u("div", {
				className: "header-row-settings-anchor",
				children: /* @__PURE__ */ u(te, {
					columns: j,
					prefs: Fe,
					showRowNumberEnabled: P,
					config: F,
					onToggleColumn: Le,
					onShowAll: Re,
					onReset: ze
				})
			})
		]
	}), /* @__PURE__ */ u(le, {
		spinning: Se,
		size: "middle",
		children: /* @__PURE__ */ u(ee, {
			empty: Ee,
			emptyMinHeight: De,
			dataSource: a.dataSource,
			columns: L,
			visibleColumnKeys: Ie,
			gridTemplate: U,
			prefixWidth: H,
			showRowNumber: R,
			rowNumberWidth: V,
			pagination: v,
			rowSelection: _,
			expandable: g,
			rowKey: m,
			childParentKey: _e,
			pollingChildren: we,
			watchChildren: Te,
			renderChildren: x,
			loadChildren: S,
			loadChildrenAPI: C,
			onCell: xe,
			onExpand: ve,
			expandedRowKeys: h
		})
	})] }), Qe = (e) => {
		let t = e.currentTarget.scrollLeft > 0;
		t !== O && je(t);
	}, $ = v && !Me ? /* @__PURE__ */ u(i, {
		...v,
		sticky: !!k,
		onChange: Je,
		onShowSizeChange: Ye
	}) : null;
	return /* @__PURE__ */ d("div", {
		style: Xe,
		children: [/* @__PURE__ */ u("div", {
			ref: D,
			className: de("seal-table-container", {
				"seal-table-scroll-x": K.hasX,
				"seal-table-scrolled-x": K.hasX && O,
				"seal-table-scroll-y": K.hasY,
				"seal-table-resizing": !!G
			}),
			style: Ze,
			onScroll: K.hasX ? Qe : void 0,
			children: K.hasX || N ? /* @__PURE__ */ u("div", {
				className: "seal-table-scroll-content",
				children: Q
			}) : Q
		}), $ && (k ? fe($, k) : $)]
	});
};
f.RowChildren = a;
//#endregion
export { f as default };
