import { IRootState } from '@/store';
import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';
import Select from 'react-select';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from "flatpickr/dist/l10n/ko.js";
import { GetStandardStructureDataDashboardResponse } from '@/types/icts/types';
import { useApiPortals } from '@/services/icts';

const ComponentsTab1 = () => {
    const isDark = useSelector((state: IRootState) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [date1, setDate1] = useState<any>('2024-11-15');
    const [data, setData] = useState<GetStandardStructureDataDashboardResponse[]>([]);

    const [startYear, setStartYear] = useState<number>(new Date().getFullYear());
    const [endYear, setEndYear] = useState<number>(new Date().getFullYear());

    const { getStandardStructureDataDashboard } = useApiPortals();

    const fetchStandardStructureDashboardData = async () => {
        const response = await getStandardStructureDataDashboard({
            upCodeId: 112,
            startYear: startYear,
            endYear: endYear,
        });
        setData(response);
    };

    useEffect(() => {
        fetchStandardStructureDashboardData();
    }, [startYear, endYear]);

    const yearOptions = [
        { value: '2018', label: '2018' },
        { value: '2019', label: '2019' },
        { value: '2020', label: '2020' },
        { value: '2021', label: '2021' },
        { value: '2022', label: '2022' },
        { value: '2023', label: '2023' },
        { value: '2024', label: '2024' },
        { value: '2025', label: '2025' },
    ];

    const processChartData = (data: GetStandardStructureDataDashboardResponse[]) => {
        if (!data || data.length === 0) return { series: [], categories: [], maxValue: 0 };

        // 고유한 연도 추출 및 정렬
        const years = Array.from(new Set(data.map(item => item.acceptedYear))).sort();
        
        // 고유한 기술 분야 추출 및 정렬
        const techTypes = Array.from(new Set(data.map(item => item.techDivName))).sort();

        // 연도별 총합 계산
        const yearlyTotals = years.map(year => {
            const yearData = data.filter(item => item.acceptedYear === year);
            return yearData.reduce((sum, item) => sum + item.count, 0);
        });

        // 연도별 총합의 최대값 계산
        const maxYearlyTotal = Math.max(...yearlyTotals);

        // 연도별 총합을 위한 컬럼 시리즈
        const columnSeries = {
            name: '전체',
            type: 'column' as const,
            data: yearlyTotals
        };

        // 각 기술 분야별 시리즈 (단일 연도면 scatter, 복수 연도면 line)
        const scatterOrLineSeries = techTypes.map(tech => ({
            name: tech,
            type: years.length === 1 ? 'scatter' as const : 'line' as const,
            data: years.map(year => {
                const item = data.find(d => d.acceptedYear === year && d.techDivName === tech);
                return item ? item.count : 0;
            })
        }));

        return {
            series: [columnSeries, ...scatterOrLineSeries],
            categories: years,
            maxValue: maxYearlyTotal + 200
        };
    };

    const [columnChart, setColumnChart] = useState<any>({
        series: [],
        options: {
            chart: {
                height: 350,
                type: 'line',
                stacked: false,
                toolbar: {
                    show: false,
                },
            },
            colors: ['#3b82f6', '#1e3a8a', '#15803d', '#eab308'],
            stroke: {
                width: [0, ...Array(3).fill(2)], // 첫 번째는 컬럼(0), 나머지는 라인(2)
                curve: 'smooth',
            },
            plotOptions: {
                bar: {
                    columnWidth: '50%',
                    distributed: false,
                },
            },
            markers: {
                size: 5,
                hover: {
                    size: 7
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
                categories: [],
                labels: {
                    rotate: -45,
                    style: {
                        fontSize: '12px',
                    },
                    show: true,
                },
                axisBorder: {
                    show: true
                },
                axisTicks: {
                    show: true
                },
                tickPlacement: 'between',
                title: {
                    text: '연도',
                    offsetY: 10,
                },
                type: 'category',
                tickAmount: undefined,
            },
            yaxis: {
                min: 0,
                max: undefined,
                tickAmount: 5,
                labels: {
                    formatter: function(val: number) {
                        return Math.round(val).toString();
                    }
                },
                title: {
                    text: '건수'
                },
                axisBorder: {
                    show: true
                },
                axisTicks: {
                    show: true
                },
            },
            dataLabels: {
                enabled: true,
                enabledOnSeries: [0],
                formatter: function(val: number) {
                    return Math.round(val).toString();
                },
                style: {
                    fontSize: '12px',
                }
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
                    formatter: function(val: number) {
                        return Math.round(val).toString() + ' 건';
                    }
                }
            }
        }
    });

    useEffect(() => {
        if (data.length > 0) {
            const chartData = processChartData(data);
            setColumnChart(prev => ({
                ...prev,
                series: chartData.series,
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

    const columnChart1: any = {
        series: [
            {
                name: '전체',
                type: 'column',
                data: [440, 505, 414, 671, 227, 413, 201],
                color: '#dadadada',
            },
            {
                name: '인공지능',
                type: 'line',
                data: [23, 42, 35, 27, 43, 22, 17],
                color: '#73D7EE',
            },
        ],
        options: {
            chart: {
                height: 350,
                type: 'line',
                toolbar: {
                    show: false,
                },
            },
            stroke: {
                width: [0, 4],
            },
            dataLabels: {
                enabled: false,
            },
            labels: ['2024-08-10', '2024-08-11', '2024-08-12', '2024-08-13', '2024-08-14', '2024-08-15', '2024-08-16'],
            yaxis: [
                { show: false },
                {
                    opposite: isRtl ? true : false,
                    labels: {
                        offsetX: isRtl ? -10 : 0,
                    },
                },
            ],
        },
    };

    const pieChart: any = {
        series: [44, 55, 13, 43, 22],
        options: {
            chart: {
                height: 300,
                type: 'pie',
                zoom: {
                    enabled: false,
                },
                toolbar: {
                    show: false,
                },
            },
            labels: ['Team A', 'Team B', 'Team C', 'Team D', 'Team E'],
            colors: ['#4361ee', '#805dca', '#00ab55', '#e7515a', '#e2a03f'],
            responsive: [
                {
                    breakpoint: 480,
                    options: {
                        chart: {
                            width: 200,
                        },
                    },
                },
            ],
            stroke: {
                show: false,
            },
            legend: {
                position: 'bottom',
            },
        },
    };

    // barChartOptions
    const barChart: any = {
        series: [
            {
                name: 'Sales',
                data: [44, 55, 41, 67, 22, 43, 21, 70],
            },
        ],
        options: {
            chart: {
                height: 300,
                type: 'bar',
                zoom: {
                    enabled: false,
                },
                toolbar: {
                    show: false,
                },
            },
            dataLabels: {
                enabled: false,
            },
            stroke: {
                show: true,
                width: 1,
            },
            colors: ['#4361ee'],
            xaxis: {
                categories: ['Sun', 'Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat'],
                axisBorder: {
                    color: isDark ? '#191e3a' : '#e0e6ed',
                },
            },
            yaxis: {
                opposite: isRtl ? true : false,
                reversed: isRtl ? true : false,
            },
            grid: {
                borderColor: isDark ? '#191e3a' : '#e0e6ed',
            },
            plotOptions: {
                bar: {
                    horizontal: true,
                },
            },
            fill: {
                opacity: 0.8,
            },
        },
    };

    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <div>
            <div className="grid grid-cols-2 gap-10 pt-5">
                <div>
                    <div className="flex items-center justify-start">
                        <h2 className="font-bold">ICT 표준데이터 증감 추이</h2>
                        <div className="flex items-center gap-2 ml-auto">
                            <select 
                                value={startYear} 
                                onChange={(e) => {
                                    const value = Number(e.target.value);
                                    if (value <= endYear) {
                                        setStartYear(value);
                                    }
                                }}
                                className="form-select rounded-md border border-gray-300 pl-3 pr-8 w-full"
                            >
                                {yearOptions.map((year) => (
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
                                    if (value >= startYear) {
                                        setEndYear(value);
                                    }
                                }}
                                className="form-select rounded-md border border-gray-300 pl-3 pr-8 w-full"
                            >
                                {yearOptions.map((year) => (
                                    <option key={year.value} value={year.value}>
                                        {year.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    {isMounted && <ReactApexChart series={columnChart.series} options={columnChart.options} className="rounded-lg bg-white dark:bg-black" type="line" height={300} width={'100%'} />}
                </div>
                <div>
                    <div className="flex items-center justify-between">
                        <h2 className="font-bold">이용자 통계</h2>
                        <div className="flex items-center gap-4">
                            <Flatpickr
                                value={date1}
                                options={{ 
                                    dateFormat: 'Y-m-d', 
                                    position: isRtl ? 'auto right' : 'auto left',
                                    defaultDate: new Date(),
                                    locale: Korean,
                                    disableMobile: true,
                                    onReady: function(selectedDates, dateStr, instance) {
                                        instance.monthElements.forEach(month => {
                                            month.style.order = '2';
                                        });
                                        instance.yearElements.forEach(year => {
                                            year.style.order = '1';
                                        });
                                    },
                                }}
                                className="form-input h-full max-w-32"
                                onChange={(date) => setDate1(date)}
                            />
                            <div className="flex gap-1">
                                <button type="button" className="btn btn-primary">
                                    일별통계
                                </button>
                                <button type="button" className="btn btn-outline-primary">
                                    월별통계
                                </button>
                                <button type="button" className="btn btn-outline-primary">
                                    연별통계
                                </button>
                            </div>
                        </div>
                    </div>

                    {isMounted && <ReactApexChart series={columnChart1.series} options={columnChart1.options} className="rounded-lg bg-white dark:bg-black" type="line" height={300} width={'100%'} />}
                </div>
                <div>
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="font-bold">데이터 활용 목적 통계</h2>
                        <div className="flex items-center gap-4">
                            <Flatpickr
                                value={date1}
                                options={{ 
                                    dateFormat: 'Y-m-d', 
                                    position: isRtl ? 'auto right' : 'auto left',
                                    defaultDate: new Date(),
                                    locale: Korean,
                                    disableMobile: true,
                                    onReady: function(selectedDates, dateStr, instance) {
                                        instance.monthElements.forEach(month => {
                                            month.style.order = '2';
                                        });
                                        instance.yearElements.forEach(year => {
                                            year.style.order = '1';
                                        });
                                    },
                                }}
                                className="form-input h-full max-w-32"
                                onChange={(date) => setDate1(date)}
                            />
                            <div className="flex gap-1">
                                <button type="button" className="btn btn-primary">
                                    일별통계
                                </button>
                                <button type="button" className="btn btn-outline-primary">
                                    월별통계
                                </button>
                                <button type="button" className="btn btn-outline-primary">
                                    연별통계
                                </button>
                            </div>
                        </div>
                    </div>
                    {isMounted && <ReactApexChart series={pieChart.series} options={pieChart.options} className="rounded-lg bg-white dark:bg-black" type="pie" height={300} width={'100%'} />}
                </div>
                <div>
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="font-bold">인기표준데이터(조회수)</h2>
                        <div className="flex items-center gap-4">
                            <Flatpickr
                                value={date1}
                                options={{ 
                                    dateFormat: 'Y-m-d', 
                                    position: isRtl ? 'auto right' : 'auto left',
                                    defaultDate: new Date(),
                                    locale: Korean,
                                    disableMobile: true,
                                    onReady: function(selectedDates, dateStr, instance) {
                                        instance.monthElements.forEach(month => {
                                            month.style.order = '2';
                                        });
                                        instance.yearElements.forEach(year => {
                                            year.style.order = '1';
                                        });
                                    },
                                }}
                                className="form-input h-full max-w-32"
                                onChange={(date) => setDate1(date)}
                            />
                            <div className="flex gap-1">
                                <button type="button" className="btn btn-primary">
                                    일별통계
                                </button>
                                <button type="button" className="btn btn-outline-primary">
                                    월별통계
                                </button>
                                <button type="button" className="btn btn-outline-primary">
                                    연별통계
                                </button>
                            </div>
                        </div>
                    </div>
                    {isMounted && <ReactApexChart series={barChart.series} options={barChart.options} className="rounded-lg bg-white dark:bg-black" type="bar" height={300} width={'100%'} />}
                </div>
            </div>
            <style jsx>{`
                :global(.flatpickr-current-month) {
                    display: flex !important;
                    flex-direction: row !important;
                    align-items: center !important;
                    gap: 8px !important;
                }
                
                :global(.flatpickr-current-month .cur-month) {
                    order: 2 !important;
                }
                
                :global(.flatpickr-current-month .numInputWrapper) {
                    order: 1 !important;
                }
            `}</style>
        </div>
    );
};

export default ComponentsTab1;
