'use client';

import { useEffect, useState, Fragment } from 'react';
import sortBy from 'lodash/sortBy';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import Link from 'next/link';
import IconPlus from '@/components/icon/icon-plus';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';

const rowData = [
    {
        number: '01',
        id: 'vywnsral1234',
        name: '김표준',
        email: 'vywnsral1234@tta.co.kr',
        organization: 'TTA',
        department: '부서',
        position: '직위',
        activationStatus: 'Y',
        lastLoginDate: '2024.00.00',
    },
    {
        number: '02',
        id: 'vywnsral1234',
        name: '김표준',
        email: 'vywnsral1234@tta.co.kr',
        organization: 'TTA',
        department: '부서',
        position: '직위',
        activationStatus: 'Y',
        lastLoginDate: '2024.00.00',
    },
    {
        number: '03',
        id: 'vywnsral1234',
        name: '김표준',
        email: 'vywnsral1234@tta.co.kr',
        organization: 'TTA',
        department: '부서',
        position: '직위',
        activationStatus: 'Y',
        lastLoginDate: '2024.00.00',
    },
    {
        number: '04',
        id: 'vywnsral1234',
        name: '김표준',
        email: 'vywnsral1234@tta.co.kr',
        organization: 'TTA',
        department: '부서',
        position: '직위',
        activationStatus: 'Y',
        lastLoginDate: '2024.00.00',
    },
    {
        number: '05',
        id: 'vywnsral1234',
        name: '김표준',
        email: 'vywnsral1234@tta.co.kr',
        organization: 'TTA',
        department: '부서',
        position: '직위',
        activationStatus: 'Y',
        lastLoginDate: '2024.00.00',
    },
    {
        number: '06',
        id: 'vywnsral1234',
        name: '김표준',
        email: 'vywnsral1234@tta.co.kr',
        organization: 'TTA',
        department: '부서',
        position: '직위',
        activationStatus: 'Y',
        lastLoginDate: '2024.00.00',
    },
    {
        number: '07',
        id: 'vywnsral1234',
        name: '김표준',
        email: 'vywnsral1234@tta.co.kr',
        organization: 'TTA',
        department: '부서',
        position: '직위',
        activationStatus: 'Y',
        lastLoginDate: '2024.00.00',
    },
    {
        number: '08',
        id: 'vywnsral1234',
        name: '김표준',
        email: 'vywnsral1234@tta.co.kr',
        organization: 'TTA',
        department: '부서',
        position: '직위',
        activationStatus: 'Y',
        lastLoginDate: '2024.00.00',
    },
    {
        number: '09',
        id: 'vywnsral1234',
        name: '김표준',
        email: 'vywnsral1234@tta.co.kr',
        organization: 'TTA',
        department: '부서',
        position: '직위',
        activationStatus: 'Y',
        lastLoginDate: '2024.00.00',
    },
    {
        number: '10',
        id: 'vywnsral1234',
        name: '김표준',
        email: 'vywnsral1234@tta.co.kr',
        organization: 'TTA',
        department: '부서',
        position: '직위',
        activationStatus: 'Y',
        lastLoginDate: '2024.00.00',
    },
];

const rowData2 = [
    { turn: 1, name: '김표준', department: '부서', point: '직위' },
    { turn: 2, name: '김표준', department: '부서', point: '직위' },
    { turn: 3, name: '김표준', department: '부서', point: '직위' },
    { turn: 4, name: '김표준', department: '부서', point: '직위' },
    { turn: 5, name: '김표준', department: '부서', point: '직위' },
    { turn: 6, name: '김표준', department: '부서', point: '직위' },
];

type RowData = {
    number: number;
    id: string;
    name: string;
    email: string;
    organization: string;
    department: string;
    position: string;
    activationStatus: string;
    lastLoginDate: string;
};
const TTAStaffManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [modaldel, setModalDel] = useState(false);

    const [search, setSearch] = useState('');
    const [search2, setSearch2] = useState('');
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

    const [formData, setFormData] = useState({
        id: '',
        name: '',
        link: 'TTA',
        department: '부서명',
        point: '',
    });

    const cols = [
        { accessor: 'number', title: '순번' },
        { accessor: 'id', title: 'ID' },
        { accessor: 'name', title: '이름' },
        { accessor: 'email', title: '이메일' },
        { accessor: 'organization', title: '소속' },
        { accessor: 'department', title: '부서' },
        { accessor: 'position', title: '직위' },
        { accessor: 'activationStatus', title: '활성화 여부' },
        { accessor: 'lastLoginDate', title: '마지막 접속일' },
    ];

    const cols2 = [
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
        setInitialRecords(() => {
            return rowData.filter((item) => {
                return (
                    item.name.toString().includes(search.toLowerCase()) ||
                    item.email.toLowerCase().includes(search.toLowerCase()) ||
                    item.organization.toLowerCase().includes(search.toLowerCase()) ||
                    item.department.toLowerCase().includes(search.toLowerCase()) ||
                    item.position.toLowerCase().includes(search.toLowerCase()) ||
                    item.activationStatus.toLowerCase().includes(search.toLowerCase()) ||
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
        setFormData({
            id: record.id,
            name: record.name,
            link: record.organization,
            department: record.department,
            point: record.position,
        });
        setModal3(true);
    };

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
                    <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white hover:bg-blue-600" onClick={() => setModal2(true)}>
                        <IconPlus />
                        등록
                    </button>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                            <div className="flex items-center justify-center py-12 dark:bg-[#121c2c]">
                                                <h5 className="text-center text-lg font-bold">
                                                    TTA 직원 검색 모달 <br />
                                                    (통합홈페이지 계정 검색)
                                                </h5>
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
                                                                    {cols2.map((col, i) => (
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
                                                                    value={search2}
                                                                    onChange={(e) => setSearch2(e.target.value)}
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
                                                                accessor: 'turn',
                                                                title: '순번',
                                                                sortable: true,
                                                                hidden: hideCols.includes('turn'),
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'name',
                                                                title: '이름',
                                                                sortable: true,
                                                                hidden: hideCols.includes('name'),
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'department',
                                                                title: '부서',
                                                                sortable: true,
                                                                hidden: hideCols.includes('department'),
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'point',
                                                                title: '직위',
                                                                sortable: true,
                                                                hidden: hideCols.includes('point'),
                                                                textAlign: 'center',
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
                                                <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModal2(false)}>
                                                    등록
                                                </button>
                                                <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal2(false)}>
                                                    목록
                                                </button>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </div>
                <div className="datatables">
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
                                accessor: 'email',
                                title: '이메일',
                                sortable: true,
                                hidden: hideCols.includes('email'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'organization',
                                title: '소속',
                                sortable: true,
                                hidden: hideCols.includes('organization'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'department',
                                title: '부서',
                                sortable: true,
                                hidden: hideCols.includes('department'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'position',
                                title: '직위',
                                sortable: true,
                                hidden: hideCols.includes('position'),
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
                                accessor: 'lastLoginDate',
                                title: '포털 마지막 접속일',
                                sortable: true,
                                hidden: hideCols.includes('lastLoginDate'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'delete',
                                title: '삭제',
                                sortable: true,
                                hidden: hideCols.includes('delete'),
                                textAlign: 'center',
                                render: () => (
                                    <div className="flex h-8 w-12 items-center justify-center transition-colors duration-200">
                                        <div className=" cursor-pointer" onClick={() => setModalDel(true)}>
                                            <IconTrashLines />
                                        </div>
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
                    <Transition appear show={modaldel} as={Fragment}>
                        <Dialog as="div" open={modaldel} onClose={() => setModalDel(false)}>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                            <button
                                                type="button"
                                                onClick={() => setModalDel(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                            <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">Confirm Delete</div>
                                            <div className="p-5">
                                                <p>Do you want delete item?</p>
                                                <div className="mt-8 flex items-center justify-end">
                                                    <button type="button" className="btn btn-outline-danger" onClick={() => setModalDel(false)}>
                                                        Cancel
                                                    </button>
                                                    <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => setModalDel(false)}>
                                                        OK
                                                    </button>
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                            <div>
                                                <div className="grid grid-cols-5 gap-px bg-gray-200">
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">회원 ID</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input type="text" name="sitename" value={formData.id} readOnly className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none" />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">성명</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={formData.name}
                                                            readOnly
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">부서</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input type="text" name="sitename" value={formData.link} className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none" />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">직위</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input type="text" name="sitename" value={formData.department} className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none" />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">직위</div>
                                                    <div className="col-span-4 border-b border-r border-t bg-white p-2">
                                                        <input type="text" name="sitename" value={formData.point} className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none" />
                                                    </div>
                                                </div>
                                                <div className="mt-4 flex justify-end gap-2">
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                        목록
                                                    </button>
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </div>
            </>
        </div>
    );
};

export default TTAStaffManagerListTable;
