'use client';
import { IRootState } from '@/store';
import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';

const ComponentsChartsList = () => {
    const isDark = useSelector((state: IRootState) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [isMounted, setIsMounted] = useState(false);
    const [showAll, setShowAll] = useState(true);
    const [showViews, setShowViews] = useState(true);
    const [showDownloads, setShowDownloads] = useState(true);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const toggleAll = () => {
        setShowAll(!showAll);
        setShowViews(!showAll);
        setShowDownloads(!showAll);
    };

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
                height: 140,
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
                padding: {
                    top: 40,
                    right: 0,
                    bottom: 0,
                    left: 0,
                },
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

    // lineChartOptions
    const lineChart: any = {
        series: [
            {
                name: 'Sales',
                data: [45, 55, 75, 25, 45, 110],
            },
        ],
        options: {
            chart: {
                height: 300,
                type: 'line',
                toolbar: false,
            },
            colors: ['#4361EE'],
            tooltip: {
                marker: false,
                y: {
                    formatter(number: number) {
                        return '$' + number;
                    },
                },
            },
            stroke: {
                width: 2,
                curve: 'smooth',
            },
            xaxis: {
                categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June'],
                axisBorder: {
                    color: isDark ? '#191e3a' : '#e0e6ed',
                },
            },
            yaxis: {
                opposite: isRtl ? true : false,
                labels: {
                    offsetX: isRtl ? -20 : 0,
                },
            },
            grid: {
                borderColor: isDark ? '#191e3a' : '#e0e6ed',
                padding: {
                    top: 40,
                    right: 0,
                    bottom: 0,
                    left: 0,
                },
            },
        },
    };
    return (

        <div className="rounded-lg border border-gray-300 bg-white p-6 dark:bg-black">
            <div className="mb-5 flex items-center gap-4">
                <button 
                    onClick={toggleAll}
                className="btn btn-outline-primary"
                    >
                    통계표 {showAll ? '접기' : '펼치기'}
                </button>
            </div>

            {showAll && (
                <>
                    <button 
                        onClick={() => setShowViews(!showViews)}
                        className="btn btn-outline-info mt-4 mb-4"
                    >
                        조회수 {showViews ? '통계 접기' : '통계 보기'}
                    </button>
                </>
            )}

            {showViews && (
                <>
                    <div className="mb-3 flex flex-col items-center justify-between gap-3 sm:flex-row">
                        <ul className="flex gap-3">
                            <li className="rounded-sm px-2 py-1">일별</li>
                            <li className="rounded-sm bg-primary px-2 py-1 text-white">주별</li>
                            <li className="rounded-sm px-2 py-1">월별</li>
                        </ul>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <button type="button" className="btn btn-primary">
                                RAW Data 엑셀 다운로드
                            </button>
                            <button type="button" className="btn btn-success">
                                CSV 다운로드
                            </button>
                        </div>
                    </div>
                    <div className="mb-6 grid gap-y-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-0">
                        <div className="h-full rounded border border-gray-300 p-0">
                            <div className="absolute w-full p-5">
                                <h5 className="text-xl font-semibold dark:text-white-light ltr:text-left rtl:text-right">접속자</h5>
                            </div>
                            <div className="rounded-lg bg-transparent">
                                {/* loader */}
                                {isMounted && <ReactApexChart series={columnChart.series} options={columnChart.options} className="rounded-lg bg-white dark:bg-black" type="bar" height={270} width={'100%'} />}
                            </div>
                        </div>
                        <div className="h-full rounded border border-gray-300 p-0">
                            <div className="absolute w-full p-5">
                                <h5 className="text-xl font-semibold dark:text-white-light ltr:text-left rtl:text-right">접속자</h5>
                            </div>
                            <div className="rounded-lg bg-transparent">
                                {/* loader */}
                                {isMounted && <ReactApexChart series={lineChart.series} options={lineChart.options} className="rounded-lg bg-white dark:bg-black" type="line" height={270} width={'100%'} />}
                            </div>
                        </div>
                    </div>
                </>
            )}

            {showAll && (
                <>
                    <button 
                        onClick={() => setShowDownloads(!showDownloads)}
                        className="btn btn-outline-info mt-4 mb-4"
            >
                        다운로드 횟수 {showDownloads ? '통계 접기' : '통계 보기'}
                    </button>
                </>
            )}

            {showDownloads && (
                <>
                    <div className="mb-3 flex flex-col items-center justify-between gap-3 sm:flex-row">
                        <ul className="flex gap-3">
                            <li className="rounded-sm px-2 py-1">일별</li>
                            <li className="rounded-sm bg-primary px-2 py-1 text-white">주별</li>
                            <li className="rounded-sm px-2 py-1">월별</li>
                        </ul>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <button type="button" className="btn btn-primary">
                                RAW Data 엑셀 다운로드
                            </button>
                            <button type="button" className="btn btn-success">
                                CSV 다운로드
                            </button>
                        </div>
                    </div>
                    <div className="mb-6 grid gap-y-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-0">
                        <div className="h-full rounded border border-gray-300 p-0">
                            <div className="absolute w-full p-5">
                                <h5 className="text-xl font-semibold dark:text-white-light ltr:text-left rtl:text-right">접속자</h5>
                            </div>
                            <div className="rounded-lg bg-transparent">
                                {/* loader */}
                                {isMounted && <ReactApexChart series={columnChart.series} options={columnChart.options} className="rounded-lg bg-white dark:bg-black" type="bar" height={270} width={'100%'} />}
                            </div>
                        </div>
                        <div className="h-full rounded border border-gray-300 p-0">
                            <div className="absolute w-full p-5">
                                <h5 className="text-xl font-semibold dark:text-white-light ltr:text-left rtl:text-right">접속자</h5>
                            </div>
                            <div className="rounded-lg bg-transparent">
                                {/* loader */}
                                {isMounted && <ReactApexChart series={lineChart.series} options={lineChart.options} className="rounded-lg bg-white dark:bg-black" type="line" height={270} width={'100%'} />}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default ComponentsChartsList;
