import { BarSeriesOption, GaugeSeriesOption, LineSeriesOption, PieSeriesOption, ScatterSeriesOption } from 'echarts/charts';
import { GraphicComponentOption, GridComponentOption, TitleComponentOption, TooltipComponentOption } from 'echarts/components';
import { ComposeOption } from 'echarts/core';
import * as echarts from 'echarts/core';
type ECOption = ComposeOption<BarSeriesOption | LineSeriesOption | TitleComponentOption | TooltipComponentOption | GraphicComponentOption | GridComponentOption | GaugeSeriesOption | ScatterSeriesOption | PieSeriesOption>;
export type { ECOption };
export default echarts;
