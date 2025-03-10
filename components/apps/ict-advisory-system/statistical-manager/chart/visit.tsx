import { useEffect, useState, useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import { GetCnsutVisitStatisticsResponse } from '@/types/advisorySystem/types';
import { LINE_CHART_OPTIONS } from '@/components/common/graph/line-chart-option';

interface VisitChartProps {
    visitData: GetCnsutVisitStatisticsResponse[];
}

interface StatisticsStat {
    date: string;
    count: number;
}

const VisitChart = ({ visitData }: VisitChartProps) => {
    const [isMounted, setIsMounted] = useState(false);
    const [totalStats, setTotalStats] = useState<StatisticsStat[]>([]);
    const [avgStats, setAvgStats] = useState<StatisticsStat[]>([]);

    useEffect(() => {
        // 총 방문자 데이터 변환
        const totalVisits = visitData.map(item => ({
            date: item.visitDate,
            count: item.totalVisits
        }));

        // 일평균 방문자 데이터 변환
        const avgVisits = visitData.map(item => ({
            date: item.visitDate,
            count: item.avgDailyVisits
        }));

        setTotalStats(totalVisits);
        setAvgStats(avgVisits);
        setIsMounted(true);
    }, [visitData]);

    const totalVisitsChart = useMemo(() => {
        if (!totalStats.length) return LINE_CHART_OPTIONS([], 'dashboard_monthly', '');
        return LINE_CHART_OPTIONS(totalStats, 'dashboard_monthly', '총 방문자 수');
    }, [totalStats]);

    const avgVisitsChart = useMemo(() => {
        if (!avgStats.length) return LINE_CHART_OPTIONS([], 'dashboard_monthly', '');
        return LINE_CHART_OPTIONS(avgStats, 'dashboard_monthly', '일평균 방문자 수');
    }, [avgStats]);

    return (
        <div className="rounded-lg border border-gray-300 bg-white p-6 dark:bg-black">
            <div className="flex items-center justify-start mb-6">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">방문자 통계</h1>
            </div>
            
            {isMounted && (
                <div className="space-y-8">
                    <div className="h-full rounded border border-gray-300 p-0">
                        <div className="w-full p-5 border-b border-gray-300 bg-gray-100 dark:bg-gray-800">
                            <h2 className="text-xl font-semibold dark:text-white-light">총 방문자 수</h2>
                        </div>
                        <div className="p-5">
                            <ReactApexChart 
                                series={totalVisitsChart.series} 
                                options={totalVisitsChart.options} 
                                type={totalStats.length === 1 ? 'scatter' : 'line'}
                                height={350} 
                            />
                        </div>
                    </div>

                    <div className="h-full rounded border border-gray-300 p-0">
                        <div className="w-full p-5 border-b border-gray-300 bg-gray-100 dark:bg-gray-800">
                            <h2 className="text-xl font-semibold dark:text-white-light">일평균 방문자 수</h2>
                        </div>
                        <div className="p-5">
                            <ReactApexChart 
                                series={avgVisitsChart.series} 
                                options={avgVisitsChart.options} 
                                type={avgStats.length === 1 ? 'scatter' : 'line'}
                                height={350} 
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VisitChart;