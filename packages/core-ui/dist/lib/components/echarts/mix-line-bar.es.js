import e from "./index.es.js";
import t from "./chart.es.js";
import { genColors as n } from "../../utils/index.es.js";
import r from "./config.es.js";
import i from "../empty-data/index.es.js";
import a from "lodash";
import { useMemo as o } from "react";
import { Fragment as s, jsx as c } from "react/jsx-runtime";
//#region src/lib/components/echarts/mix-line-bar.tsx
e.graphic.LinearGradient;
var l = (e) => {
	let { seriesData: l, xAxisData: u, yAxisName: d, height: f, width: p, labelFormatter: m, tooltipValueFormatter: h = null, legendData: g = [], smooth: _, title: v, chartData: y } = e, { grid: b, legend: x, lineItemConfig: S, barItemConfig: C, title: w, tooltip: T, xAxis: E, yAxis: D } = r(), O = typeof v == "string" ? v : v?.text ?? "", { line: k, bar: A } = y, j = {
		title: { text: "" },
		grid: {
			...b,
			right: 0,
			top: 20,
			bottom: 10
		},
		tooltip: {
			...T,
			formatter(e) {
				return h ? T.formatter(e, h) : T.formatter(e);
			}
		},
		xAxis: {
			...E,
			axisLabel: {
				...E.axisLabel,
				formatter: m
			}
		},
		yAxis: D,
		legend: {
			...x,
			data: g,
			itemGap: 20,
			bottom: 5,
			show: !1
		},
		series: []
	}, M = o(() => {
		let e = a.map(k, (e) => (n({
			color: e.color,
			alpha1: .5,
			alpha2: .1
		}), {
			...e,
			...S,
			smooth: _,
			itemStyle: {
				...S.itemStyle,
				color: e.color
			},
			yAxisIndex: 1,
			lineStyle: {
				...S.lineStyle,
				color: e.color
			}
		})), t = a.map(A, (e) => ({
			...e,
			...C,
			stack: "total",
			yAxisIndex: 0,
			itemStyle: {
				...e.itemStyle,
				color: e.color
			}
		}));
		return {
			...j,
			animation: !1,
			title: {
				...w,
				text: O
			},
			yAxis: [{ ...j.yAxis }, {
				...j.yAxis,
				nameTextStyle: {
					fontSize: 12,
					align: "right"
				}
			}],
			xAxis: {
				...j.xAxis,
				data: u
			},
			series: [...t, ...e]
		};
	}, [
		l,
		u,
		d,
		v,
		_,
		g,
		j
	]);
	return /* @__PURE__ */ c(s, { children: !k.length && !A.length ? /* @__PURE__ */ c(i, {
		height: f,
		title: O
	}) : /* @__PURE__ */ c(t, {
		height: f,
		options: M,
		width: p || "100%"
	}) });
};
//#endregion
export { l as default };
