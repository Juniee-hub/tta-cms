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
    { turn: 6, name: '김표준', department: '부서', point: '직위' }
];

type RowData = {
    number: number;
    id: string;
    name: string;
    email: string;
    organization: string;
    departmanet: string;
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

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [selectedTitle, setSelectedTitle] = useState<string>("");
    const [selectedRow, setSelectedRow] = useState<RowData | null>(null);

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [showDetailContent, setShowDetailContent] = useState(false);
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

    useEffect(() => {
        if (selectedRow) {
            setFormData({
                id: selectedRow.id,
                name: selectedRow.name,
                link: "TTA",
                department: "부서명",
                point: "직위명",
            });
        }
    }, [selectedRow]);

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
        setSelectedRow(record);
        setShowDetailContent(true);
    };
    const handleDetailButtonClick = () => {
        setShowDetailContent(!showDetailContent);
    };
    return (
        <div className="panel mt-6">
            {!showDetailContent ? (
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
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <button type="button" className='btn btn-outline-primary text-white bg-blue-500 hover:bg-blue-600 text-nowrap' onClick={() => setModal2(true)}>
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
                                                    <h5 className="font-bold text-lg text-center">TTA 직원 검색 모달 <br />
                                                        (통합홈페이지 계정 검색)</h5>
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
                                                    <button type="button" className="border rounded-md px-5 py-1.5 bg-green-500 hover:bg-green-600 text-white" onClick={() => { setModal2(false); }}>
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
                                },
                                {
                                    accessor: 'id',
                                    title: 'ID',
                                    sortable: true,
                                    hidden: hideCols.includes('id'),
                                },

                                {
                                    accessor: 'name',
                                    title: '이름',
                                    sortable: true,
                                    render: (record) => (
                                        <button
                                            onClick={() => handleRowClick(record as RowData)}
                                            className="w-full text-left"
                                        >
                                            {(record as RowData).name}
                                        </button>
                                    ),
                                },
                                {
                                    accessor: 'email',
                                    title: '이메일',
                                    sortable: true,
                                    hidden: hideCols.includes('email'),
                                },
                                {
                                    accessor: 'organization',
                                    title: '소속',
                                    sortable: true,
                                    hidden: hideCols.includes('organization'),
                                },
                                {
                                    accessor: 'department',
                                    title: '소속',
                                    sortable: true,
                                    hidden: hideCols.includes('department'),
                                },
                                {
                                    accessor: 'position',
                                    title: '직위',
                                    sortable: true,
                                    hidden: hideCols.includes('position'),
                                },
                                {
                                    accessor: 'activationStatus',
                                    title: '활성화 여부',
                                    sortable: true,
                                    hidden: hideCols.includes('activationStatus'),
                                },
                                {
                                    accessor: 'lastLoginDate',
                                    title: '포털 마지막 접속일',
                                    sortable: true,
                                    hidden: hideCols.includes('lastLoginDate'),
                                },
                                {
                                    accessor: 'delete',
                                    title: '지우다',
                                    sortable: true,
                                    hidden: hideCols.includes('delete'),
                                    render: () => (
                                        <div className="flex h-8 w-12 items-center justify-center transition-colors duration-200">
                                            <Link href="/delete">
                                                <IconTrashLines />
                                            </Link>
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
                <div>
                    <div className="grid grid-cols-5 gap-px bg-gray-200">
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">회원 ID</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r">
                            <input
                                type="text"
                                name="sitename"
                                value={formData.id}
                                readOnly
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">성명</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r">
                            <input
                                type="text"
                                name="sitename"
                                value={formData.name}
                                readOnly
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">부서</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r">
                            <input
                                type="text"
                                name="sitename"
                                value={formData.link}
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">직위</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r">
                            <input
                                type="text"
                                name="sitename"
                                value={formData.department}
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">직위</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r border-b">
                            <input
                                type="text"
                                name="sitename"
                                value={formData.point}
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                    </div>
                    <div className="gap-2 flex justify-end">
                        <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded" onClick={handleDetailButtonClick}>
                            수정
                        </button>
                    </div>
                </div>

            )}
        </div>
    );
};

export default TTAStaffManagerListTable;
