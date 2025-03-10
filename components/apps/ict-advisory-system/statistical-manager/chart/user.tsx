import { useEffect, useState, useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import { GetCnsutUserStatisticsResponse } from '@/types/advisorySystem/types';
import { LINE_CHART_OPTIONS } from '@/components/common/graph/line-chart-option';

interface UserChartProps {
    userData: GetCnsutUserStatisticsResponse[];
}

interface StatisticsStat {
    date: string;
    count: number;
}

const UserChart = ({ userData }: UserChartProps) => {
    const [isMounted, setIsMounted] = useState(false);
    const [totalStats, setTotalStats] = useState<StatisticsStat[]>([]);
    const [expertStats, setExpertStats] = useState<StatisticsStat[]>([]);
    const [compStats, setCompStats] = useState<StatisticsStat[]>([]);

    useEffect(() => {
        // 각 회원 유형별 데이터 변환
        const total = userData.map(item => ({
            date: item.date,
            count: item.totalMemberCnt
        }));
        const expert = userData.map(item => ({
            date: item.date,
            count: item.expertMemberCnt
        }));
        const comp = userData.map(item => ({
            date: item.date,
            count: item.compMemberCnt
        }));

        setTotalStats(total);
        setExpertStats(expert);
        setCompStats(comp);
        setIsMounted(true);
    }, [userData]);

    // 차트 설정을 생성하는 헬퍼 함수
    const createChartConfig = (stats: StatisticsStat[], title: string) => {
        if (!stats.length) return LINE_CHART_OPTIONS([], 'dashboard_monthly', '');
        return LINE_CHART_OPTIONS(stats, 'dashboard_monthly', title);
    };

    // 각 차트 설정
    const totalChart = useMemo(() => createChartConfig(totalStats, '총 회원 수'), [totalStats]);
    const expertChart = useMemo(() => createChartConfig(expertStats, '전문가 회원 수'), [expertStats]);
    const compChart = useMemo(() => createChartConfig(compStats, '기업 회원 수'), [compStats]);

    // 차트 컴포넌트를 렌더링하는 헬퍼 함수
    const renderChart = (chartConfig: any, title: string) => (
        <div className="h-full rounded border border-gray-300 p-0">
            <div className="w-full p-5 border-b border-gray-300 bg-gray-100 dark:bg-gray-800">
                <h2 className="text-xl font-semibold dark:text-white-light">{title}</h2>
            </div>
            <div className="p-5">
                <ReactApexChart 
                    series={chartConfig.series} 
                    options={chartConfig.options} 
                    type="line" 
                    height={350} 
                />
            </div>
        </div>
    );

    return (
        <div className="rounded-lg border border-gray-300 bg-white p-6 dark:bg-black">
            <div className="flex items-center justify-start mb-6">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">회원 통계</h1>
            </div>
            
            {isMounted && (
                <div className="space-y-8">
                    {renderChart(totalChart, '총 회원 수')}
                    {renderChart(expertChart, '전문가 회원 수')}
                    {renderChart(compChart, '기업 회원 수')}
                </div>
            )}
        </div>
    );
};

export default UserChart;