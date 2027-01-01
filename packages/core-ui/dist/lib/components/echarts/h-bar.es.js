import e from "./chart.es.js";
import t from "./config.es.js";
import n from "../empty-data/index.es.js";
import r from "./h-bar.module.es.js";
import i from "lodash";
import { useEffect as a, useMemo as o, useRef as s } from "react";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/lib/components/echarts/h-bar.tsx
var d = 10, f = (f) => {
	let { seriesData: p, xAxisData: m, height: h, width: g, labelFormatter: _, legendData: v, maxItems: y, barWidth: b = 20, rankOffset: x = 0, valueAxisMax: S, tooltipValueFormatter: C, onBarClick: w, itemAriaLabel: T, title: E } = f, { token: D, grid: O, legend: k, title: A, tooltip: j, xAxis: M, yAxis: N } = t(), P = s(null), F = typeof E == "string" ? E : E?.text ?? "", I = Math.max(y ?? 0, m.length), L = I ? (I - m.length) / I : 0, R = typeof h == "number" ? Math.max(0, h - d) : void 0, z = R !== void 0 && typeof h == "number" ? h - R * (1 - L) : L ? `${L * 100}%` : d, B = R ?? (L ? "100%" : `calc(100% - ${d}px)`), V = o(() => {
		let e = {
			title: {
				...A,
				left: "start"
			},
			grid: {
				...O,
				top: 0,
				bottom: z
			},
			tooltip: {
				...j,
				confine: !0,
				formatter: (e) => j.formatter(e, C)
			},
			xAxis: {
				...M,
				axisLabel: { ...M.axisLabel }
			},
			yAxis: {
				...N,
				axisLabel: {
					...N.axisLabel,
					show: !0,
					overflow: "truncate",
					width: 75,
					ellipsis: "...",
					margin: 8,
					formatter(e, t) {
						return `{a|${x + t + 1}}`;
					},
					rich: { a: {
						fontWeight: 500,
						fontSize: 14,
						color: D?.colorTextSecondary
					} }
				}
			},
			legend: {
				...k,
				data: []
			},
			series: []
		}, t = i.map(p, (e) => ({
			...e,
			type: "bar",
			barWidth: b,
			stack: "Ad",
			barGap: "20%",
			cursor: w ? "pointer" : "default",
			label: {
				show: !0,
				formatter(e) {
					return e.seriesIndex === 0 ? `{value|${_ ? _(e.name, e.dataIndex) : e.name}}` : "";
				},
				position: "left",
				align: "left",
				offset: [5, 18],
				rich: { value: {
					textBorderWidth: 0,
					fontSize: 11,
					color: D?.colorTextTertiary
				} }
			},
			itemStyle: {
				color: e.color,
				borderRadius: D.borderRadiusSM,
				...e.itemStyle
			}
		}));
		return {
			...e,
			animation: !1,
			title: {
				...e.title,
				text: F
			},
			yAxis: {
				...e.yAxis,
				inverse: !0,
				type: "category",
				splitLine: { show: !1 },
				data: m,
				axisLine: { show: !1 },
				axisTick: { show: !1 }
			},
			xAxis: {
				...e.xAxis,
				type: "value",
				max: S,
				splitLine: { show: !1 },
				axisLabel: { show: !1 },
				axisTick: { show: !1 }
			},
			series: t
		};
	}, [
		p,
		m,
		E,
		_,
		j,
		C,
		w,
		D,
		O,
		M,
		N,
		k,
		b,
		x,
		S,
		z
	]), H = o(() => p?.every?.((e) => !e?.data?.length), [p]);
	return a(() => {
		let e = P.current?.chart;
		if (!e || !w || H) return;
		let t = (e) => {
			e.componentType === "series" && e.seriesType === "bar" && w(e.dataIndex);
		};
		return e.on("click", t), () => {
			e.off("click", t);
		};
	}, [H, w]), /* @__PURE__ */ l(c, { children: H ? /* @__PURE__ */ l(n, {
		height: h,
		title: F
	}) : /* @__PURE__ */ u("div", {
		className: r.chart,
		style: {
			height: h,
			width: g || "100%"
		},
		children: [/* @__PURE__ */ l(e, {
			ref: P,
			height: h,
			options: V,
			width: g || "100%"
		}), w ? /* @__PURE__ */ l("div", {
			className: r.actions,
			style: { height: B },
			children: m.map((e, t) => /* @__PURE__ */ l("button", {
				type: "button",
				className: r.action,
				style: {
					top: `${t / I * 100}%`,
					height: `${100 / I}%`
				},
				"aria-label": T?.(e, t) ?? e,
				onClick: () => w(t)
			}, t))
		}) : null]
	}) });
};
//#endregion
export { f as default };
