import { getKoreanDayOfWeek } from '@/components/common/graph/date-change';
import { FIXED_COLORS } from '@/components/common/color/color';

export const LINE_CHART_OPTIONS: any = (stats: any, type: string = '', title: string = '', site = 'portal', series = [], xlabel = []) => {

    const x_label = () => {
        if (xlabel.length > 0) {
            return xlabel;
        } else if (type === 'dashboard_daily' || type === 'publication_daily') {
            return stats.map((stat: any) => stat.date) || [];
        } else if (type === 'dashboard_weekly' || type === 'publication_weekly') {
            return stats.map((stat: any) => stat.date.split('~')[0]) || [];
        } else {
            return stats.map((stat: any) => stat.date) || [];
        }
    }

    const seriesData = () => {
        if (series.length > 0) {
            return series;
        } else {
            if (site === 'portal') {
                return stats.map((stat: any) => stat.count) || [];
            } else if (site === 'advisory') {
                return stats.map((stat: any) => stat.cnsutCount) || [];
            }
        }
    }

    const getYaxisMax = () => {
        const data = seriesData();
        if (!data || data.length === 0) return undefined;
        
        const maxVal = Math.max(...data.filter(val => val !== null));
        return Math.ceil(maxVal * (1.1))
    };

    return {
        series: series.length > 0 ? series : 
        [
            {
                name: title,
                type: stats.length === 1 ? 'scatter' : 'line',
                data: series.length > 0 ? series : seriesData(),
            },
        ],
        
        options: {
            chart: {
                height: 250,
                type: stats.length === 1 ? 'scatter' : 'line',
                fontFamily: 'Nunito, sans-serif',
                zoom: {
                    enabled: false
                },
                toolbar: {
                    show: false
                }
            },
            stroke: {
                curve: 'straight',
                width: stats.length === 1 ? 0 : 5,
            },
            markers: {
                size: stats.length === 1 ? 7 : 5,
                hover: {
                    size: stats.length === 1 ? 9 : 7
                }
            },
            dataLabels: {
                enabled: false
            },
            colors: FIXED_COLORS,
            labels: x_label(),
            grid: {
                show: true,
                borderColor: '#e0e0e0',
                strokeDashArray: 0,
                position: 'back',
                xaxis: {
                    lines: {
                        show: false
                    }
                },
                yaxis: {
                    lines: {
                        show: false
                    }
                },
                padding: {
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 15
                }
            },
            yaxis: {
                max: getYaxisMax(),
                labels: {
                    padding: 20,
                    align: 'left'
                },
                title: {
                    // text: '접속자 수'
                },
                axisBorder: {
                    show: true,
                    color: '#e0e0e0'
                },
                axisTicks: {
                    show: true,
                    color: '#e0e0e0'
                }
            },
            fill: {
                opacity: 0.8,
            },
        },
    };
};
