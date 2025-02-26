import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';

import { useApiPortals } from '@/services/icts';
import { DataReport, Purpose, UserActivity, VisitorAffiliation } from '@/types/icts/types';
import { ApexOptions } from 'apexcharts';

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

interface ComponentsTab5Props {
    task: string;
    type?: string;
}

const Tab5PieChart: React.FC<ComponentsTab5Props> = ({ task, type = 'day' }) => {
    
    const title = task === 'userActivity' ? '이용자 통계' : task === 'dataReport' ? '데이터 보고서 다운로드 통계' : task === 'visitorAffiliation' ? '방문자 소속 조직' : '데이터 활용 목적';

    let today = new Date(new Date().toISOString())
    
    const [isMounted, setIsMounted] = useState<boolean>(false);
    
    const { getUserActivity, getDataReport, getVisitorAffiliation, getPurpose } = useApiPortals();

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

    return (
        <>
            <h1 className="text-xl font-bold text-gray-900">{title}</h1>
            <div className="panel">
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h1 className="text-lg  text-blue-500">
                            {today.getFullYear()}년 {today.getMonth() + 1}월 {today.getDate()}일 <span className="text-black">통계를 제공합니다</span>
                        </h1>

                        <div className="flex items-center gap-4">
                            <div className="flex space-x-2">
                                <button 
                                    className={`rounded px-4 py-2 ${useType === 'day' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                                    onClick={() => setUseType('day')}
                                >
                                    일별통계
                                </button>
                                <button 
                                    className={`rounded px-4 py-2 ${useType === 'month' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                                    onClick={() => setUseType('month')}
                                >
                                    월별통계
                                </button>
                                <button 
                                    className={`rounded px-4 py-2 ${useType === 'year' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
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
                                    series={pieChart.series} 
                                    options={pieChart.options as ApexOptions} 
                                    type="pie" 
                                    height={300} 
                                />
                            </div>
                        )}
                    </div>
                    <div className="mt-4 flex justify-center">
                        <button type="button" className="btn btn-primary ltr:mr-2 rtl:ml-2">
                            데이터 다운로드
                        </button>
                        <button type="button" className="btn btn-primary">
                            그래프 다운로드
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Tab5PieChart;
