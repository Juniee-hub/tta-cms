import React, { useState, Fragment } from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { DataTable } from 'mantine-datatable';
import { Dialog, Transition } from '@headlessui/react';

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

const ComponentsTab4: React.FC = () => {
    const [startYear, setStartYear] = useState(2014);
    const [endYear, setEndYear] = useState(2023);
    const [showDialog, setShowDialog] = useState(false);
    const [selectedStandard, setSelectedStandard] = useState<StandardRecord | null>(null);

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
