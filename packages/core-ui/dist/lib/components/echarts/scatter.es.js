import e from "./chart.es.js";
import { escapeHtml as t } from "../../utils/escape-html.es.js";
import n from "./config.es.js";
import r from "../empty-data/index.es.js";
import i from "lodash";
import { useCallback as a, useMemo as o, useRef as s } from "react";
import { Fragment as c, jsx as l } from "react/jsx-runtime";
//#region src/lib/components/echarts/scatter.tsx
var u = (u) => {
	let { grid: d, title: f, tooltip: p, isDark: m, chartColorMap: h } = n(), { seriesData: g, xAxisData: _, height: v, width: y, showEmpty: b, title: x, xMax: S = 1, yMax: C = 1 } = u, w = typeof x == "string" ? x : x?.text ?? "", T = s(null), E = o(() => {
		let e = m ? {
			split: h.splitLineColor,
			axis: h.axislabelColor,
			label: h.axislabelColor
		} : {
			split: "#F2F2F2",
			axis: "#dcdcdc",
			label: "#dcdcdc"
		};
		return {
			animation: !1,
			grid: {
				...d,
				right: 10,
				top: 10,
				bottom: 2,
				left: 2,
				containLabel: !0,
				borderRadius: 4
			},
			xAxis: {
				min: -S,
				max: S,
				scale: !1,
				slient: !0,
				splitNumber: 15,
				splitLine: { lineStyle: { color: e.split } },
				axisLine: {
					show: !0,
					lineStyle: { color: e.axis }
				},
				axisTick: { show: !1 },
				axisLabel: {
					show: !0,
					color: e.label
				},
				boundaryGap: [.05, .05]
			},
			yAxis: {
				min: -C,
				max: C,
				scale: !1,
				slient: !0,
				splitNumber: 10,
				boundaryGap: [.05, .05],
				splitLine: { lineStyle: { color: e.split } },
				axisLine: {
					show: !0,
					lineStyle: { color: e.axis }
				},
				axisTick: { show: !1 },
				axisLabel: {
					show: !0,
					color: e.label
				}
			},
			symbol: "roundRect",
			label: {
				show: !0,
				shadowColor: "none",
				textBorderColor: "none",
				formatter: (e) => e.name
			},
			series: []
		};
	}, [
		m,
		S,
		C
	]), D = a((e, t) => {
		let n = [], [r, a] = T.current?.chart?.convertToPixel("grid", t.value) ?? [0, 0], o = e.map((e) => ({
			...e,
			value: T.current.chart?.convertToPixel("grid", e.value)
		}));
		for (let e = 0; e < o.length; e++) {
			if (t.name === o[e].name) {
				n.push({ ...o[e] });
				continue;
			}
			let [s, c] = o[e].value;
			Math.sqrt(i.round(s - r, 2) ** 2 + i.round(c - a, 2) ** 2) <= 16 && n.push({ ...o[e] });
		}
		return n;
	}, []), O = a((e) => !e.length || e.length < 2 ? null : (e) => `<span class="tooltip-item-name">
               <span style="display:flex;justify-content:center;align-items: center;color:#fff;
               margin-right:0;border-radius:4px;width:14px;
               height:14px;background-color:${t(e?.itemStyle?.color)};"
               >${t(e.name)}</span>
             </span>`, []), k = o(() => {
		let e = g.map((e, t) => ({
			...e,
			itemStyle: { color: "#5470c6" },
			symbolSize: 16
		}));
		return {
			...E,
			tooltip: {
				...p,
				trigger: "item",
				formatter(n, r) {
					let i = D(e, n.data), a = "", o = O(i);
					return i.forEach((e) => {
						a += `
            <span class="tooltip-item" style="justify-content: flex-start;">
             ${o ? o(e) : ""}
             <span class="tooltip-value">${t(e.text)}</span>
            </span>`;
					}), `<div class="tooltip-wrapper scatter">${a}</div>`;
				}
			},
			title: {
				...f,
				text: w
			},
			series: {
				type: "scatter",
				labelLayout: { hideOverlap: !0 },
				data: e
			}
		};
	}, [
		g,
		_,
		x,
		E,
		D
	]);
	return /* @__PURE__ */ l(c, { children: !g.length && b ? /* @__PURE__ */ l(r, {
		height: v,
		title: w
	}) : /* @__PURE__ */ l(e, {
		ref: T,
		height: v,
		options: k,
		width: y || "100%"
	}) });
};
//#endregion
export { u as default };
