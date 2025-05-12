import React, { useEffect, useState, useRef } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useApiPortals } from '@/services/icts';
import { DataReport, Purpose, UserActivity, VisitorAffiliation } from '@/types/icts/types';
import { FIXED_COLORS } from '@/components/common/color/color';
import DatePicker from '@/components/common/datepicker/date-picker';
import { SecondaryFormButton } from '@/components/common/button/form';
import { PieChartCsvDownloader } from '../common/csv-downloader';
import LoadingDialog from '@/components/common/form/Loading';
import { addDays } from 'date-fns';

interface ComponentsTab1PieChartProps {
    task: string;
    type?: string;
    title?: string;
}

const Tab1PieChart: React.FC<ComponentsTab1PieChartProps> = ({ task, type = 'day', title = '' }) => {
    
    // const title = task === 'userActivity' ? '이용자 통계' : task === 'dataReport' ? '데이터 보고서 다운로드 통계' : task === 'visitorAffiliation' ? '방문자 소속 조직' : '데이터 활용 목적';

    const [today, setToday] = useState<Date>(new Date(new Date().toISOString()))
    const [startDate, setStartDate] = useState<Date>(addDays(new Date(new Date().toISOString()), -30))
    const [endDate, setEndDate] = useState<Date>(new Date(new Date().toISOString()))


    
    const [isMounted, setIsMounted] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const { getUserActivity, getDataReport, getVisitorAffiliation, getPurpose } = useApiPortals();

    const [StatisticData, setStatisticData] = useState<DataReport[] | UserActivity[] | VisitorAffiliation[] | Purpose[]>([]);

    const [useType, setUseType] = useState<string>(type);

    // 차트 ref 추가
    const chartRef = useRef<ReactApexChart>(null);

    const chartId = `pieChart-${task}`; // 고유한 차트 ID 생성

    const fetchStatisticData = async () => {
        let _startDate = ''
        let _endDate = ''
        
        if (task === 'userActivity') {
            // date = today.toISOString().split('T')[0].replace(/-/g, '')
            _startDate = startDate.toISOString().split('T')[0].replace(/-/g, '')
            _endDate = endDate.toISOString().split('T')[0].replace(/-/g, '')
        } else if (task === 'dataReport') {
            // date = today.toISOString().split('T')[0].replace(/-/g, '')
            _startDate = startDate.toISOString().split('T')[0].replace(/-/g, '')
            _endDate = endDate.toISOString().split('T')[0].replace(/-/g, '')
        } else if (task === 'visitorAffiliation') {
            // date = today.toISOString().split('T')[0]
            _startDate = startDate.toISOString().split('T')[0]
            _endDate = endDate.toISOString().split('T')[0]
        } else if (task === 'purpose') {
            // date = today.toISOString().split('T')[0]
            _startDate = startDate.toISOString().split('T')[0]
            _endDate = endDate.toISOString().split('T')[0]
        }

        const request = {
            type: useType,
            startDate: _startDate,
            endDate: _endDate,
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
                setStatisticData(response);
            } else if (task === 'purpose') {
                const response = await getPurpose(request);
                setStatisticData(response);
            }

        } catch (error) {
            console.log('Error fetching user activity:', error);
        }
    }

    useEffect(() => {
        fetchStatisticData();
    }, [useType]);

    useEffect(() => {
        setIsMounted(true);
        fetchStatisticData();
    }, []);

    useEffect(() => {
        fetchStatisticData();
    }, [today])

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
                position: 'bottom' as const,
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

    const handlePNGDownload = () => {
        setIsLoading(true);

        try {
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
                    link.download = `${title}_${useType}.png`;
                    link.href = canvas.toDataURL('image/png');
                    link.click();
                };
                
                img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
            }
        } catch (error) {
            console.log('Error:', error);
        };

        setIsLoading(false);
    };
    
    return (
        <>
            <div className="flex items-center justify-start mb-6">
                
                <h1 className="text-xl font-bold text-gray-900">{title}</h1>

                <div className="flex items-center gap-2 ml-auto">
                    <span className="text-lg font-semibold text-gray-700">기간설정 : </span>
                    <DatePicker
                        className="w-32"
                        value={startDate.toISOString()}
                        onChange={(date) => setStartDate(date)}
                    />
                    <span className="text-lg font-semibold text-gray-700">~</span>
                    <DatePicker
                        className="w-32"
                        value={endDate.toISOString()}
                        onChange={(date) => setEndDate(date)}
                    />
                </div>
            </div>

            <div className="mt-2">
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h1 className="text-lg  text-blue-500">
                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-2">
                                {useType === 'day' ? 
                                    startDate.getFullYear() + '년 ' + (startDate.getMonth() + 1) + '월 ' + startDate.getDate() + '일' :
                                    useType === 'month' ? 
                                        startDate.getFullYear() + '년 ' + (startDate.getMonth() + 1) + '월' :
                                        startDate.getFullYear() + '년'
                                }
                                </div>
                                <span className="text-lg font-semibold text-blue-500">~</span>
                                <div className="flex items-center gap-2">
                                {useType === 'day' ? 
                                    endDate.getFullYear() + '년 ' + (endDate.getMonth() + 1) + '월 ' + endDate.getDate() + '일' :
                                    useType === 'month' ? 
                                        endDate.getFullYear() + '년 ' + (endDate.getMonth() + 1) + '월' :
                                        endDate.getFullYear() + '년'
                                }
                                </div>
                            </div>
                            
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
                                    ref={chartRef}
                                    id={chartId}
                                    series={pieChart.series} 
                                    options={{
                                        ...pieChart.options,
                                        chart: {
                                            ...pieChart.options.chart,
                                    }}}
                                    type="pie" 
                                    height={300} 
                                />
                            </div>
                        )}
                    </div>
                </div>
                <div className="mt-4 flex justify-center gap-2">
                    <PieChartCsvDownloader title={title} useType={useType} today={today.toISOString().split('T')[0]} />
                    <SecondaryFormButton type="button" text="이미지 다운로드" onClick={handlePNGDownload} />
                </div>
            </div>
            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default Tab1PieChart;
