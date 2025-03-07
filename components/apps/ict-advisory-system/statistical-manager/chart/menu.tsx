import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { GetCnsutMenuStatisticsResponse } from '@/types/advisorySystem/types';
import { ApexOptions } from 'apexcharts';
import { FIXED_COLORS } from '@/components/common/color/color';

interface MenuChartProps {
    menuData: GetCnsutMenuStatisticsResponse[];
}

const DEFAULT_CHART_OPTIONS: ApexOptions = {
    chart: {
        height: 350,
        type: 'line',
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

const MenuChart = ({ menuData }: MenuChartProps) => {

    const MenuNmInfo = menuData && menuData.length > 0 ? menuData[0] : null;

    const [isMounted, setIsMounted] = useState(false);

    const commonXAxisOptions = {
        type: 'category' as const,
        categories: menuData.map(item => item.date),
        tickAmount: menuData.length === 1 ? 1 : menuData.length,
        tickPlacement: 'between',
        labels: {
            rotate: -45,
            rotateAlways: true,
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
        },
    };

    const MenuOptions = (type: 'total' | 'avgDaily') => {
        const maxValue = type === 'total' ? Math.max(...menuData.map(item => item.totalAccessCnt))
         : Math.max(...menuData.map(item => item.avgDailyAccess));

        return {
            ...DEFAULT_CHART_OPTIONS,
            colors: FIXED_COLORS,
            grid: {
            show: true,
            padding: {
                left: menuData.length === 1 ? 150 : 10,
                right: menuData.length === 1 ? 150 : 10
            }
        },
        xaxis: commonXAxisOptions,
        yaxis: {
            title: {
                // text: '총 회원 수',
            },
            labels: {
                formatter: (val) => Math.round(val).toString(),
            },
            min: 0,
            max: maxValue,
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
    };

    const totalAccessCntSeries = [
        {
            name: '총 방문횟수 (막대)',
            type: 'column',
            data: menuData.map(item => item.totalAccessCnt),
        },
        {
            name: '총 방문횟수 (선)',
            type: menuData.length === 1 ? 'scatter' : 'line',
            data: menuData.map(item => item.totalAccessCnt),
        }
    ];

    const avgDailyAccessSeries = [
        {
            name: '일평균 방문횟수 (막대)',
            type: 'column',
            data: menuData.map(item => item.avgDailyAccess),
        },
        {
            name: '일평균 방문횟수 (선)',
            type: menuData.length === 1 ? 'scatter' : 'line',
            data: menuData.map(item => item.avgDailyAccess),
        }
    ];

    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <div>
            <div className="flex items-center justify-start mb-4">
                <h1 className="text-xl font-bold text-gray-900">메뉴별 통계</h1>
            </div>
            {isMounted && (
                <div className="space-y-8">
                    <div>
                        <h2 className="text-lg font-semibold mb-4">총 방문횟수 {MenuNmInfo ? `( ${MenuNmInfo?.parentMenuNm} : ${MenuNmInfo?.menuNm} )` : ''}</h2>
                        <ReactApexChart
                            options={MenuOptions('total')}
                            series={totalAccessCntSeries}
                            type="line"
                            height={350}
                        />
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold mb-4">일평균 방문횟수 {MenuNmInfo ? `( ${MenuNmInfo?.parentMenuNm} : ${MenuNmInfo?.menuNm} )` : ''}</h2>
                        <ReactApexChart
                            options={MenuOptions('avgDaily')}
                            series={avgDailyAccessSeries}
                            type="line"
                            height={350}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default MenuChart;