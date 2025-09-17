import LoadingDialog from '@/components/common/form/Loading';
import { SearchType } from '@/components/new_cms_page/ffw/Forum/ForumNewsStatistical/index';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { ApexOptions } from 'apexcharts';
import dayjs from 'dayjs';
import { useEffect, useRef } from 'react';
import ReactApexChart from 'react-apexcharts';

interface Props {
    searchState: SearchType;
}

const ChartSection = ({ searchState }: Props) => {
    const chartRef = useRef<any>(null);

    let dateType = '일별';
    switch (searchState.type) {
        case 'day':
            dateType = '일별';
            break;
        case 'week':
            dateType = '주별';
            break;
        case 'month':
            dateType = '월별';
            break;
        default:
            dateType = '월별';
            break;
    }

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['forum-statistical'],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/newss/statistics`;
            const returnData = await axios.get(apiUrl, {
                params: {
                    dateType,
                    startDate: searchState.startDate || dayjs().format('YYYY-MM-01'),
                },
            });
            // // 게시글에 대한 통계 데이터
            // return returnData.data.data.postStatisticsList;
            // 조회수에 대한 통계 데이터
            return returnData.data.data.viewStatisticsList;
        },
    });

    useEffect(() => {
        console.log('rawData', rawData);
    });

    const categories = rawData?.map((item) => item.date);

    // 색상 매핑(원하시면 수정하세요)
    const colorMap: Record<string, string> = {
        'SW-AI': '#EBADB2',
        '미래통신-전파': '#7A1F26', // 기존 예시의 "미래통신·전화"와 매칭
        '방송-컨텐츠': '#75C0D1',
        '블록체인-융합': '#268097',
        차세대보안: '#17505E',
        구분없음: '#BDBDBD',
    };
    // rawData 전체에서 등장하는 모든 분야 라벨 수집
    const areaNames = Array.from(new Set(rawData?.flatMap((d) => d.areaCountList.map((a) => a.forumAreaName))));

    // ApexCharts 형식의 series 생성
    const series = areaNames.map((name) => ({
        name,
        data: rawData?.map((d) => {
            const item = d.areaCountList.find((a) => a.forumAreaName === name);
            return item?.count ?? 0;
        }),
        //@ts-ignore
        color: colorMap[name],
    }));
    const state = {
        series,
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
                // max: 1500,
                // tickAmount: 3,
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

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <section className="mt-6 flex flex-col gap-6 self-stretch">
            <Button width="w-[160px]" fontWeight="bold" className="self-end" onClick={onDownloadCsv}>
                CSV 다운로드
            </Button>
            <div className="h-[500px] bg-white px-32">
                {
                    //@ts-ignore
                    <ReactApexChart ref={chartRef} options={state.options as ApexOptions} series={state.series} type="line" height={500} />
                }
            </div>
        </section>
    );
};

export default ChartSection;
