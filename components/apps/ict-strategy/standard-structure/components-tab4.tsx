import React, { useState } from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const ComponentsTab4: React.FC = () => {
    const [startYear, setStartYear] = useState(2014);
    const [endYear, setEndYear] = useState(2023);
    const options: ApexOptions = {
        chart: {
            height: 350,
            type: 'line',
            stacked: false,
            toolbar: {
                show: false,
            },
        },
        colors: ['#3b82f6', '#1e3a8a', '#15803d', '#eab308', '#665191', '#dc2626', '#2563eb'],
        stroke: {
            width: [0, 2, 2, 2, 2, 2, 2],
            curve: 'smooth',
        },
        plotOptions: {
            bar: {
                columnWidth: '100%',
                dataLabels: {
                    position: 'top',
                },
            },
        },
        fill: {
            opacity: [1, 1, 1, 1, 1, 1, 1],
            gradient: {
                inverseColors: false,
                shade: 'light',
                type: 'vertical',
                opacityFrom: 0.85,
                opacityTo: 0.55,
                stops: [0, 100],
            },
        },
        xaxis: {
            categories: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
            labels: {
                rotate: -45,
            },
        },
        yaxis: {
            min: 0,
            max: 1000,
            tickAmount: 5,
        },
        tooltip: {
            shared: true,
            intersect: false,
            y: {
                formatter: function (y) {
                    if (typeof y !== 'undefined') {
                        return y.toFixed(0);
                    }
                    return y;
                },
            },
        },
        dataLabels: {
            enabled: true,
            enabledOnSeries: [0],
        },
        legend: {
            show: true,
            position: 'top',
            horizontalAlign: 'left',
            floating: false,
            offsetY: 0,
            offsetX: 0,
        },
        markers: {
            size: 4,
            hover: {
                size: 6,
            },
        },
    };

    const series = [
        {
            name: '전체',
            type: 'column',
            data: [20.4, 30.5, 50.3, 56, 70.4, 90.3, 150.6, 250.8, 707.7, 250.8],
        },
        {
            name: '인강지원',
            type: 'line',
            data: [0.0, 0.2, 1.1, 9.1, 32.9, 56.9, 35.4, 49.9, 28.8, 30.5],
        },
        {
            name: '대화형',
            type: 'line',
            data: [0.0, 0.2, 0.7, 1.2, 1.2, 2.0, 2.7, 1.0, 0.5, 0.8],
        },
        {
            name: '자율출석',
            type: 'line',
            data: [0.0, 0.2, 1.1, 9.1, 32.9, 56.9, 80.9, 150.5, 550.1, 150.9],
        },
        {
            name: '과제제출',
            type: 'line',
            data: [0.0, 0.2, 1.1, 9.1, 12.9, 22.9, 35.4, 11.9, 28.8, 17.5],
        },
        {
            name: '중간활동',
            type: 'line',
            data: [0.0, 0.2, 0.7, 1.2, 1.2, 2.0, 2.7, 1.0, 0.5, 0.8],
        },
        {
            name: '기말형성평가',
            type: 'line',
            data: [0.0, 0.2, 1.1, 9.1, 32.9, 56.9, 35.4, 49.9, 28.8, 30.5],
        },
    ];

    return (
        <>
            <div className="pt-5">
                <div className="flex items-end justify-end gap-4">
                    <div>
                        <select value={startYear} onChange={(e) => setStartYear(Number(e.target.value))} className="form-select rounded-md border border-gray-300 px-6">
                            {[2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023].map((year) => (
                                <option key={year} value={year}>
                                    {year}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="flex items-center justify-center text-2xl">~</div>
                    <div>
                        <select value={endYear} onChange={(e) => setEndYear(Number(e.target.value))} className="form-select rounded-md border border-gray-300 px-6">
                            {[2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023].map((year) => (
                                <option key={year} value={year}>
                                    {year}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <button type="button" className="btn btn-primary">
                            확인
                        </button>
                    </div>
                </div>
                <Chart options={options} series={series} height={350} />
            </div>
            <div className="mt-4 flex justify-center">
                <button type="button" className="btn btn-primary ltr:mr-2 rtl:ml-2">
                    데이터 다운로드
                </button>
                <button type="button" className="btn btn-primary">
                    그래프 다운로드
                </button>
            </div>
        </>
    );
};

export default ComponentsTab4;
