import type { ChartType, ChartData, ChartOptions } from "chart.js";

export type ChartProps = {
    type: ChartType
    data: ChartData,
    options: ChartOptions
};

export type ChartPropsData<T extends ChartType> = ChartData<T>;
export type ChartPropsOptions = ChartOptions;