import Button from '@/components/ui/new-cms/Button';
import ReactApexChart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { useRef } from 'react';

const ChartSection = () => {
    const chartRef = useRef<any>(null);
    //TODO: 추후 데이터 받아오고 차트 데이터 추가 필요 및 날짜조건에 따른 분기 추가 필요
    const categories = ['25.01.01 ~ 25.01.08', '25.01.09 ~ 25.01.15', '25.01.16 ~ 25.01.22', '25.01.23 ~ 25.01.29', '25.01.30 ~ 25.02.05', '25.02.06 ~ 25.02.12', '25.02.13 ~ 25.02.19'];
    const state = {
        series: [
            {
                name: 'SW-AI',
                data: [200, 300, 150, 40, 260, 210, 310],
                color: '#EBADB2',
            },
            {
                name: '디바이스',
                data: [280, 100, 120, 280, 230, 220, 150],
                color: '#D63D4A',
            },
            {
                name: '미래통신·전화',
                data: [650, 1200, 1050, 1300, 1000, 850, 750],
                color: '#7A1F26',
            },
            {
                name: '방송 컨텐츠',
                data: [130, 160, 190, 90, 210, 400, 130],
                color: '#75C0D1',
            },
            {
                name: '블록체인·융합',
                data: [180, 110, 120, 114, 123, 220, 150],
                color: '#268097',
            },
            {
                name: '차세대보안',
                data: [320, 230, 210, 380, 310, 400, 280],
                color: '#17505E',
            },
        ],
        options: {
            chart: {
                background: '#fff',
                type: 'line',
                zoom: {
                    enabled: false,
                },
                toolbar: {
                    show: true,
                },
            },
            stroke: {
                width: 2,
                lineCap: 'square',
            },
            xaxis: {
                categories: categories,
                tickPlacement: 'on',
                labels: {
                    offsetX: 2,
                },
            },
            yaxis: {
                min: 0,
                max: 1500,
                tickAmount: 3,
            },
            legend: {
                height: 100,
                markers: {
                    shape: 'line',
                    size: 20,
                    strokeWidth: 3,
                },
            },
        },
    };

    const onDownloadCsv = () => {
        const exportCsvBtn = document.querySelector('.apexcharts-menu-item.exportCSV');
        if (exportCsvBtn instanceof HTMLElement) {
            exportCsvBtn.click();
        }
    };

    return (
        <section className="mt-6 flex flex-col gap-6 self-stretch">
            <Button width="w-[160px]" fontWeight="bold" className="self-end" onClick={onDownloadCsv}>
                CSV 다운로드
            </Button>
            <div className="h-[500px] bg-white px-32">
                <ReactApexChart ref={chartRef} options={state.options as ApexOptions} series={state.series} type="line" height={500} />
            </div>
        </section>
    );
};

export default ChartSection;
