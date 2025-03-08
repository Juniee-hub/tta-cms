import { IRootState } from '@/store';
import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';
import { GetStandardStructureDataDashboardResponse } from '@/types/icts/types';
import { useApiPortals } from '@/services/icts';
import { FIXED_COLORS } from '@/components/common/color/color';
import { ApexOptions } from 'apexcharts';

interface ChartData {
    series: any[];
    categories: number[];
    maxValue: number;
}

let startYear = 2018;
const YEAR_OPTIONS: { value: string; label: string }[] = [];
const currentYear = new Date().getFullYear();
for (let year = currentYear; year >= startYear; year--) {
    YEAR_OPTIONS.push({ value: year.toString(), label: year.toString() });
}

const DEFAULT_CHART_OPTIONS: ApexOptions = {
    chart: {
        height: 350,
        type: 'line' as const,
        stacked: false,
        toolbar: { show: false },
    },
    colors: FIXED_COLORS,
    stroke: {
        width: [0, 2, 2, 2], // 첫 번째는 컬럼(0), 나머지는 라인(2)
        curve: 'straight',
    },
    plotOptions: {
        bar: {
            columnWidth: '50%',
            distributed: false,
        },
    },
    markers: {
        size: 5,
        hover: { size: 7 }
    },
    dataLabels: {
        enabled: true,
        enabledOnSeries: [0],
        formatter: (val: number) => Math.round(val).toString(),
        style: { fontSize: '12px' }
    },
    legend: {
        show: true,
        position: 'top',
        horizontalAlign: 'left',
    },
    tooltip: {
        shared: true,
        intersect: false,
        y: {
            formatter: (val: number) => `${Math.round(val)} 건`
        }
    }
};

interface ChartState {
    series: any[];
    options: ApexOptions;
}

const Tab1LineChart = () => {
    const isDark = useSelector((state: IRootState) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [isMounted, setIsMounted] = useState(false);
    
    const [data, setData] = useState<GetStandardStructureDataDashboardResponse[]>([]);
    const [startYear, setStartYear] = useState<number>(new Date().getFullYear());
    const [endYear, setEndYear] = useState<number>(new Date().getFullYear());
    
    const { getStandardStructureDataDashboard } = useApiPortals();

    const processChartData = (data: GetStandardStructureDataDashboardResponse[]): ChartData => {
        if (!data?.length) return { series: [], categories: [], maxValue: 0 };

        const years = Array.from(new Set(data.map(item => item.acceptedYear))).sort();
        const techTypes = Array.from(new Set(data.map(item => item.techDivName))).sort();

        const yearlyTotals = years.map(year => 
            data.filter(item => item.acceptedYear === year)
                .reduce((sum, item) => sum + item.count, 0)
        );

        const maxYearlyTotal = Math.max(...yearlyTotals);

        const columnSeries = {
            name: '전체',
            type: 'column' as const,
            data: yearlyTotals
        };

        const scatterOrLineSeries = techTypes.map(tech => ({
            name: tech,
            type: years.length === 1 ? 'scatter' as const : 'line' as const,
            data: years.map(year => 
                data.find(d => d.acceptedYear === year && d.techDivName === tech)?.count || 0
            )
        }));

        return {
            series: [columnSeries, ...scatterOrLineSeries],
            categories: years,
            maxValue: maxYearlyTotal + 200
        };
    };

    const [columnChart, setColumnChart] = useState<ChartState>({
        series: [],
        options: {
            ...DEFAULT_CHART_OPTIONS,
            grid: {
                xaxis: { lines: { show: true } },
                padding: {
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 15,
                },
            },
            xaxis: {
                categories: [],
                labels: {
                    rotate: -45,
                    style: { fontSize: '12px' },
                    show: true,
                },
                axisBorder: { show: true },
                axisTicks: { show: true },
                tickPlacement: 'between',
                title: {
                    offsetY: 10,
                },
                type: 'category',
            },
            yaxis: {
                min: 0,
                max: undefined,
                tickAmount: 5,
                labels: {
                    formatter: (val: number) => Math.round(val).toString(),
                    padding: 20,
                    align: 'left'
                },
                axisBorder: { show: true },
                axisTicks: { show: true },
            }
        }
    });

    const fetchData = async () => {
        try {
            const response = await getStandardStructureDataDashboard({
                upCodeId: 112,
                startYear,
                endYear,
            });
            setData(response);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    useEffect(() => {
        fetchData();
    }, [startYear, endYear]);

    useEffect(() => {
        if (data.length > 0) {
            const chartData = processChartData(data);
            setColumnChart(prev => ({
                ...prev,
                series: chartData.series as any[],
                options: {
                    ...prev.options,
                    xaxis: {
                        ...prev.options.xaxis,
                        categories: chartData.categories
                    },
                    yaxis: {
                        ...prev.options.yaxis,
                        max: chartData.maxValue
                    }
                }
            }));
        }
    }, [data]);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <div>
            <div className="flex items-center justify-start">
                <h1 className="text-xl font-bold text-gray-900">ICT 표준데이터 증감 추이</h1>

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
            {isMounted && (
                <ReactApexChart 
                    series={columnChart.series} 
                    options={columnChart.options as ApexOptions} 
                    className="rounded-lg bg-white dark:bg-black" 
                    type="line" 
                    height={300} 
                    width={'100%'} 
                />
            )}
        </div>
    );
};

export default Tab1LineChart;
