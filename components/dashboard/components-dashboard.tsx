'use client';

import { IRootState } from '@/store';
import { useEffect, useState, useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';
import { useApiPortals } from '@/services/portals';
import { GetOsStatsResponse, GetBrowserStatsResponse, GetSystemStatusResponse } from '@/types/portals/types';
import LoginHistoryTable from './login-log';
import SystemErrorLogTable from './system-error-log';
import { FIXED_COLORS } from '@/components/common/color/color';
import { LINE_CHART_OPTIONS } from '@/components/common/graph/line-chart-option';
import { SecondaryFormButton } from '@/components/common/button/form';
import LoadingDialog from '@/components/common/form/Loading';

interface VisitorStat {
    date: string;
    count: number;
}

const ComponentsDashboardSales = () => {

    const { postGetVisitorStatsDaily, postGetVisitorStatsWeekly, postGetVisitorStatsMonthly,
        postGetVisitorStatsDailyCsv, postGetVisitorStatsWeeklyCsv, postGetVisitorStatsMonthlyCsv,
        postGetOsStats, postGetBrowserStats, postGetSystemStatus,
    } = useApiPortals();

    const [isMounted, setIsMounted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [dailyStats, setDailyStats] = useState<VisitorStat[]>([]);
    const [weeklyStats, setWeeklyStats] = useState<VisitorStat[]>([]);
    const [monthlyStats, setMonthlyStats] = useState<VisitorStat[]>([]);
    
    const [osStats, setOsStats] = useState<GetOsStatsResponse[]>([]);
    const [browserStats, setBrowserStats] = useState<GetBrowserStatsResponse[]>([]);
    const [systemStatus, setSystemStatus] = useState<GetSystemStatusResponse>({} as GetSystemStatusResponse);

    const sidebar = useSelector((state: IRootState) => state.themeConfig.sidebar);

    const [chartKey, setChartKey] = useState(0);

    useEffect(() => {
        setChartKey(prev => prev + 1);
        
        const timer = setTimeout(() => {
            window.dispatchEvent(new Event('resize'));
        }, 300);

        return () => clearTimeout(timer);
    }, [sidebar]);


    useEffect(() => {
        setIsMounted(true);
        fetchStats();
    }, []);

    useEffect(() => {
        fetchSystemStats();

        const interval = setInterval(() => {
            fetchSystemStats('cpu');
        }, 5000);
        return () => clearInterval(interval);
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
                    count: dailyData.y[index]
                })));
            }
            if (weeklyData?.x && weeklyData?.y) {
                setWeeklyStats(weeklyData.x.map((date, index) => ({
                    date,
                    count: weeklyData.y[index]
                })));
            }
            if (monthlyData?.x && monthlyData?.y) {
                setMonthlyStats(monthlyData.x.map((date, index) => ({
                    date,
                    count: monthlyData.y[index]
                })));
            }
        } catch (error) {
            console.log('Error fetching stats:', error);
        }
    };

    const fetchSystemStats = async (type="") => {
        try {
            if (!type) {
                const [osData, browserData, systemData] = await Promise.all([
                    postGetOsStats({}),
                    postGetBrowserStats({}),
                    postGetSystemStatus({})
            ]);
            
                if (Array.isArray(osData)) setOsStats(osData);
                if (Array.isArray(browserData)) setBrowserStats(browserData);
                if (systemData) setSystemStatus(systemData);
            } else if (type === 'cpu') {
                const systemData = await postGetSystemStatus({});
                setSystemStatus(systemData);
            }
        } catch (error) {
            console.log('Error fetching system stats:', error);
        }
    };

    const dailyChart: any = LINE_CHART_OPTIONS(dailyStats, 'dashboard_daily', '접속자 수');

    const weeklyChart: any = LINE_CHART_OPTIONS(weeklyStats, 'dashboard_weekly', '접속자 수');

    const monthlyChart: any = LINE_CHART_OPTIONS(monthlyStats, 'dashboard_monthly', '접속자 수');

    const osChartConfig = useMemo(() => ({
        series: osStats.map((stat: any) => stat.totalCount) || [],
        options: {
            chart: {
                type: 'pie' as const,
                height: 300
            },
            labels: osStats.map((stat: any) => stat.os) || [],
            colors: FIXED_COLORS,
            legend: {
                position: 'bottom' as const,
                fontSize: '14px'
            },
            dataLabels: {
                enabled: true,
                formatter: function(val: number) {
                    return parseFloat(val.toFixed(2)) + '%';
                }
            }
        }
    }), [osStats]);

    const browserChartConfig = useMemo(() => ({
        series: browserStats.map((stat: any) => stat.totalCount) || [],
        options: {
            chart: {
                type: 'pie' as const,
                height: 300
            },
            labels: browserStats.map((stat: any) => stat.browser) || [],
            colors: FIXED_COLORS,
            legend: {
                position: 'bottom' as const,
                fontSize: '14px'
            },
            dataLabels: {
                enabled: true,
                formatter: function(val: number) {
                    return parseFloat(val.toFixed(2)) + '%';
                }
            }
        }
    }), [browserStats]);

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

    const handleDownload = async (type: string) => {
        setIsLoading(true);
        if (type === 'daily') {
            const response = await postGetVisitorStatsDailyCsv()
            downloadCsv(response, '일별 접속자');
        } else if (type === 'weekly') {
            const response = await postGetVisitorStatsWeeklyCsv()
            downloadCsv(response, '주간 접속자');
        } else if (type === 'monthly') {
            const response = await postGetVisitorStatsMonthlyCsv()
            downloadCsv(response, '월간 접속자');
        }
        setIsLoading(false);
    };

    const downloadCsv = (res: {blob: Blob, fileName: string}, fileName: string) => {
        try {
            const blob = new Blob([res.blob], { type: 'application/octet-stream' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = res.fileName || `${fileName} 현황 (${new Date().toISOString().split('T')[0].replaceAll("-", "")}).csv`;
            link.click();
            URL.revokeObjectURL(link.href);
        } catch (error) {
            console.log('Error:', error);
        }
    }

    return (
        <>
            <div>
                <div>
                    <div className="mb-6 grid grid-cols-2 gap-6">
                        <div className="panel">
                            <h4 className="mb-5 text-xl font-semibold dark:text-white-light">접속자 현황</h4>
                            <div className="mb-5 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
                                <div className="flex justify-between">
                                    <h5 className="text-lg font-semibold dark:text-white-light">일별 접속자 (단위: 기준 7일)</h5>
                                    <div className="flex justify-center gap-2">
                                        <SecondaryFormButton onClick={() => handleDownload('daily')} text = 'CSV 다운로드' />
                                    </div>
                                </div>
                                <div className="relative">
                                    {isMounted && (
                                        <ReactApexChart id="dailyChart" series={dailyChart.series} options={dailyChart.options} type="line" height={200} />
                                    )}
                                </div>
                            </div>
                            <div className="mb-5 mt-5 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
                                <div className="flex justify-between">
                                    <h5 className="text-lg font-semibold dark:text-white-light">주간 접속자 (지난 8주)</h5>
                                    <div className="flex justify-center gap-2">
                                        <SecondaryFormButton onClick={() => handleDownload('weekly')} text = 'CSV 다운로드' />
                                    </div>
                                </div>
                                <div className="relative">
                                    {isMounted && (
                                        <ReactApexChart id="weeklyChart" series={weeklyChart.series} options={weeklyChart.options} type="line" height={200} />
                                    )}
                                </div>
                            </div>
                            <div className="mb-5 mt-5 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
                                <div className="flex justify-between">
                                    <h5 className="text-lg font-semibold dark:text-white-light">월간 접속자 (지난 6개월)</h5>
                                    <div className="flex justify-center gap-2">
                                        <SecondaryFormButton onClick={() => handleDownload('monthly')} text = 'CSV 다운로드' />
                                    </div>
                                </div>
                                <div className="relative">
                                    {isMounted && (
                                        <ReactApexChart id="monthlyChart" series={monthlyChart.series} options={monthlyChart.options} type="line" height={200} />
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="panel">
                                <h4 className="mb-5 text-xl font-semibold dark:text-white-light">정보성 데이터 카드뷰</h4>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
                                        <h5 className="mb-4 text-lg font-semibold dark:text-white-light">운영체제별 접속 추이</h5>
                                        <div className="relative">
                                            {isMounted && (
                                                <ReactApexChart id="osChart" series={osChartConfig.series} options={osChartConfig.options} type="pie" height={300} />
                                            )}
                                        </div>
                                    </div>
                                    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
                                        <h5 className="mb-4 text-lg font-semibold dark:text-white-light">브라우저별 접속 추이</h5>
                                        <div className="relative">
                                            {isMounted && (
                                                <ReactApexChart id="browserChart" series={browserChartConfig.series} options={browserChartConfig.options} type="pie" height={300} />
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
                                                <ReactApexChart series={cpuConfig.series} options={cpuConfig.options} type="radialBar" height={300} />
                                                <div className="mt-4 text-lg font-semibold">
                                                    CPU {systemStatus?.cpu ? calculatePercentage(systemStatus.cpu.usage, systemStatus.cpu.total) : 0}%
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {systemStatus?.cpu?.usage || 0} / {systemStatus?.cpu?.total || 0}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                    <div className="relative text-center">
                                        {isMounted && (
                                            <>
                                                <ReactApexChart series={memoryConfig.series} options={memoryConfig.options} type="radialBar" height={300} />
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
                                                <ReactApexChart series={diskConfig.series} options={diskConfig.options} type="radialBar" height={300} />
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

            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default ComponentsDashboardSales;
