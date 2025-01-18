'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';

interface TableRecord {
    number: number;
    name: string;
    id: string;
    department_name: string;
    contact: string;
    selected: boolean;
}

const rowData = [
    { number: 1, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
    { number: 2, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
    { number: 3, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
    { number: 4, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
    { number: 5, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
    { number: 6, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
    { number: 7, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
    { number: 8, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
    { number: 9, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
    { number: 10, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
];

const rowData2 = [
    { number: 1, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
    { number: 2, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
    { number: 3, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
    { number: 4, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
];

const EnterpriseListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [selectedRow, setSelectedRow] = useState<TableRecord | null>(null);
    const [search, setSearch] = useState('');
    const [records, setRecords] = useState<TableRecord[]>(recordsData);
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal, setModal] = useState(false);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const handleCheckboxChange = (record: TableRecord) => {
        setRecords((prevRecords) => prevRecords.map((item) => (item.id === record.id ? { ...item, selected: !item.selected } : item)));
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
                                accessor: 'department_name',
                                title: '부서명',
                                sortable: true,
                            },
                            {
                                accessor: 'contact',
                                title: '연락처',
                                sortable: true,
                            },
                            {
                                accessor: 'select',
                                title: '선택',
                                render: () => (
                                    <div className="flex items-center">
                                        <input type="checkbox" className="h-4 w-4 cursor-pointer" />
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
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => setModal(true)}>
                        담당관리자 이관
                    </button>
                </div>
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
                                        <div className="flex items-center justify-center py-5 dark:bg-[#121c2c]">
                                            <h1 className="text-center text-xl font-bold">관리자문 내역 이관</h1>
                                        </div>
                                        <div className="mb-8 flex items-center gap-2">
                                            <h1 className="text-base">현재 관리자</h1>
                                            <div className="rounded border bg-gray-200 px-32 py-0.5 text-center text-base font-bold">김표준</div>
                                        </div>
                                        <h1 className="mb-4 text-center text-xl font-bold">이관할 관리자 선택</h1>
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
                                            <div className="datatables">
                                                <DataTable
                                                    className="table-hover whitespace-nowrap"
                                                    records={rowData2}
                                                    columns={[
                                                        {
                                                            accessor: 'number',
                                                            title: '번호',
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
                                                            accessor: 'department_name',
                                                            title: '부서명',
                                                            sortable: true,
                                                        },
                                                        {
                                                            accessor: 'contact',
                                                            title: '연락처',
                                                            sortable: true,
                                                        },
                                                        {
                                                            accessor: 'select',
                                                            title: '선택',
                                                            render: () => (
                                                                <div className="flex items-center">
                                                                    <input type="checkbox" className="h-4 w-4 cursor-pointer" />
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
                                        </>
                                        <div className="my-4 flex items-center justify-center gap-2">
                                            <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal(false)}>
                                                목록
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-primary ltr:ml-3 rtl:mr-3"
                                                onClick={() => {
                                                    setModal(false);
                                                }}
                                            >
                                                저장
                                            </button>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </>
        </div>
    );
};

export default EnterpriseListTable;
