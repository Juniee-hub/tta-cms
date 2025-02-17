'use client';

import { ReactNode, useEffect, useState, Fragment } from 'react';
import sortBy from 'lodash/sortBy';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import Link from 'next/link';
import IconPlus from '@/components/icon/icon-plus';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';

type RowData = {
    id: number;
    classifycode: string;
    classifycode_name: string;
    classifycode_desc: string;
};

type RowData2 = {
    id: number;
    code: string;
    codeName: string;
    codeDesc: string;
    detailCode: string;
};

const rowData = [
    { id: 2, classifycode: 'PRC', classifycode_name: '프로그램코드', classifycode_desc: '코드설명 입력' },
    { id: 1, classifycode: 'SYS', classifycode_name: '시스템코드', classifycode_desc: '시스템코드' },
];

const rowData2 = [
    { id: 5, code: 'ATD', codeName: '세부코드명', codeDesc: '코드설명', detailCode: '상세코드 ID 입력' },
    { id: 4, code: 'ATD', codeName: '세부코드명', codeDesc: '코드설명', detailCode: '상세코드 ID 입력' },
    { id: 3, code: 'ATD', codeName: '세부코드명', codeDesc: '코드설명', detailCode: '상세코드 ID 입력' },
    { id: 2, code: 'ATD', codeName: '세부코드명', codeDesc: '코드설명', detailCode: '상세코드 ID 입력' },
    { id: 1, code: 'ATD', codeName: '세부코드명', codeDesc: '코드설명', detailCode: '상세코드 ID 입력' },
];

const defaultFilters = {
    title: '',
}

let fixedFilters = defaultFilters;

const CodeManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [initialRecords2, setInitialRecords2] = useState(sortBy(rowData2, 'id'));
    const [recordsData2, setRecordsData2] = useState(initialRecords2);
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [modaldel, setModalDel] = useState(false);
    const [selectedRow, setSelectedRow] = useState<RowData | null>(null);
    const [selectedRow2, setSelectedRow2] = useState<RowData2 | null>(null);
    const [isEdit, setIsEdit] = useState(false);

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const cols = [
        { accessor: 'id', title: '번호' },
        { accessor: 'classifycode', title: '분류코드' },
        { accessor: 'classifycode_name', title: '분류코드명' },
        { accessor: 'classifycode_desc', title: '분류코드설명' },
    ];

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
        setRecordsData2([...initialRecords2.slice(from, to)]);
    }, [page, pageSize, initialRecords, initialRecords2]);

    useEffect(() => {
        setInitialRecords(() => {
            return rowData.filter((item) => {
                return (
                    item.id.toString().includes(search.toLowerCase()) ||
                    item.classifycode.toLowerCase().includes(search.toLowerCase()) ||
                    item.classifycode_name.toLowerCase().includes(search.toLowerCase()) ||
                    item.classifycode_desc.toLowerCase().includes(search.toLowerCase())
                );
            });
        });
        setInitialRecords2(() => {
            return rowData2.filter((item) => {
                return (
                    item.id.toString().includes(search.toLowerCase()) ||
                    item.code.toLowerCase().includes(search.toLowerCase()) ||
                    item.codeName.toLowerCase().includes(search.toLowerCase()) ||
                    item.codeDesc.toLowerCase().includes(search.toLowerCase())
                );
            });
        });
    }, [search]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        const data2 = sortBy(initialRecords2, sortStatus.columnAccessor);
        setInitialRecords2(sortStatus.direction === 'desc' ? data2.reverse() : data2);
        setPage(1);
    }, [sortStatus]);

    const [formData, setFormData] = useState({
        id: '',
        classifycode: '',
        classifycode_name: '',
        classifycode_desc: '',
    });

    const [formData2, setFormData2] = useState({
        id: '',
        code: '',
        codeName: '',
        codeDesc: '',
        detailCode: '',
    });

    useEffect(() => {
        if (selectedRow) {
            setFormData({
                id: '',
                classifycode: selectedRow.classifycode,
                classifycode_name: selectedRow.classifycode_name,
                classifycode_desc: selectedRow.classifycode_desc,
            });
        } else if (selectedRow2) {
            setFormData2({
                id: '',
                code: selectedRow2.code,
                codeName: selectedRow2.codeName,
                codeDesc: selectedRow2.codeDesc,
                detailCode: selectedRow2.detailCode,
            });
        }
    }, [selectedRow, selectedRow2]);

    const handleRowClick = (record: RowData) => {
        setModal3(true);
        setSelectedRow(record);
        setIsEdit(true);
    };

    const handleRowClick2 = (record: RowData2) => {
        setModal1(true);
        setSelectedRow2(record);
        setIsEdit(true);
    };

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
        };

        setPage(1);
        // 데이터 fetch 함수 호출
        // fetchData(searchtype, filters.title);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        setPage(1);
    };

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-4 flex flex-wrap gap-4">
                    <button
                        type="button"
                        className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} px-4 py-2 rounded-lg flex items-center gap-2`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                        </svg>
                        {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                    </button>

                    {showFilters && (
                        <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">분류코드명</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.title}
                                        onChange={(e) => setFilters({ ...filters, title: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="분류코드명 검색어 입력"
                                    />
                                </div>

                                <div className="flex justify-end gap-2 mt-4">
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger"
                                        onClick={resetFilters}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={handleSearch}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                <div className="mb-4 flex items-center justify-end">
                    <button className="mt-4 flex gap-2 rounded-md border bg-blue-600 px-4 py-2 text-white" onClick={() => setModal3(true)}>
                        <IconPlus />
                        <span>코드그룹 추가</span>
                    </button>
                </div>
                <div className="detail-table">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={recordsData}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'id',
                                title: '번호',
                                width: 100,
                                hidden: hideCols.includes('id'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'classifycode',
                                title: '분류코드',
                                width: 100,
                                textAlign: 'center',
                                hidden: hideCols.includes('classifycode'),
                            },
                            {
                                accessor: 'classifycode_name',
                                title: '분류코드명',
                                textAlign: 'center',
                                width: 200,
                                render: (record) => (
                                    <div className="flex justify-center break-words whitespace-normal text-left">
                                        <button
                                            onClick={() => {
                                                setModal2(true);
                                                setModal3(false);
                                            }}
                                            className="text-blue-500 underline"
                                        >
                                            {record.classifycode_name as ReactNode}
                                        </button>
                                    </div>
                                ),
                            },
                            {
                                accessor: 'classifycode_desc',
                                title: '분류코드설명',
                                width: 200,
                                textAlign: 'center',
                                hidden: hideCols.includes('classifycode_desc'),
                                render: (record) => (
                                    <div className="break-words whitespace-normal text-left">
                                        {record.classifycode_desc}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'manage',
                                title: '관리',
                                width: 200,
                                textAlign: 'center',
                                render: (record: RowData) => (
                                    <div className="flex justify-center gap-6">
                                        <button onClick={() => handleRowClick(record as RowData)} type="button" className="btn btn-success">
                                            수정
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-danger"
                                            onClick={() => {
                                                setModalDel(true);
                                            }}
                                        >
                                            삭제
                                        </button>
                                    </div>
                                ),
                            },
                            // {
                            //     accessor: 'edit',
                            //     title: '수정',
                            //     width: 150,
                            //     textAlign: 'center',
                            //     hidden: hideCols.includes('edit'),
                            //     render: (record) => (
                            //         <div className="flex h-8 w-full items-center justify-center rounded-md transition-colors duration-200">
                            //             <button type="button" className="btn btn-success gap-2" onClick={() => handleRowClick(record as RowData)}>
                            //                 수정
                            //             </button>
                            //         </div>
                            //     ),
                            // },
                            // {
                            //     accessor: 'delete',
                            //     title: '삭제',
                            //     width: 150,
                            //     textAlign: 'center',
                            //     hidden: hideCols.includes('delete'),
                            //     render: () => (
                            //         <div className="flex h-8 w-full items-center justify-center rounded-md transition-colors duration-200">
                            //             <button type="button" className="btn btn-danger gap-2" onClick={() => setModalDel(true)}>
                            //                 삭제
                            //             </button>
                            //         </div>
                            //     ),
                            // },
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
                        minHeight={250}
                        withTableBorder={true}
                    />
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
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">공통코드ID</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={isEdit ? formData.classifycode : ''}
                                                            placeholder="공통코드 ID 입력"
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">코드명</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={isEdit ? formData.classifycode_name : ''}
                                                            placeholder="코드명 입력"
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">사이트명</div>
                                                    <div className="col-span-4 border-b border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={isEdit ? formData.classifycode_desc : ''}
                                                            placeholder="코드설명 입력"
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                </div>
                                                <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModal3(false)}>
                                                        등록
                                                    </button>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-10 text-black dark:text-white-dark">
                                            <div>
                                                <button
                                                    type="button"
                                                    onClick={() => setModal2(false)}
                                                    className="absolute top-2 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                >
                                                    <IconX />
                                                </button>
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
                                                                    className="form-input rounded-md"
                                                                    placeholder="검색어 입력"
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />

                                                                <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white rounded-md">
                                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                                    </svg>
                                                                    검색
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="mb-4 flex items-center justify-end">
                                                    <button
                                                        className="mt-4 flex gap-2 rounded-md border bg-blue-600 px-4 py-2 text-white"
                                                        onClick={() => {
                                                            setModal1(true);
                                                            setModal2(false);
                                                        }}
                                                    >
                                                        <IconPlus />
                                                        <span>등록</span>
                                                    </button>
                                                </div>
                                                <div className="detail-table">
                                                    <DataTable
                                                        className="table-hover whitespace-nowrap"
                                                        records={recordsData2}
                                                        noRecordsText="등록된 데이터가 없습니다."
                                                        columns={[
                                                            {
                                                                accessor: 'id',
                                                                title: '순번',
                                                                width: 150,
                                                                textAlign: 'center',
                                                                hidden: hideCols.includes('id'),
                                                            },
                                                            {
                                                                accessor: 'code',
                                                                title: '코드',
                                                                width: 150,
                                                                textAlign: 'center',
                                                                hidden: hideCols.includes('classifycode'),
                                                            },
                                                            {
                                                                accessor: 'codeName',
                                                                title: '코드명',
                                                                width: 150,
                                                                textAlign: 'center',
                                                                hidden: hideCols.includes('codeName'),
                                                            },
                                                            {
                                                                accessor: 'codeDesc',
                                                                title: '코드설명',
                                                                width: 150,
                                                                textAlign: 'center',
                                                                hidden: hideCols.includes('codeDesc'),
                                                            },
                                                            {
                                                                accessor: 'edit',
                                                                title: '수정',
                                                                width: 150,
                                                                hidden: hideCols.includes('edit'),
                                                                textAlign: 'center',
                                                                render: (record) => (
                                                                    <div className="flex h-8 w-12 items-center justify-center rounded-md shadow-md transition-colors duration-200 ">
                                                                        <button type="button" className="btn btn-success gap-2" onClick={() => handleRowClick2(record as RowData2)}>
                                                                            수정
                                                                        </button>
                                                                    </div>
                                                                ),
                                                            },
                                                            {
                                                                accessor: 'delete',
                                                                title: '삭제',
                                                                width: 150,
                                                                hidden: hideCols.includes('delete'),
                                                                textAlign: 'center',
                                                                render: () => (
                                                                    <div className="flex h-8 w-12 items-center justify-center rounded-md shadow-md transition-colors duration-200">
                                                                        <button type="button" className="btn btn-danger gap-2">
                                                                            삭제
                                                                        </button>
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
                                                        minHeight={250}
                                                        withTableBorder={true}
                                                    />
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                            <div>
                                                <div className="grid grid-cols-5 gap-px bg-gray-200">
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">공통코드</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={isEdit ? formData2.code : ''}
                                                            placeholder="공통코드 ID 입력"
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">상세코드</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={isEdit ? formData2.detailCode : ''}
                                                            placeholder="상세코드 ID 입력"
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">코드명</div>
                                                    <div className="col-span-4 border-b border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={isEdit ? formData2.codeName : ''}
                                                            placeholder="코드명 입력"
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">코드설명</div>
                                                    <div className="col-span-4 border-b border-r bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={isEdit ? formData2.codeDesc : ''}
                                                            placeholder="코드설명 입력"
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                </div>
                                                <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary ltr:ml-3 rtl:mr-3"
                                                        onClick={() => {
                                                            setModal1(false);
                                                            setModal2(true);
                                                        }}
                                                    >
                                                        등록
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-dark gap-2"
                                                        onClick={() => {
                                                            setModal1(false);
                                                            setModal2(true);
                                                        }}
                                                    >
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
                </div>
            </>
        </div>
    );
};

export default CodeManagerListTable;
