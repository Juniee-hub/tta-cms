import ReactApexChart from 'react-apexcharts';
import { GetCnsutsStatisticsResponse } from '@/types/advisorySystem/types';
import { LINE_CHART_OPTIONS } from '@/components/common/graph/line-chart-option';
import { useMemo } from 'react';

interface ChartProps {
    data: GetCnsutsStatisticsResponse[];
}

const ConsultChart: React.FC<ChartProps> = ({ data }) => {
    const { categories, series } = useMemo(() => {
        if (!data || data.length === 0) {
            return { categories: [], series: [] };
        }

        // 데이터를 연도와 월로 정렬
        const sortedData = [...data].sort((a, b) => {
            if (a.year !== b.year) return a.year - b.year;
            return a.month - b.month;
        });

        // x축 카테고리 생성 (연도-월)
        const categories = sortedData.map(item => 
            `${item.year}-${String(item.month).padStart(2, '0')}`
        );

        // 데이터가 하나일 경우와 여러 개일 경우 차트 타입 구분
        const isScatter = sortedData.length === 1;
        
        // 시리즈 데이터 생성
        const series = [
            {
                name: '자문신청',
                type: isScatter ? 'scatter' : 'line',
                data: sortedData.map(item => item.cnsutCount || 0)
            },
            {
                name: '기업 자문결과',
                type: isScatter ? 'scatter' : 'line',
                data: sortedData.map(item => item.corpRsltCount || 0)
            },
            {
                name: '전문가 자문결과',
                type: isScatter ? 'scatter' : 'line',
                data: sortedData.map(item => item.expertRsltCount || 0)
            }
        ];

        return { categories, series };
    }, [data]);

    // LINE_CHART_OPTIONS를 사용하여 차트 설정 생성
    const chartConfig = useMemo(() => 
        LINE_CHART_OPTIONS(
            [], // stats는 비워두고
            'dashboard_monthly',
            '자문 통계',
            'advisory',
            series, // 직접 생성한 시리즈 전달
            categories // 직접 생성한 카테고리 전달
        ),
    [series, categories]);

    // 추가 옵션 커스터마이징
    const customizedChartConfig = useMemo(() => ({
        ...chartConfig,
        options: {
            ...chartConfig.options,
            colors: ['#3b82f6', '#1e3a8a', '#15803d'], // 자문 통계에 적합한 색상
            chart: {
                ...chartConfig.options.chart,
                height: 350
            }
        }
    }), [chartConfig]);

    // 차트 렌더링
    return (
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div>
                <ReactApexChart 
                    options={customizedChartConfig.options} 
                    series={customizedChartConfig.series} 
                    type="line" 
                    height={350} 
                />
            </div>
        </div>
    );
};

export default ConsultChart;
