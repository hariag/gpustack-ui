import { BarChart as e, GaugeChart as t, LineChart as n, PieChart as r, ScatterChart as i } from "echarts/charts";
import { GraphicComponent as a, GridComponent as o, LegendComponent as s, MarkAreaComponent as c, MarkLineComponent as l, TitleComponent as u, TooltipComponent as d } from "echarts/components";
import * as f from "echarts/core";
import { LabelLayout as p, UniversalTransition as m } from "echarts/features";
import { CanvasRenderer as h } from "echarts/renderers";
//#region src/lib/components/echarts/index.ts
f.use([
	s,
	u,
	d,
	o,
	a,
	l,
	c,
	e,
	n,
	i,
	r,
	t,
	p,
	m,
	h
]);
var g = f;
//#endregion
export { g as default };
