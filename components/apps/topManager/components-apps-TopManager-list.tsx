'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment } from 'react';
import { useSelector } from 'react-redux';

const rowData = [
    {
        number: '01',
        adminName: '김00',
        userID: 'vywnsral1234',
    },
];

const rowData2 = [
    { turn: 1, name: '김표준', department: '부서', point: '직위' },
    { turn: 2, name: '김표준', department: '부서', point: '직위' },
    { turn: 3, name: '김표준', department: '부서', point: '직위' },
    { turn: 4, name: '김표준', department: '부서', point: '직위' },
    { turn: 5, name: '김표준', department: '부서', point: '직위' },
    { turn: 6, name: '김표준', department: '부서', point: '직위' }
];

const TopManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const cols = [
        { accessor: 'turn', title: '순번' },
        { accessor: 'name', title: '직위' },
        { accessor: 'department', title: '부서' },
        { accessor: 'point', title: '이름' },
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
            <div className="datatables">
                <DataTable
                    className="table-hover whitespace-nowrap"
                    records={recordsData}
                    columns={[
                        {
                            accessor: 'number',
                            title: '순번',
                            sortable: true,
                        },
                        {
                            accessor: 'adminName',
                            title: '최고관리자',
                            sortable: true,
                        },
                        {
                            accessor: 'userID',
                            title: '아이디',
                            sortable: true,
                        },
                        {
                            accessor: 'change',
                            title: '변화',
                            sortable: true,
                            render: () => (
                                <>
                                    <div className="mb-5">
                                        <div className="flex h-8 w-12 items-center justify-center rounded-md bg-green-500 shadow-md transition-colors duration-200 hover:bg-green-600">
                                            <button type="button" onClick={() => setModal2(true)} className='text-white' >
                                                탈퇴
                                            </button>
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
                                                <div className="fixed inset-0 bg-[black]/60 z-[999] overflow-y-auto">
                                                    <div className="flex items-center justify-center min-h-screen px-4">
                                                        <Transition.Child
                                                            as={Fragment}
                                                            enter="ease-out duration-300"
                                                            enterFrom="opacity-0 scale-95"
                                                            enterTo="opacity-100 scale-100"
                                                            leave="ease-in duration-200"
                                                            leaveFrom="opacity-100 scale-100"
                                                            leaveTo="opacity-0 scale-95"
                                                        >
                                                            <Dialog.Panel as="div" className="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-screen-lg my-8 text-black dark:text-white-dark px-36">
                                                                <div className="flex bg-[#fbfbfb] dark:bg-[#121c2c] items-center justify-center py-12">
                                                                    <h5 className="font-bold text-lg text-center">개인정보 열람 사유 입력</h5>
                                                                </div>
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

                                                                                    <button type="button" className="btn btn-outline-primary bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none text-nowrap">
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
                                                                                    accessor: 'turn',
                                                                                    title: '순번',
                                                                                    sortable: true,
                                                                                    hidden: hideCols.includes('turn'),
                                                                                },
                                                                                {
                                                                                    accessor: 'name',
                                                                                    title: '이름',
                                                                                    sortable: true,
                                                                                    hidden: hideCols.includes('name'),
                                                                                },
                                                                                {
                                                                                    accessor: 'department',
                                                                                    title: '부서',
                                                                                    sortable: true,
                                                                                    hidden: hideCols.includes('department'),
                                                                                },
                                                                                {
                                                                                    accessor: 'point',
                                                                                    title: '직위',
                                                                                    sortable: true,
                                                                                    hidden: hideCols.includes('point'),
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
                                                                <div className="flex justify-center items-center my-4 gap-2">
                                                                    <button type="button" className="border rounded-md px-5 py-1.5" onClick={() => setModal2(false)}>
                                                                        목록
                                                                    </button>
                                                                    <button type="button" className="border rounded-md px-5 py-1.5 bg-green-500 hover:bg-green-600 text-white" onClick={() => { setModal3(true); setModal2(false); }}>
                                                                        저장
                                                                    </button>
                                                                </div>
                                                            </Dialog.Panel>
                                                        </Transition.Child>
                                                    </div>
                                                </div>
                                            </Dialog>
                                        </Transition>
                                    </div>
                                    <div>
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
                                                <div className="fixed inset-0 bg-[black]/60 z-[999] overflow-y-auto">
                                                    <div className="flex items-center justify-center min-h-screen px-4">
                                                        <Transition.Child
                                                            as={Fragment}
                                                            enter="ease-out duration-300"
                                                            enterFrom="opacity-0 scale-95"
                                                            enterTo="opacity-100 scale-100"
                                                            leave="ease-in duration-200"
                                                            leaveFrom="opacity-100 scale-100"
                                                            leaveTo="opacity-0 scale-95"
                                                        >
                                                            <Dialog.Panel as="div" className="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-screen-lg my-8 text-black dark:text-white-dark px-36">
                                                                <div className="flex bg-[#fbfbfb] dark:bg-[#121c2c] items-center justify-center py-12">
                                                                    <h5 className="font-bold text-lg text-center">최고관리자 변경확인</h5>
                                                                </div>
                                                                <>
                                                                    <div className="flex flex-col items-center text-center">
                                                                        <div>
                                                                            <img src="/assets/images/Vector.png" alt="Warning Icon" className="w-16 h-14" />
                                                                        </div>
                                                                        <div className="mt-4 px-40 py-8 border border-gray-400">
                                                                            최고 관리자를 A에서 B로 변경하시겠습니까?
                                                                        </div>
                                                                    </div>

                                                                </>
                                                                <div className="flex justify-center items-center my-4 gap-2">
                                                                    <button type="button" className="border rounded-md px-5 py-1.5" onClick={() => { setModal2(true); setModal3(false); }}
                                                                    >
                                                                        목록
                                                                    </button>
                                                                    <button type="button" className="border rounded-md px-5 py-1.5 bg-green-500 hover:bg-green-600 text-white" onClick={() => { setModal3(false); setModal2(false); }}>
                                                                        저장
                                                                    </button>
                                                                </div>
                                                            </Dialog.Panel>
                                                        </Transition.Child>
                                                    </div>
                                                </div>
                                            </Dialog>
                                        </Transition>
                                    </div>
                                </>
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
        </div >
    );
};

export default TopManagerListTable;
