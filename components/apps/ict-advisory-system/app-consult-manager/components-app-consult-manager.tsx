'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Tab, TabGroup, TabList, TabPanel, TabPanels, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from "flatpickr/dist/l10n/ko.js";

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
        id: 1,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 2,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 3,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 4,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 5,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 6,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 7,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 8,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
];

const rowData2 = [
    {
        no: 1,
        topic: 'TTA 표준 통합 홈페이지 기능명세서 작성 테스트입니다.',
        schedule: '2024-07-26',
        time: '09:00 ~ 13:00',
        location: 'TTA 10층 10회의실',
        expert: '기능명세서자문테스트',
        progress: '자문완료',
    },
    {
        no: 2,
        topic: '작성테스트 2번입니다.',
        schedule: '2024-07-31',
        time: '09:00 ~ 12:00',
        location: 'TTA 10층 10회의실',
        expert: '기능명세서자문테스트',
        progress: '결과접수중',
    },
];

const menuTabs = [
    {
        label: '신청내용',
    },
    {
        label: '기업정보',
    },
    {
        label: '자문관리',
    },
];

const AppConsultManagerListTable = () => {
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
    const [radioValue, setRadioValue] = useState('접수대기');
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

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
                            records={recordsData}
                            columns={[
                                {
                                    accessor: 'number',
                                    title: '번호',
                                    sortable: true,
                                },
                                {
                                    accessor: 'companyName',
                                    title: '기업명',
                                    sortable: true,
                                    render: (row) => (
                                        <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => setModal(true)}>
                                            {row.companyName as ReactNode}
                                        </div>
                                    ),
                                },
                                {
                                    accessor: 'appTopic',
                                    title: '사업자등록번호',
                                    sortable: true,
                                },
                                {
                                    accessor: 'appDate',
                                    title: '회원사여부',
                                    sortable: true,
                                },
                                {
                                    accessor: 'consultDate',
                                    title: '자문받은횟수',
                                    sortable: true,
                                },
                                {
                                    accessor: 'status',
                                    title: '등록일',
                                    sortable: true,
                                },
                                {
                                    accessor: 'noConsult',
                                    title: '이력관리',
                                    sortable: true,
                                },
                                {
                                    accessor: 'classify',
                                    title: '승인여부',
                                    sortable: true,
                                },
                                {
                                    accessor: 'remarks',
                                    title: '선택',
                                    sortable: true,
                                },
                            ]}
                            highlightOnHover
                            totalRecords={initialRecords.length}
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
                                    <TabGroup className="panel">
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
                                                                    <div className="flex w-28 items-center border-r bg-gray-100 p-2">신청내용</div>
                                                                    <div>
                                                                        <div className="grid grid-cols-5 divide-x">
                                                                            <div className="bg-gray-100 p-2">문서번호</div>
                                                                            <div className="col-span-4 p-2">자동 임시저장 자동 임상</div>
                                                                        </div>

                                                                        <div className="grid grid-cols-5 divide-x">
                                                                            <div className="bg-gray-100 p-2">신청목적</div>
                                                                            <div className="col-span-4 p-2">신청목적 입력 (임의항)</div>
                                                                        </div>

                                                                        <div className="grid grid-cols-5 divide-x">
                                                                            <div className="bg-gray-100 p-2">자문내용구분</div>
                                                                            <div className="col-span-4 p-2">
                                                                                <div className="flex flex-wrap gap-4">
                                                                                    <label className="inline-flex items-center">
                                                                                        <input type="checkbox" className="form-checkbox" />
                                                                                        <span className="ml-2">표준적용</span>
                                                                                    </label>
                                                                                    <label className="inline-flex items-center">
                                                                                        <input type="checkbox" className="form-checkbox" />
                                                                                        <span className="ml-2">표준개발</span>
                                                                                    </label>
                                                                                    <label className="inline-flex items-center">
                                                                                        <input type="checkbox" className="form-checkbox" checked />
                                                                                        <span className="ml-2">동향파악</span>
                                                                                    </label>
                                                                                </div>
                                                                            </div>
                                                                        </div>

                                                                        <div className="grid grid-cols-5 divide-x">
                                                                            <div className="bg-gray-100 p-2 ">세부기술구분</div>
                                                                            <div className="col-span-4 p-2">
                                                                                <div className="space-y-2">
                                                                                    <div className="flex flex-wrap gap-4">
                                                                                        <label className="inline-flex items-center">
                                                                                            <input type="checkbox" className="form-checkbox" />
                                                                                            <span className="ml-2">통신망</span>
                                                                                        </label>
                                                                                        <label className="inline-flex items-center">
                                                                                            <input type="checkbox" className="form-checkbox" />
                                                                                            <span className="ml-2">정보기술융합</span>
                                                                                        </label>
                                                                                        <label className="inline-flex items-center">
                                                                                            <input type="checkbox" className="form-checkbox" />
                                                                                            <span className="ml-2">정보보호</span>
                                                                                        </label>
                                                                                        <label className="inline-flex items-center">
                                                                                            <input type="checkbox" className="form-checkbox" checked />
                                                                                            <span className="ml-2">오프라인/미팅리뷰</span>
                                                                                        </label>
                                                                                        <label className="inline-flex items-center">
                                                                                            <input type="checkbox" className="form-checkbox" />
                                                                                            <span className="ml-2">소프트웨어/콘텐츠</span>
                                                                                        </label>
                                                                                        <label className="inline-flex items-center">
                                                                                            <input type="checkbox" className="form-checkbox" />
                                                                                            <span className="ml-2">방송</span>
                                                                                        </label>
                                                                                        <label className="inline-flex items-center">
                                                                                            <input type="checkbox" className="form-checkbox" />
                                                                                            <span className="ml-2">전파/이동통신</span>
                                                                                        </label>
                                                                                        <label className="inline-flex items-center">
                                                                                            <input type="checkbox" className="form-checkbox" />
                                                                                            <span className="ml-2">사물인터넷</span>
                                                                                        </label>
                                                                                    </div>
                                                                                    <div className="flex flex-wrap gap-4">
                                                                                        <label className="inline-flex items-center">
                                                                                            <input type="checkbox" className="form-checkbox" checked />
                                                                                            <span className="ml-2">물리구조근링분</span>
                                                                                        </label>
                                                                                        <label className="inline-flex items-center">
                                                                                            <input type="checkbox" className="form-checkbox" />
                                                                                            <span className="ml-2">멸균공정</span>
                                                                                        </label>
                                                                                        <label className="inline-flex items-center">
                                                                                            <input type="checkbox" className="form-checkbox" />
                                                                                            <span className="ml-2">기타</span>
                                                                                        </label>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>

                                                                        <div className="grid grid-cols-5 divide-x border-t">
                                                                            <div className="row-span-2 bg-gray-100 p-2">신청사항</div>
                                                                            <div className="col-span-4 divide-y">
                                                                                <div className="grid grid-cols-2 divide-x">
                                                                                    <div className="p-2">
                                                                                        <div className="mb-2 font-semibold">지문회망일</div>
                                                                                        <Flatpickr
                                                                                            value={selectedDate}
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
                                                                                            className="form-input w-40"
                                                                                            onChange={(date) => setSelectedDate(date[0])}
                                                                                            placeholder="시작일"
                                                                                        />
                                                                                    </div>
                                                                                </div>
                                                                                <div className="p-2">
                                                                                    <div className="mb-2 font-semibold">참석 예정인원</div>
                                                                                    <input type="text" className="form-input w-full" placeholder="텍스트박스" value={`참석인원수 입력 (입력폼)`} />
                                                                                </div>
                                                                                <div className="p-2">
                                                                                    <div className="mb-2 font-semibold">현재 진행대금 및 목적</div>
                                                                                    <input type="text" className="form-input w-full" placeholder="텍스트박스" />
                                                                                </div>
                                                                                <div className="grid grid-cols-1">
                                                                                    <div className="p-2">
                                                                                        <div className="mb-2 font-semibold">자문요청사항</div>
                                                                                        <textarea className="form-textarea w-full" rows={4} placeholder="텍스트박스"></textarea>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="grid grid-cols-1">
                                                                                    <div className="p-2">
                                                                                        <div className="mb-2 font-semibold">유망으로 가능 또는 구체화고자 하는 기술/계획/서비스 관련한 설명</div>
                                                                                        <textarea
                                                                                            className="form-textarea w-full"
                                                                                            rows={4}
                                                                                            placeholder="텍스트박스, 첨부 파일에 해다이 폼 업로드해야지"
                                                                                        ></textarea>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="grid grid-cols-1">
                                                                                    <div className="p-2">
                                                                                        <div className="mb-2 font-semibold">관련국어 주요용어 일람사징</div>
                                                                                        <textarea className="form-textarea w-full" rows={4} placeholder="텍스트박스"></textarea>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="grid grid-cols-5 divide-x border-t">
                                                                            <div className=" flex items-center bg-gray-100 p-2">저분진규키</div>
                                                                            <div className="col-span-4 p-2">
                                                                                <div className="flex gap-4">
                                                                                    <label className="inline-flex items-center">
                                                                                        <input
                                                                                            type="radio"
                                                                                            className="form-radio"
                                                                                            name="progress"
                                                                                            value="접수대기"
                                                                                            checked={radioValue === '접수대기'}
                                                                                            onChange={(e) => setRadioValue(e.target.value)}
                                                                                        />
                                                                                        <span className="ml-2">접수대기</span>
                                                                                    </label>
                                                                                    <label className="inline-flex items-center">
                                                                                        <input
                                                                                            type="radio"
                                                                                            className="form-radio"
                                                                                            name="progress"
                                                                                            value="검토중"
                                                                                            checked={radioValue === '검토중'}
                                                                                            onChange={(e) => setRadioValue(e.target.value)}
                                                                                        />
                                                                                        <span className="ml-2">검토중</span>
                                                                                    </label>
                                                                                    <label className="inline-flex items-center">
                                                                                        <input
                                                                                            type="radio"
                                                                                            className="form-radio"
                                                                                            name="progress"
                                                                                            value="주답변완"
                                                                                            checked={radioValue === '주답변완'}
                                                                                            onChange={(e) => setRadioValue(e.target.value)}
                                                                                        />
                                                                                        <span className="ml-2">주답변완</span>
                                                                                    </label>
                                                                                </div>
                                                                                <div className="flex p-1">
                                                                                    <p className="mr-2 rounded bg-dark p-1 text-sm text-white">찾아보기 버튼</p>
                                                                                    <div className="flex items-center text-sm text-gray-600">
                                                                                        자라스/기업 비밀: 자린스/과학재단의 산역의 자문원구가 이용 보관, 법령 서 정하가자 바르으로 공개커능 - 신청자분가
                                                                                        법안 포함, 원단가 안에
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="flex">
                                                                    <div className="w-28 bg-gray-100 p-2">동당사항</div>
                                                                    <div className="col-span-4 p-2">
                                                                        <p>위문 옷다시 실대한 문단사람 표함</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="mb-4 mt-4 flex items-center justify-end gap-1">
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                다운로드
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                인쇄
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                메일발송
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                자문승인
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal2(true)}>
                                                                자문반려
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                자문중단
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                수정저장
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                                목록
                                                            </button>
                                                        </div>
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
                                                                            className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-4 text-black dark:text-white-dark md:px-10 lg:px-36"
                                                                        >
                                                                            <div className="p-4 sm:p-6">
                                                                                <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">반려사유 입력</h1>

                                                                                <div className="flex flex-col gap-3 rounded border px-3 py-6 text-center text-sm sm:gap-4 sm:px-4 sm:py-12 sm:text-base md:py-[12.5rem]">
                                                                                    <p>반려사유 입력 영역</p>
                                                                                </div>

                                                                                <div className="mt-4 flex justify-center sm:mt-6">
                                                                                    <button type="button" className="btn btn-success px-6 py-2 text-white" onClick={() => setModal2(false)}>
                                                                                        저장
                                                                                    </button>
                                                                                </div>
                                                                            </div>
                                                                        </Dialog.Panel>
                                                                    </Transition.Child>
                                                                </div>
                                                            </div>
                                                        </Dialog>
                                                    </Transition>
                                                </>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="p-6">
                                                    <div className="rounded border">
                                                        <div className="grid grid-cols-1 divide-y">
                                                            <div className="flex">
                                                                <div className="flex w-28 items-center border-r bg-gray-100 p-2">기업정보</div>
                                                                <div className="flex-1">
                                                                    <div className="grid grid-cols-5 divide-x border-t">
                                                                        <div className="row-span-2 bg-gray-100 p-2">기업현황</div>
                                                                        <div className="col-span-4 divide-y">
                                                                            {[
                                                                                { label: '기업명', placeholder: '(주)테스트기업' },
                                                                                { label: '설립년도', placeholder: '0000년' },
                                                                                { label: '전년도매출액', placeholder: '0억원' },
                                                                                { label: '상시종업원수', placeholder: '0명' },
                                                                                { label: '홈페이지', placeholder: 'www.test.com' },
                                                                                { label: '주요제품/서비스', placeholder: '빅데이터' },
                                                                                { label: '주소', placeholder: '경기도 성남시 분당구' },
                                                                            ].map(({ label, placeholder }, index) => (
                                                                                <div key={index} className="flex items-center">
                                                                                    <div className="w-48 flex-shrink-0 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                    <input type="text" className="form-input flex-grow rounded border-gray-300" placeholder={placeholder} />
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>

                                                                    <div className="grid grid-cols-5 divide-x border-t">
                                                                        <div className="row-span-2 bg-gray-100 p-2">대표담당자</div>
                                                                        <div className="col-span-4 divide-y">
                                                                            <div className="flex divide-x border-t">
                                                                                <div className="w-24 flex-shrink-0 bg-gray-100 p-2 text-center font-medium">
                                                                                    대표담당자 <br />
                                                                                    인적사항
                                                                                </div>
                                                                                <div className="w-full flex-grow">
                                                                                    {[
                                                                                        { label: '성명', placeholder: '김땡땡' },
                                                                                        { label: '부서', placeholder: '테스트팀' },
                                                                                        { label: '직위', placeholder: '부장' },
                                                                                        { label: '휴대폰', placeholder: '010-000-0000' },
                                                                                        { label: '유선전화', placeholder: '00-000-0000' },
                                                                                        { label: 'E-mail', placeholder: 'testcompany@gmail.com' },
                                                                                    ].map(({ label, placeholder }, index) => (
                                                                                        <div key={index} className="flex items-center">
                                                                                            <div className="w-24 flex-shrink-0 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                            <input type="text" className="form-input flex-grow rounded border-gray-300" placeholder={placeholder} />
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                            <div className="flex items-center">
                                                                                <div className="w-48 flex-shrink-0 bg-gray-100 p-2 font-medium">제품/서비스 설명자료</div>
                                                                                <input type="text" className="form-input flex-grow rounded border-gray-300" placeholder="시작일, 종료일 데이트피커" />
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 mt-4 flex items-center justify-end gap-1">
                                                        <button type="button" className="btn btn-outline-dark text-nowrap">
                                                            다운로드
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark text-nowrap">
                                                            인쇄
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark text-nowrap">
                                                            메일발송
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark text-nowrap">
                                                            자문승인
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal2(true)}>
                                                            자문반려
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark text-nowrap">
                                                            자문중단
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark text-nowrap">
                                                            수정저장
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                            목록
                                                        </button>
                                                    </div>
                                                </div>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="p-5 sm:p-8">
                                                    <form>
                                                        <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                                자문구분
                                                            </label>
                                                            <div className="flex gap-4">
                                                                <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                    <input type="radio" className="form-radio" name="type" value="O" defaultChecked />
                                                                    <span className="ltr:pl-2 rtl:pr-2">집중자문</span>
                                                                </label>
                                                                <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                    <input type="radio" className="form-radio" name="type" value="X" />
                                                                    <span className="ltr:pl-2 rtl:pr-2">표준특허자문</span>
                                                                </label>
                                                                <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                    <input type="radio" className="form-radio" name="type" value="X" />
                                                                    <span className="ltr:pl-2 rtl:pr-2">단기자문</span>
                                                                </label>
                                                                <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                    <input type="radio" className="form-radio" name="type" value="X" />
                                                                    <span className="ltr:pl-2 rtl:pr-2">기타</span>
                                                                </label>
                                                            </div>
                                                        </div>
                                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                            <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                                관리자 기술사항
                                                            </label>
                                                            <input id="policyName" type="text" className="form-input" placeholder="텍스트박스" />
                                                        </div>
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
                                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                            <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                                신청접수 승인일
                                                            </label>
                                                            <input id="policyName" type="text" className="form-input" placeholder="자문승인한날짜" />
                                                        </div>
                                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                            <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                                파일첨부
                                                            </label>
                                                            <input id="policyName" type="text" className="form-input" placeholder="파일 업로드" />
                                                        </div>
                                                        <div className="mb-2 rounded border bg-black p-2 text-white">자문일정</div>
                                                        <div className="mb-4 flex items-center justify-end gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => setModal3(true)}>
                                                                자문일정추가
                                                            </button>
                                                        </div>
                                                        <div className="datatables">
                                                            <DataTable
                                                                className="table-hover whitespace-nowrap"
                                                                records={rowData2}
                                                                columns={[
                                                                    {
                                                                        accessor: 'no',
                                                                        title: 'No',
                                                                        sortable: true,
                                                                    },
                                                                    {
                                                                        accessor: 'topic',
                                                                        title: '자문주제',
                                                                        sortable: true,
                                                                    },
                                                                    {
                                                                        accessor: 'schedule',
                                                                        title: '자문일정',
                                                                        sortable: true,
                                                                    },
                                                                    {
                                                                        accessor: 'time',
                                                                        title: '자문시간',
                                                                        sortable: true,
                                                                    },
                                                                    {
                                                                        accessor: 'location',
                                                                        title: '자문장소',
                                                                        sortable: true,
                                                                    },
                                                                    {
                                                                        accessor: 'expert',
                                                                        title: '전문가',
                                                                        sortable: true,
                                                                    },
                                                                    {
                                                                        accessor: 'progress',
                                                                        title: '진행상황',
                                                                        sortable: true,
                                                                    },
                                                                    {
                                                                        accessor: 'select',
                                                                        title: '선택',
                                                                        sortable: true,
                                                                        render: () => (
                                                                            <div className="flex justify-center">
                                                                                <input type="checkbox" />
                                                                            </div>
                                                                        ),
                                                                    },
                                                                ]}
                                                                highlightOnHover
                                                                sortStatus={sortStatus}
                                                                onSortStatusChange={setSortStatus}
                                                                minHeight={200}
                                                                withTableBorder={true}
                                                            />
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
                                                                                className="panel my-8 w-full max-w-xl overflow-hidden rounded-lg border-0 p-0 px-4 text-black dark:text-white-dark"
                                                                            >
                                                                                <button
                                                                                    type="button"
                                                                                    onClick={() => setModal3(false)}
                                                                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                                                >
                                                                                    <IconX />
                                                                                </button>
                                                                                <form className="py-10">
                                                                                    <>
                                                                                        <div className="space-y-4 p-4">
                                                                                            <div className="flex items-center">
                                                                                                <label className="w-32 font-medium">자문주제</label>
                                                                                                <input type="text" className="flex-grow rounded border p-2" placeholder="주제를 입력하세요" />
                                                                                            </div>
                                                                                            <div className="mb-4 items-center justify-start sm:flex">
                                                                                                <label htmlFor="date" className="w-24 shrink-0 font-medium sm:w-32">
                                                                                                    생성일
                                                                                                </label>
                                                                                                <div className="flex gap-2">
                                                                                                    <Flatpickr
                                                                                                        value={selectedDate}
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
                                                                                                        className="form-input w-40"
                                                                                                        onChange={(date) => setSelectedDate(date[0])}
                                                                                                        placeholder="시작일"
                                                                                                    />
                                                                                                </div>
                                                                                            </div>

                                                                                            <div className="mb-4 items-center justify-start sm:flex">
                                                                                                <label className="block w-32 font-medium">자문시간</label>
                                                                                                <div className="flex flex-col">
                                                                                                    <div className="flex items-center space-x-2">
                                                                                                        {/* Start Time */}
                                                                                                        <div className="flex items-center space-x-1">
                                                                                                            <select className="rounded border p-2">
                                                                                                                {[...Array(24)].map((_, i) => (
                                                                                                                    <option key={i}>{i}</option>
                                                                                                                ))}
                                                                                                            </select>
                                                                                                            <span>시</span>
                                                                                                            <select className="rounded border p-2">
                                                                                                                {[0, 30].map((v) => (
                                                                                                                    <option key={v}>{v}</option>
                                                                                                                ))}
                                                                                                            </select>
                                                                                                            <span>분</span>
                                                                                                        </div>
                                                                                                        <span>~</span>
                                                                                                        {/* End Time */}
                                                                                                        <div className="flex items-center space-x-1">
                                                                                                            <select className="rounded border p-2">
                                                                                                                {[...Array(24)].map((_, i) => (
                                                                                                                    <option key={i}>{i}</option>
                                                                                                                ))}
                                                                                                            </select>
                                                                                                            <span>시</span>
                                                                                                            <select className="rounded border p-2">
                                                                                                                {[0, 30].map((v) => (
                                                                                                                    <option key={v}>{v}</option>
                                                                                                                ))}
                                                                                                            </select>
                                                                                                            <span>분</span>
                                                                                                        </div>
                                                                                                    </div>
                                                                                                    <div className="mt-2 flex cursor-pointer items-center space-x-2">
                                                                                                        <input type="checkbox" id="include-lunch" className="cursor-pointer" />
                                                                                                        <div className="flex items-center text-sm text-red-500">점심시간(1시간) 포함 시 체크</div>
                                                                                                    </div>
                                                                                                </div>
                                                                                            </div>
                                                                                            <div className="flex items-center">
                                                                                                <label className="w-32 font-medium">공통 자문시간</label>
                                                                                                <input type="text" className="flex-grow rounded border p-2" placeholder="시간을 입력하세요" />
                                                                                            </div>
                                                                                            <div className="flex items-center">
                                                                                                <label className="w-32 font-medium">전문가</label>
                                                                                                <div className="flex flex-grow items-center space-x-2">
                                                                                                    <input
                                                                                                        type="text"
                                                                                                        className="flex-grow rounded border p-2"
                                                                                                        placeholder="전문가 이름을 입력하세요"
                                                                                                    />
                                                                                                    <button type="button" className="btn btn-primary text-nowrap">
                                                                                                        찾아보기
                                                                                                    </button>
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>

                                                                                        <div className="mb-4 mt-4 flex items-center justify-center gap-1">
                                                                                            <button type="button" className="btn btn-primary text-nowrap" onClick={() => setModal3(false)}>
                                                                                                취소
                                                                                            </button>
                                                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal3(false)}>
                                                                                                추가
                                                                                            </button>
                                                                                        </div>
                                                                                    </>
                                                                                </form>
                                                                            </Dialog.Panel>
                                                                        </Transition.Child>
                                                                    </div>
                                                                </div>
                                                            </Dialog>
                                                        </Transition>
                                                    </form>
                                                </div>
                                            </TabPanel>
                                        </TabPanels>
                                    </TabGroup>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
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
        </>
    );
};

export default AppConsultManagerListTable;
