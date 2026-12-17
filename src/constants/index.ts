import { BUTTON } from "./button";
import { ROUTES } from "./routes";

export const CONSTS = {
    ROUTES,
    BUTTON,
    CHART_TYPES: {
        line: 'line',
        bar: 'bar',
        radar: 'radar',
        doughnut: 'doughnut',
        polarArea: 'polarArea',
        bubble: 'bubble',
        pie: 'pie',
        scatter: 'scatter',
    }
} as const