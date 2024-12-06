'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';

const rowData = [
    { number: '01', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '02', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '03', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '04', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '05', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '06', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '07', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '08', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '09', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '03', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '04', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '05', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '06', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '07', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '03', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '04', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '05', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '06', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '07', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '03', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '04', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '05', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '06', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '07', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '03', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '04', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '05', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '06', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
    { number: '07', id: 'vywnsral1234', name: '김표준', department: '소속', activationStatus: 'Y', firstLoginDate: '2024.00.00', lastLoginDate: '2024.00.00' },
];

type RowData = {
    number: number;
    id: string;
    name: string;
    department: string;
    activationStatus: string;
    firstLoginDate: string;
    lastLoginDate: string;
};

const MemberManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [modal2, setModal2] = useState(false);
    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [showDetailTable, setShowDetailTable] = useState(false);
    const [selectedTitle, setSelectedTitle] = useState<string>('');
    const [content, setContent] = useState('');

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
        { accessor: 'number', title: '순번' },
        { accessor: 'id', title: 'ID' },
        { accessor: 'name', title: '이름' },
        { accessor: 'department', title: '소속' },
        { accessor: 'activationStatus', title: '활성화 여부' },
        { accessor: 'firstLoginDate', title: '포털 최초 접속일' },
        { accessor: 'lastLoginDate', title: '포털 마지막 접속일' },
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
                return (
                    item.name.toString().includes(search.toLowerCase()) ||
                    item.department.toLowerCase().includes(search.toLowerCase()) ||
                    item.activationStatus.toLowerCase().includes(search.toLowerCase()) ||
                    item.firstLoginDate.toLowerCase().includes(search.toLowerCase()) ||
                    item.lastLoginDate.toLowerCase().includes(search.toLowerCase())
                );
            });
        });
    }, [search]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    const handleRowClick = (record: RowData) => {
        setSelectedTitle(record.name);
        setShowDetailTable(true);
    };
    const handleClose = () => {
        setShowDetailTable(false);
    };
    const handleChange = (e) => {
        setContent(e.target.value);
    };
    return (
        <div className="panel mt-6">
            {!showDetailTable ? (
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
                    <div className="detail-table">
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            records={recordsData}
                            columns={[
                                {
                                    accessor: 'number',
                                    title: '순번',
                                    sortable: true,
                                    hidden: hideCols.includes('number'),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'id',
                                    title: 'ID',
                                    sortable: true,
                                    hidden: hideCols.includes('id'),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'name',
                                    title: '이름',
                                    sortable: true,
                                    textAlign: 'center',
                                    render: (record) => (
                                        <div className="flex justify-center">
                                            <button onClick={() => handleRowClick(record as RowData)} className="w-full text-left text-blue-500 underline">
                                                {(record as RowData).name}
                                            </button>
                                        </div>
                                    ),
                                },
                                {
                                    accessor: 'department',
                                    title: '소속',
                                    sortable: true,
                                    hidden: hideCols.includes('department'),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'activationStatus',
                                    title: '활성화 여부',
                                    sortable: true,
                                    hidden: hideCols.includes('activationStatus'),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'firstLoginDate',
                                    title: '포털 최초 접속일',
                                    sortable: true,
                                    textAlign: 'center',
                                    hidden: hideCols.includes('firstLoginDate'),
                                },
                                {
                                    accessor: 'lastLoginDate',
                                    title: '포털 마지막 접속일',
                                    sortable: true,
                                    hidden: hideCols.includes('lastLoginDate'),
                                    textAlign: 'center',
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
                    <div className="mx-auto max-w-screen-lg rounded-md bg-white p-6">
                        {/* Section 1 */}
                        <div className="mb-6">
                            <h2 className="mb-4 text-lg font-semibold">TTA 통합회원정보</h2>
                            <div className="grid grid-cols-8 gap-4 rounded bg-[#dde7ee] p-6">
                                <label className="flex items-center">회원ID</label>
                                <input type="text" className="col-span-7 rounded-md border border-gray-300 p-2" value="navymrn1234" readOnly />

                                <label className="flex items-center">성명</label>
                                <input type="text" className="col-span-7 rounded-md border border-gray-300 p-2" value="김포준" readOnly />

                                <label className="flex items-center">이메일</label>
                                <input type="text" className="col-span-7 rounded-md border border-gray-300 p-2" readOnly />

                                <label className="flex items-center">업종</label>
                                <input type="text" className="col-span-7 rounded-md border border-gray-300 p-2" readOnly />

                                <label className="flex items-center">업무분야</label>
                                <input type="text" className="col-span-7 rounded-md border border-gray-300 p-2" readOnly />
                            </div>
                        </div>

                        {/* Section 2 */}
                        <div className="mb-6 ">
                            <h2 className="mb-4 text-lg font-semibold">표준화 포탈 회원정보</h2>
                            <div className="grid grid-cols-8 gap-4 rounded bg-[#dde7ee] p-6">
                                <label className="flex items-center">연락처</label>
                                <input type="text" className="col-span-7 rounded-md border border-gray-300 p-2" readOnly />

                                <label className="flex items-center">소속</label>
                                <input type="text" className="col-span-7 rounded-md border border-gray-300 p-2" value="(주)한국정보통신" readOnly />

                                <label className="flex items-center">부서</label>
                                <input type="text" className="col-span-7 rounded-md border border-gray-300 p-2" readOnly />

                                <label className="flex items-center">직위</label>
                                <input type="text" className="col-span-7 rounded-md border border-gray-300 p-2" readOnly />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <div>
                                <div className="flex items-end justify-center">
                                    <button type="button" onClick={() => setModal2(true)} className="btn btn-dark">
                                        마스킹 해제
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
                                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                                        <div className="flex items-center justify-center bg-[#fbfbfb] py-12 dark:bg-[#121c2c]">
                                                            <h5 className="text-center text-lg font-bold">개인정보 열람 사유 입력</h5>
                                                        </div>
                                                        <div className="grid h-40 grid-cols-12 gap-px rounded-md border border-gray-300">
                                                            <div className="col-span-2 flex items-center justify-center border-r bg-gray-100 p-2 text-center text-sm font-semibold">열람사유</div>
                                                            <div className="col-span-10 bg-white p-2">
                                                                <textarea
                                                                    name="content"
                                                                    placeholder="텍스트 입력"
                                                                    className="h-full w-full resize-none rounded border p-2 focus:outline-none"
                                                                    value={content}
                                                                    onChange={handleChange}
                                                                />
                                                            </div>
                                                        </div>

                                                        <div className="my-10 flex items-center justify-center pr-2">
                                                            <button type="button" className="btn btn-dark" onClick={() => setModal2(false)} disabled={content === ''}>
                                                                완료
                                                            </button>
                                                        </div>
                                                    </Dialog.Panel>
                                                </Transition.Child>
                                            </div>
                                        </div>
                                    </Dialog>
                                </Transition>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-center gap-2">
                        <button type="button" className="btn btn-outline-dark" onClick={handleClose}>
                            목록
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default MemberManagerListTable;
