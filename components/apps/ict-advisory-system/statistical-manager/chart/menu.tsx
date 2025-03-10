import { useEffect, useState, useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import { GetCnsutMenuStatisticsResponse } from '@/types/advisorySystem/types';
import { LINE_CHART_OPTIONS } from '@/components/common/graph/line-chart-option';

interface MenuChartProps {
    menuData: GetCnsutMenuStatisticsResponse[];
}

interface StatisticsStat {
    date: string;
    count: number;
}

const MenuChart = ({ menuData }: MenuChartProps) => {
    const [isMounted, setIsMounted] = useState(false);
    const [totalStats, setTotalStats] = useState<StatisticsStat[]>([]);
    const [avgStats, setAvgStats] = useState<StatisticsStat[]>([]);
    const MenuNmInfo = menuData && menuData.length > 0 ? menuData[0] : null;

    useEffect(() => {
        // 각 통계 유형별 데이터 변환
        const total = menuData.map(item => ({
            date: item.date,
            count: item.totalAccessCnt
        }));
        const avg = menuData.map(item => ({
            date: item.date,
            count: item.avgDailyAccess
        }));

        setTotalStats(total);
        setAvgStats(avg);
        setIsMounted(true);
    }, [menuData]);

    // 차트 설정을 생성하는 헬퍼 함수
    const createChartConfig = (stats: StatisticsStat[], title: string) => {
        if (!stats.length) return LINE_CHART_OPTIONS([], 'dashboard_monthly', '');
        return LINE_CHART_OPTIONS(stats, 'dashboard_monthly', title);
    };

    // 각 차트 설정
    const totalChart = useMemo(() => createChartConfig(totalStats, '총 방문횟수'), [totalStats]);
    const avgChart = useMemo(() => createChartConfig(avgStats, '일평균 방문횟수'), [avgStats]);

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
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    메뉴별 통계 {MenuNmInfo ? `(${MenuNmInfo.parentMenuNm} : ${MenuNmInfo.menuNm})` : ''}
                </h1>
            </div>
            
            {isMounted && (
                <div className="space-y-8">
                    {renderChart(totalChart, '총 방문횟수')}
                    {renderChart(avgChart, '일평균 방문횟수')}
                </div>
            )}
        </div>
    );
};

export default MenuChart;