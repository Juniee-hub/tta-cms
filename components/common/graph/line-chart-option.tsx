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
        let maxVal = 0;
        
        // 객체 형태 데이터인 경우
        const firstItem = stats[0];
        if (firstItem && typeof firstItem === 'object' && Object.keys(firstItem).length > 2) {
            // 모든 카테고리(시리즈)에서 최대값 찾기
            const allValues = stats.flatMap((stat: any) => 
                Object.entries(stat)
                    .filter(([key]) => key !== 'date')
                    .map(([_, value]) => typeof value === 'number' ? value : 0)
            );
            
            maxVal = Math.max(...allValues.filter(val => val !== null && !isNaN(val) && val !== undefined));
        } else if (series.length > 0) {
            // 여러 시리즈가 있는 경우
            if (Array.isArray(series[0])) {
                // 1차원 배열 시리즈
                const maxValues = series.map(seriesData => 
                    Math.max(...seriesData.filter((val: any) => val !== null && !isNaN(val) && val !== undefined))
                );
                maxVal = Math.max(...maxValues);
            } else if (Array.isArray(series) && series.some(s => s.data)) {
                // 객체 형태 시리즈 (ApexCharts 형식)
                const maxValues = series.map(s => 
                    Array.isArray(s.data) 
                        ? Math.max(...s.data.filter((val: any) => val !== null && !isNaN(val) && val !== undefined))
                        : 0
                );
                maxVal = Math.max(...maxValues);
            } else {
                // 단일 시리즈
                maxVal = Math.max(...series.filter(val => val !== null && !isNaN(val) && val !== undefined));
            }
        } else {
            // 기본 데이터 형식
            const data = seriesData();
            if (!data || data.length === 0) return undefined;
            
            if (Array.isArray(data)) {
                maxVal = Math.max(...data.filter(val => val !== null && !isNaN(val) && val !== undefined));
            }
        }
        
        if (maxVal === 0) return 10; // 모든 값이 0인 경우 기본값 10 설정
        
        const ceilMaxVal = Math.ceil(maxVal);
        
        // 최대값에 따른 눈금 단위 설정
        if (maxVal <= 30) {
            // 올림된 최대값이 홀수면 +1, 짝수면 +2
            const addValue = ceilMaxVal % 2 === 0 ? 2 : 1;
            return ceilMaxVal + addValue;
        } else if (maxVal <= 100) {
            // 30~100 범위는 10단위로 올림
            return Math.ceil(maxVal / 10) * 10;
        } else if (maxVal <= 1000) {
            // 100~1000 범위는 50단위로 올림
            return Math.ceil(maxVal / 50) * 50;
        } else {
            // 1000 초과는 100단위로 올림
            return Math.ceil(maxVal / 100) * 100;
        }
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
                lineCap: 'round',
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
                min: -1,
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
