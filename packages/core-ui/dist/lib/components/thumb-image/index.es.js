import e from "../auto-image/single-image2.es.js";
/* empty css         */
import t from "lodash";
import { createElement as n, useCallback as r, useMemo as i } from "react";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import { Col as c, Row as l } from "antd";
//#region src/lib/components/thumb-image/index.tsx
var u = ({ layout: u = {
	rows: 1,
	cols: 1
}, column: d = 2, dataList: f, editable: p, responseable: m, gutter: h, onDelete: g, onClick: _, autoBgColor: v, autoSize: y, style: b }) => {
	let x = r((e) => {
		g?.(e);
	}, [g]), S = r((e) => {
		_?.(e);
	}, [_]), C = i(() => m ? f.length === 1 ? { 0: {
		justifyContent: "center",
		alignItems: "center"
	} } : f.length === 2 ? {
		0: {
			justifyContent: "flex-end",
			alignItems: "center"
		},
		1: {
			justifyContent: "flex-start",
			alignItems: "center"
		}
	} : f.length === 3 ? {
		0: {
			justifyContent: "flex-end",
			alignItems: "flex-end"
		},
		1: {
			justifyContent: "flex-start",
			alignItems: "flex-end"
		},
		2: {
			justifyContent: "flex-end",
			alignItems: "flex-start"
		}
	} : {
		0: {
			justifyContent: "flex-end",
			alignItems: "flex-end"
		},
		1: {
			justifyContent: "flex-start",
			alignItems: "flex-end"
		},
		2: {
			justifyContent: "flex-end",
			alignItems: "flex-start"
		},
		3: {
			justifyContent: "flex-start",
			alignItems: "flex-start"
		}
	} : {}, [
		f.length,
		m,
		d
	]);
	return /* @__PURE__ */ o(a, { children: f?.length ? /* @__PURE__ */ o("div", {
		className: "thumb-list-wrap",
		style: { ...b },
		children: m ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(l, {
			gutter: h || [],
			className: "flex-center",
			style: {
				height: f.length > d ? "50%" : "100%",
				flex: "none",
				width: "100%",
				justifyContent: f.length === 1 ? "center" : "flex-start"
			},
			children: t.map(t.slice(f, 0, d), (t, n) => /* @__PURE__ */ o(c, {
				span: t.span,
				className: "flex-center justify-center",
				style: {
					height: "100%",
					width: "100%"
				},
				children: /* @__PURE__ */ o(e, {
					...t,
					preview: t.preview,
					style: { ...C[n] || {} },
					loading: t.loading,
					autoSize: y,
					editable: p,
					autoBgColor: v,
					onDelete: x,
					onClick: () => S(t)
				})
			}, `1-${n}`))
		}), f.length > d && /* @__PURE__ */ o(l, {
			gutter: h || [],
			style: {
				height: "50%",
				flex: "none",
				width: "100%",
				justifyContent: f.length === 1 ? "center" : "flex-start"
			},
			className: "flex-center",
			children: t.map(t.slice(f, 2), (t, n) => /* @__PURE__ */ o(c, {
				span: t.span,
				className: "flex-center justify-center",
				style: {
					height: "100%",
					width: "100%"
				},
				children: /* @__PURE__ */ o(e, {
					...t,
					preview: t.preview,
					style: { ...C[n + 2] || {} },
					loading: t.loading,
					autoSize: y,
					editable: p,
					autoBgColor: v,
					onDelete: x,
					onClick: () => S(t)
				})
			}, `2-${n}`))
		})] }) : /* @__PURE__ */ o(a, { children: t.map(f, (t) => /* @__PURE__ */ n(e, {
			...t,
			preview: t.preview,
			key: t.uid,
			autoSize: y,
			editable: p,
			autoBgColor: v,
			onDelete: x,
			onClick: () => S(t)
		})) })
	}) : null });
};
//#endregion
export { u as default };
