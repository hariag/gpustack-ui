import { default as React } from 'react';
import { ChartProps } from './types';
declare const MixLineBarChart: React.FC<ChartProps & {
    chartData: {
        line: any[];
        bar: any[];
    };
}>;
export default MixLineBarChart;
