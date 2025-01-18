'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment, ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';

interface TableRecord {
    select: string; // 선택
    name: string;   // 성명 
    id: string;     // 아이디
    userGroup: string; // 회원구분
    email: string;  // 이메일
    regDate: string; // 수신거부일
}

interface TableRecord {
    select: string; // 선택
    name: string;   // 성명 
    id: string;     // 아이디
    userGroup: string; // 회원구분
    email: string;  // 이메일
    regDate: string; // 수신거부일
}

const rowData = [
    {
        select: "선택",
        name: "성명",
        id: "아이디",
        userGroup: "회원구분",
        email: "이메일",
        regDate: "수신거부일"
    },
    {
        select: "선택",
        name: "성명",
        id: "아이디",
        userGroup: "회원구분",
        email: "이메일",
        regDate: "수신거부일"
    },
    {
        select: "선택",
        name: "성명",
        id: "아이디",
        userGroup: "회원구분",
        email: "이메일",
        regDate: "수신거부일"
    },
    {
        select: "선택",
        name: "성명",
        id: "아이디",
        userGroup: "회원구분",
        email: "이메일",
        regDate: "수신거부일"
    },
    {
        select: "선택",
        name: "성명",
        id: "아이디",
        userGroup: "회원구분",
        email: "이메일",
        regDate: "수신거부일"
    },
    {
        select: "선택",
        name: "성명",
        id: "아이디",
        userGroup: "회원구분",
        email: "이메일",
        regDate: "수신거부일"
    },
    {
        select: "선택",
        name: "성명",
        id: "아이디",
        userGroup: "회원구분",
        email: "이메일",
        regDate: "수신거부일"
    },
    {
        select: "선택",
        name: "성명",
        id: "아이디",
        userGroup: "회원구분",
        email: "이메일",
        regDate: "수신거부일"
    },
    {
        select: "선택",
        name: "성명",
        id: "아이디",
        userGroup: "회원구분",
        email: "이메일",
        regDate: "수신거부일"
    },
    {
        select: "선택",
        name: "성명",
        id: "아이디",
        userGroup: "회원구분",
        email: "이메일",
        regDate: "수신거부일"
    }
];

const RejectionManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'select'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'select',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal, setModal] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState<TableRecord | null>(null);
    const [isReadOnly, setIsReadOnly] = useState(true);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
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
                                <input type="text" className="form-input ltr:rounded-r-none rtl:rounded-l-none" placeholder="검색어 입력" value={search} onChange={(e) => setSearch(e.target.value)} />

                                <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-primary text-nowrap  text-white">
                        엑셀 다운로드
                    </button>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={recordsData}
                        columns={[
                            {
                                accessor: 'select',
                                title: '선택',
                                sortable: true,
                            },
                            {
                                accessor: 'name',
                                title: '성명',
                                sortable: true,
                            },
                            {
                                accessor: 'id',
                                title: '아이디',
                                sortable: true,
                            },
                            {
                                accessor: 'userGroup',
                                title: '회원구분',
                                sortable: true,
                            },
                            {
                                accessor: 'email',
                                title: '이메일',
                                sortable: true,
                            },
                            {
                                accessor: 'regDate',
                                title: '수신거부일',
                                sortable: true,
                            }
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
                        <button type="button" className="btn btn-primary text-nowrap  text-white" >
                            등록
                        </button>
                        <button type="button" className="btn btn-primary text-nowrap  text-white" >
                            해제
                        </button>
                    </div>
                </div>
            </>
        </div>
    );
};

export default RejectionManagerListTable;
