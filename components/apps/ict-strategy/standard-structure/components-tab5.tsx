import { IRootState } from '@/store';
import { Calendar } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';
import 'flatpickr/dist/flatpickr.css';
import Flatpickr from 'react-flatpickr';
import { Korean } from "flatpickr/dist/l10n/ko.js";

const ComponentsTab5: React.FC = () => {
    const isDark = useSelector((state: IRootState) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [startYear, setStartYear] = useState(2014);
    const [endYear, setEndYear] = useState(2023);
    const [selectedStartDate, setSelectedStartDate] = useState<Date | undefined>(undefined);
    const [selectedEndDate, setSelectedEndDate] = useState<Date | undefined>(undefined);
    const startPickrRef = useRef(null);
    const endPickrRef = useRef(null);

    const [isMounted2, setIsMounted2] = useState(false);
    useEffect(() => {
        setIsMounted2(true);
    }, []);

    // pieChartOptions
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

    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => {
        setIsMounted(true);
    }, []);
    // columnChartOptions
    const columnChart: any = {
        series: [
            {
                name: 'Net Profit',
                data: [44, 55, 57, 56, 61, 58, 63, 60, 66],
            },
            {
                name: 'Revenue',
                data: [76, 85, 101, 98, 87, 105, 91, 114, 94],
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
            colors: ['#805dca', '#e7515a'],
            dataLabels: {
                enabled: false,
            },
            stroke: {
                show: true,
                width: 2,
                colors: ['transparent'],
            },
            plotOptions: {
                bar: {
                    horizontal: false,
                    columnWidth: '55%',
                    endingShape: 'rounded',
                },
            },
            grid: {
                borderColor: isDark ? '#191e3a' : '#e0e6ed',
            },
            xaxis: {
                categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
                axisBorder: {
                    color: isDark ? '#191e3a' : '#e0e6ed',
                },
            },
            yaxis: {
                opposite: isRtl ? true : false,
                labels: {
                    offsetX: isRtl ? -10 : 0,
                },
            },
            tooltip: {
                theme: isDark ? 'dark' : 'light',
                y: {
                    formatter: function (val: any) {
                        return val;
                    },
                },
            },
        },
    };

    const handleCalendarClick = (pickerRef) => {
        pickerRef.current?.flatpickr.open();
    };

    return (
        <>
            <div className="py-32">
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h1 className="text-lg  text-blue-500">
                            2024년 8월 19일 <span className="text-black">통계를 제공합니다</span>
                        </h1>

                        <div className="flex items-center gap-4">
                            <div className="flex space-x-2">
                                <button className="rounded bg-blue-600 px-4 py-2 text-white">일별통계</button>
                                <button className="rounded bg-gray-200 px-4 py-2">월별통계</button>
                                <button className="rounded bg-gray-200 px-4 py-2">연별통계</button>
                            </div>

                            <span className="text-sm font-bold text-gray-700">통계기간설정</span>

                            <div className="relative">
                                <Flatpickr
                                    value={selectedStartDate}
                                    options={{
                                        dateFormat: 'Y-m-d',
                                        clickOpens: true,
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

                                    className="rounded border border-gray-300 px-4 py-2"
                                    onChange={(date) => setSelectedStartDate(date[0])}
                                />
                                <Calendar className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-gray-500" onClick={() => handleCalendarClick(startPickrRef)} />
                            </div>

                            <span className="text-xl font-bold">~</span>

                            <div className="relative">
                                <Flatpickr
                                    value={selectedEndDate}
                                    options={{
                                        dateFormat: 'Y-m-d',
                                        clickOpens: true,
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

                                    className="rounded border border-gray-300 px-4 py-2"
                                    onChange={(date) => setSelectedEndDate(date[0])}
                                />
                                <Calendar className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-gray-500" onClick={() => handleCalendarClick(endPickrRef)} />
                            </div>

                            <button className="rounded bg-blue-600 px-4 py-2 text-white">통계보기</button>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-gray-700">
                        <span>
                            전체 방문자수: <span className="font-bold text-blue-600">245951</span>
                        </span>
                        <span>
                            오늘 방문자수: <span className="font-bold text-blue-600">40명</span>
                        </span>
                    </div>
                </div>

                {isMounted && <ReactApexChart series={columnChart.series} options={columnChart.options} className="rounded-lg bg-white dark:bg-black" type="bar" height={300} width={'100%'} />}
                <div className="mt-4 flex justify-center">
                    <button type="button" className="btn btn-primary ltr:mr-2 rtl:ml-2">
                        데이터 다운로드
                    </button>
                    <button type="button" className="btn btn-primary">
                        그래프 다운로드
                    </button>
                </div>
            </div>
            <div className="py-32">
                <div className="flex items-center justify-between">
                    <h1 className="text-lg text-black">데이터 보고서 다운로드</h1>

                    <div className="flex items-center gap-4">
                        <div className="flex space-x-2">
                            <button className="rounded bg-blue-600 px-4 py-2 text-white">일별통계</button>
                            <button className="rounded bg-gray-200 px-4 py-2">월별통계</button>
                            <button className="rounded bg-gray-200 px-4 py-2">연별통계</button>
                        </div>

                        <span className="text-sm font-bold text-gray-700">통계기간설정</span>

                        <div className="relative">
                            <Flatpickr
                                value={selectedStartDate}
                                options={{
                                    dateFormat: 'Y-m-d',
                                    clickOpens: true,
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

                                className="rounded border border-gray-300 px-4 py-2"
                                onChange={(date) => setSelectedStartDate(date[0])}
                            />
                            <Calendar className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-gray-500" onClick={() => handleCalendarClick(startPickrRef)} />
                        </div>

                        <span className="text-xl font-bold">~</span>

                        <div className="relative">
                            <Flatpickr
                                value={selectedEndDate}
                                options={{
                                    dateFormat: 'Y-m-d',
                                    clickOpens: true,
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

                                className="rounded border border-gray-300 px-4 py-2"
                                onChange={(date) => setSelectedEndDate(date[0])}
                            />
                            <Calendar className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-gray-500" onClick={() => handleCalendarClick(endPickrRef)} />
                        </div>

                        <button className="rounded bg-blue-600 px-4 py-2 text-white">통계보기</button>
                    </div>
                </div>
                {isMounted && <ReactApexChart series={columnChart.series} options={columnChart.options} className="rounded-lg bg-white dark:bg-black" type="bar" height={300} width={'100%'} />}
                <div className="mt-4 flex justify-center">
                    <button type="button" className="btn btn-primary ltr:mr-2 rtl:ml-2">
                        데이터 다운로드
                    </button>
                    <button type="button" className="btn btn-primary">
                        그래프 다운로드
                    </button>
                </div>
            </div>
            <div className="flex gap-10 py-32">
                <div>
                    <div className="flex items-center justify-between gap-2 border-b border-gray-300 px-4 py-2">
                        <h1 className="text-lg font-bold text-gray-900">방문자 소속 조직</h1>
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <Flatpickr
                                    value={selectedEndDate}
                                    options={{
                                        dateFormat: 'Y-m-d',
                                        clickOpens: true,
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

                                    className="rounded border border-gray-300 px-4 py-2"
                                    onChange={(date) => setSelectedEndDate(date[0])}
                                />
                                <Calendar className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-gray-500" onClick={() => handleCalendarClick(endPickrRef)} />
                            </div>
                            <div className="flex space-x-2">
                                <button className="rounded bg-blue-600 px-4 py-1 text-white">일별통계</button>
                                <button className="rounded bg-gray-200 px-4 py-1">월별통계</button>
                                <button className="rounded bg-gray-200 px-4 py-1">연별통계</button>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5">
                        {isMounted2 && <ReactApexChart series={pieChart.series} options={pieChart.options} className="rounded-lg bg-white dark:bg-black" type="pie" height={300} width={'100%'} />}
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
                <div>
                    <div className="flex items-center justify-between gap-2 border-b border-gray-300 px-4 py-2">
                        <h1 className="text-lg font-bold text-gray-900">방문자 소속 조직</h1>

                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <Flatpickr
                                    value={selectedEndDate}
                                    options={{
                                        dateFormat: 'Y-m-d',
                                        clickOpens: true,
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

                                    className="rounded border border-gray-300 px-4 py-2"
                                    onChange={(date) => setSelectedEndDate(date[0])}
                                />
                                <Calendar className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-gray-500" onClick={() => handleCalendarClick(endPickrRef)} />
                            </div>

                            <div className="flex space-x-2">
                                <button className="rounded bg-blue-600 px-4 py-1 text-white">일별통계</button>
                                <button className="rounded bg-gray-200 px-4 py-1">월별통계</button>
                                <button className="rounded bg-gray-200 px-4 py-1">연별통계</button>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5">
                        {isMounted2 && <ReactApexChart series={pieChart.series} options={pieChart.options} className="rounded-lg bg-white dark:bg-black" type="pie" height={300} width={'100%'} />}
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
        </>
    );
};

export default ComponentsTab5;
