import React, { useState, Fragment, useEffect } from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { DataTable } from 'mantine-datatable';
import { Dialog, Transition } from '@headlessui/react';
import { useApiPortals } from '@/services/icts';
import { GetStandardVariationTrendResponse } from '@/types/icts/types';

interface ProgressTableRow {
    no: number;
    종류: string;
    분야: string;
    버전: string;
    표준화대상기술명: string;
    중점표준화항목명: string;
}

interface ResultTableRow {
    no: number;
    사업명: string;
    과제명: string;
    기획연도: string;
    성과유형: string;
    성과제택연도: string;
    표준특허: string;
}

interface StandardDetails {
    표준화기구: string;
    표준번호: string;
    표준명: string;
    내용요약: string;
    표준URL: string;
    제택연도: string;
    progressTable: ProgressTableRow[];
    resultTable: ResultTableRow[];
}

interface StandardRecord {
    standard_number: string;
    standard_name: string;
    views: number;
    details: StandardDetails;
}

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

const ComponentsTab4: React.FC = () => {
    const [showDialog, setShowDialog] = useState(false);
    const [selectedStandard, setSelectedStandard] = useState<StandardRecord | null>(null);

    const [startYear, setStartYear] = useState<number>(new Date().getFullYear() - 1);
    const [endYear, setEndYear] = useState<number>(new Date().getFullYear());
    const [data, setData] = useState<GetStandardVariationTrendResponse[]>([]);

    const { getStandardVariationTrend } = useApiPortals();

    const fetchStandardVariationTrendData = async () => {
        try {
            const response = await getStandardVariationTrend({
                upCodeId: 112,
                startYear: startYear,
                endYear: endYear,
            });
            console.log('API Response:', response); // 디버깅용
            setData(response);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    useEffect(() => {
        fetchStandardVariationTrendData();
    }, [startYear, endYear]); // 초기 로딩시 한번만 실행

    const handleShowDetails = (record: StandardRecord) => {
        setSelectedStandard(record);
        setShowDialog(true);
    };

    const recordsData = [
        {
            standard_number: 'TTAS.KO-10.0267',
            standard_name: '지능형 로봇을 위한 영상인식 컨텐트를 API',
            views: 10,
            details: {
                표준화기구: 'IEEE RS/SC',
                표준번호: 'IEEE P7009',
                표준명: 'Standard for Fail-Safe Design of Autonomous and Semi-Autonomous Systems',
                내용요약: '자율 및 반자율 시스템에서 효과적인 안전 장치 메커니즘의 개발, 구현 및 사용을 위한 특정 방법론',
                표준URL: 'https://standards.ieee.org',
                제택연도: '2023',
                progressTable: [
                    { no: 1, 종류: '로드맵', 분야: '인공지능', 버전: 'Ver.2024', 표준화대상기술명: '기술명 1', 중점표준화항목명: '-' },
                    { no: 2, 종류: '전략맵', 분야: '인공지능', 버전: 'Ver.2025', 표준화대상기술명: '기술명 1', 중점표준화항목명: '항목명' },
                    { no: 3, 종류: '전략맵', 분야: '인공지능', 버전: 'Ver.2026', 표준화대상기술명: '기술명 1', 중점표준화항목명: '항목명' },
                    { no: 4, 종류: '전략맵', 분야: '인공지능', 버전: 'Ver.2027', 표준화대상기술명: '기술명 1', 중점표준화항목명: '항목명' },
                ],
                resultTable: [
                    {
                        no: 1,
                        사업명: '한국전자통신연구원개발지원',
                        과제명: '준지도학습형 언어지능 원천기술 및 이에 기반한 외국인 지원용 한국어 튜터링 서비스 개발',
                        기획연도: '2019년',
                        성과유형: '표준안개발',
                        성과제택연도: '2022년',
                        표준특허: '비추진',
                    },
                ],
            },
        },
        {
            standard_number: 'TTAS.KO-10.0957',
            standard_name: '딥러닝 기반 비디오 콘텐츠 식별 참조 모델',
            views: 7,
            details: {
                표준화기구: 'IEEE RS/SC',
                표준번호: 'IEEE P7009',
                표준명: 'Standard for Fail-Safe Design of Autonomous and Semi-Autonomous Systems',
                내용요약: '자율 및 반자율 시스템에서 효과적인 안전 장치 메커니즘의 개발, 구현 및 사용을 위한 특정 방법론',
                표준URL: 'https://standards.ieee.org',
                제택연도: '2023',
                progressTable: [
                    { no: 1, 종류: '로드맵', 분야: '인공지능', 버전: 'Ver.2024', 표준화대상기술명: '기술명 1', 중점표준화항목명: '-' },
                    { no: 2, 종류: '전략맵', 분야: '인공지능', 버전: 'Ver.2025', 표준화대상기술명: '기술명 1', 중점표준화항목명: '항목명' },
                    { no: 3, 종류: '전략맵', 분야: '인공지능', 버전: 'Ver.2026', 표준화대상기술명: '기술명 1', 중점표준화항목명: '항목명' },
                    { no: 4, 종류: '전략맵', 분야: '인공지능', 버전: 'Ver.2027', 표준화대상기술명: '기술명 1', 중점표준화항목명: '항목명' },
                ],
                resultTable: [
                    {
                        no: 1,
                        사업명: '한국전자통신연구원개발지원',
                        과제명: '준지도학습형 언어지능 원천기술 및 이에 기반한 외국인 지원용 한국어 튜터링 서비스 개발',
                        기획연도: '2019년',
                        성과유형: '표준안개발',
                        성과제택연도: '2022년',
                        표준특허: '비추진',
                    },
                ],
            },
        },
        {
            standard_number: 'TTAS.KO-10.0849',
            standard_name: '기기 간 자동 협업을 위한 메타서식 표현방법',
            views: 2,
            details: {
                표준화기구: 'IEEE RS/SC',
                표준번호: 'IEEE P7009',
                표준명: 'Standard for Fail-Safe Design of Autonomous and Semi-Autonomous Systems',
                내용요약: '자율 및 반자율 시스템에서 효과적인 안전 장치 메커니즘의 개발, 구현 및 사용을 위한 특정 방법론',
                표준URL: 'https://standards.ieee.org',
                제택연도: '2023',
                progressTable: [
                    { no: 1, 종류: '로드맵', 분야: '인공지능', 버전: 'Ver.2024', 표준화대상기술명: '기술명 1', 중점표준화항목명: '-' },
                    { no: 2, 종류: '전략맵', 분야: '인공지능', 버전: 'Ver.2025', 표준화대상기술명: '기술명 1', 중점표준화항목명: '항목명' },
                    { no: 3, 종류: '전략맵', 분야: '인공지능', 버전: 'Ver.2026', 표준화대상기술명: '기술명 1', 중점표준화항목명: '항목명' },
                    { no: 4, 종류: '전략맵', 분야: '인공지능', 버전: 'Ver.2027', 표준화대상기술명: '기술명 1', 중점표준화항목명: '항목명' },
                ],
                resultTable: [
                    {
                        no: 1,
                        사업명: '한국전자통신연구원개발지원',
                        과제명: '준지도학습형 언어지능 원천기술 및 이에 기반한 외국인 지원용 한국어 튜터링 서비스 개발',
                        기획연도: '2019년',
                        성과유형: '표준안개발',
                        성과제택연도: '2022년',
                        표준특허: '비추진',
                    },
                ],
            },
        },
        {
            standard_number: 'GR ENI 032',
            standard_name: 'Experiential Networked Intelligence (ENI): In-situ Flow Information Telemetry (IFIT)',
            views: 1,
            details: {
                표준화기구: 'IEEE RS/SC',
                표준번호: 'IEEE P7009',
                표준명: 'Standard for Fail-Safe Design of Autonomous and Semi-Autonomous Systems',
                내용요약: '자율 및 반자율 시스템에서 효과적인 안전 장치 메커니즘의 개발, 구현 및 사용을 위한 특정 방법론',
                표준URL: 'https://standards.ieee.org',
                제택연도: '2023',
                progressTable: [
                    { no: 1, 종류: '로드맵', 분야: '인공지능', 버전: 'Ver.2024', 표준화대상기술명: '기술명 1', 중점표준화항목명: '-' },
                    { no: 2, 종류: '전략맵', 분야: '인공지능', 버전: 'Ver.2025', 표준화대상기술명: '기술명 1', 중점표준화항목명: '항목명' },
                    { no: 3, 종류: '전략맵', 분야: '인공지능', 버전: 'Ver.2026', 표준화대상기술명: '기술명 1', 중점표준화항목명: '항목명' },
                    { no: 4, 종류: '전략맵', 분야: '인공지능', 버전: 'Ver.2027', 표준화대상기술명: '기술명 1', 중점표준화항목명: '항목명' },
                ],
                resultTable: [
                    {
                        no: 1,
                        사업명: '한국전자통신연구원개발지원',
                        과제명: '준지도학습형 언어지능 원천기술 및 이에 기반한 외국인 지원용 한국어 튜터링 서비스 개발',
                        기획연도: '2019년',
                        성과유형: '표준안개발',
                        성과제택연도: '2022년',
                        표준특허: '비추진',
                    },
                ],
            },
        },
    ];

    const processChartData = (data: GetStandardVariationTrendResponse[]) => {
        if (!data || data.length === 0) return { series: [], categories: [], maxValue: 0 };

        // 고유한 연도 추출 및 정렬
        const years = Array.from(new Set(data.map(item => item.acceptedYear))).sort();
        
        // 고유한 기술 분야 추출
        const techDivs = Array.from(new Set(data.map(item => item.techDivName)));

        // 연도별 총합 계산
        const yearlyTotals = years.map(year => {
            const yearData = data.filter(d => d.acceptedYear === year);
            return yearData.reduce((sum, item) => sum + item.count, 0);
        });

        // 연도별 총합의 최대값 계산
        const maxYearlyTotal = Math.max(...yearlyTotals);

        // 연도별 총합을 위한 컬럼 시리즈
        const columnSeries = {
            name: '연도별 총합',
            type: 'column' as const,
            data: yearlyTotals
        };

        // 각 기술 분야별 라인 시리즈
        const lineSeries = techDivs.map(tech => ({
            name: tech,
            type: 'line' as const,
            data: years.map(year => {
                const item = data.find(d => d.acceptedYear === year && d.techDivName === tech);
                return item ? item.count : 0;
            })
        }));

        return {
            series: [columnSeries, ...lineSeries],
            categories: years,
            maxValue: maxYearlyTotal + 200 // 최대값 + 200 반환
        };
    };

    const chartData = processChartData(data);
    const series = chartData.series;

    const options: ApexOptions = {
        chart: {
            height: 350,
            type: 'line',
            stacked: false,
            toolbar: {
                show: false,
            },
        },
        colors: ['#3b82f6', '#1e3a8a', '#15803d', '#eab308', '#665191', '#dc2626', '#2563eb', 
                 '#9333ea', '#db2777', '#0891b2', '#4f46e5', '#84cc16', '#f97316'],
        stroke: {
            width: [0, ...Array(12).fill(2)], // 첫 번째는 컬럼(0), 나머지는 라인(2)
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
            categories: chartData.categories,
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
            max: chartData.maxValue, // 최대값 설정
            tickAmount: 5,
            labels: {
                formatter: function(val) {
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
            formatter: function(val) {
                return Math.round(Number(val)).toString();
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
                formatter: function(val) {
                    return Math.round(Number(val)).toString() + ' 건';
                }
            }
        }
    };

    const handleDownloadClick = () => {
        const link = document.createElement('a');
        link.href = 'industry.csv';
        link.download = `example.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <>
            <div className="pt-5">
                <div className="flex items-center justify-end gap-4">
                    <div>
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
                    </div>
                    <div className="flex items-center justify-center text-2xl">~</div>
                    <div>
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
                    {/* <div>
                        <button 
                            type="button" 
                            className="btn btn-primary"
                            onClick={fetchStandardVariationTrendData}
                        >
                            확인
                        </button>
                    </div> */}
                </div>
                {data.length > 0 && <Chart options={options} series={series} height={350} />}
            </div>
            <div className="mt-4 flex justify-center">
                <button type="button" className="btn btn-primary ltr:mr-2 rtl:ml-2">
                    데이터 다운로드
                </button>
                <button type="button" className="btn btn-primary">
                    그래프 다운로드
                </button>
            </div>
            <div className="mt-6">
                <DataTable
                    className="table-hover whitespace-nowrap"
                    records={recordsData}
                    noRecordsText="등록된 데이터가 없습니다."
                    columns={[
                        {
                            accessor: 'standard_number',
                            title: '표준번호',
                            textAlign: 'center',
                        },
                        {
                            accessor: 'standard_name',
                            title: '표준명',
                            textAlign: 'center',
                        },
                        {
                            accessor: 'views',
                            title: '조회수',
                            textAlign: 'center',
                        },
                        {
                            accessor: 'action',
                            title: '바로가기',
                            textAlign: 'center',
                            render: (record: StandardRecord) => (
                                <button type="button" className="btn btn-primary mx-auto" onClick={() => handleShowDetails(record)}>
                                    확인
                                </button>
                            ),
                        },
                    ]}
                    minHeight={250}
                />

                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog as="div" open={showDialog} onClose={() => setShowDialog(false)} className="relative z-50">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <div className="fixed inset-0 bg-[black]/60" />
                        </Transition.Child>

                        <div className="fixed inset-0 overflow-y-auto">
                            <div className="flex min-h-full items-center justify-center px-4 py-8">
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                        <div className="mb-4 flex justify-end">
                                            <button type="button" className="btn btn-primary" onClick={() => setShowDialog(false)}>
                                                닫기
                                            </button>
                                        </div>
                                        {selectedStandard && (
                                            <div className="space-y-6">
                                                <div className="space-y-4">
                                                    <h3 className="bg-gray-800 px-4 py-2 text-white">표준 상세 정보</h3>
                                                    <div className="grid grid-cols-[200px,1fr] gap-2">
                                                        <div className="border px-4 py-2">표준화기구</div>
                                                        <div className="border px-4 py-2">{selectedStandard.details.표준화기구}</div>
                                                        <div className="border px-4 py-2">표준번호</div>
                                                        <div className="border px-4 py-2">{selectedStandard.details.표준번호}</div>
                                                        <div className="border px-4 py-2">표준명</div>
                                                        <div className="border px-4 py-2">{selectedStandard.details.표준명}</div>
                                                        <div className="border px-4 py-2">내용요약</div>
                                                        <div className="border px-4 py-2">{selectedStandard.details.내용요약}</div>
                                                        <div className="border px-4 py-2">표준URL</div>
                                                        <div className="border px-4 py-2">{selectedStandard.details.표준URL}</div>
                                                        <div className="border px-4 py-2">제택연도</div>
                                                        <div className="border px-4 py-2">{selectedStandard.details.제택연도}</div>
                                                    </div>
                                                </div>

                                                <div className="space-y-4">
                                                    <h3 className="bg-gray-800 px-4 py-2 text-white">표준화 전략 정보</h3>
                                                    <div className="overflow-x-auto">
                                                        <table className="w-full">
                                                            <thead>
                                                                <tr>
                                                                    <th className="border px-4 py-2">No</th>
                                                                    <th className="border px-4 py-2">종류</th>
                                                                    <th className="border px-4 py-2">분야</th>
                                                                    <th className="border px-4 py-2">버전</th>
                                                                    <th className="border px-4 py-2">표준화 대상 기술명</th>
                                                                    <th className="border px-4 py-2">중점 표준화 항목명</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {selectedStandard.details.progressTable.map((row) => (
                                                                    <tr key={row.no}>
                                                                        <td className="border px-4 py-2 text-center">{row.no}</td>
                                                                        <td className="border px-4 py-2">{row.종류}</td>
                                                                        <td className="border px-4 py-2">{row.분야}</td>
                                                                        <td className="border px-4 py-2">{row.버전}</td>
                                                                        <td className="border px-4 py-2">{row.표준화대상기술명}</td>
                                                                        <td className="border px-4 py-2">{row.중점표준화항목명}</td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>

                                                <div className="space-y-4">
                                                    <h3 className="bg-gray-800 px-4 py-2 text-white">표준 성과 정보</h3>
                                                    <div className="overflow-x-auto">
                                                        <table className="w-full">
                                                            <thead>
                                                                <tr>
                                                                    <th className="border px-4 py-2">No</th>
                                                                    <th className="border px-4 py-2">사업명</th>
                                                                    <th className="border px-4 py-2">과제명</th>
                                                                    <th className="border px-4 py-2">기획연도</th>
                                                                    <th className="border px-4 py-2">성과유형</th>
                                                                    <th className="border px-4 py-2">성과 제택연도</th>
                                                                    <th className="border px-4 py-2">표준특허</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {selectedStandard.details.resultTable.map((row) => (
                                                                    <tr key={row.no}>
                                                                        <td className="border px-4 py-2 text-center">{row.no}</td>
                                                                        <td className="border px-4 py-2">{row.사업명}</td>
                                                                        <td className="border px-4 py-2">{row.과제명}</td>
                                                                        <td className="border px-4 py-2">{row.기획연도}</td>
                                                                        <td className="border px-4 py-2">{row.성과유형}</td>
                                                                        <td className="border px-4 py-2">{row.성과제택연도}</td>
                                                                        <td className="border px-4 py-2">{row.표준특허}</td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <div className="mt-4 flex justify-center">
                    <button type="button" className="btn btn-primary" onClick={handleDownloadClick}>
                        데이터 다운로드
                    </button>
                </div>
            </div>
        </>
    );
};

export default ComponentsTab4;
