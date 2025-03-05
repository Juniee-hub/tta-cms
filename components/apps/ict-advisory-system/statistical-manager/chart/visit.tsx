import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { GetCnsutVisitStatisticsResponse } from '@/types/advisorySystem/types';
import { ApexOptions } from 'apexcharts';
import { FIXED_COLORS } from '@/components/common/color/color';

interface VisitChartProps {
    visitData: GetCnsutVisitStatisticsResponse[];
}

const DEFAULT_CHART_OPTIONS: ApexOptions = {
    chart: {
        height: 350,
        type: 'line' as const,
        stacked: false,
        toolbar: { show: false },
    },
    stroke: {
        width: [0, 2],
        curve: 'straight',
    },
    plotOptions: {
        bar: {
            columnWidth: '50%',
            distributed: false,
        },
    },
    markers: {
        size: 4,
        hover: { size: 6 }
    },
    dataLabels: {
        enabled: true,
        enabledOnSeries: [0],
        formatter: (val: number) => Math.round(val).toString(),
        style: { fontSize: '12px' }
    },
    legend: {
        show: true,
        position: 'top',
        horizontalAlign: 'left',
    },
    tooltip: {
        shared: true,
        intersect: false,
    }
};

const VisitChart = ({ visitData }: VisitChartProps) => {
    const [isMounted, setIsMounted] = useState(false);

    const commonXAxisOptions = {
        type: 'category' as const,
        categories: visitData.map(item => item.visitDate),
        tickAmount: visitData.length === 1 ? 1 : visitData.length,
        tickPlacement: 'between',
        labels: {
            rotate: -45,
            style: {
                fontSize: '12px',
            },
            show: true,
            trim: false,
        },
        title: {
            text: '방문 날짜',
            offsetY: 80
        },
        axisBorder: {
            show: true
        },
        axisTicks: {
            show: true
        }
    };

    const totalVisitsOptions: ApexOptions = {
        ...DEFAULT_CHART_OPTIONS,
        colors: FIXED_COLORS,
        grid: {
            show: true,
            padding: {
                left: visitData.length === 1 ? 150 : 10,
                right: visitData.length === 1 ? 150 : 10
            }
        },
        xaxis: commonXAxisOptions,
        yaxis: {
            title: {
                // text: '총 방문자 수',
            },
            labels: {
                formatter: (val) => Math.round(val).toString(),
            },
            min: 0,
            tickAmount: 5,
            forceNiceScale: true,
            axisBorder: {
                show: true
            },
            axisTicks: {
                show: true
            }
        },
        tooltip: {
            y: [
                {
                    formatter: (val) => `${Math.round(val)} 명`,
                },
                {
                    formatter: (val) => `${Math.round(val)} 명`,
                }
            ]
        }
    };

    const avgVisitsOptions: ApexOptions = {
        ...DEFAULT_CHART_OPTIONS,
        colors: FIXED_COLORS,
        grid: {
            show: true,
            padding: {
                left: visitData.length === 1 ? 150 : 10,
                right: visitData.length === 1 ? 150 : 10
            }
        },
        xaxis: commonXAxisOptions,
        yaxis: {
            title: {
                // text: '일평균 방문자 수',
            },
            labels: {
                formatter: (val) => val.toFixed(2),
            },
            min: 0,
            tickAmount: 5,
            forceNiceScale: true,
            max: Math.max(Math.max(...visitData.map(item => item.avgDailyVisits))),
        },
        dataLabels: {
            enabled: true,
            enabledOnSeries: [0],
            formatter: (val: number) => val.toFixed(2),
            style: { fontSize: '12px' }
        },
        tooltip: {
            y: [
                {
                    formatter: (val) => `${val.toFixed(2)} 명`,
                },
                {
                    formatter: (val) => `${val.toFixed(2)} 명`,
                }
            ]
        }
    };

    const totalVisitsSeries = [
        {
            name: '총 방문자 수 (막대)',
            type: 'column',
            data: visitData.map(item => item.totalVisits),
        },
        {
            name: '총 방문자 수 (선)',
            type: visitData.length === 1 ? 'scatter' : 'line',
            data: visitData.map(item => item.totalVisits),
        }
    ];

    const avgVisitsSeries = [
        {
            name: '일평균 방문자 수 (막대)',
            type: 'column',
            data: visitData.map(item => item.avgDailyVisits),
        },
        {
            name: '일평균 방문자 수 (선)',
            type: visitData.length === 1 ? 'scatter' : 'line',
            data: visitData.map(item => item.avgDailyVisits),
        }
    ];

    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <div>
            <div className="flex items-center justify-start mb-4">
                <h1 className="text-xl font-bold text-gray-900">방문자 통계</h1>
            </div>
            {isMounted && (
                <div className="space-y-8">
                    <div>
                        <h2 className="text-lg font-semibold mb-4">총 방문자 수</h2>
                        <ReactApexChart
                            options={totalVisitsOptions}
                            series={totalVisitsSeries}
                            type="line"
                            height={350}
                        />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold mb-4">일평균 방문자 수</h2>
                        <ReactApexChart
                            options={avgVisitsOptions}
                            series={avgVisitsSeries}
                            type="line"
                            height={350}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default VisitChart;