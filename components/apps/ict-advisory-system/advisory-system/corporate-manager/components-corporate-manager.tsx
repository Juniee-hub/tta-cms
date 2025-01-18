'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Link from 'next/link';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

interface RowData {
    no: string;
    name: string;
    title: string;
    status: string;
    date: string;
    activate: string;
}

const rowData = [
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '활동중',
        date: '2024.10.11',
        activate: 'true',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '활동중',
        date: '2024.10.11',
        activate: 'false',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '활동중지',
        date: '2024.10.11',
        activate: 'true',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '활동중',
        date: '2024.10.11',
        activate: 'true',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '담당자 변경 신청',
        date: '2024.10.11',
        activate: 'fasle',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '활동중',
        date: '2024.10.11',
        activate: 'true',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '담당자 변경 신청',
        date: '2024.10.11',
        activate: 'true',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '활동중지',
        date: '2024.10.11',
        activate: 'true',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '활동중지',
        date: '2024.10.11',
        activate: 'true',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '활동중',
        date: '2024.10.11',
        activate: 'true',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '활동중',
        date: '2024.10.11',
        activate: 'true',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '활동중',
        date: '2024.10.11',
        activate: 'true',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '활동중',
        date: '2024.10.11',
        activate: 'true',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '활동중',
        date: '2024.10.11',
        activate: 'true',
    },
    {
        no: '번호',
        name: '김표준',
        title: '자문관리',
        status: '활동중',
        date: '2024.10.11',
        activate: 'true',
    },
];

const ComponentsCorporateManager = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const defaultParams = {
        no: '',
        name: '',
        title: '',
        status: '',
        date: '',
        activate: '',
    };

    // show/hide
    const [page, setPage] = useState(1);
    const [activePage1, setActivePage1] = useState(false);
    const [activePage2, setActivePage2] = useState(false);
    const [activePage3, setActivePage3] = useState(false);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [addContactModal, setAddContactModal] = useState<any>(false);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus<RowData>>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [selectedStatus, setSelectedStatus] = useState<RowData | null>(null);
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const handleRowClick = (row: RowData) => {
        setSelectedStatus(row);
        setActivePage1(true);
    };

    const openAddPublication = () => {
        setParams(JSON.parse(JSON.stringify(defaultParams)));
        setAddContactModal(!addContactModal);
    };

    const changeValue = (e: any) => {
        const { value, id } = e.target;
        setParams((prevParams) => ({ ...prevParams, [id]: value }));
    };

    const cols = [
        { accessor: 'no', title: '번호' },
        { accessor: 'name', title: '담당자 성명' },
        { accessor: 'title', title: '소속부서' },
        { accessor: 'status', title: '활동상태' },
        { accessor: 'date', title: '수정일' },
        { accessor: 'activate', title: '선택' },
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
        setInitialRecords(() => {
            return rowData.filter((item) => {
                return item.title.toLowerCase().includes(search.toLowerCase());
            });
        });
    }, [search]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    return (
        <div className="panel mt-6">
            {!activePage1 && !activePage2 && !activePage3 ? (
                <>
                    <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                        <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                            {/* Dropdown */}
                            <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                    btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                    button={
                                        <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                            <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">타이틀</span>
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
                        </div>
                    </div>
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <button type="button" className="btn btn-success text-nowrap text-white">
                            다운로드
                        </button>
                    </div>

                    <div className="datatables">
                        <DataTable<RowData>
                            className="table-hover whitespace-nowrap"
                            records={recordsData}
                            columns={[
                                {
                                    accessor: 'no',
                                    title: '번호',
                                    sortable: true,
                                    // hidden: hideCols.includes('turn'),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'name',
                                    title: '담당자 성명',
                                    sortable: true,
                                    // hidden: hideCols.includes('turn'),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'title',
                                    title: '소속부서',
                                    sortable: true,
                                    textAlign: 'center',
                                    render: (row) => (
                                        <button className="text-bold underline" type="button" onClick={() => handleRowClick(row)}>
                                            {row.title as ReactNode}
                                        </button>
                                    ),
                                },
                                {
                                    accessor: 'status',
                                    title: '활동상태',
                                    sortable: true,
                                    textAlign: 'center',
                                    // hidden: hideCols.includes('activate'),
                                },
                                {
                                    accessor: 'date',
                                    title: '수정일',
                                    sortable: true,
                                    textAlign: 'center',
                                    // hidden: hideCols.includes('activate'),
                                },
                                {
                                    accessor: 'activate',
                                    title: '선택',
                                    sortable: true,
                                    textAlign: 'center',
                                    // hidden: hideCols.includes('activate'),
                                    render: ({ activate }) => (
                                        <div className="text-center">
                                            <input type="checkbox" checked={activate === 'true'} />
                                        </div>
                                    ),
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
                    </div>
                </>
            ) : (
                <>
                    {activePage1 && (
                        <div className="mx-auto max-w-[684px] px-4 sm:px-6">
                            <h2 className="mb-5 text-center text-lg font-bold">이력상세</h2>
                            <div className="border-grey-200 mb-6 border-t">
                                <div className="border-grey-200 grid grid-cols-1 border-b sm:grid-cols-2">
                                    <div className="flex items-stretch border-b border-r">
                                        <div className="w-36 min-w-[144px] bg-gray-300 px-4 py-2 sm:px-6">기관명</div>
                                        <div className="flex-1 px-4 py-2 sm:px-6">TTA</div>
                                    </div>
                                    <div className="flex items-stretch border-r ">
                                        <div className="w-36 min-w-[144px] bg-gray-300 px-4 py-2 sm:px-6">사업자등록번호</div>
                                        <div className="flex-1 px-4 py-2 sm:px-6">123-456732-324656</div>
                                    </div>
                                </div>
                                <div className="border-grey-200 grid grid-cols-1 border-b sm:grid-cols-2">
                                    <div className="flex items-center border-b border-r">
                                        <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">대표자</div>
                                        <div className="text-nowrap px-4 py-2 sm:px-6">김현우</div>
                                    </div>
                                    <div className="flex items-center border-r">
                                        <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">설립년도</div>
                                        <div className="text-nowrap px-4 py-2 sm:px-6">2010년</div>
                                    </div>
                                </div>
                                <div className="border-grey-200 grid grid-cols-1 border-b sm:grid-cols-2">
                                    <div className="flex items-center border-b border-r">
                                        <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">담당자 성명</div>
                                        <div className="flex-1 text-nowrap px-4 py-2 sm:px-6">{selectedStatus?.name}</div>
                                    </div>
                                    <div className="flex items-center border-r">
                                        <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">담당자 부서</div>
                                        <div className="flex-1 text-nowrap px-4 py-2 sm:px-6">{selectedStatus?.title}</div>
                                    </div>
                                </div>
                                <div className="border-grey-200 grid border-b">
                                    <div className="flex items-stretch border-r">
                                        <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">담당자 연락처</div>
                                        <div className="flex-1 overflow-x-auto px-4 py-2 sm:px-6">010-1234-5678</div>
                                    </div>
                                </div>
                                <div className="border-grey-200 grid border-b">
                                    <div className="flex items-stretch border-r">
                                        <div className="w-36 min-w-[144px] bg-gray-300 px-4 py-2 sm:px-6">담당자 이메일</div>
                                        <div className="flex-1 break-all px-4 py-2 sm:px-6">test.TTA@or.kr</div>
                                    </div>
                                </div>
                                <div className="border-grey-200 grid border-b">
                                    <div className="flex items-center border-r">
                                        <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">활동상태</div>
                                        <div className="flex-1 text-nowrap px-4 py-2 sm:px-6">{selectedStatus?.status}</div>
                                    </div>
                                </div>
                            </div>
                            {selectedStatus?.status === '담당자 변경 신청' ? (
                                <div className="flex flex-col justify-end gap-2 sm:flex-row sm:gap-4">
                                    <button className="btn btn-primary w-full text-nowrap sm:w-auto" onClick={() => setActivePage1(false)}>
                                        승인
                                    </button>
                                    <button className="btn btn-dark w-full text-nowrap sm:w-auto" onClick={() => setModal1(true)}>
                                        반려
                                    </button>
                                    <button className="btn btn-dark w-full text-nowrap sm:w-auto">목록</button>
                                </div>
                            ) : (
                                <div className="flex flex-col justify-end gap-2 sm:flex-row sm:gap-4">
                                    <button className="btn btn-primary w-full text-nowrap sm:w-auto" onClick={() => (selectedStatus?.status === '활동중' ? setModal1(true) : setActivePage1(false))}>
                                        활동중지
                                    </button>
                                    <button className="btn btn-dark w-full text-nowrap sm:w-auto" onClick={() => setActivePage1(false)}>
                                        목록
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                    {activePage2 && (
                        <div>
                            <div>hihi</div>
                            <div className="mt-4 flex justify-end gap-4">
                                <button className="btn btn-dark" onClick={() => setActivePage2(false)}>
                                    목록
                                </button>
                            </div>
                        </div>
                    )}
                    {activePage3 && (
                        <div>
                            <div>haha</div>
                            <div className="mt-4 flex justify-end gap-4">
                                <button className="btn btn-dark" onClick={() => setActivePage3(false)}>
                                    목록
                                </button>
                            </div>
                        </div>
                    )}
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
                                        <Dialog.Panel
                                            as="div"
                                            className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-4 text-black dark:text-white-dark md:px-10 lg:px-36"
                                        >
                                            <div className="p-4 sm:p-6">
                                                <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">활동중지</h1>

                                                <div className="flex flex-col gap-3 rounded border px-3 py-6 text-center text-sm sm:gap-4 sm:px-4 sm:py-12 sm:text-base md:py-[12.5rem]">
                                                    <p>활동중지사유 입력 영역</p>
                                                </div>

                                                <div className="mt-4 flex justify-center sm:mt-6">
                                                    <button type="button" className="btn btn-success px-6 py-2 text-white" onClick={() => setModal1(false)}>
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
            )}
        </div>
    );
};

export default ComponentsCorporateManager;
