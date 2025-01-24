'use client';

import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { Korean } from "flatpickr/dist/l10n/ko.js";

interface TableRecord {
    number: string;
    surveyTitle: string;
    startDate: string;
    endDate: string;
    status: string;
    manage: string;
}

const rowData = [
    {
        number: '번호',
        surveyTitle: '설문제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        manage: '항목'
    },
    {
        number: '번호',
        surveyTitle: '설문제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        manage: '항목'
    }, {
        number: '번호',
        surveyTitle: '설문제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        manage: '항목'
    },
    {
        number: '번호',
        surveyTitle: '설문제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        manage: '항목'
    }, {
        number: '번호',
        surveyTitle: '설문제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        manage: '항목'
    },
    {
        number: '번호',
        surveyTitle: '설문제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        manage: '항목'
    }, {
        number: '번호',
        surveyTitle: '설문제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        manage: '항목'
    },
    {
        number: '번호',
        surveyTitle: '설문제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        manage: '항목'
    }, {
        number: '번호',
        surveyTitle: '설문제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        manage: '항목'
    },
    {
        number: '번호',
        surveyTitle: '설문제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        manage: '항목'
    },
];
const rowData2 = [
    {
        title: '기술분류 제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        applyCopy: '구분',
    },
    {
        title: '기술분류 제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        applyCopy: '구분',
    },
    {
        title: '기술분류 제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        applyCopy: '구분',
    },
    {
        title: '기술분류 제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        applyCopy: '구분',
    },
    {
        title: '기술분류 제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        applyCopy: '구분',
    },
    {
        title: '기술분류 제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        applyCopy: '구분',
    },
    {
        title: '기술분류 제목',
        startDate: '시작일',
        endDate: '종료일',
        status: '상태',
        applyCopy: '구분',
    },
];
const rowData3 = [
    {
        number: '번호',
        surveyTitle: '설문제목',
        format: '형식',
        viewCount: '보기개수',
        duplicateCheck: '중복설정',
        status: '상태',
        orderNumber: '순번지정'
    },
    {
        number: '번호',
        surveyTitle: '설문제목',
        format: '형식',
        viewCount: '보기개수',
        duplicateCheck: '중복설정',
        status: '상태',
        orderNumber: '순번지정'
    }, {
        number: '번호',
        surveyTitle: '설문제목',
        format: '형식',
        viewCount: '보기개수',
        duplicateCheck: '중복설정',
        status: '상태',
        orderNumber: '순번지정'
    },
    {
        number: '번호',
        surveyTitle: '설문제목',
        format: '형식',
        viewCount: '보기개수',
        duplicateCheck: '중복설정',
        status: '상태',
        orderNumber: '순번지정'
    }, {
        number: '번호',
        surveyTitle: '설문제목',
        format: '형식',
        viewCount: '보기개수',
        duplicateCheck: '중복설정',
        status: '상태',
        orderNumber: '순번지정'
    },
    {
        number: '번호',
        surveyTitle: '설문제목',
        format: '형식',
        viewCount: '보기개수',
        duplicateCheck: '중복설정',
        status: '상태',
        orderNumber: '순번지정'
    }, {
        number: '번호',
        surveyTitle: '설문제목',
        format: '형식',
        viewCount: '보기개수',
        duplicateCheck: '중복설정',
        status: '상태',
        orderNumber: '순번지정'
    },
    {
        number: '번호',
        surveyTitle: '설문제목',
        format: '형식',
        viewCount: '보기개수',
        duplicateCheck: '중복설정',
        status: '상태',
        orderNumber: '순번지정'
    }, {
        number: '번호',
        surveyTitle: '설문제목',
        format: '형식',
        viewCount: '보기개수',
        duplicateCheck: '중복설정',
        status: '상태',
        orderNumber: '순번지정'
    },
    {
        number: '번호',
        surveyTitle: '설문제목',
        format: '형식',
        viewCount: '보기개수',
        duplicateCheck: '중복설정',
        status: '상태',
        orderNumber: '순번지정'
    }, {
        number: '번호',
        surveyTitle: '설문제목',
        format: '형식',
        viewCount: '보기개수',
        duplicateCheck: '중복설정',
        status: '상태',
        orderNumber: '순번지정'
    },
    {
        number: '번호',
        surveyTitle: '설문제목',
        format: '형식',
        viewCount: '보기개수',
        duplicateCheck: '중복설정',
        status: '상태',
        orderNumber: '순번지정'
    },
];



const ServeyManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'number'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'number',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal, setModal] = useState(false);
    const [modal1, setModal1] = useState(false);
    const [popup, setPopup] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState<TableRecord | null>(null);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [selectedDate2, setSelectedDate2] = useState<Date | undefined>(undefined);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const handleRowClick = (rowData) => {
        setSelectedCompany(rowData);
        setIsEdit(true);
        setModal1(true);
    };

    const handleRowClick2 = (rowData) => {
        setSelectedCompany(rowData);
        setModal(true);
        setIsEdit(false);
    };

    const handleRowClick3 = () => {
        setModal1(true);
    };

    const cols = [
        { accessor: 'number', title: '번호' },
        { accessor: 'name', title: '성명' },
        { accessor: 'id', title: '아이디' },
        { accessor: 'department_name', title: '부서명' },
        { accessor: 'contact', title: '연락처' },
        { accessor: 'selected', title: '선택' },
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
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        <div className="w-full">
                            <div className="flex">
                                <input type="text" className="form-input ltr:rounded-r-none rtl:rounded-l-none" placeholder="주제명 검색" value={search} onChange={(e) => setSearch(e.target.value)} />

                                <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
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
                                accessor: 'surveyTitle',
                                title: '성명',
                                sortable: true,
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                        {row.surveyTitle as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'startDate',
                                title: '아이디',
                                sortable: true,
                            },
                            {
                                accessor: 'endDate',
                                title: '부서명',
                                sortable: true,
                            },
                            {
                                accessor: 'status',
                                title: '연락처',
                                sortable: true,
                            },
                            {
                                accessor: 'manage',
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
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={(row) => handleRowClick2(row)}>
                            등록
                        </button>
                    </div>
                </div>
                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={() => setModal1(false)}>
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
                                    <Dialog.Panel as="div" className="panel  w-full max-w-screen-2xl overflow-hidden rounded-lg border-0 p-10 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setModal1(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <div className="panel mt-6">
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                        대분류 제목
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" placeholder="대분류제목" readOnly={true} />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                        게시기간
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" placeholder="게시기간 표출" readOnly={true} />
                                                </div>
                                                <div className="datatables">
                                                    <DataTable
                                                        className="table-hover whitespace-nowrap"
                                                        records={rowData3}
                                                        columns={[
                                                            {
                                                                accessor: 'number',
                                                                title: '번호',
                                                                sortable: true,
                                                            },
                                                            {
                                                                accessor: 'surveyTitle',
                                                                title: '설문항목',
                                                                sortable: true,
                                                                render: (row) => (
                                                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => setPopup(true)}>
                                                                        {row.surveyTitle as ReactNode}
                                                                    </div>
                                                                ),
                                                            },
                                                            {
                                                                accessor: 'format',
                                                                title: '형식',
                                                                sortable: true,
                                                            },
                                                            {
                                                                accessor: 'viewCount',
                                                                title: '보기개수',
                                                                sortable: true,
                                                            },

                                                            {
                                                                accessor: 'duplicateCheck',
                                                                title: '중복설정',
                                                                sortable: true,
                                                            },
                                                            {
                                                                accessor: 'status',
                                                                title: '상태',
                                                                sortable: true,
                                                            },
                                                            {
                                                                accessor: 'orderNumber',
                                                                title: '순번지정',
                                                                sortable: true,
                                                            },
                                                        ]}
                                                        highlightOnHover
                                                        sortStatus={sortStatus}
                                                        onSortStatusChange={setSortStatus}
                                                        minHeight={200}
                                                        withTableBorder={true}
                                                    />
                                                </div>
                                                <div className="mt-6 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-outline-dark text-nowrap">
                                                        등록
                                                    </button>
                                                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => setModal1(false)}>
                                                        목록
                                                    </button>
                                                </div>
                                            </div>
                                        </>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={popup} as={Fragment}>
                    <Dialog as="div" open={popup} onClose={() => setPopup(false)}>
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
                                    <Dialog.Panel as="div" className="panel  w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-10 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setPopup(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <div className="flex flex-col md:flex-row md:items-start gap-10 mx-2">
                                                <div className='flex w-64'>
                                                    <div className="flex items-center w-28 font-medium">문장형식</div>
                                                    <select className="form-select w-40">
                                                        <option>드랍다운</option>
                                                        <option>선다형</option>
                                                        <option>입력형</option>
                                                    </select>
                                                </div>

                                                <div className='flex w-64'>
                                                    <div className="flex items-center w-28 font-medium">보기개수</div>
                                                    <select className="form-select w-40">
                                                        <option>드랍다운</option>
                                                        {[...Array(10)].map((_, i) => (
                                                            <option key={i + 1}>{i + 1}</option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div className='flex flex-col gap-2 w-80'>
                                                    <div className="flex items-center">
                                                        <div className="w-32 font-medium">상태</div>
                                                        <div className="flex gap-4">
                                                            <label className="inline-flex items-center">
                                                                <input type="radio" name="status" className="form-radio" defaultChecked />
                                                                <span className="ml-2">사용</span>
                                                            </label>
                                                            <label className="inline-flex items-center">
                                                                <input type="radio" name="status" className="form-radio" />
                                                                <span className="ml-2">미사용</span>
                                                            </label>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <div className="w-32 font-medium">중복응답설정</div>
                                                        <div className="flex gap-4">
                                                            <label className="inline-flex items-center">
                                                                <input type="radio" name="duplicateResponse" className="form-radio" defaultChecked />
                                                                <span className="ml-2">사용</span>
                                                            </label>
                                                            <label className="inline-flex items-center">
                                                                <input type="radio" name="duplicateResponse" className="form-radio" />
                                                                <span className="ml-2">미사용</span>
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mt-4">
                                                <div className="flex gap-5">
                                                    <div className="w-24 font-medium mt-1">설문항목</div>
                                                    <textarea className="form-textarea flex-1" rows={5} placeholder="해당 설문항목의 질문 입력(입력폼)" />
                                                </div>
                                            </div>
                                            <div className="mt-4">
                                                <div className="flex gap-5">
                                                    <div className="w-28 font-medium mt-1">설문항목</div>
                                                    <input id="programCode" type="text" className="form-input" placeholder="분류코드명 표출" readOnly={true} />

                                                </div>
                                            </div>
                                            <div className="mt-4 w-full">
                                                <div className="flex gap-5 w-full">
                                                    <div className="w-24 font-medium mt-1 shrink-0">보기(선다형)</div>
                                                    <div className='flex flex-col w-full gap-4'>
                                                        <input type="text" className="form-input w-full" placeholder="분류코드명 표출" readOnly />

                                                        <div className='flex w-full gap-4'>
                                                            <div className="w-24 font-medium mt-1 shrink-0">설문항목</div>
                                                            <input type="text" className="form-input flex-1" placeholder="분류코드명 표출" readOnly />
                                                        </div>

                                                        <div className='flex flex-col gap-2'>
                                                            <div className="flex items-center">
                                                                <div className="w-32 font-medium shrink-0">사용여부</div>
                                                                <div className="flex gap-4">
                                                                    <label className="inline-flex items-center">
                                                                        <input type="radio" name="status" className="form-radio" defaultChecked />
                                                                        <span className="ml-2">사용</span>
                                                                    </label>
                                                                    <label className="inline-flex items-center">
                                                                        <input type="radio" name="status" className="form-radio" />
                                                                        <span className="ml-2">미사용</span>
                                                                    </label>
                                                                </div>
                                                            </div>

                                                            <div className="flex items-center">
                                                                <div className="w-32 font-medium shrink-0">기타인 경우</div>
                                                                <div className="flex gap-4">
                                                                    <label className="inline-flex items-center">
                                                                        <input type="radio" name="duplicateResponse" className="form-radio" defaultChecked />
                                                                        <span className="ml-2">Yes</span>
                                                                    </label>
                                                                    <label className="inline-flex items-center">
                                                                        <input type="radio" name="duplicateResponse" className="form-radio" />
                                                                        <span className="ml-2">No</span>
                                                                    </label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center mt-4">
                                                <div className="w-28 font-medium shrink-0">보기 (입력형)</div>
                                                <div className="flex gap-4">
                                                    <label className="inline-flex items-center">
                                                        <input type="radio" name="duplicateResponse" className="form-radio" defaultChecked />
                                                        <span className="ml-2">사용</span>
                                                    </label>
                                                    <label className="inline-flex items-center">
                                                        <input type="radio" name="duplicateResponse" className="form-radio" />
                                                        <span className="ml-2">미사용</span>
                                                    </label>
                                                </div>
                                            </div>
                                            <div className="mt-8 flex items-center justify-center gap-2">
                                                <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setPopup(false)}>
                                                    등록
                                                </button>
                                                <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => setPopup(false)}>
                                                    목록
                                                </button>
                                            </div>
                                        </>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={() => setModal(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setModal(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <div className="p-5 sm:p-8">
                                                <form>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                            정책명
                                                        </label>
                                                        <input
                                                            id="policyName"
                                                            type="text"
                                                            className="form-input"
                                                            placeholder="텍스트 입력폼"
                                                            value={isEdit ? `${selectedCompany?.surveyTitle}` : ''}
                                                        />
                                                    </div>

                                                    <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="date" className="w-24 shrink-0 sm:w-32">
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
                                                            <Flatpickr
                                                                value={selectedDate2}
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
                                                                onChange={(date) => setSelectedDate2(date[0])}
                                                                placeholder="종료일"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                            표출여부
                                                        </label>
                                                        <div className="flex gap-4">
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input type="radio" className="form-radio" name="type" value="O" defaultChecked />
                                                                <span className="ltr:pl-2 rtl:pr-2">사용</span>
                                                            </label>
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input type="radio" className="form-radio" name="type" value="X" />
                                                                <span className="ltr:pl-2 rtl:pr-2">미사용</span>
                                                            </label>
                                                        </div>
                                                    </div>
                                                    {!isEdit && (
                                                        <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                                표출여부
                                                            </label>
                                                            <div className="datatables">
                                                                <DataTable
                                                                    className="table-hover whitespace-nowrap"
                                                                    records={rowData2}
                                                                    columns={[
                                                                        {
                                                                            accessor: 'title',
                                                                            title: '순번',
                                                                            sortable: true,
                                                                        },
                                                                        {
                                                                            accessor: 'startDate',
                                                                            title: '자문주제',
                                                                            sortable: true,
                                                                        },
                                                                        {
                                                                            accessor: 'endDate',
                                                                            title: '전문가',
                                                                            sortable: true,
                                                                        },
                                                                        {
                                                                            accessor: 'status',
                                                                            title: '진행상태',
                                                                            sortable: true,
                                                                        },
                                                                        {
                                                                            accessor: 'applyCopy',
                                                                            title: '자문일',
                                                                            sortable: true,
                                                                            render: () => (
                                                                                <div className="flex justify-center">
                                                                                    <input type="radio" />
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
                                                        </div>
                                                    )}
                                                    <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                        <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                            수정
                                                        </button>
                                                        <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => setModal(false)}>
                                                            목록
                                                        </button>
                                                    </div>
                                                </form>
                                            </div>
                                        </>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </>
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
    );
};

export default ServeyManagerListTable;
