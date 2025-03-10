import { getKoreanDayOfWeek } from '@/components/common/graph/date-change';
import { FIXED_COLORS } from '@/components/common/color/color';

export const LINE_CHART_OPTIONS: any = (stats: any, type: string = '', title: string = '') => {

    const x_label = () => {
        if (type === 'dashboard_daily' || type === 'publication_daily') {
            return stats.map((stat: any) => getKoreanDayOfWeek(stat.date)) || [];
        } else if (type === 'dashboard_weekly' || type === 'publication_weekly') {
            return stats.map((stat: any) => stat.date.split('~')[0]) || [];
        } else {
            return stats.map((stat: any) => stat.date) || [];
        }
    }

    const series = () => {
        return stats.map((stat: any) => stat.count) || [];
        // if (type.split('_')[0] === 'dashboard') {
        //     return stats.map((stat: any) => stat.count) || [];
        // } else if (type.split('_')[0] === 'publication') {
        //     return stats.map((stat: any) => stat.count) || [];
        // }
    }

    return {
        series: [
            {
                name: title,
                type: stats.length === 1 ? 'scatter' : 'line',
                data: series(),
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
