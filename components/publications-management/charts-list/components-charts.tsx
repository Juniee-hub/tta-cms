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

let today = new Date();
today.setHours(9, 0, 0, 0);

let SearchStartDateDaily = new Date(today);
SearchStartDateDaily.setDate(today.getDate() - 6);
let SearchEndDateDaily = new Date(today);

let SearchStartDateWeekly = new Date(today);
SearchStartDateWeekly.setDate(today.getDate() - 7 * 7);
let SearchEndDateWeekly = new Date(today);

let SearchStartDateMonthly = new Date(today);
SearchStartDateMonthly.setMonth(today.getMonth() - 5);
let SearchEndDateMonthly = new Date(today);

interface StatisticsStat {
    date: string;
    count: number;
}

let SearchStartDate = SearchStartDateDaily
let SearchEndDate = today;


const ComponentsCharts = ({ mainSectionId = 0, subSectionId = 0, type = 'daily', siteName = '' }: ChartProps) => {
    
    const [isMounted, setIsMounted] = useState(false);

    const { postGetPublicationStatsDaily, postGetPublicationStatsWeekly, postGetPublicationStatsMonthly, 
        postGetPublicationStatsDailyCsv, postGetPublicationStatsWeeklyCsv, postGetPublicationStatsMonthlyCsv } = useApiPortals();

    const [showDownloads, setShowDownloads] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const [Tab, setTab] = useState('daily');

    const [Stats, setStats] = useState<StatisticsStat[]>([]);

    const typeTitle = type === 'download' ? 'PDF 다운로드' : type === 'pdf-viewer' ? 'PDF 웹뷰어' : 'HTML 웹뷰어';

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

    const fetchPDFViewerStats = async () => {
        const request = {
            mainSectionId: mainSectionId,
            subSectionId: subSectionId,
            startDate: SearchStartDate.toISOString(),
            endDate: SearchEndDate.toISOString(),
            usage: 'pdf-viewer'
        }

        try {
            let response: GetPublicationStatsResponse = {} as GetPublicationStatsResponse;
            if (Tab === 'daily') {
                response = await postGetPublicationStatsDaily(request);
            } else if (Tab === 'weekly') {
                response = await postGetPublicationStatsWeekly(request);
            } else if (Tab === 'monthly') {
                response = await postGetPublicationStatsMonthly(request);
            }
            setStats(response.x.map((date, index) => ({
                date,
                count: response.y[index]
            })));
        } catch (error) {
            console.error('Error fetching PDF viewer stats:', error);
        }
    }

    const fetchHtmlViewerStats = async () => {
        const request = {
            mainSectionId: mainSectionId,
            subSectionId: subSectionId,
            startDate: SearchStartDate.toISOString(),
            endDate: SearchEndDate.toISOString(),
            usage: 'html-viewer'
        }
        try {
            let response: GetPublicationStatsResponse = {} as GetPublicationStatsResponse;
            if (Tab === 'daily') {
                response = await postGetPublicationStatsDaily(request);
            } else if (Tab === 'weekly') {
                response = await postGetPublicationStatsWeekly(request);
            } else if (Tab === 'monthly') {
                response = await postGetPublicationStatsMonthly(request);
            }
            setStats(response.x.map((date, index) => ({
                date,
                count: response.y[index]
            })));
        } catch (error) {
            console.error('Error fetching HTML viewer stats:', error);
        }
    }
    
    const fetchPDFdownloadStats = async () => {
        const request = {
            mainSectionId: mainSectionId,
            subSectionId: subSectionId,
            startDate: SearchStartDate.toISOString(),
            endDate: SearchEndDate.toISOString(),
            usage: 'download'
        }
        try {
            let response: GetPublicationStatsResponse = {} as GetPublicationStatsResponse;
            if (Tab === 'daily') {
                response = await postGetPublicationStatsDaily(request);
            } else if (Tab === 'weekly') {
                response = await postGetPublicationStatsWeekly(request);
            } else if (Tab === 'monthly') {
                response = await postGetPublicationStatsMonthly(request);
            }

            if (response?.x && response?.y) {
                setStats(response.x.map((date, index) => ({
                    date,
                    count: response.y[index]
                })));
            }
        } catch (error) {
            console.error('Error fetching PDF download stats:', error);
        }
    };
    
    useEffect(() => {
        DateChecker(Tab);
        fetchStats(type);
    }, []);
    
    useEffect(() => {
        SearchStartDate = Tab === 'daily' ? SearchStartDateDaily : Tab === 'weekly' ? SearchStartDateWeekly : SearchStartDateMonthly;
        DateChecker(Tab);
        fetchStats(type);
    }, [Tab]);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const fetchStats = async (type: string) => {
        
        if (type === 'download') {
            await fetchPDFdownloadStats();
        } else if (type === 'pdf-viewer') {
            await fetchPDFViewerStats();
        } else if (type === 'html-viewer') {
            await fetchHtmlViewerStats();
        } else if (type === 'all') {
            await fetchPDFViewerStats();
            await fetchHtmlViewerStats();
            await fetchPDFdownloadStats();
        }
    }

    const DateChecker = (tab: string) => {
        if (tab === 'daily') {
            SearchStartDate = SearchStartDateDaily
            SearchEndDate = SearchEndDateDaily
        } else if (tab === 'weekly') {
            SearchStartDate = SearchStartDateWeekly
            SearchEndDate = SearchEndDateWeekly
        } else if (tab === 'monthly') {
            SearchStartDate = SearchStartDateMonthly
            SearchEndDate = SearchEndDateMonthly
        }
    }

    const handleDownload = async (type: string) => {

        const request = {
            mainSectionId: mainSectionId,
            subSectionId: subSectionId,
            startDate: SearchStartDate.toISOString(),
            endDate: SearchEndDate.toISOString(),
            usage: type
        }

        setIsLoading(true);
        if (Tab === 'daily') {
            const response = await postGetPublicationStatsDailyCsv(request);
            downloadCsv(response, type);
        } else if (Tab === 'weekly') {
            const response = await postGetPublicationStatsWeeklyCsv(request);
            downloadCsv(response, type);
        } else if (Tab === 'monthly') {
            const response = await postGetPublicationStatsMonthlyCsv(request);
            downloadCsv(response, type);
        }
        setIsLoading(false);
    }

    const downloadCsv = (res: { blob: Blob; fileName: string }, type: string) => {
        try {
            let fileName = res.fileName;
            if (!fileName) {
                if (type === 'download') {
                    fileName = `${siteName} PDF 다운로드 ${Tab === 'daily' ? '일별' : Tab === 'weekly' ? '주별' : '월별'}통계 (${SearchStartDate.toISOString().split('T')[0]}-${SearchEndDate.toISOString().split('T')[0]}) ${new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replaceAll(" ", "")}.csv`
                } else if (type === 'pdf-viewer') {
                    fileName = `${siteName} PDF 웹뷰어 ${Tab === 'daily' ? '일별' : Tab === 'weekly' ? '주별' : '월별'}통계 (${SearchStartDate.toISOString().split('T')[0]}-${SearchEndDate.toISOString().split('T')[0]}) ${new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replaceAll(" ", "")}.csv`
                } else if (type === 'html-viewer') {
                    fileName = `${siteName} HTML 웹뷰어 ${Tab === 'daily' ? '일별' : Tab === 'weekly' ? '주별' : '월별'}통계 (${SearchStartDate.toISOString().split('T')[0]}-${SearchEndDate.toISOString().split('T')[0]}) ${new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replaceAll(" ", "")}.csv`
                }
            }

            const link = document.createElement('a');
            link.href = URL.createObjectURL(res.blob);
            link.download = fileName;
            link.click();
            URL.revokeObjectURL(link.href);
        } catch (error) {
            console.error('Error:', error);
        }
    }
        
    const LineChart = (type: string) => {

        let data: StatisticsStat[] = [];
        let title: string = '';
        
        data = Stats;
        if (type === 'download') {
            title = 'PDF 다운로드 수';
        } else if (type === 'pdf-viewer') {
            title = 'PDF 웹뷰어 실행 수';
        } else if (type === 'html-viewer') {
            title = 'HTML 웹뷰어 실행 수';
        }

        const chartType = Tab === 'daily' ? 'publication_daily' : 
                        Tab === 'weekly' ? 'publication_weekly' : 
                        'publication_monthly';

        return LINE_CHART_OPTIONS(data, chartType, title);
    };

    const typeButton = (activeTab: string, setActiveTab: (tab: string) => void) => {
        return (
            <ul className="flex gap-3">
                <li
                    className={`cursor-pointer rounded-sm px-3 py-1 ${activeTab === "daily" ? "bg-primary text-white" : "bg-gray-100 dark:bg-gray-800"}`}
                    onClick={() => setActiveTab("daily")}
                >
                    일별
                </li>
                <li
                    className={`cursor-pointer rounded-sm px-3 py-1 ${activeTab === "weekly" ? "bg-primary text-white" : "bg-gray-100 dark:bg-gray-800"}`}
                    onClick={() => setActiveTab("weekly")}
                >
                    주별
                </li>
                <li
                    className={`cursor-pointer rounded-sm px-3 py-1 ${activeTab === "monthly" ? "bg-primary text-white" : "bg-gray-100 dark:bg-gray-800"}`}
                    onClick={() => setActiveTab("monthly")}
                >
                    월별
                </li>
            </ul>
        )
    }

    // const datePickerType = (type: string, startDate: Date, setStartDate: (date: Date) => void, endDate: Date, setEndDate: (date: Date) => void) => {
    const datePickerType = (type: string) => {
        return (
            <div className="flex flex-row gap-3 sm:flex-row items-center justify-center">
                <span>기간 설정</span>
                <DatePicker
                className="w-32"
                onChange={(date) => 
                    SearchStartDate = date
                }
                value={SearchStartDate.toISOString()}
                />
                <span>~</span>
                <DatePicker
                    className="w-32"
                    onChange={(date) => 
                        SearchEndDate = date
                    }
                    value={SearchEndDate.toISOString()}
                />
                <SearchFormButton
                    text="조회"
                    onClick={() => {
                        fetchStats(type)
                    }}
                />
            </div>
        )
    }

    // 차트 다운로드 핸들러 추가
    const handleChartDownload = (chartId: string, stats: StatisticsStat[], title: string) => {
        // CSV 다운로드
        const handleCSV = () => {
            const csvRows = [
                ['조회일', '다운로드 수'],
                ...stats.map(stat => [stat.date, stat.count])
            ];
            const csv = csvRows.map(row => row.join(',')).join('\n');
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${title}_${SearchStartDate.toISOString().split('T')[0]}_${SearchEndDate.toISOString().split('T')[0]} 통계.csv`;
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
                link.download = `${title}_${SearchStartDate.toISOString().split('T')[0]}_${SearchEndDate.toISOString().split('T')[0]} 통계.svg`;
                link.click();
                URL.revokeObjectURL(link.href);
            }
        };

        // PNG 다운로드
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
                        ctx!.fillStyle = "white";
                        ctx!.fillRect(0, 0, canvas.width, canvas.height);
                        ctx?.drawImage(img, 0, 0);
                        const link = document.createElement('a');
                        link.download = `${title}_${SearchStartDate.toISOString().split('T')[0]}_${SearchEndDate.toISOString().split('T')[0]} 통계.png`;
                        link.href = canvas.toDataURL('image/png');
                        link.click();
                    };
                    
                    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
                }
            } catch (error) {
                console.error('Error:', error);
            }
            setIsLoading(false);
        };

        return { handleCSV, handleSVG, handlePNG };
    };

    return (
        <div className="rounded-lg border border-gray-300 bg-white p-6 dark:bg-black">
            <>
                <StatisticsChartButton 
                    text={typeTitle}
                    onClick={() => setShowDownloads(!showDownloads)}
                    className="tta-btn tta-btn--md tta-btn-tertiary mb-2"
                    show={showDownloads}
                />
            </>

            {showDownloads && (
                <>
                    <div className="mb-3 flex flex-col items-center justify-between gap-3 sm:flex-row">

                        {typeButton(Tab, setTab)}

                        {/* {datePickerType('download', PDFdownloadStartDate, setPDFdownloadStartDate, PDFdownloadEndDate, setPDFdownloadEndDate)} */}
                        {datePickerType(type)}

                    </div>
                    <div className="mb-6 grid gap-y-6 sm:gap-x-6 sm:gap-y-0">
                        <div className="h-full rounded border border-gray-300 p-0">
                            <div className="w-full p-5 border-b border-gray-300 bg-gray-100 dark:bg-gray-800">
                                <h2 className="text-xl font-semibold dark:text-white-light ltr:text-left rtl:text-right">
                                    {typeTitle}
                                </h2>
                            </div>

                            <div className="p-5">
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
                                            <SecondaryFormButton 
                                                onClick={() => handleDownload(type)}
                                                text="CSV 다운로드"
                                            />

                                            <SecondaryFormButton 
                                                onClick={() => handleChartDownload(`chart_${type}`, Stats, typeTitle).handlePNG()} 
                                                text="이미지 다운로드" 
                                            />
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </>
            )}
            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default ComponentsCharts;
