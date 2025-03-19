import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';

import { useApiPortals } from '@/services/icts';
import { DataReport, Purpose, UserActivity, VisitorAffiliation } from '@/types/icts/types';
import { ApexOptions } from 'apexcharts';
import { FIXED_COLORS } from '@/components/common/color/color';
import DatePicker from '@/components/common/datepicker/date-picker';
import { SecondaryFormButton } from '@/components/common/button/form';
import { PieChartCsvDownloader } from '../common/csv-downloader';
interface ComponentsTab5PieChartProps {
    task: string;
    type?: string;
}

const Tab5PieChart: React.FC<ComponentsTab5PieChartProps> = ({ task, type = 'day' }) => {
    
    const title = task === 'userActivity' ? '이용자 통계' : task === 'dataReport' ? '데이터 보고서 다운로드 통계' : task === 'visitorAffiliation' ? '방문자 소속 조직' : '데이터 활용 목적';

    const [today, setToday] = useState<Date>(new Date(new Date().toISOString()))
    
    const [isMounted, setIsMounted] = useState<boolean>(false);
    
    const { getUserActivity, getDataReport, getVisitorAffiliation, getPurpose, 
        getPurposeCsv, getDataReportCsv, getUserActivityCsv, getVisitorAffiliationCsv } = useApiPortals();

    const [StatisticData, setStatisticData] = useState<DataReport[] | UserActivity[] | VisitorAffiliation[] | Purpose[]>([]);

    const [useType, setUseType] = useState<string>(type);

    const fetchStatisticData = async () => {
        let date = ''
        
        if (task === 'userActivity') {
            date = today.toISOString().split('T')[0].replace(/-/g, '')
            // date = "20250225"
        } else if (task === 'dataReport') {
            date = today.toISOString().split('T')[0].replace(/-/g, '')
            // date = "20250225"
        } else if (task === 'visitorAffiliation') {
            date = today.toISOString().split('T')[0]
            // date = "2025-02-25"
        } else if (task === 'purpose') {
            date = today.toISOString().split('T')[0]
            // date = "2025-02-25"
        }

        const request = {
            type: useType,
            date: date,
        }

        try {
            if (task === 'userActivity') {
                const response = await getUserActivity(request);
                setStatisticData(response);
            } else if (task === 'dataReport') {
                const response = await getDataReport(request);
                setStatisticData(response);
            } else if (task === 'visitorAffiliation') {
                const response = await getVisitorAffiliation(request);
                console.log(11111111111, response)
                setStatisticData(response);
            } else if (task === 'purpose') {
                const response = await getPurpose(request);
                console.log(11111111111, response)
                setStatisticData(response);
            }
            

        } catch (error) {
            console.error('Error fetching user activity:', error);
        }
    }

    useEffect(() => {
        fetchStatisticData();
    }, [useType]);

    useEffect(() => {
        setIsMounted(true);
        fetchStatisticData();
    }, []);

    // pieChartOptions
    const pieChart = {
        series: [100], // 기본값 설정
        options: {
            chart: {
                type: 'pie' as const,
                height: 300,
                fontFamily: 'Nunito, sans-serif',
            },
            labels: ['데이터 없음'],
            colors: ['#E0E0E0'],
            legend: {
                position: 'bottom',
                fontSize: '14px',
                formatter: function(seriesName: string, opts?: any) {
                    return seriesName
                }
            },
            dataLabels: {
                enabled: false
            },
            tooltip: {
                enabled: false,
                y: {
                    formatter: function(value: number) {
                        return `${value}건`
                    }
                }
            },
            plotOptions: {
                pie: {
                    donut: {
                        size: '0%'
                    }
                }
            }
        }
    };

    // 데이터가 있을 때만 차트 옵션 업데이트
    if (StatisticData && StatisticData.length > 0) {
        const series = StatisticData.map(item => Number(item.count));
        const labels = StatisticData.map(item => 
            task === 'visitorAffiliation' ? String(item.affiliation || '') :
            task === 'purpose' ? String(item.purpose || '') :
            String(item.label || '')
        );

        // 유효한 데이터만 필터링
        const validData = series.every(num => !isNaN(num)) && labels.every(label => label !== '');

        if (validData) {
            pieChart.series = series;
            pieChart.options.labels = labels;
            pieChart.options.colors = FIXED_COLORS.slice(0, series.length);
            pieChart.options.dataLabels.enabled = true;
            pieChart.options.tooltip = {
                enabled: true,
                y: {
                    formatter: function(value: number) {
                        return `${value}건`
                    }
                }
            };
        }
    }

    // API DOWN
    const downloadCsv = async () => {
        let response = new Blob();
        let fileName = '';

        if (title === '이용자 통계') {
            response = await getUserActivityCsv(useType, today.toISOString().split('T')[0])
            fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
        } else if (title === '방문자 소속 조직') {
            response = await getVisitorAffiliationCsv(useType, today.toISOString().split('T')[0])
            fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
        } else if (title === '데이터 보고서 다운로드 통계') {
            response = await getDataReportCsv(useType, today.toISOString().split('T')[0])
            fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
        } else if (title === '데이터 활용 목적') {
            response = await getPurposeCsv(useType, today.toISOString().split('T')[0])
            fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
        }
        
        if (fileName) {
            const blob = new Blob([response], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${fileName} ${new Date().toISOString().split('T')[0]}.csv`;
            link.click();
            URL.revokeObjectURL(link.href);
        }
    };

    // 고유한 차트 ID 추가
    const chartId = `pieChart-${task}`;

    // 다운로드 핸들러 함수들 추가
    const handleCSVDownload = () => {
        const csvData = StatisticData.map(item => {
            return {
                label: task === 'visitorAffiliation' ? item.affiliation : 
                       task === 'purpose' ? item.purpose : 
                       item.label,
                count: item.count
            };
        });
        
        const csv = [
            ['항목', '건수'],
            ...csvData.map(row => [row.label, row.count])
        ].map(row => row.join(',')).join('\n');

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${title}_${useType}_${today.toISOString().split('T')[0]}.csv`;
        link.click();
        URL.revokeObjectURL(link.href);
    };

    const handleSVGDownload = () => {
        const chartElement = document.querySelector(`#${chartId} .apexcharts-svg`);
        if (chartElement) {
            const svgData = new XMLSerializer().serializeToString(chartElement as Node);
            const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(svgBlob);
            link.download = `${title}_${useType}_${today.toISOString().split('T')[0]}.svg`;
            link.click();
            URL.revokeObjectURL(link.href);
        }
    };

    const handlePNGDownload = () => {
        const chartElement = document.querySelector(`#${chartId} .apexcharts-svg`);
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
                link.download = `${title}_${useType}_${today.toISOString().split('T')[0]}.png`;
                link.href = canvas.toDataURL('image/png');
                link.click();
            };
            
            img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
        }
    };

    return (
        <>
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-bold text-gray-900">{title}</h1>
                <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold text-gray-700">기간설정 : </span>
                    <DatePicker
                        className="w-32"
                        value={today.toISOString()}
                        onChange={(date) => setToday(date)}
                    />
                </div>
            </div>
            <div className="mt-2">
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h1 className="text-lg  text-blue-500">
                            {useType === 'day' ? 
                                today.getFullYear() + '년 ' + (today.getMonth() + 1) + '월 ' + today.getDate() + '일' :
                                useType === 'month' ? 
                                    today.getFullYear() + '년 ' + (today.getMonth() + 1) + '월' :
                                    today.getFullYear() + '년'
                            }
                            <span className="text-black"> 통계를 제공합니다</span>
                        </h1>

                        <div className="flex items-center gap-4">
                            <div className="flex space-x-2">
                                <button 
                                    className={`tta-btn tta-btn--md ${useType === 'day' ? 'tta-btn-primary' : 'tta-btn-secondary'}`}
                                    onClick={() => setUseType('day')}
                                >
                                    일별통계
                                </button>
                                <button 
                                    className={`tta-btn tta-btn--md ${useType === 'month' ? 'tta-btn-primary' : 'tta-btn-secondary'}`}
                                    onClick={() => setUseType('month')}
                                >
                                    월별통계
                                </button>
                                <button 
                                    className={`tta-btn tta-btn--md ${useType === 'year' ? 'tta-btn-primary' : 'tta-btn-secondary'}`}
                                    onClick={() => setUseType('year')}
                                >
                                    연별통계
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5">
                        {isMounted && (
                            <div className="w-full">
                                <ReactApexChart 
                                    id={chartId}
                                    series={pieChart.series} 
                                    options={pieChart.options as ApexOptions} 
                                    type="pie" 
                                    height={300} 
                                />
                                <div className="mt-4 flex justify-center gap-2">
                                    <PieChartCsvDownloader title={title} useType={useType} today={today.toISOString().split('T')[0]} />
                                    {/* <SecondaryFormButton type="button" text="SVG 다운로드" onClick={handleSVGDownload} /> */}
                                    <SecondaryFormButton type="button" text="이미지 다운로드" onClick={handlePNGDownload} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Tab5PieChart;
