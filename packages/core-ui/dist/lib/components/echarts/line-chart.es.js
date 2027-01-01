import e from "./index.es.js";
import t from "./chart.es.js";
import { genColors as n } from "../../utils/index.es.js";
import r from "./config.es.js";
import i from "../empty-data/index.es.js";
import a from "lodash";
import { useMemo as o } from "react";
import { Fragment as s, jsx as c } from "react/jsx-runtime";
//#region src/lib/components/echarts/line-chart.tsx
var l = e.graphic.LinearGradient, u = (e) => {
	let { seriesData: u, xAxisData: d, yAxisName: f, yAxisMax: p, height: m, width: h, labelFormatter: g, tooltipValueFormatter: _ = null, legendData: v = [], smooth: y, title: b, legendOptions: x, gridOptions: S, titleOptions: C, showArea: w } = e, { grid: T, legend: E, lineItemConfig: D, title: O, tooltip: k, xAxis: A, yAxis: j } = r(), M = typeof b == "string" ? b : b?.text ?? "", N = (e, t) => g ? g(e, t) : t === d.length - 1 ? "" : e, P = {
		title: { text: "" },
		grid: {
			...T,
			...S
		},
		tooltip: {
			...k,
			formatter(e) {
				return _ ? k.formatter(e, _) : k.formatter(e);
			}
		},
		xAxis: {
			...A,
			axisLabel: {
				...A.axisLabel,
				formatter: N
			}
		},
		yAxis: j,
		legend: {
			...E,
			...x,
			data: v.map((e) => ({
				name: e,
				icon: "circle"
			}))
		},
		series: []
	}, F = o(() => {
		let e = a.map(u, (e) => {
			let t = n({
				color: e.color,
				alpha1: .25,
				alpha2: .1
			});
			return {
				...e,
				...D,
				showSymbol: e.showSymbol ?? D.showSymbol,
				smooth: y,
				itemStyle: {
					...D.itemStyle,
					color: e.color
				},
				lineStyle: {
					...D.lineStyle,
					color: e.color
				},
				areaStyle: w ? { color: new l(0, 0, 0, 1, [{
					offset: 0,
					color: t[0]
				}, {
					offset: 1,
					color: t[1]
				}]) } : null
			};
		});
		return {
			...P,
			animation: !1,
			title: {
				...O,
				...C,
				text: M
			},
			yAxis: {
				...P.yAxis,
				name: f,
				max: p,
				nameTextStyle: {
					fontSize: 12,
					align: "right"
				}
			},
			xAxis: {
				...P.xAxis,
				data: d
			},
			series: e
		};
	}, [
		u,
		d,
		f,
		p,
		b,
		y,
		C,
		v,
		P
	]);
	return /* @__PURE__ */ c(s, { children: u.length ? /* @__PURE__ */ c(t, {
		height: m,
		options: F,
		width: h || "100%"
	}) : /* @__PURE__ */ c(i, {
		height: m,
		title: M
	}) });
};
//#endregion
export { u as default };
