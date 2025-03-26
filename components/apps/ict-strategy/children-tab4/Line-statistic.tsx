import { IRootState } from '@/store';
import { useEffect, useState, useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';
import { GetStandardStructureDataDashboardResponse } from '@/types/icts/types';
import { useApiPortals } from '@/services/icts';
import { LINE_CHART_OPTIONS } from '@/components/common/graph/line-chart-option';
import { SecondaryFormButton } from '@/components/common/button/form';
import { LineCsvDownloader } from '../common/csv-downloader';
import LoadingDialog from '@/components/common/form/Loading';

let startYear = 1980;
const YEAR_OPTIONS: { value: string; label: string }[] = [];
const currentYear = new Date().getFullYear();
for (let year = currentYear; year >= startYear; year--) {
    YEAR_OPTIONS.push({ value: year.toString(), label: year.toString() });
}

interface StatisticsStat {
    [key: string]: string | number; // 동적 필드를 위한 인덱스 시그니처
}

const Tab4LineChart = () => {
    const isDark = useSelector((state: IRootState) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [isMounted, setIsMounted] = useState(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const [stats, setStats] = useState<StatisticsStat[]>([]);
    const [startYear, setStartYear] = useState<number>(new Date().getFullYear());
    const [endYear, setEndYear] = useState<number>(new Date().getFullYear());
    
    const { getStandardStructureDataDashboard } = useApiPortals();

    const fetchData = async () => {
        try {
            const response = await getStandardStructureDataDashboard({
                upCodeId: 112,
                startYear,
                endYear,
            });

            // 기술 분야 목록 추출
            const techTypes = Array.from(new Set(response.map(item => item.techDivName)));

            // 연도별, 기술분야별 데이터 가공
            const yearlyData = response.reduce((acc: { [key: string]: { [key: string]: number } }, curr) => {
                const year = curr.acceptedYear.toString();
                if (!acc[year]) {
                    acc[year] = {};
                    // 모든 기술분야에 대해 초기값 0 설정
                    techTypes.forEach(tech => {
                        acc[year][tech] = 0;
                    });
                }
                acc[year][curr.techDivName] = curr.count;
                return acc;
            }, {});

            // LINE_CHART_OPTIONS 형식에 맞게 데이터 변환
            const formattedStats = Object.entries(yearlyData).map(([year, counts]) => ({
                date: year,
                ...counts
            })).sort((a, b) => Number(a.date) - Number(b.date));

            setStats(formattedStats);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    useEffect(() => {
        fetchData();
    }, [startYear, endYear]);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const lineChart = useMemo(() => {
        if (!stats.length) return LINE_CHART_OPTIONS([], 'dashboard_monthly', '');
    
        const techTypes = Object.keys(stats[0]).filter(key => key !== 'date');
    
        const series = techTypes.map(tech => ({
            name: tech,
            data: stats.map(stat => stat[tech] as number),
        }));
    
        return {
            series,
            options: {
                ...LINE_CHART_OPTIONS(stats, 'dashboard_monthly', '').options,
                // xaxis: {
                //     categories: stats.map(stat => stat.date),
                //     tickPlacement: 'on', // 라벨을 데이터 포인트 중앙에 배치
                    // labels: {
                    //     offsetX: -10, // 왼쪽으로 약간 이동시켜 중앙 정렬 느낌 강화
                    // },
                // },
                legend: {
                    show: true,
                    position: 'top',
                    horizontalAlign: 'left',
                },
            },
        };
    }, [stats]);
        
    // CSV 다운로드 핸들러
    const handleCSVDownload = () => {
        if (!stats.length) return;
        
        const techTypes = Object.keys(stats[0]).filter(key => key !== 'date');
        const csvRows = [
            ['연도/분야', ...techTypes], // 헤더
            ...stats.map(stat => [
                stat.date,
                ...techTypes.map(tech => stat[tech])
            ])
        ];
        
        const csv = csvRows.map(row => row.join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `ICT_표준데이터_증감추이_${startYear}-${endYear}.csv`;
        link.click();
    };

    // SVG 다운로드 핸들러
    const handleSVGDownload = () => {
        const chartElement = document.querySelector('#lineChart .apexcharts-svg');
        if (chartElement) {
            const svgData = new XMLSerializer().serializeToString(chartElement as Node);
            const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(svgBlob);
            link.download = `ICT_표준데이터_증감추이_${startYear}-${endYear}.svg`;
            link.click();
        }
    };

    // PNG 다운로드 핸들러
    const handlePNGDownload = () => {
        setIsLoading(true);

        try {
            const chartElement = document.querySelector('#lineChart .apexcharts-svg');
            if (chartElement) {
                const svgData = new XMLSerializer().serializeToString(chartElement as Node);
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                const img = new Image();
                
                img.onload = () => {
                    canvas.width = img.width;
                    canvas.height = img.height;
                    ctx?.drawImage(img, 0, 0);
                    const link = document.createElement('a');
                    link.download = `ICT_표준데이터_증감추이_${startYear}-${endYear}.png`;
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

    return (
        <div className="">
            <div className="flex items-center justify-start mb-6">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">ICT 표준데이터 증감 추이</h1>

                <div className="flex items-center gap-2 ml-auto">
                    <select 
                        value={startYear} 
                        onChange={(e) => {
                            const value = Number(e.target.value);
                            if (value <= endYear) setStartYear(value);
                        }}
                        className="form-select rounded-md border border-gray-300 pl-3 pr-8 sm:w-[150px]"
                    >
                        {YEAR_OPTIONS.map(year => (
                            <option key={year.value} value={year.value}>
                                {year.label}
                            </option>
                        ))}
                    </select>
                    <div className="flex items-center justify-center text-2xl">~</div>
                    <select 
                        value={endYear} 
                        onChange={(e) => {
                            const value = Number(e.target.value);
                            if (value >= startYear) setEndYear(value);
                        }}
                        className="form-select rounded-md border border-gray-300 pl-3 pr-8 sm:w-[150px]"
                    >
                        {YEAR_OPTIONS.map(year => (
                            <option key={year.value} value={year.value}>
                                {year.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
            <div className="h-full rounded border border-gray-300 p-0">
                <div className="w-full p-5 border-b border-gray-300 bg-gray-100 dark:bg-gray-800">
                    <h2 className="text-xl font-semibold dark:text-white-light">
                        연도별 ICT 표준데이터 현황
                    </h2>
                </div>
                <div className="p-5">
                    {isMounted && (
                        <>
                            <ReactApexChart 
                                id="lineChart"
                                series={lineChart.series} 
                                options={{
                                    ...lineChart.options,
                                    chart: {
                                        ...lineChart.options.chart,
                                        toolbar: {
                                            show: true,
                                            tools: {
                                                download: true
                                            }
                                        }
                                    }
                                }} 
                                type="line" 
                                height={300} 
                                width={'100%'} 
                            />
                        </>
                    )}
                    <div className="mt-4 flex justify-center gap-2">
                        <LineCsvDownloader title="표준데이터 증감 추이" upCodeId={112} startYear={startYear} endYear={endYear} />
                        {/* <SecondaryFormButton type="button" text="SVG 다운로드" onClick={handleSVGDownload} /> */}
                        <SecondaryFormButton type="button" text="이미지 다운로드" onClick={handlePNGDownload} />
                    </div>
                </div>
            </div>
            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default Tab4LineChart;
