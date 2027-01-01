import { default as React } from 'react';
import { ChartProps } from './types';
declare const GaugeChart: React.FC<Omit<ChartProps, 'seriesData' | 'xAxisData'>>;
export default GaugeChart;
