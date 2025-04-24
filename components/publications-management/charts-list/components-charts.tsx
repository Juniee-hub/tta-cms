'use client';
import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import DatePicker from '@/components/common/datepicker/date-picker';
import { useApiPortals } from '@/services/portals';
import { GetPublicationStatsResponse } from '@/types/portals/types';
import { ApexOptions } from 'apexcharts';
import { DownloadFormButton, SearchFormButton, StatisticsChartButton, SecondaryFormButton } from '@/components/common/button/form';
import { LINE_CHART_OPTIONS } from '@/components/common/graph/line-chart-option';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import LoadingDialog from '@/components/common/form/Loading';

interface ChartProps {
    mainSectionId?: number;
    subSectionId?: number;
    type: string;
    siteName?: string;
}

interface StatisticsStat {
    date: string;
    count: number;
}

const ComponentsCharts = ({ mainSectionId = 0, subSectionId = 0, type = 'daily', siteName = '' }: ChartProps) => {
    const today = new Date();
    today.setHours(9, 0, 0, 0);

    const [Tab, setTab] = useState('daily');
    const [dailyStartDate, setDailyStartDate] = useState(new Date(today.setDate(today.getDate() - 6)));
    const [dailyEndDate, setDailyEndDate] = useState(new Date());

    const [weeklyStartDate, setWeeklyStartDate] = useState(new Date(today.setDate(today.getDate() - 7 * 7)));
    const [weeklyEndDate, setWeeklyEndDate] = useState(new Date());

    const [monthlyStartDate, setMonthlyStartDate] = useState(new Date(new Date().setMonth(new Date().getMonth() - 5)));
    const [monthlyEndDate, setMonthlyEndDate] = useState(new Date());

    const getCurrentDateRange = () => {
        if (Tab === 'daily') return { startDate: dailyStartDate, endDate: dailyEndDate };
        if (Tab === 'weekly') return { startDate: weeklyStartDate, endDate: weeklyEndDate };
        return { startDate: monthlyStartDate, endDate: monthlyEndDate };
    };

    const {
        postGetPublicationStatsDaily, postGetPublicationStatsWeekly, postGetPublicationStatsMonthly,
        postGetPublicationStatsDailyCsv, postGetPublicationStatsWeeklyCsv, postGetPublicationStatsMonthlyCsv
    } = useApiPortals();

    const sidebar = useSelector((state: IRootState) => state.themeConfig.sidebar);

    const [showDownloads, setShowDownloads] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [Stats, setStats] = useState<StatisticsStat[]>([]);
    const [chartKey, setChartKey] = useState(0);

    const typeTitle = type === 'download' ? 'PDF 다운로드' : type === 'pdf-viewer' ? 'PDF 웹뷰어' : 'HTML 웹뷰어';

    useEffect(() => {
        setChartKey(prev => prev + 1);
        const timer = setTimeout(() => window.dispatchEvent(new Event('resize')), 300);
        return () => clearTimeout(timer);
    }, [sidebar]);

    useEffect(() => {
        fetchStats(type);
    }, []);

    useEffect(() => {
        fetchStats(type);
    }, [Tab]);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const fetchStats = async (type: string) => {
        const { startDate, endDate } = getCurrentDateRange();
        const request = {
            mainSectionId,
            subSectionId,
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
            usage: type
        };

        try {
            let response: GetPublicationStatsResponse;
            if (Tab === 'daily') {
                response = await postGetPublicationStatsDaily(request);
            } else if (Tab === 'weekly') {
                response = await postGetPublicationStatsWeekly(request);
            } else {
                response = await postGetPublicationStatsMonthly(request);
            }

            setStats(response.x.map((date, index) => ({
                date,
                count: response.y[index]
            })));
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const handleDownload = async (type: string) => {
        const { startDate, endDate } = getCurrentDateRange();
        const request = {
            mainSectionId,
            subSectionId,
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
            usage: type
        };

        setIsLoading(true);
        let response;
        if (Tab === 'daily') {
            response = await postGetPublicationStatsDailyCsv(request);
        } else if (Tab === 'weekly') {
            response = await postGetPublicationStatsWeeklyCsv(request);
        } else {
            response = await postGetPublicationStatsMonthlyCsv(request);
        }

        downloadCsv(response, type);
        setIsLoading(false);
    };

    const downloadCsv = (res: { blob: Blob; fileName: string }, type: string) => {
        const { startDate, endDate } = getCurrentDateRange();
        let fileName = res.fileName || `${siteName} ${typeTitle} ${Tab} 통계 (${startDate.toISOString().split('T')[0]}-${endDate.toISOString().split('T')[0]}).csv`;

        const link = document.createElement('a');
        link.href = URL.createObjectURL(res.blob);
        link.download = fileName;
        link.click();
        URL.revokeObjectURL(link.href);
    };

    const datePickerType = () => {
        const { startDate, endDate } = getCurrentDateRange();
        const onStartChange = (date: Date) => {
            if (Tab === 'daily') setDailyStartDate(date);
            else if (Tab === 'weekly') setWeeklyStartDate(date);
            else setMonthlyStartDate(date);
        };

        const onEndChange = (date: Date) => {
            if (Tab === 'daily') setDailyEndDate(date);
            else if (Tab === 'weekly') setWeeklyEndDate(date);
            else setMonthlyEndDate(date);
        };

        return (
            <div className="flex gap-3 items-center">
                <span>기간 설정</span>
                <DatePicker className="w-32" value={startDate.toISOString()} onChange={onStartChange} />
                <span>~</span>
                <DatePicker className="w-32" value={endDate.toISOString()} onChange={onEndChange} />
                <SearchFormButton text="조회" onClick={() => fetchStats(type)} />
            </div>
        );
    };

    const LineChart = (type: string) => {
        let title = '';
        if (type === 'download') title = 'PDF 다운로드 수';
        else if (type === 'pdf-viewer') title = 'PDF 웹뷰어 실행 수';
        else if (type === 'html-viewer') title = 'HTML 웹뷰어 실행 수';

        const chartType = Tab === 'daily' ? 'publication_daily' : Tab === 'weekly' ? 'publication_weekly' : 'publication_monthly';
        return LINE_CHART_OPTIONS(Stats, chartType, title);
    };
    
    const handleChartDownload = (chartId: string, title: string) => {
        const handlePNG = () => {
            setIsLoading(true);
            try {
                const chartElement = document.querySelector(`#${chartId} .apexcharts-svg`);
                if (chartElement) {
                    const svgData = new XMLSerializer().serializeToString(chartElement);
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    const img = new Image();
    
                    img.onload = () => {
                        canvas.width = img.width;
                        canvas.height = img.height;
                        ctx!.fillStyle = 'white';
                        ctx!.fillRect(0, 0, canvas.width, canvas.height);
                        ctx?.drawImage(img, 0, 0);
    
                        const { startDate, endDate } = getCurrentDateRange();
                        const start = startDate.toISOString().split('T')[0];
                        const end = endDate.toISOString().split('T')[0];
                        const link = document.createElement('a');
                        link.download = `${title}_${start}_${end}_통계.png`;
                        link.href = canvas.toDataURL('image/png');
                        link.click();
                        setIsLoading(false);
                    };
    
                    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
                } else {
                    setIsLoading(false);
                }
            } catch (error) {
                console.log('Error downloading chart image:', error);
                setIsLoading(false);
            }
        };
    
        return { handlePNG };
    };
    
    return (
        <div className="rounded-lg border bg-white p-6 dark:bg-black">
            <StatisticsChartButton text={typeTitle} onClick={() => setShowDownloads(!showDownloads)} className="mb-2" show={showDownloads} />

            {showDownloads && (
                <>
                    <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:justify-between items-center">
                        <ul className="flex gap-3">
                            {['daily', 'weekly', 'monthly'].map((item) => (
                                <li key={item}
                                    className={`cursor-pointer rounded-sm px-3 py-1 ${Tab === item ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-800'}`}
                                    onClick={() => setTab(item)}
                                >
                                    {item === 'daily' ? '일별' : item === 'weekly' ? '주별' : '월별'}
                                </li>
                            ))}
                        </ul>
                        {datePickerType()}
                    </div>

                    <div className="border rounded p-5">
                        <h2 className="text-xl font-semibold mb-4">{typeTitle}</h2>
                        {isMounted && (
                            <>
                                <ReactApexChart
                                    id={`chart_${type}`}
                                    series={LineChart(type).series}
                                    options={LineChart(type).options as ApexOptions}
                                    type="line"
                                    height={270}
                                />
                                <div className="mt-4 flex justify-center gap-2">
                                    <SecondaryFormButton onClick={() => handleDownload(type)} text="CSV 다운로드" />
                                    <SecondaryFormButton 
                                        onClick={() => handleChartDownload(`chart_${type}`, typeTitle).handlePNG()} 
                                        text="이미지 다운로드" 
                                    />
                                </div>
                            </>
                        )}
                    </div>
                </>
            )}
            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default ComponentsCharts;
