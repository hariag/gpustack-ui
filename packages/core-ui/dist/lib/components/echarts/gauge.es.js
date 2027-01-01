import e from "./chart.es.js";
import t from "./config.es.js";
import n from "../empty-data/index.es.js";
import "react";
import { jsx as r } from "react/jsx-runtime";
//#region src/lib/components/echarts/gauge.tsx
var i = (i) => {
	let { gaugeItemConfig: a, gaugeThresholdColor: o, title: s, chartColorMap: c } = t(), { value: l, height: u, width: d, labelFormatter: f, title: p, color: m, gaugeConfig: h } = i, g = typeof p == "string" ? p : p?.text;
	return !l && l !== 0 ? /* @__PURE__ */ r(n, {
		height: u,
		title: g
	}) : /* @__PURE__ */ r(e, {
		height: u,
		options: (() => {
			let e = m || o(l), t = {
				...a,
				...h
			};
			return {
				title: {
					...s,
					text: g,
					textStyle: {
						fontSize: 12,
						color: c.colorSecondary,
						fontWeight: 400
					},
					top: 10,
					left: "center",
					...typeof p == "object" ? p : {}
				},
				series: [{
					...t,
					axisLine: {
						...t.axisLine,
						lineStyle: {
							...t.axisLine.lineStyle,
							color: [[l / t.max, e], [1, c.gaugeBgColor]]
						}
					},
					itemStyle: { color: "transparent" },
					detail: {
						...t.detail,
						rich: {
							...t.detail.rich,
							value: {
								...t.detail.rich.value,
								color: e
							},
							unit: {
								...t.detail.rich.unit,
								color: e
							}
						},
						borderColor: e,
						lineHeight: 20,
						height: 18,
						width: 50,
						formatter: f || a.detail.formatter
					},
					data: [{ value: l }]
				}]
			};
		})(),
		width: d || "100%"
	});
};
//#endregion
export { i as default };
