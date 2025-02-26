'use client';

import { IRootState } from '@/store';
import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';
import { useApiPortals } from '@/services/portals';
import { GetVisitorStatsResponse, GetOsStatsResponse, GetBrowserStatsResponse, GetSystemStatusResponse } from '@/types/portals/types';
import LoginHistoryTable from './login-log';
import SystemErrorLogTable from './system-error-log';

// 고정된 색상 배열 생성
const FIXED_COLORS = [
    '#4318FF', // 파랑
    '#00B7D5', // 하늘
    '#6AD01F', // 초록
    '#FF784B', // 주황
    '#FDB528', // 노랑
    '#E74694', // 분홍
    '#8E72FF', // 보라
    '#43CBFF', // 밝은 파랑
    '#96E1A6', // 밝은 초록
    '#FF9AD5', // 밝은 분홍
    '#FF6B6B', // 빨강
    '#4ECDC4', // 청록
    '#45B7D1', // 하늘청록
    '#96CEB4', // 민트
    '#FFEEAD', // 연노랑
    '#D4A5A5', // 연분홍
    '#9B59B6', // 진보라
    '#3498DB', // 밝은파랑
    '#1ABC9C', // 에메랄드
    '#F1C40F', // 골드
    '#E67E22', // 주황갈색
    '#E74C3C', // 밝은빨강
    '#2ECC71', // 밝은초록
    '#34495E'  // 남색
];

interface VisitorStat {
    date: string;
    visitor_count: number;
}

const ComponentsDashboardSales = () => {

    const { postGetVisitorStatsDaily, postGetVisitorStatsWeekly, postGetVisitorStatsMonthly,
        postGetVisitorStatsDailyCsv, postGetVisitorStatsWeeklyCsv, postGetVisitorStatsMonthlyCsv,
        postGetOsStats, postGetBrowserStats, postGetSystemStatus,
    } = useApiPortals();

    const [isMounted, setIsMounted] = useState(false);
    const [dailyStats, setDailyStats] = useState<VisitorStat[]>([]);
    const [weeklyStats, setWeeklyStats] = useState<VisitorStat[]>([]);
    const [monthlyStats, setMonthlyStats] = useState<VisitorStat[]>([]);
    
    const [osStats, setOsStats] = useState<GetOsStatsResponse[]>([]);
    const [browserStats, setBrowserStats] = useState<GetBrowserStatsResponse[]>([]);
    const [systemStatus, setSystemStatus] = useState<GetSystemStatusResponse>({} as GetSystemStatusResponse);

    useEffect(() => {
        setIsMounted(true);
        fetchStats();
        fetchSystemStats();
    }, []);

    const fetchStats = async () => {
        try {
            const [dailyData, weeklyData, monthlyData] = await Promise.all([
                postGetVisitorStatsDaily({}),
                postGetVisitorStatsWeekly({}),
                postGetVisitorStatsMonthly({})
            ]);
            
            if (dailyData?.x && dailyData?.y) {
                setDailyStats(dailyData.x.map((date, index) => ({
                    date,
                    visitor_count: dailyData.y[index]
                })));
            }
            if (weeklyData?.x && weeklyData?.y) {
                setWeeklyStats(weeklyData.x.map((date, index) => ({
                    date,
                    visitor_count: weeklyData.y[index]
                })));
            }
            if (monthlyData?.x && monthlyData?.y) {
                setMonthlyStats(monthlyData.x.map((date, index) => ({
                    date,
                    visitor_count: monthlyData.y[index]
                })));
            }
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const fetchSystemStats = async () => {
        try {
            const [osData, browserData, systemData] = await Promise.all([
                postGetOsStats({}),
                postGetBrowserStats({}),
                postGetSystemStatus({})
            ]);
            
            if (Array.isArray(osData)) setOsStats(osData);
            if (Array.isArray(browserData)) setBrowserStats(browserData);
            if (systemData) setSystemStatus(systemData);
        } catch (error) {
            console.error('Error fetching system stats:', error);
        }
    };

    //Total Orders
    const dailyChart: any = {
        series: [
            {
                name: '접속자 수',
                data: dailyStats.map((stat: any) => stat.visitor_count) || [],
            },
        ],
        options: {
            chart: {
                height: 250,
                type: 'line',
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
                width: 5,
            },
            markers: {
                size: 5,
                hover: {
                    size: 7
                }
            },
            dataLabels: {
                enabled: false
            },
            colors: ['#ff6b6b'],
            labels: dailyStats.map((stat: any) => stat.date) || [],
            yaxis: {
                min: 0,
                title: {
                }
            },
            grid: {
                padding: {
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0,
                },
            },
            fill: {
                opacity: 0.8,
            }
        },
    };

    const weeklyChart: any = {
        series: [
            {
                name: '접속자 수',
                data: weeklyStats.map((stat: any) => stat.visitor_count) || [],
            },
        ],
        options: {
            ...dailyChart.options,
            colors: ['#4287f5'],
            labels: weeklyStats.map((stat: any) => stat.date) || [],
        },
    };

    const monthlyChart: any = {
        series: [
            {
                name: '접속자 수',
                data: monthlyStats.map((stat: any) => stat.visitor_count) || [],
            },
        ],
        options: {
            ...dailyChart.options,
            colors: ['#2ecc71'],
            labels: monthlyStats.map((stat: any) => stat.date) || [],
        },
    };

    const osChartConfig: any = {
        series: osStats.map((stat: any) => stat.totalCount) || [],
        options: {
            chart: {
                type: 'pie',
                height: 300
            },
            labels: osStats.map((stat: any) => stat.os) || [],
            colors: FIXED_COLORS,
            legend: {
                position: 'bottom',
                fontSize: '14px'
            },
            dataLabels: {
                enabled: true,
                formatter: function(val: number) {
                    return parseFloat(val.toFixed(2)) + '%';
                }
            }
        }
    };

    const browserChartConfig: any = {
        series: browserStats.map((stat: any) => stat.totalCount) || [],
        options: {
            chart: {
                type: 'pie',
                height: 300
            },
            labels: browserStats.map((stat: any) => stat.browser) || [],
            colors: FIXED_COLORS,
            legend: {
                position: 'bottom',
                fontSize: '14px'
            },
            dataLabels: {
                enabled: true,
                formatter: function(val: number) {
                    return parseFloat(val.toFixed(2)) + '%';
                }
            }
        }
    };

    const calculatePercentage = (usage: number, total: number): number => {
        return Math.round((usage / total) * 100);
    };

    const cpuConfig: any = {
        series: [systemStatus?.cpu ? calculatePercentage(systemStatus.cpu.usage, systemStatus.cpu.total) : 0],
        options: {
            chart: {
                type: 'radialBar',
                offsetY: -20,
                sparkline: {
                    enabled: true
                }
            },
            plotOptions: {
                radialBar: {
                    startAngle: -90,
                    endAngle: 90,
                    track: {
                        background: "#e7e7e7",
                        strokeWidth: '97%',
                        margin: 5,
                        dropShadow: {
                            enabled: true,
                            top: 2,
                            left: 0,
                            opacity: 0.15,
                            blur: 2
                        }
                    },
                    dataLabels: {
                        name: {
                            show: false
                        },
                        value: {
                            offsetY: -2,
                            fontSize: '18px',
                            formatter: function (val: number) {
                                return parseFloat(val.toFixed(2)) + '%';
                            }
                        }
                    }
                }
            },
            grid: {
                padding: {
                    top: -10
                }
            },
            fill: {
                type: 'gradient',
                gradient: {
                    shade: 'light',
                    shadeIntensity: 0.4,
                    inverseColors: false,
                    opacityFrom: 1,
                    opacityTo: 1,
                    stops: [0, 50, 53, 91]
                },
            },
            colors: ['#4caf50'],
            labels: ['CPU'],
        }
    };

    const memoryConfig: any = {
        series: [systemStatus?.memory ? calculatePercentage(systemStatus.memory.usage, systemStatus.memory.total) : 0],
        options: {
            ...cpuConfig.options,
            fill: {
                type: 'gradient',
                gradient: {
                    shade: 'light',
                    shadeIntensity: 0.4,
                    inverseColors: false,
                    opacityFrom: 1,
                    opacityTo: 1,
                    stops: [0, 50, 53, 91]
                },
            },
            colors: ['#2196f3'],
            labels: ['Memory'],
        }
    };

    const diskConfig: any = {
        series: [systemStatus?.disk ? calculatePercentage(systemStatus.disk.usage, systemStatus.disk.total) : 0],
        options: {
            ...cpuConfig.options,
            fill: {
                type: 'gradient',
                gradient: {
                    shade: 'light',
                    shadeIntensity: 0.4,
                    inverseColors: false,
                    opacityFrom: 1,
                    opacityTo: 1,
                    stops: [0, 50, 53, 91]
                },
            },
            colors: ['#ff5722'],
            labels: ['Disk'],
        }
    };

    const handleDownload = (type: string) => {
        if (type === 'daily') {
            postGetVisitorStatsDailyCsv({}).then((res) => {
                downloadCsv(res, '일별 접속자');
            });
        } else if (type === 'weekly') {
            postGetVisitorStatsWeeklyCsv({}).then((res) => {
                downloadCsv(res, '주간 접속자');
            });
        } else if (type === 'monthly') {
            postGetVisitorStatsMonthlyCsv({}).then((res) => {
                downloadCsv(res, '월간 접속자');
            });
        }
    };

    const downloadCsv = (res: any, fileName: string) => {
        const blob = new Blob([res], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${fileName} ${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        URL.revokeObjectURL(link.href);
    }

    return (
        <>
            <div>
                <div className="pt-5">
                    <div className="mb-6 grid grid-cols-2 gap-6">
                        <div className="panel">
                            <h4 className="mb-5 text-xl font-semibold dark:text-white-light">접속자 현황</h4>
                            <div className="mb-5 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
                                <div className="flex justify-between">
                                    <h5 className="mb-4 text-lg font-semibold dark:text-white-light">일별 접속자 (단위: 기준 7일)</h5>
                                    <button className="btn btn-primary" onClick={() => handleDownload('daily')}>일별 접속자 다운로드</button>
                                </div>
                                <div className="relative">
                                    {isMounted && (
                                        <ReactApexChart series={dailyChart.series} options={dailyChart.options} type="line" height={300} />
                                    )}
                                </div>
                            </div>
                            <div className="mb-5 mt-5 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
                                <div className="flex justify-between">
                                    <h5 className="mb-4 text-lg font-semibold dark:text-white-light">주간 접속자 (지난 8주)</h5>
                                    <button className="btn btn-primary" onClick={() => handleDownload('weekly')}>주간 접속자 다운로드</button>
                                </div>
                                <div className="relative">
                                    {isMounted && (
                                        <ReactApexChart series={weeklyChart.series} options={weeklyChart.options} type="line" height={300} />
                                    )}
                                </div>
                            </div>
                            <div className="mb-5 mt-5 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
                                <div className="flex justify-between">
                                    <h5 className="mb-4 text-lg font-semibold dark:text-white-light">월간 접속자 (지난 6개월)</h5>
                                    <button className="btn btn-primary" onClick={() => handleDownload('monthly')}>월간 접속자 다운로드</button>
                                </div>
                                <div className="relative">
                                    {isMounted && (
                                        <ReactApexChart series={monthlyChart.series} options={monthlyChart.options} type="line" height={300} />
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="panel">
                                <h4 className="mb-5 text-xl font-semibold dark:text-white-light">정보성 데이터 카드뷰</h4>
                                <div className="mb-6 grid grid-cols-2 gap-6">
                                    <div className="panel">
                                        <h5 className="mb-4 text-lg font-semibold dark:text-white-light">운영체제별 접속 추이</h5>
                                        <div className="relative">
                                            {isMounted && (
                                                <ReactApexChart series={osChartConfig.series} options={osChartConfig.options} type="pie" height={300} />
                                            )}
                                        </div>
                                    </div>
                                    <div className="panel">
                                        <h5 className="mb-4 text-lg font-semibold dark:text-white-light">브라우저별 접속 추이</h5>
                                        <div className="relative">
                                            {isMounted && (
                                                <ReactApexChart series={browserChartConfig.series} options={browserChartConfig.options} type="pie" height={300} />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="panel">
                                <h5 className="mb-4 text-lg font-semibold dark:text-white-light">시스템 상태</h5>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="relative text-center">
                                        {isMounted && (
                                            <>
                                                <ReactApexChart series={cpuConfig.series} options={cpuConfig.options} type="radialBar" height={150} />
                                                <div className="mt-4 text-lg font-semibold">
                                                    CPU {systemStatus?.cpu ? calculatePercentage(systemStatus.cpu.usage, systemStatus.cpu.total) : 0}%
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {/* {systemStatus?.cpu?.usage || 0}{systemStatus?.cpu?.unit} / {systemStatus?.cpu?.total || 0}{systemStatus?.cpu?.unit} */}
                                                    {systemStatus?.cpu?.usage || 0} / {systemStatus?.cpu?.total || 0}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                    <div className="relative text-center">
                                        {isMounted && (
                                            <>
                                                <ReactApexChart series={memoryConfig.series} options={memoryConfig.options} type="radialBar" height={150} />
                                                <div className="mt-4 text-lg font-semibold">
                                                    Memory {systemStatus?.memory ? calculatePercentage(systemStatus.memory.usage, systemStatus.memory.total) : 0}%
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {systemStatus?.memory?.usage || 0}{systemStatus?.memory?.unit} / {systemStatus?.memory?.total || 0}{systemStatus?.memory?.unit}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                    <div className="relative text-center">
                                        {isMounted && (
                                            <>
                                                <ReactApexChart series={diskConfig.series} options={diskConfig.options} type="radialBar" height={150} />
                                                <div className="mt-4 text-lg font-semibold">
                                                    Disk {systemStatus?.disk ? calculatePercentage(systemStatus.disk.usage, systemStatus.disk.total) : 0}%
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {systemStatus?.disk?.usage || 0}{systemStatus?.disk?.unit} / {systemStatus?.disk?.total || 0}{systemStatus?.disk?.unit}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <LoginHistoryTable />
                    <SystemErrorLogTable />
                    
                </div>
            </div>
        </>
    );
};

export default ComponentsDashboardSales;
