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
        const years = Array.from(new Set(data.map(item => item.acceptedYear))).sort();
        const techTypes = ['인공지능', '데이터', '양자정보통신'];
        
        const totalByYear = years.map(year => {
            return data.filter(item => item.acceptedYear === year)
                .reduce((sum, item) => sum + item.count, 0);
        });

        const seriesData = [
            {
                name: '전체',
                type: 'column',
                data: totalByYear
            },
            ...techTypes.map(tech => ({
                name: tech,
                type: 'line',
                data: years.map(year => {
                    const item = data.find(d => d.acceptedYear === year && d.techDivName === tech);
                    return item ? item.count : 0;
                })
            }))
        ];

        setColumnChart(prev => ({
            ...prev,
            series: seriesData,
            options: {
                ...prev.options,
                labels: years
            }
        }));
    };

    useEffect(() => {
        if (data.length > 0) {
            processChartData(data);
        }
    }, [data]);

    const [columnChart, setColumnChart] = useState<any>({
        series: [
            {
                name: '전체',
                type: 'column',
                data: [],
            },
            {
                name: '인공지능',
                type: 'line',
                data: [],
            },
            {
                name: '데이터',
                type: 'line',
                data: [],
            },
            {
                name: '양자정보통신',
                type: 'line',
                data: [],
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
                width: [0, 4, 4, 4],
            },
            dataLabels: {
                enabled: false,
            },
            labels: [],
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
    });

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
                    <div className="flex items-center justify-between">
                        <h2 className="font-bold">ICT 표준데이터 증감 추이</h2>
                        <div className="flex items-center gap-2">
                            <Select 
                                defaultValue={yearOptions.find(option => option.value === startYear.toString())}
                                options={yearOptions} 
                                isSearchable={false}
                                onChange={(option) => setStartYear(Number(option?.value))}
                            />
                            <span>~</span>
                            <Select 
                                defaultValue={yearOptions.find(option => option.value === endYear.toString())}
                                options={yearOptions} 
                                isSearchable={false}
                                onChange={(option) => setEndYear(Number(option?.value))}
                            />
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
