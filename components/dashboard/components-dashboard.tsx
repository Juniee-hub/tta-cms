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

    // sidebar 상태 감지
    const sidebar = useSelector((state: IRootState) => state.themeConfig.sidebar);

    // 차트 리렌더링을 위한 상태 추가
    const [chartKey, setChartKey] = useState(0);

    // sidebar 상태 변경 감지
    useEffect(() => {
        // 차트 리렌더링을 위한 key 변경
        setChartKey(prev => prev + 1);
        
        // 차트가 완전히 리렌더링될 때까지 약간의 지연 추가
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
            console.error('Error fetching stats:', error);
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
            console.error('Error fetching system stats:', error);
        }
    };

    //Total Orders
    const dailyChart: any = LINE_CHART_OPTIONS(dailyStats, 'dashboard_daily', '접속자 수');

    const weeklyChart: any = LINE_CHART_OPTIONS(weeklyStats, 'dashboard_weekly', '접속자 수');

    const monthlyChart: any = LINE_CHART_OPTIONS(monthlyStats, 'dashboard_monthly', '접속자 수');

    const osChartConfig = useMemo(() => ({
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
    }), [osStats]);

    const browserChartConfig = useMemo(() => ({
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
            const blob = new Blob([res.blob], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = res.fileName || `${fileName} 현황 (${new Date().toISOString().split('T')[0].replaceAll("-", "")}).csv`;
            link.click();
            URL.revokeObjectURL(link.href);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    // 라인 차트 다운로드 핸들러 수정
    const handleLineChartDownload = (chartId: string, stats: VisitorStat[], title: string) => {
        // CSV 다운로드 (기존 코드 유지)
        const handleCSV = () => {
            const csvRows = [
                ['접속일', '접속자 수'],
                ...stats.map(stat => [stat.date, stat.count])
            ];
            const csv = csvRows.map(row => row.join(',')).join('\n');
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${title}_${new Date().toISOString().split('T')[0]}.csv`;
            link.click();
            URL.revokeObjectURL(link.href);
        };

        // SVG 다운로드
        const handleSVG = () => {
            const chartElement = document.querySelector(`#${chartId} .apexcharts-svg`);
            if (chartElement) {
                const svgData = new XMLSerializer().serializeToString(chartElement);
                const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = `${title}_${new Date().toISOString().split('T')[0]}.svg`;
                link.click();
                URL.revokeObjectURL(link.href);
            }
        };

        // PNG 다운로드
        const handlePNG = () => {
            const chartElement = document.querySelector(`#${chartId} .apexcharts-svg`);
            if (chartElement) {
                const svgData = new XMLSerializer().serializeToString(chartElement);
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                const img = new Image();
                
                img.onload = () => {
                    canvas.width = img.width;
                    canvas.height = img.height;
                    ctx?.drawImage(img, 0, 0);
                    const link = document.createElement('a');
                    link.download = `${title}_${new Date().toISOString().split('T')[0]}.png`;
                    link.href = canvas.toDataURL('image/png');
                    link.click();
                };
                
                img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
            }
        };

        return { handleCSV, handleSVG, handlePNG };
    };

    // 파이 차트 다운로드 핸들러도 동일한 방식으로 수정
    const handlePieChartDownload = (chartId: string, data: any[], labelKey: string, valueKey: string, title: string) => {
        // CSV 다운로드 (기존 코드 유지)
        const handleCSV = () => {
            const csvRows = [
                ['항목', '값'],
                ...data.map(item => [item[labelKey], item[valueKey]])
            ];
            const csv = csvRows.map(row => row.join(',')).join('\n');
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${title}_${new Date().toISOString().split('T')[0]}.csv`;
            link.click();
            URL.revokeObjectURL(link.href);
        };

        // SVG & PNG 다운로드 함수는 라인차트와 동일한 로직 사용
        const { handleSVG, handlePNG } = handleLineChartDownload(chartId, [], title);

        return { handleCSV, handleSVG, handlePNG };
    };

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
                                        {/* <EditButton onClick={() => handleLineChartDownload('dailyChart', dailyStats, '일별_접속자').handlePNG()} text="이미지 다운로드" /> */}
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
                                        {/* <EditButton onClick={() => handleLineChartDownload('weeklyChart', weeklyStats, '주간_접속자').handlePNG()} text="이미지 다운로드" /> */}
                                        <SecondaryFormButton onClick={() => handleDownload('weekly')} text = 'CSV 다운로드' />
                                    </div>
                                </div>
                                {/* <div className="flex justify-between">
                                    <button className="btn btn-primary" onClick={() => handleDownload('weekly')}>주간 접속자 다운로드</button>
                                </div> */}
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
                                        {/* <EditButton onClick={() => handleLineChartDownload('monthlyChart', monthlyStats, '월간_접속자').handlePNG()} text="이미지 다운로드" /> */}
                                        <SecondaryFormButton onClick={() => handleDownload('monthly')} text = 'CSV 다운로드' />
                                    </div>
                                </div>
                                {/* <div className="flex justify-between">
                                    <button className="btn btn-primary" onClick={() => handleDownload('monthly')}>월간 접속자 다운로드</button>
                                </div> */}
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
                                        {/* <div className="mt-4 flex justify-center gap-2">
                                            <SecondaryFormButton onClick={() => handlePieChartDownload('osChart', osStats, 'os', 'totalCount', '운영체제_통계').handleCSV()} text="CSV 다운로드" />
                                            <SecondaryFormButton onClick={() => handlePieChartDownload('osChart', osStats, 'os', 'totalCount', '운영체제_통계').handlePNG()} text="이미지 다운로드" />
                                        </div> */}
                                    </div>
                                    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
                                        <h5 className="mb-4 text-lg font-semibold dark:text-white-light">브라우저별 접속 추이</h5>
                                        <div className="relative">
                                            {isMounted && (
                                                <ReactApexChart id="browserChart" series={browserChartConfig.series} options={browserChartConfig.options} type="pie" height={300} />
                                            )}
                                        </div>
                                        {/* <div className="mt-4 flex justify-center gap-2">
                                            <SecondaryFormButton onClick={() => handlePieChartDownload('browserChart', browserStats, 'browser', 'totalCount', '브라우저_통계').handleCSV()} text="CSV 다운로드" />
                                            <SecondaryFormButton onClick={() => handlePieChartDownload('browserChart', browserStats, 'browser', 'totalCount', '브라우저_통계').handlePNG()} text="이미지 다운로드" />
                                        </div> */}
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
                                                    {/* {systemStatus?.cpu?.usage || 0}{systemStatus?.cpu?.unit} / {systemStatus?.cpu?.total || 0}{systemStatus?.cpu?.unit} */}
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
