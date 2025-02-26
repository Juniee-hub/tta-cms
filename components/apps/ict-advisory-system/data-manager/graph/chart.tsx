import { ApexOptions } from 'apexcharts';
import Chart from 'react-apexcharts';
import { GetCnsutsStatisticsResponse } from '@/types/advisorySystem/types';

interface ChartProps {
    data: GetCnsutsStatisticsResponse[];
}

export const processChartData = (data: GetCnsutsStatisticsResponse[]) => {
    if (!data || data.length === 0) return { series: [], categories: [] };

    // 데이터를 연도와 월로 정렬
    const sortedData = [...data].sort((a, b) => {
        if (a.year !== b.year) {
            return a.year - b.year;
        }
        return a.month - b.month;
    });

    // 데이터가 하나일 경우와 여러 개일 경우 차트 타입 구분
    const chartType = sortedData.length === 1 ? 'scatter' as const : 'line' as const;

    const series = [
        {
            name: '자문신청',
            type: chartType,
            data: sortedData.map(item => item.cnsutCount || null)
        },
        {
            name: '기업 자문결과',
            type: chartType,
            data: sortedData.map(item => item.corpRsltCount || null)
        },
        {
            name: '전문가 자문결과',
            type: chartType,
            data: sortedData.map(item => item.expertRsltCount || null)
        }
    ];

    // x축 카테고리 생성 (연도-월)
    const categories = sortedData.map(item => 
        `${item.year}-${String(item.month).padStart(2, '0')}`
    );

    return { series, categories };
};

const ConsultChart: React.FC<ChartProps> = ({ data }) => {
    const chartData = processChartData(data);

    const options: ApexOptions = {
        chart: {
            height: 350,
            type: 'line',
            toolbar: {
                show: false,
            },
        },
        colors: ['#3b82f6', '#1e3a8a', '#15803d'],
        stroke: {
            width: 2,
            curve: 'straight',
        },
        markers: {
            size: 4,
            hover: {
                size: 6
            }
        },
        grid: {
            xaxis: {
                lines: {
                    show: true
                }
            }
        },
        xaxis: {
            categories: chartData.categories,
            labels: {
                rotate: -45,
                style: {
                    fontSize: '12px',
                },
                formatter: function(value) {
                    // YYYY-MM 형식에서 MM만 추출
                    return value;
                }
            },
            title: {
                text: '연도-월',
            },
            tickPlacement: 'between',
            axisBorder: {
                show: true
            },
            axisTicks: {
                show: true
            },
        },
        yaxis: {
            title: {
                text: '건수'
            },
            labels: {
                formatter: function(val) {
                    return Math.round(val).toString();
                }
            }
        },
        legend: {
            position: 'top',
            horizontalAlign: 'left',
        },
        tooltip: {
            shared: true,
            intersect: false,
            y: {
                formatter: function(val) {
                    return Math.round(val).toString() + ' 건';
                }
            }
        }
    };

    return (
        <div className="mt-6">
            <Chart 
                options={options} 
                series={chartData.series} 
                height={350} 
            />
        </div>
    );
};

export default ConsultChart;
