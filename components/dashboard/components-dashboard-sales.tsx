'use client';

import { IRootState } from '@/store';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';

const ComponentsDashboardSales = () => {
    const isDark = useSelector((state: IRootState) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);

    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => {
        setIsMounted(true);
    }, []);

    //Total Orders
    const totalOrders: any = {
        series: [
            {
                name: 'Sales',
                data: [28, 40, 36, 52, 38, 60, 38, 52, 36, 40],
            },
        ],
        options: {
            chart: {
                height: 290,
                type: 'area',
                fontFamily: 'Nunito, sans-serif',
                sparkline: {
                    enabled: true,
                },
            },
            stroke: {
                curve: 'smooth',
                width: 2,
            },
            colors: isDark ? ['#6B93FF'] : ['#6B93FF'],
            labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
            yaxis: {
                min: 0,
                show: false,
            },
            grid: {
                padding: {
                    top: 100,
                    right: 0,
                    bottom: 0,
                    left: 0,
                },
            },
            fill: {
                opacity: 1,
                type: 'gradient',
                gradient: {
                    type: 'vertical',
                    shadeIntensity: 1,
                    inverseColors: !1,
                    opacityFrom: 0.3,
                    opacityTo: 0.05,
                    stops: [100, 100],
                },
            },
            tooltip: {
                x: {
                    show: false,
                },
            },
        },
    };

    const totalOrders2: any = {
        series: [
            {
                name: 'Sales',
                data: [28, 100, 36, 52, 38, 60, 38, 52, 36, 40],
            },
        ],
        options: {
            chart: {
                height: 80,
                type: 'area',
                fontFamily: 'Nunito, sans-serif',
                sparkline: {
                    enabled: true,
                },
            },
            stroke: {
                curve: 'smooth',
                width: 2,
            },
            colors: isDark ? ['#6B93FF'] : ['#6B93FF'],
            labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
            yaxis: {
                min: 0,
                show: false,
            },
            grid: {
                padding: {
                    top: 60,
                    right: 0,
                    bottom: 0,
                    left: 0,
                },
            },
            fill: {
                opacity: 1,
                type: 'gradient',
                gradient: {
                    type: 'vertical',
                    shadeIntensity: 1,
                    inverseColors: !1,
                    opacityFrom: 0.3,
                    opacityTo: 0.05,
                    stops: [100, 100],
                },
            },
            tooltip: {
                x: {
                    show: false,
                },
            },
        },
    };

    const totalOrders3: any = {
        series: [
            {
                name: 'Sales',
                data: [28, 60, 36, 52, 38, 100, 38, 42, 36, 80],
            },
        ],
        options: {
            chart: {
                height: 80,
                type: 'area',
                fontFamily: 'Nunito, sans-serif',
                sparkline: {
                    enabled: true,
                },
            },
            stroke: {
                curve: 'smooth',
                width: 2,
            },
            colors: isDark ? ['#6B93FF'] : ['#6B93FF'],
            labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
            yaxis: {
                min: 0,
                show: false,
            },
            grid: {
                padding: {
                    top: 60,
                    right: 0,
                    bottom: 0,
                    left: 0,
                },
            },
            fill: {
                opacity: 1,
                type: 'gradient',
                gradient: {
                    type: 'vertical',
                    shadeIntensity: 1,
                    inverseColors: !1,
                    opacityFrom: 0.3,
                    opacityTo: 0.05,
                    stops: [100, 100],
                },
            },
            tooltip: {
                x: {
                    show: false,
                },
            },
        },
    };

    return (
        <>
            <div>
                <ul className="flex space-x-2 rtl:space-x-reverse">
                    <li>
                        <Link href="/" className="text-primary hover:underline">
                            대시보드
                        </Link>
                    </li>
                </ul>

                <div className="pt-5">
                    <h4 className="mb-5 text-xl font-semibold dark:text-white-light">접속자 현황</h4>
                    <div className="mb-6 grid gap-y-6 sm:grid-cols-7 sm:gap-x-6 sm:gap-y-0">
                        <div className="panel row-span-2 h-full p-0 sm:col-span-3">
                            <div className="absolute w-full p-5">
                                <h5 className="text-xl font-semibold dark:text-white-light ltr:text-left rtl:text-right">당일 접속자</h5>
                            </div>
                            <div className="rounded-lg bg-transparent">
                                {/* loader */}
                                {isMounted ? (
                                    <ReactApexChart series={totalOrders.series} options={totalOrders.options} type="area" height={268} width={'100%'} />
                                ) : (
                                    <div className="grid place-content-center bg-white-light/30 dark:bg-dark dark:bg-opacity-[0.08] ">
                                        <span className="inline-flex h-5 w-5 animate-spin rounded-full  border-2 border-black !border-l-transparent dark:border-white"></span>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="grid gap-x-5 gap-y-6 sm:col-span-4 sm:grid-cols-2 sm:gap-y-3">
                            <div className="panel h-full p-0 sm:col-span-1">
                                <div className="absolute w-full p-5">
                                    <h5 className="text-xl font-semibold dark:text-white-light ltr:text-left rtl:text-right">주간 접속자</h5>
                                </div>
                                <div className="rounded-lg bg-transparent">
                                    {/* loader */}
                                    {isMounted ? (
                                        <ReactApexChart series={totalOrders2.series} options={totalOrders2.options} type="area" height={140} width={'100%'} />
                                    ) : (
                                        <div className="grid place-content-center bg-white-light/30 dark:bg-dark dark:bg-opacity-[0.08] ">
                                            <span className="inline-flex h-5 w-5 animate-spin rounded-full  border-2 border-black !border-l-transparent dark:border-white"></span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="panel h-full p-0 sm:col-span-1">
                                <div className="absolute w-full p-5">
                                    <h5 className="text-xl font-semibold dark:text-white-light ltr:text-left rtl:text-right">월간 접속자</h5>
                                </div>
                                <div className="rounded-lg bg-transparent">
                                    {/* loader */}
                                    {isMounted ? (
                                        <ReactApexChart series={totalOrders3.series} options={totalOrders3.options} type="area" height={140} width={'100%'} />
                                    ) : (
                                        <div className="grid place-content-center bg-white-light/30 dark:bg-dark dark:bg-opacity-[0.08] ">
                                            <span className="inline-flex h-5 w-5 animate-spin rounded-full  border-2 border-black !border-l-transparent dark:border-white"></span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="panel h-full rounded-lg bg-transparent p-0 sm:col-span-2">
                                <div className="flex w-full items-center justify-center p-5 sm:min-h-[116px]">
                                    <h5 className="text-center text-xl font-semibold dark:text-white-light">세부 접속 관련 데이터 표출</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                    <h4 className="mb-5 text-xl font-semibold dark:text-white-light">정보성 데이터 카드뷰</h4>
                    <div className="mb-6 grid min-h-40 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                        <div className="panel flex h-full items-center justify-center pb-0 sm:col-span-2 xl:col-span-1">
                            <h5 className="mb-5 text-lg font-semibold dark:text-white-light">운영체제별 접속 추이</h5>
                        </div>
                        <div className="panel flex h-full items-center justify-center pb-0 sm:col-span-2 xl:col-span-1">
                            <h5 className="mb-5 text-lg font-semibold dark:text-white-light">시스템 상태</h5>
                        </div>
                        <div className="panel flex h-full items-center justify-center pb-0 sm:col-span-2 xl:col-span-1">
                            <h5 className="mb-5 text-lg font-semibold dark:text-white-light">로그인 이력</h5>
                        </div>
                        <div className="panel flex h-full items-center justify-center pb-0 sm:col-span-2 xl:col-span-1">
                            <h5 className="mb-5 text-lg font-semibold dark:text-white-light">시스템 에러 로그</h5>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ComponentsDashboardSales;
