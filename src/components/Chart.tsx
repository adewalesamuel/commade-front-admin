;import type { ChartProps } from '../libs/types';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions,
  Colors,
  ArcElement,
} from 'chart.js';
import { 
    Line,
    Bar,
    Radar,
    Doughnut,
    PolarArea,
    Bubble,
    Pie,
    Scatter,

} from 'react-chartjs-2';
import { CONSTS } from '../constants';
import { Utils } from '../utils';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Colors,
);

export function Chart(props: ChartProps) {
    const {__} = Utils.String;
    const {type, data, options} = props;

    switch (type) {
        case CONSTS.CHART_TYPES.line:
            return (
                <Line 
                data={data as ChartData<'line'>} 
                options={options as ChartOptions<'line'>} />
            )
        case CONSTS.CHART_TYPES.bar:
            return (
                <Bar 
                data={data as ChartData<'bar'>} 
                options={options as ChartOptions<'bar'>} />
            )
        case CONSTS.CHART_TYPES.radar:
            return (
                <Radar 
                data={data as ChartData<'radar'>} 
                options={options as ChartOptions<'radar'>} />
            )
        case CONSTS.CHART_TYPES.doughnut:
            return (
                <Doughnut 
                data={data as ChartData<'doughnut'>} 
                options={options as ChartOptions<'doughnut'>} />
            )
        case CONSTS.CHART_TYPES.polarArea:
            return (
                <PolarArea 
                data={data as ChartData<'polarArea'>} 
                options={options as ChartOptions<'polarArea'>} />
            )
        case CONSTS.CHART_TYPES.bubble:
            return (
                <Bubble 
                data={data as ChartData<'bubble'>} 
                options={options as ChartOptions<'bubble'>} />
            )
        case CONSTS.CHART_TYPES.pie:
            return (
                <Pie 
                data={data as ChartData<'pie'>} 
                options={options as ChartOptions<'pie'>} />
            )
        case CONSTS.CHART_TYPES.scatter:
            return (
                <Scatter 
                data={data as ChartData<'scatter'>} 
                options={options as ChartOptions<'scatter'>} />
            )
        default:
            return <>{__('No content')}</>
    }
}