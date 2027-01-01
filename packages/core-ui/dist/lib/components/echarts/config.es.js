import e from "../../hooks/useCoreUIContext.es.js";
import { escapeHtml as t } from "../../utils/escape-html.es.js";
import { formatLargeNumber as n } from "../../utils/index.es.js";
import { isFunction as r } from "lodash";
import { useMemo as i } from "react";
import { theme as a } from "antd";
//#region src/lib/components/echarts/config.ts
var o = {
	left: 0,
	right: 0,
	bottom: 20,
	containLabel: !0
};
function s() {
	let { config: s } = e(), { isDarkTheme: c, theme: l } = s, { useToken: u } = a, { token: d } = u(), f = i(() => ({
		titleColor: d.colorText,
		splitLineColor: d.colorSplit,
		tickLineColor: d.colorSplit,
		axislabelColor: d.colorTextTertiary,
		colorSecondary: d.colorTextSecondary,
		colorTertiary: d.colorTextTertiary,
		gaugeBgColor: d.colorFillSecondary,
		gaugeNormalColor: d.colorSuccess,
		gaugeWarningColor: d.colorWarning,
		gaugeCriticalColor: d.colorError,
		gaugeSplitLineColor: c ? "rgba(255,255,255,.3)" : "rgba(255, 255, 255, 1)",
		gaugeSplitLineColor2: c ? "rgba(255,255,255,.5)" : "rgba(255, 255, 255, 1)",
		colorBgContainerHover: d.colorBgElevated,
		tooltipBorderColor: c ? "rgba(255, 255, 255, 0.12)" : "transparent"
	}), [
		l,
		c,
		d
	]), p = {
		trigger: "axis",
		backgroundColor: f.colorBgContainerHover,
		borderWidth: +!!c,
		borderColor: f.tooltipBorderColor,
		extraCssText: c ? "border: 1px solid var(--color-border-overlay, rgba(255, 255, 255, 0.12)); background-clip: border-box; box-shadow: var(--ant-box-shadow-secondary); border-radius: var(--ant-border-radius-lg);" : "box-shadow: var(--ant-box-shadow-secondary); border-radius: var(--ant-border-radius-lg);",
		formatter(e, n) {
			let i = `<span class="tooltip-x-name">${t(e[0].axisValue)}</span>`, a = 0;
			return e.forEach((e) => {
				let o = r(n) ? n?.(e.data.value) : e.data?.value;
				if (o == null) return;
				a += 1;
				let s = e.seriesType === "bar" ? "2px" : "8px";
				i += `<span class="tooltip-item">
          <span class="tooltip-item-name">
            <span class="tooltip-item-dot" style="border-radius:${s};background-color:${t(e.color)};"></span>
            <span class="tooltip-item-title">${t(e.seriesName)}</span>:
          </span>
            <span class="tooltip-value">${t(o)}</span>
      </span>`;
			}), `<div class="${a >= 12 ? "tooltip-wrapper tooltip-grid" : "tooltip-wrapper"}">${i}</div>`;
		}
	}, m = {
		itemWidth: 8,
		itemHeight: 8,
		itemGap: 12,
		textStyle: { color: f.axislabelColor }
	}, h = {
		type: "category",
		axisTick: {
			show: !1,
			lineStyle: { color: f.tickLineColor }
		},
		axisLabel: {
			color: f.axislabelColor,
			fontSize: 12
		},
		axisLine: { show: !1 }
	}, g = {
		nameTextStyle: { padding: [
			0,
			0,
			0,
			-20
		] },
		splitLine: {
			show: !0,
			lineStyle: {
				type: "dashed",
				color: f.splitLineColor
			}
		},
		axisLabel: {
			color: f.axislabelColor,
			fontSize: 12,
			formatter: n
		},
		axisTick: { show: !1 },
		type: "value"
	}, _ = {
		show: !0,
		left: 0,
		textStyle: {
			fontSize: 14,
			fontWeight: 500,
			color: f.titleColor
		},
		text: ""
	}, v = {
		type: "bar",
		barMaxWidth: 20,
		barMinWidth: 8,
		barGap: "30%",
		barCategoryGap: "50%"
	}, y = {
		type: "line",
		smooth: !0,
		showSymbol: !1,
		itemStyle: {},
		lineStyle: {
			width: 1.5,
			opacity: .7
		}
	}, b = [50, 80];
	return {
		token: d,
		tooltip: p,
		grid: o,
		legend: m,
		xAxis: h,
		yAxis: g,
		title: _,
		chartColorMap: f,
		barItemConfig: v,
		lineItemConfig: y,
		gaugeItemConfig: {
			type: "gauge",
			radius: "88%",
			center: ["50%", "65%"],
			startAngle: 190,
			endAngle: -10,
			min: 0,
			max: 100,
			splitNumber: 5,
			progress: {
				show: !0,
				roundCap: !1,
				width: 12
			},
			pointer: {
				length: "80%",
				width: 4,
				itemStyle: { color: "auto" }
			},
			axisLine: {
				roundCap: !1,
				lineStyle: {
					width: 12,
					color: [
						[.5, f.gaugeNormalColor],
						[.8, f.gaugeWarningColor],
						[1, f.gaugeCriticalColor]
					]
				}
			},
			axisTick: {
				distance: -11,
				length: 6,
				splitNumber: 5,
				lineStyle: {
					width: 1.5,
					color: f.gaugeSplitLineColor
				}
			},
			splitLine: {
				distance: -5,
				length: 5,
				lineStyle: {
					width: 1.5,
					color: f.gaugeSplitLineColor2
				}
			},
			axisLabel: {
				distance: 14,
				color: f.axislabelColor,
				fontSize: 12
			},
			detail: {
				lineHeight: 40,
				height: 40,
				offsetCenter: [5, 30],
				valueAnimation: !1,
				fontSize: 20,
				color: f.titleColor,
				formatter(e) {
					return "{value|" + e + "}{unit|%}";
				},
				rich: {
					value: {
						fontSize: 16,
						fontWeight: 500,
						color: f.titleColor
					},
					unit: {
						fontSize: 14,
						color: f.titleColor,
						fontWeight: 500,
						padding: [
							0,
							0,
							0,
							2
						]
					}
				}
			}
		},
		gaugeThresholdColor: (e) => {
			let [t, n] = b;
			return e > n ? f.gaugeCriticalColor : e > t ? f.gaugeWarningColor : f.gaugeNormalColor;
		},
		isDark: c
	};
}
//#endregion
export { s as default };
