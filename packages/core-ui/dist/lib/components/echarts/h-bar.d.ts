import { default as React } from 'react';
import { ChartProps } from './types';
declare const BarChart: React.FC<ChartProps & {
    maxItems?: number;
    barWidth?: number;
    /** Number of ranks before this chart, for rankings split across columns. */
    rankOffset?: number;
    /** Shared value-axis ceiling for charts showing the same metric. */
    valueAxisMax?: number;
    onBarClick?: (index: number) => void;
    itemAriaLabel?: (name: string, index: number) => string;
}>;
export default BarChart;
