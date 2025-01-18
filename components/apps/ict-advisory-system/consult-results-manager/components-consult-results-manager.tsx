'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Tab, TabGroup, TabList, TabPanel, TabPanels, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';

export interface TableRecord {
    id: number;
    number: string;
    companyName: string;
    appTopic: string;
    appDate: string;
    consultDate: string;
    status: string;
    noConsult: string;
    classify: string;
    remarks: boolean;
}

const rowData = [
    {
        number: '순번',
        companyName: '업체명',
        appTopic: '자문주제',
        expert: '전문가',
        status: '진행상태',
        appDate: '자문일',
        classify: '자문구분',
        companyResult: '미작성',
        expertResult: '작성완료',
    },
    {
        number: '순번',
        companyName: '업체명',
        appTopic: '자문주제',
        expert: '전문가',
        status: '진행상태',
        appDate: '자문일',
        classify: '자문구분',
        companyResult: '작성완료',
        expertResult: '승인완료',
    },
    {
        number: '순번',
        companyName: '업체명',
        appTopic: '자문주제',
        expert: '전문가',
        status: '진행상태',
        appDate: '자문일',
        classify: '자문구분',
        companyResult: '승인완료',
        expertResult: '승인완료',
    },
    {
        number: '순번',
        companyName: '업체명',
        appTopic: '자문주제',
        expert: '전문가',
        status: '진행상태',
        appDate: '자문일',
        classify: '자문구분',
        companyResult: '승인완료',
        expertResult: '미작성',
    },
    {
        number: '순번',
        companyName: '업체명',
        appTopic: '자문주제',
        expert: '전문가',
        status: '진행상태',
        appDate: '자문일',
        classify: '자문구분',
        companyResult: '승인완료',
        expertResult: '승인완료',
    },
    {
        number: '순번',
        companyName: '업체명',
        appTopic: '자문주제',
        expert: '전문가',
        status: '진행상태',
        appDate: '자문일',
        classify: '자문구분',
        companyResult: '승인완료',
        expertResult: '승인완료',
    },
    {
        number: '순번',
        companyName: '업체명',
        appTopic: '자문주제',
        expert: '전문가',
        status: '진행상태',
        appDate: '자문일',
        classify: '자문구분',
        companyResult: '승인완료',
        expertResult: '승인완료',
    },
    {
        number: '순번',
        companyName: '업체명',
        appTopic: '자문주제',
        expert: '전문가',
        status: '진행상태',
        appDate: '자문일',
        classify: '자문구분',
        companyResult: '승인완료',
        expertResult: '승인완료',
    },
];
const rowData2 = [
    {
        name: '김표준',
        id: 'vywnsrla9974',
        date: '2024. 09.05',
        reason: '담당자 업무변경',
    },
    {
        name: '이위원',
        id: 'dnldnjsdl7898',
        date: '2024. 06.01',
        reason: '담당자 업무변경',
    },
];

const menuTabs = [
    {
        label: '자문신청서',
    },
    {
        label: '전문가 자문결과',
    },
    {
        label: '기업 자문결과',
    },
    {
        label: '관리자 의견',
    },
];

const AppConsultResultManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal, setModal] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [file, setFile] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const cols = [
        { accessor: 'turn', title: '순번' },
        { accessor: 'title', title: '제목' },
        { accessor: 'modificationDate', title: '수정일' },
        { accessor: 'registrationDate', title: '등록일' },
    ];

    const handleFileChange = (e) => {
        const uploadedFile = e.target.files[0];
        if (uploadedFile) {
            setFile(uploadedFile);
        }
    };

    const handleRemoveFile = () => {
        setFile(null);
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    return (
        <>
            <div className="panel mt-6">
                <>
                    <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                        <div className="flex w-full flex-col gap-4 md:flex-row md:gap-6">
                            {/* Dropdown */}
                            <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                    btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                    button={
                                        <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                            <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">드랍다운1</span>
                                            <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                        </div>
                                    }
                                >
                                    <ul className="!min-w-[140px]">
                                        {cols.map((col, i) => (
                                            <li
                                                key={i}
                                                className="flex flex-col"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                }}
                                            >
                                                <div className="flex items-center px-4 py-1">
                                                    <label className="mb-0 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            checked={!hideCols.includes(col.accessor)}
                                                            className="form-checkbox"
                                                            defaultValue={col.accessor}
                                                            onChange={(event) => {
                                                                setHideCols(event.target.value);
                                                                showHideColumns(col.accessor, event.target.checked);
                                                            }}
                                                        />
                                                        <span>{col.title}</span>
                                                    </label>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </Dropdown>
                            </div>
                            <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                    btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                    button={
                                        <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                            <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">드랍다운2</span>
                                            <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                        </div>
                                    }
                                >
                                    <ul className="!min-w-[140px]">
                                        {cols.map((col, i) => (
                                            <li
                                                key={i}
                                                className="flex flex-col"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                }}
                                            >
                                                <div className="flex items-center px-4 py-1">
                                                    <label className="mb-0 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            checked={!hideCols.includes(col.accessor)}
                                                            className="form-checkbox"
                                                            defaultValue={col.accessor}
                                                            onChange={(event) => {
                                                                setHideCols(event.target.value);
                                                                showHideColumns(col.accessor, event.target.checked);
                                                            }}
                                                        />
                                                        <span>{col.title}</span>
                                                    </label>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </Dropdown>
                            </div>

                            <div className="w-full">
                                <div className="flex">
                                    <input
                                        type="text"
                                        className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                        placeholder="검색어 입력"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />

                                    <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                        검색
                                    </button>
                                </div>
                            </div>
                            <div className="lg:min-w-[17rem]">
                                <table className="table-auto border-collapse border border-gray-400 bg-white">
                                    <div className="flex items-center justify-end py-2 text-base font-semibold">해당연도 자문 통계</div>

                                    <tbody>
                                        <tr>
                                            <td className="border border-gray-400 px-4">총계</td>
                                            <td className="border border-gray-400 px-4">00</td>
                                        </tr>
                                        <tr>
                                            <td className="border border-gray-400 px-4">집중자문</td>
                                            <td className="border border-gray-400 px-4">00</td>
                                        </tr>
                                        <tr>
                                            <td className="border border-gray-400 px-4">표준특허자문</td>
                                            <td className="border border-gray-400 px-4">00</td>
                                        </tr>
                                        <tr>
                                            <td className="border border-gray-400 px-4">단기자문</td>
                                            <td className="border border-gray-400 px-4">00</td>
                                        </tr>
                                        <tr>
                                            <td className="border border-gray-400 px-4">기타</td>
                                            <td className="border border-gray-400 px-4">00</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div className="mb-4 flex items-center justify-end">
                        <button type="button" className="btn btn-primary text-nowrap  text-white">
                            다운로드
                        </button>
                    </div>
                    <div className="datatables">
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            records={rowData}
                            columns={[
                                {
                                    accessor: 'number',
                                    title: '순번',
                                    sortable: true,
                                },
                                {
                                    accessor: 'companyName',
                                    title: '업체명',
                                    sortable: true,
                                    render: (row) => (
                                        <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => setModal(true)}>
                                            {row.companyName as ReactNode}
                                        </div>
                                    ),
                                },
                                {
                                    accessor: 'appTopic',
                                    title: '자문주제',
                                    sortable: true,
                                },
                                {
                                    accessor: 'expert',
                                    title: '전문가',
                                    sortable: true,
                                },
                                {
                                    accessor: 'status',
                                    title: '진행상태',
                                    sortable: true,
                                },
                                {
                                    accessor: 'appDate',
                                    title: '자문일',
                                    sortable: true,
                                },
                                {
                                    accessor: 'classify',
                                    title: '자문구분',
                                    sortable: true,
                                },
                                {
                                    accessor: 'companyResult',
                                    title: '결과작성 (기업)',
                                    sortable: true,
                                },
                                {
                                    accessor: 'expertResult',
                                    title: '결과작성 (전문가)',
                                    sortable: true,
                                },
                            ]}
                            highlightOnHover
                            totalRecords={rowData.length}
                            recordsPerPage={pageSize}
                            page={page}
                            onPageChange={(p) => setPage(p)}
                            onRecordsPerPageChange={setPageSize}
                            recordsPerPageOptions={[10, 20, 30, 50, 100]}
                            sortStatus={sortStatus}
                            onSortStatusChange={setSortStatus}
                            minHeight={200}
                            withTableBorder={true}
                        />

                        <div className="mt-4 overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 text-nowrap">
                                <thead>
                                    <tr className="text-center">
                                        <th className="border px-4 py-2">서울</th>
                                        <th className="border px-4 py-2">부산</th>
                                        <th className="border px-4 py-2">대구</th>
                                        <th className="border px-4 py-2">인천</th>
                                        <th className="border px-4 py-2">광주</th>
                                        <th className="border px-4 py-2">대전</th>
                                        <th className="border px-4 py-2">울산</th>
                                        <th className="border px-4 py-2">세종</th>
                                        <th className="border px-4 py-2">경기</th>
                                        <th className="border px-4 py-2">강원</th>
                                        <th className="border px-4 py-2">충북</th>
                                        <th className="border px-4 py-2">충남</th>
                                        <th className="border px-4 py-2">경북</th>
                                        <th className="border px-4 py-2">경남</th>
                                        <th className="border px-4 py-2">전북</th>
                                        <th className="border px-4 py-2">전남</th>
                                        <th className="border px-4 py-2">제주</th>
                                        <th className="border px-4 py-2">합</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-l border-r text-center">
                                        <td className="border px-4 py-2">회원</td>
                                        <td className="border px-4 py-2">20</td>
                                        <td className="border px-4 py-2">0</td>
                                        <td className="border px-4 py-2">2</td>
                                        <td className="border px-4 py-2">1</td>
                                        <td className="border px-4 py-2">1</td>
                                        <td className="border px-4 py-2">0</td>
                                        <td className="border px-4 py-2">1</td>
                                        <td className="border px-4 py-2">0 </td>
                                        <td className="border px-4 py-2">14</td>
                                        <td className="border px-4 py-2">0</td>
                                        <td className="border px-4 py-2">1</td>
                                        <td className="border px-4 py-2">1</td>
                                        <td className="border px-4 py-2">0</td>
                                        <td className="border px-4 py-2">0 </td>
                                        <td className="border px-4 py-2">0</td>
                                        <td className="border px-4 py-2">1</td>
                                        <td className="border px-4 py-2">1</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            </div>
            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={() => setModal(false)}>
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                        <div className="flex min-h-screen items-center justify-center px-4">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-2xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => setModal(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <TabGroup className="panel mt-10">
                                        <div className="overflow-x-auto">
                                            <TabList className="mt-3 flex flex-nowrap border-b border-white-light dark:border-[#191e3a]">
                                                {menuTabs.map((item, i) => (
                                                    <Tab as={Fragment} key={`tab-ict-${i}`}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`${
                                                                    selected ? '!border-white-light !border-b-white text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                                                } 
                                    -mb-[1px] block whitespace-nowrap border border-transparent p-2 text-sm hover:text-primary dark:hover:border-b-black sm:p-3 sm:text-base`}
                                                            >
                                                                {item.label}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                ))}
                                            </TabList>
                                        </div>
                                        <TabPanels>
                                            <TabPanel>
                                                <>
                                                    <div className="p-6">
                                                        <div className="rounded border">
                                                            <div className="grid grid-cols-1 divide-y">
                                                                <div className="flex">
                                                                    <div className="flex w-48 items-center border-r bg-gray-100 p-2">문서정보</div>
                                                                    <div className="flex-1">
                                                                        <div className="grid grid-cols-1 divide-x divide-y">
                                                                            {[
                                                                                { label: '문서번호', value: '0000-00000000-00' },
                                                                                { label: '신청주제', value: '신청주제 표출' },
                                                                                { label: '자문내용구분', value: '표준적용' },
                                                                                { label: '세부기술구분', value: '클라우드/데이터, 클라우드 컴퓨팅' },
                                                                            ].map(({ label, value }, index) => (
                                                                                <div key={index} className="flex">
                                                                                    <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                    <div className="flex-1 p-2">{value}</div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="flex">
                                                                    <div className="flex w-48 items-center border-r bg-gray-100 p-2">기업정보</div>
                                                                    <div className="flex-1">
                                                                        <div className="grid grid-cols-1 divide-x divide-y">
                                                                            {[
                                                                                { label: '자문희망일', value: '2024. 01. 02, 2024. 01. 05' },
                                                                                { label: '참석 예정인원', value: '5명' },
                                                                                { label: '자문 신청배경 및 목적', value: '신청배경 내용' },
                                                                                { label: '자문요청사항', value: '요청사항 내용' },
                                                                                {
                                                                                    label: '자문으로 기획 또는 구현하고자 하는 기술/제품/서비스 및 관련 표준',
                                                                                    value: '자문으로 기획 또는 구현하고자 하는 기술/제품/서비스 및 관련 표준 내용',
                                                                                },
                                                                                { label: '관련하여 추진중인 정부사업', value: '관련하여 추진중인 정부사업 내용' },
                                                                            ].map(({ label, value }, index) => (
                                                                                <div key={index} className="flex">
                                                                                    <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                    <div className="flex-1 p-2">{value}</div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="flex">
                                                                    <div className="flex w-48 items-center border-r bg-gray-100 p-2">기업정보</div>
                                                                    <div className="flex-1">
                                                                        <div className="grid grid-cols-1 divide-x divide-y">
                                                                            {[{ label: '자문전문가', value: '자문전문가1, 자문전문가2, 자문전문가3' }].map(({ label, value }, index) => (
                                                                                <div key={index} className="flex">
                                                                                    <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                    <div className="flex-1 p-2">{value}</div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="flex">
                                                                    <div className="flex w-48 items-center border-r bg-gray-100 p-2">기업정보</div>
                                                                    <div className="flex-1">
                                                                        <div className="grid grid-cols-1 divide-x divide-y">
                                                                            {[
                                                                                { label: '업체명', value: '(주)테스트기업' },
                                                                                { label: '설립년도', value: '0000년' },
                                                                                { label: '전년도매출액', value: '0억원' },
                                                                                { label: '상시종업원수', value: '0명' },
                                                                                { label: '홈페이지', value: 'www.test.com' },
                                                                                { label: '주요제품/서비스', value: '빅데이터' },
                                                                                { label: '주소', value: '경기도 성남시 분당구' },
                                                                            ].map(({ label, value }, index) => (
                                                                                <div key={index} className="flex">
                                                                                    <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                    <div className="flex-1 p-2">{value}</div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="flex">
                                                                    <div className="flex w-48 items-center border-r bg-gray-100 p-2">
                                                                        대표담당자 <br /> 인적사항
                                                                    </div>
                                                                    <div className="flex-1">
                                                                        <div className="grid grid-cols-1 divide-x divide-y">
                                                                            {[
                                                                                { label: '성명', value: '김땡땡' },
                                                                                { label: '부서', value: '테스트팀' },
                                                                                { label: '직위', value: '부장' },
                                                                                { label: '휴대폰', value: '010-0000-0000' },
                                                                                { label: '유선전화', value: '00-000-0000' },
                                                                                { label: 'E-mail', value: 'testcompany@gmail.com' },
                                                                                { label: '제품/서비스 설명자료', value: '제품/서비스 설명자료' },
                                                                                { label: '사업자등록증', value: '사업자등록증 보기' },
                                                                            ].map(({ label, value }, index) => (
                                                                                <div key={index} className="flex">
                                                                                    <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                    <div className="flex-1 p-2">{value}</div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="p-6">
                                                    <div className="rounded border">
                                                        <div className="grid grid-cols-1 divide-y">
                                                            <div className="flex">
                                                                <div className="flex w-48 items-center border-r bg-gray-100 p-2">전문가정보</div>
                                                                <div className="flex-1">
                                                                    <div className="grid grid-cols-1 divide-x divide-y">
                                                                        {[
                                                                            { label: '소속', value: '00대학교' },
                                                                            { label: '직위', value: '전임교수' },
                                                                            { label: '성명', value: '김교수' },
                                                                            { label: '주민등록번호', value: '000000 - 0000000' },
                                                                            { label: '주소', value: '경기도 성남시 분당구 땡땡아파트' },
                                                                            { label: '연락처', value: '클라우드/데이터, 클라우드 컴퓨팅' },
                                                                        ].map(({ label, value }, index) => (
                                                                            <div key={index} className="flex">
                                                                                <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                <div className="flex-1 p-2">{value}</div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="flex">
                                                                <div className="flex w-48 items-center border-r bg-gray-100 p-2">자문활동 개요</div>
                                                                <div className="flex-1">
                                                                    <div className="grid grid-cols-1 divide-x divide-y">
                                                                        {[
                                                                            { label: '자문제목', value: '자문제목' },
                                                                            { label: '자문내용 구분', value: '표준적용' },
                                                                            {
                                                                                label: '자문방식',
                                                                                value: (
                                                                                    <div className="flex items-center gap-4">
                                                                                        <label className="font-normal">
                                                                                            <input type="radio" name="consultation_method" value="대면자문" className="mr-2" defaultChecked />
                                                                                            대면자문
                                                                                        </label>
                                                                                        <label className="font-normal">
                                                                                            <input type="radio" name="consultation_method" value="비대면자문" className="mr-2" />
                                                                                            비대면자문
                                                                                        </label>
                                                                                    </div>
                                                                                ),
                                                                            },
                                                                            { label: '세부기술 구분', value: '클라우드/빅데이터, 클라우드 컴퓨팅' },
                                                                            { label: '자문일시', value: '2024. 01. 02, 2024. 01. 05' },
                                                                            { label: '자문대상', value: '(주)테스트기업 테스트팀 인원 ' },
                                                                            { label: '자문장소', value: '(주)테스트기업 2층 1번 회의실' },
                                                                            { label: '주요이슈', value: '기업에서 요청한 표준화 추진관련 애로사항,기술 등 주요이슈' },
                                                                            { label: '자문내용', value: '자문내용 입력' },
                                                                            { label: '자문자료 첨부', value: '컨설팅 내용에 대한 자문자료 업로드' },
                                                                            {
                                                                                label: '자문성과',
                                                                                value: '표준을 적용한 (시) 제품 개발, 상기 개발제품/서비스의 시험인증 연계, ICT표준 개발, 정부 제품/서비스 개발 과제 수주, 표준특허 개발, 기타성과',
                                                                            },
                                                                        ].map(({ label, value }, index) => (
                                                                            <div key={index} className="flex">
                                                                                <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                <div className="flex-1 p-2">{value}</div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="flex">
                                                                <div className="flex w-48 items-center border-r bg-gray-100 p-2">
                                                                    자문료 지급 <br />
                                                                    신청서
                                                                </div>
                                                                <div className="flex-1">
                                                                    <div className="grid grid-cols-1 divide-x divide-y">
                                                                        {[
                                                                            {
                                                                                label: '자문비용',
                                                                                value: (
                                                                                    <div className="flex flex-col">
                                                                                        <span>1,000,000 원</span>
                                                                                        <div>
                                                                                            자문비용은 1시간 200,000원, 이후 2~4시간은 150,000원으로 계산(세금포함,청탁금지법을 고려해 지급함) 서면자문
                                                                                            비용은 1건당 100,000원으로 계산
                                                                                        </div>
                                                                                    </div>
                                                                                ),
                                                                            },
                                                                            {
                                                                                label: '자문료 지급 신청서 파일업로드',
                                                                                value: (
                                                                                    <div className="flex items-center gap-4">
                                                                                        <div className="bg-black p-1 text-white">자문료 지급 신청서 파일업로드 버튼</div>
                                                                                        <div>자문료 지급 신청서 파일.확장자</div>
                                                                                    </div>
                                                                                ),
                                                                            },
                                                                        ].map(({ label, value }, index) => (
                                                                            <div key={index} className="flex">
                                                                                <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                <div className="flex-1 p-2">{value}</div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="p-5">
                                                    <form>
                                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="title" className="w-24 shrink-0">
                                                                제목
                                                            </label>
                                                            <input id="title" type="text" placeholder="제목을 입력해주세요" className="form-input" />
                                                        </div>
                                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="title" className="w-24 shrink-0">
                                                                사이트 구분
                                                            </label>
                                                            <input id="title" type="text" placeholder="제목을 입력해주세요" className="form-input" />
                                                        </div>
                                                        <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="active" className="w-24 shrink-0 sm:w-24">
                                                                자문구분
                                                            </label>
                                                            <div className="flex gap-4">
                                                                <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                    <input type="checkbox" className="form-checkbox" name="type" value="O" defaultChecked />
                                                                    <span className="ltr:pl-2 rtl:pr-2">집중자문</span>
                                                                </label>
                                                                <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                    <input type="checkbox" className="form-checkbox" name="type" value="X" />
                                                                    <span className="ltr:pl-2 rtl:pr-2">표준특허자문</span>
                                                                </label>
                                                                <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                    <input type="checkbox" className="form-checkbox" name="type" value="X" />
                                                                    <span className="ltr:pl-2 rtl:pr-2">단기자문</span>
                                                                </label>
                                                            </div>
                                                        </div>
                                                        <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                            <label className="w-24 shrink-0" htmlFor="desc">
                                                                자료 설명
                                                            </label>
                                                            <textarea
                                                                id="description"
                                                                rows={10}
                                                                className="form-textarea min-h-[130px] resize-none"
                                                                placeholder="요약(키워드)를 입력해주세요"
                                                            ></textarea>
                                                        </div>
                                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="title" className="w-24 shrink-0">
                                                                사이트 구분
                                                            </label>
                                                            <input id="title" type="text" placeholder="제목을 입력해주세요" className="form-input" />
                                                        </div>
                                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="title" className="w-24 shrink-0">
                                                                사이트 구분
                                                            </label>
                                                            <input id="title" type="text" placeholder="제목을 입력해주세요" className="form-input" />
                                                        </div>
                                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="title" className="w-24 shrink-0">
                                                                사이트 구분
                                                            </label>
                                                            <input id="title" type="text" placeholder="제목을 입력해주세요" className="form-input" />
                                                        </div>
                                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="title" className="w-24 shrink-0">
                                                                사이트 구분
                                                            </label>
                                                            <input id="title" type="text" placeholder="제목을 입력해주세요" className="form-input" />
                                                        </div>
                                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="title" className="w-24 shrink-0">
                                                                사이트 구분
                                                            </label>
                                                            <input id="title" type="text" placeholder="제목을 입력해주세요" className="form-input" />
                                                        </div>
                                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="attachment" className="w-24 shrink-0">
                                                                첨부파일
                                                            </label>
                                                            <div className="flex grow">
                                                                <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                                                                    파일선택
                                                                </button>
                                                                <input ref={fileInputRef} id="fileInput" type="file" accept=".pdf, .docx" onChange={handleFileChange} className="hidden" />
                                                                <input
                                                                    type="text"
                                                                    id="attachment"
                                                                    placeholder="No file selected"
                                                                    value={file ? file.name : ''}
                                                                    readOnly
                                                                    className={`form-input rounded-l-none ${file && 'rounded-none'}`}
                                                                />
                                                                {file && (
                                                                    <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                                        파일삭제
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </div>
                                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="attachment" className="w-24 shrink-0">
                                                                첨부파일
                                                            </label>
                                                            <div className="flex grow">
                                                                <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                                                                    파일선택
                                                                </button>
                                                                <input ref={fileInputRef} id="fileInput" type="file" accept=".pdf, .docx" onChange={handleFileChange} className="hidden" />
                                                                <input
                                                                    type="text"
                                                                    id="attachment"
                                                                    placeholder="No file selected"
                                                                    value={file ? file.name : ''}
                                                                    readOnly
                                                                    className={`form-input rounded-l-none ${file && 'rounded-none'}`}
                                                                />
                                                                {file && (
                                                                    <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                                        파일삭제
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </div>
                                                        <div className="mb-6 flex w-full flex-col items-center justify-between gap-4 sm:flex-row">
                                                            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                                                                <button type="button" className="btn btn-outline-dark w-full text-nowrap sm:w-auto">
                                                                    다운로드
                                                                </button>
                                                                <button type="button" className="btn btn-outline-dark w-full text-nowrap sm:w-auto">
                                                                    인쇄
                                                                </button>
                                                                <button type="button" className="btn btn-outline-dark w-full text-nowrap sm:w-auto" onClick={() => setModal3(true)}>
                                                                    설문조사
                                                                </button>
                                                            </div>

                                                            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                                                                <button type="button" className="btn btn-primary w-full text-nowrap text-white sm:w-auto">
                                                                    수정저장
                                                                </button>
                                                                <button type="button" className="btn btn-outline-dark w-full text-nowrap sm:w-auto">
                                                                    승인
                                                                </button>
                                                                <button type="button" className="btn btn-outline-dark w-full text-nowrap sm:w-auto">
                                                                    목록
                                                                </button>
                                                            </div>
                                                        </div>
                                                        <Transition appear show={modal3} as={Fragment}>
                                                            <Dialog as="div" open={modal3} onClose={() => setModal3(false)}>
                                                                <Transition.Child
                                                                    as={Fragment}
                                                                    enter="ease-out duration-300"
                                                                    enterFrom="opacity-0"
                                                                    enterTo="opacity-100"
                                                                    leave="ease-in duration-200"
                                                                    leaveFrom="opacity-100"
                                                                    leaveTo="opacity-0"
                                                                >
                                                                    <div className="fixed inset-0" />
                                                                </Transition.Child>
                                                                <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                                                                    <div className="flex min-h-screen items-center justify-center px-4">
                                                                        <Transition.Child
                                                                            as={Fragment}
                                                                            enter="ease-out duration-300"
                                                                            enterFrom="opacity-0 scale-95"
                                                                            enterTo="opacity-100 scale-100"
                                                                            leave="ease-in duration-200"
                                                                            leaveFrom="opacity-100 scale-100"
                                                                            leaveTo="opacity-0 scale-95"
                                                                        >
                                                                            <Dialog.Panel
                                                                                as="div"
                                                                                className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-8 text-black dark:text-white-dark md:px-10 lg:px-20"
                                                                            >
                                                                                <button
                                                                                    type="button"
                                                                                    onClick={() => setModal3(false)}
                                                                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                                                >
                                                                                    <IconX />
                                                                                </button>
                                                                                <>
                                                                                    <div className=" border bg-white p-6">
                                                                                        <div className="rounded-lg border p-2">
                                                                                            <div className="bg-grey-600 mb-3 flex h-9 items-center px-4">
                                                                                                귀 사는 본 표준기술 자문서비스를 어떻게 알게 되었습니까?
                                                                                            </div>
                                                                                            <div className="mx-6 space-y-2">
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group1" className="mr-2 h-4 w-4" />
                                                                                                    <span>전자신문인터넷 이메일 뉴스레터</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group1" className="mr-2 h-4 w-4" />
                                                                                                    <span>네이버 등 포털 인터넷 기사</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group1" className="mr-2 h-4 w-4" />
                                                                                                    <span>TTA저널</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group1" className="mr-2 h-4 w-4" />
                                                                                                    <span>TTA에서 보내주는 이메일(위클리 등)</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group1" className="mr-2 h-4 w-4" />
                                                                                                    <span>주위의 소개</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group1" className="mr-2 h-4 w-4" />
                                                                                                    <span>외부 교육, 세미나 등에서 정보 습득</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group4" className="mr-2 h-4 w-4" />
                                                                                                    <span>기타</span>
                                                                                                    <input type="text" className="ml-5 h-7 w-[11.25rem] rounded border p-1 focus:outline-none" />
                                                                                                </label>
                                                                                            </div>
                                                                                        </div>
                                                                                        <div className="rounded-lg border p-2">
                                                                                            <div className="bg-grey-600 mb-3 flex h-9 items-center px-4">
                                                                                                귀 사의 에로사항이 자문을 통해 해결되었습니까?
                                                                                            </div>
                                                                                            <div className="mx-6 space-y-2">
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group2" className="mr-2 h-4 w-4" />
                                                                                                    <span>모두 해결됨</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group2" className="mr-2 h-4 w-4" />
                                                                                                    <span>약간 해결됨</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group2" className="mr-2 h-4 w-4" />
                                                                                                    <span>보통</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group2" className="mr-2 h-4 w-4" />
                                                                                                    <span>별로 해결되지 않음</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group2" className="mr-2 h-4 w-4" />
                                                                                                    <span>전혀 해결되지 않음</span>
                                                                                                </label>
                                                                                            </div>
                                                                                        </div>
                                                                                        <div className="rounded-lg border p-2">
                                                                                            <div className="bg-grey-600 mb-3 flex h-9 items-center px-4">전문가의 자문이 만족스러웠습니까?</div>
                                                                                            <div className="mx-6 space-y-2">
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>매우 만족함</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>약간 만족함</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>보통</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>별로 만족하지 않음</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>전혀 만족하지 않음</span>
                                                                                                </label>
                                                                                            </div>
                                                                                        </div>
                                                                                        <div className="rounded-lg border p-2">
                                                                                            <div className="bg-grey-600 mb-3 flex h-9 items-center px-4">자문으로 예상되는 효과는 무엇이 있습니까?</div>
                                                                                            <div className="mx-6 space-y-2">
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>기획 및 연구개발을 위한 비용 절감</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>제품/서비스 개발 기간 단축</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>제품/서비스의 신뢰도 확보</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>표준개발 및 특허 대응 확보로 인한 매출 증대</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>국내외 표준화 정보습득 및 활동에 도움됨</span>
                                                                                                </label>
                                                                                            </div>
                                                                                        </div>
                                                                                        <div className="rounded-lg border p-2">
                                                                                            <div className="bg-grey-600 mb-3 flex h-9 items-center px-4">
                                                                                                {' '}
                                                                                                귀 사는 본 표준기술 자문서비스를 어떻게 알게 되었습니까?
                                                                                            </div>
                                                                                            <div className="mx-6 space-y-2">
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>예</span>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>아니오</span>
                                                                                                </label>
                                                                                            </div>
                                                                                        </div>
                                                                                        <div className="rounded-lg border p-2">
                                                                                            <div className="bg-grey-600 mb-3 flex h-9 items-center px-4">
                                                                                                {' '}
                                                                                                귀 사는 본 표준기술 자문서비스를 어떻게 알게 되었습니까?
                                                                                            </div>
                                                                                            <div className="mx-6 space-y-2">
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>최신 기술 및 표준화 동향에 대한 트렌드 교육 (기술명 등 작성)</span>
                                                                                                    <button type="button" className="btn btn-outline-dark ml-6 gap-2" onClick={() => setModal2(false)}>
                                                                                                        AI관련기술동향자료
                                                                                                    </button>
                                                                                                </label>
                                                                                                <label className="flex items-center">
                                                                                                    <input type="radio" name="group3" className="mr-2 h-4 w-4" />
                                                                                                    <span>TTA 또는 국외 표준화기구 활동(참여) 방법 (해당 표준화기구 등 작성)</span>
                                                                                                    <button type="button" className="btn btn-outline-dark ml-6 gap-2" onClick={() => setModal2(false)}>
                                                                                                        AI관련기술동향자료
                                                                                                    </button>
                                                                                                </label>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className={`my-4 flex items-center justify-end gap-2`}>
                                                                                        <button type="button" className="btn btn-primary gap-2" onClick={() => setModal2(false)}>
                                                                                            설문내용 다운로드
                                                                                        </button>
                                                                                        <button type="button" className="btn btn-primary gap-2" onClick={() => setModal2(false)}>
                                                                                            인쇄
                                                                                        </button>
                                                                                    </div>
                                                                                </>
                                                                            </Dialog.Panel>
                                                                        </Transition.Child>
                                                                    </div>
                                                                </div>
                                                            </Dialog>
                                                        </Transition>
                                                    </form>
                                                </div>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="p-5">
                                                    <form>
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="version" className="w-24 shrink-0 sm:w-32">
                                                                담당관리자
                                                            </label>
                                                            <select id="version" className="form-select">
                                                                <option value="">관리자 목록</option>
                                                                <option value="선택 1">선택 1</option>
                                                                <option value="선택 2">선택 2</option>
                                                            </select>
                                                        </div>
                                                        <div className="mb-4 flex items-center justify-end gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => setModal2(true)}>
                                                                담당관리자 변경 이력
                                                            </button>
                                                        </div>
                                                        <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                            <label className="w-24 shrink-0" htmlFor="desc">
                                                                특이사항
                                                            </label>
                                                            <textarea id="description" rows={10} className="form-textarea min-h-[130px] resize-none" placeholder="특이사항 내용"></textarea>
                                                        </div>
                                                        <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                            <label className="w-24 shrink-0" htmlFor="desc">
                                                                참고사항
                                                            </label>
                                                            <textarea id="description" rows={10} className="form-textarea min-h-[130px] resize-none" placeholder="참고사항 내용"></textarea>
                                                        </div>
                                                        <div className={`mt-8 flex items-center justify-end`}>
                                                            <button type="button" className="btn btn-outline-dark gap-2">
                                                                수정저장
                                                            </button>
                                                            <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3">
                                                                목록
                                                            </button>
                                                        </div>
                                                    </form>
                                                </div>
                                                <Transition appear show={modal2} as={Fragment}>
                                                    <Dialog as="div" open={modal2} onClose={() => setModal2(false)}>
                                                        <Transition.Child
                                                            as={Fragment}
                                                            enter="ease-out duration-300"
                                                            enterFrom="opacity-0"
                                                            enterTo="opacity-100"
                                                            leave="ease-in duration-200"
                                                            leaveFrom="opacity-100"
                                                            leaveTo="opacity-0"
                                                        >
                                                            <div className="fixed inset-0" />
                                                        </Transition.Child>
                                                        <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                                                            <div className="flex min-h-screen items-center justify-center px-4">
                                                                <Transition.Child
                                                                    as={Fragment}
                                                                    enter="ease-out duration-300"
                                                                    enterFrom="opacity-0 scale-95"
                                                                    enterTo="opacity-100 scale-100"
                                                                    leave="ease-in duration-200"
                                                                    leaveFrom="opacity-100 scale-100"
                                                                    leaveTo="opacity-0 scale-95"
                                                                >
                                                                    <Dialog.Panel
                                                                        as="div"
                                                                        className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-8 text-black dark:text-white-dark md:px-10 lg:px-20"
                                                                    >
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => setModal2(false)}
                                                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                                        >
                                                                            <IconX />
                                                                        </button>
                                                                        <>
                                                                            <h1 className="mt-6 text-center text-2xl font-bold">담당관리자 변경이력</h1>
                                                                            <DataTable
                                                                                className="table-hover whitespace-nowrap"
                                                                                records={rowData2}
                                                                                columns={[
                                                                                    {
                                                                                        accessor: 'name',
                                                                                        title: '이름',
                                                                                        sortable: true,
                                                                                    },
                                                                                    {
                                                                                        accessor: 'id',
                                                                                        title: '아이디',
                                                                                        sortable: true,
                                                                                    },
                                                                                    {
                                                                                        accessor: 'date',
                                                                                        title: '변경일자',
                                                                                        sortable: true,
                                                                                    },
                                                                                    {
                                                                                        accessor: 'reason',
                                                                                        title: '변경사유',
                                                                                        sortable: true,
                                                                                    },
                                                                                ]}
                                                                                highlightOnHover
                                                                                totalRecords={rowData.length}
                                                                                recordsPerPage={pageSize}
                                                                                page={page}
                                                                                onPageChange={(p) => setPage(p)}
                                                                                onRecordsPerPageChange={setPageSize}
                                                                                recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                                                sortStatus={sortStatus}
                                                                                onSortStatusChange={setSortStatus}
                                                                                minHeight={200}
                                                                                withTableBorder={true}
                                                                            />
                                                                            <div className={`my-4 flex items-center justify-center`}>
                                                                                <button type="button" className="btn btn-primary gap-2" onClick={() => setModal2(false)}>
                                                                                    닫기
                                                                                </button>
                                                                            </div>
                                                                        </>
                                                                    </Dialog.Panel>
                                                                </Transition.Child>
                                                            </div>
                                                        </div>
                                                    </Dialog>
                                                </Transition>
                                            </TabPanel>
                                        </TabPanels>
                                    </TabGroup>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    );
};

export default AppConsultResultManagerListTable;
