import e from "./chart.es.js";
import t from "./config.es.js";
import n from "../empty-data/index.es.js";
import r from "lodash";
import { useMemo as i } from "react";
import { Fragment as a, jsx as o } from "react/jsx-runtime";
//#region src/lib/components/echarts/bar-chart.tsx
var s = (s) => {
	let { seriesData: c, xAxisData: l, height: u, width: d, labelFormatter: f, legendData: p, title: m, stack: h = "total" } = s, { barItemConfig: g, grid: _, legend: v, title: y, tooltip: b, xAxis: x, yAxis: S } = t(), C = typeof m == "string" ? m : m?.text ?? "", w = i(() => {
		let e = {
			title: { text: "" },
			grid: _,
			tooltip: { ...b },
			xAxis: {
				...x,
				axisLabel: {
					...x.axisLabel,
					formatter: f
				},
				data: []
			},
			yAxis: S,
			legend: {
				...v,
				data: []
			},
			series: []
		}, t = r.map(c, (e) => {
			let { stack: t, ...n } = e, r = t ?? h;
			return {
				...n,
				...g,
				...r === !1 ? {} : { stack: r },
				itemStyle: { color: e.color }
			};
		});
		return {
			...e,
			animation: !1,
			title: {
				...y,
				text: C
			},
			yAxis: { ...e.yAxis },
			xAxis: {
				...e.xAxis,
				data: l
			},
			series: t
		};
	}, [
		c,
		l,
		m,
		f,
		b,
		_,
		x,
		S,
		v,
		g,
		h
	]);
	return /* @__PURE__ */ o(a, { children: c.length ? /* @__PURE__ */ o(e, {
		height: u,
		options: w,
		width: d || "100%"
	}) : /* @__PURE__ */ o(n, {
		height: u,
		title: C
	}) });
};
//#endregion
export { s as default };
