'use client';

import { ReactNode, useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import Link from 'next/link';
import IconPlus from '@/components/icon/icon-plus';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';

const rowData = [
    { id: 2, classifycode: 'PRC', classifycode_name: '프로그램코드', classifycode_desc: '프로그램코드' },
    { id: 1, classifycode: 'SYS', classifycode_name: '시스템코드', classifycode_desc: '시스템코드' },
];

const rowData2 = [
    { id: 5, code: 'ATD', codeName: '세부코드명', codeDesc: '코드설명' },
    { id: 4, code: 'ATD', codeName: '세부코드명', codeDesc: '코드설명' },
    { id: 3, code: 'ATD', codeName: '세부코드명', codeDesc: '코드설명' },
    { id: 2, code: 'ATD', codeName: '세부코드명', codeDesc: '코드설명' },
    { id: 1, code: 'ATD', codeName: '세부코드명', codeDesc: '코드설명' },
];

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
    const [showDetailContent, setShowDetailContent] = useState(false);
    const [showTable2, setShowTable2] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);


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

    const handleDetailButtonClick = () => {
        setShowDetailContent(!showDetailContent);
    };

    const handleRowClick = () => {
        setShowTable2(!showTable2);
    };

    const handleAddClick = () => {
        setShowEditForm(!showEditForm);
    };

    return (
        <div className="panel mt-6">
            {!showDetailContent && !showTable2 ? (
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
                    <div className="mb-4 flex items-center justify-end">
                        <button className="mt-4 px-4 py-2 flex gap-2 border rounded-md bg-blue-600 text-white" onClick={handleDetailButtonClick}>
                            <IconPlus />
                            <span>코드그룹 추가</span>
                        </button>
                    </div>
                    <div className="detail-table">
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            records={recordsData}
                            columns={[
                                {
                                    accessor: 'id',
                                    title: '번호',
                                    sortable: true,
                                    hidden: hideCols.includes('id'),
                                },
                                {
                                    accessor: 'classifycode',
                                    title: '분류코드',
                                    sortable: true,
                                    hidden: hideCols.includes('classifycode'),
                                },
                                {
                                    accessor: 'classifycode_name',
                                    title: '분류코드명',
                                    sortable: true,
                                    render: (record) => (
                                        <button onClick={handleRowClick}>
                                            {record.classifycode_name as ReactNode}
                                        </button>
                                    ),
                                },
                                {
                                    accessor: 'classifycode_desc',
                                    title: '분류코드설명',
                                    sortable: true,
                                    hidden: hideCols.includes('classifycode_desc'),
                                },
                                {
                                    accessor: 'delete',
                                    title: '수정',
                                    sortable: true,
                                    hidden: hideCols.includes('edit'),
                                    render: () => (
                                        <div className="flex h-8 w-12 items-center justify-center rounded-md bg-red-500 shadow-md transition-colors duration-200 hover:bg-red-600">
                                            <Link href="/#">
                                                <button className="font-semibold text-white">수정</button>
                                            </Link>
                                        </div>
                                    ),
                                },
                                {
                                    accessor: 'edit',
                                    title: '수정',
                                    sortable: true,
                                    hidden: hideCols.includes('edit'),
                                    render: () => (
                                        <div className="flex h-8 w-12 items-center justify-center rounded-md bg-green-500 shadow-md transition-colors duration-200 hover:bg-green-600">
                                            <Link href="/#">
                                                <button className="font-semibold text-white">지우다</button>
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
            ) : showTable2 ? (
                <>
                    {!showEditForm && (
                        <div>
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
                            <div className="mb-4 flex items-center justify-end">
                                <button className="mt-4 px-4 py-2 flex gap-2 border rounded-md bg-blue-600 text-white" onClick={handleAddClick}>
                                    <IconPlus />
                                    <span>등록</span>
                                </button>
                            </div>
                            <div className="detail-table">
                                <DataTable
                                    className="table-hover whitespace-nowrap"
                                    records={recordsData2}
                                    columns={[
                                        {
                                            accessor: 'id',
                                            title: '번호',
                                            sortable: true,
                                            hidden: hideCols.includes('id'),
                                        },
                                        {
                                            accessor: 'code',
                                            title: '분류코드',
                                            sortable: true,
                                            hidden: hideCols.includes('classifycode'),
                                        },
                                        {
                                            accessor: 'codeName',
                                            title: '분류코드명',
                                            sortable: true,
                                            hidden: hideCols.includes('codeName'),
                                        },
                                        {
                                            accessor: 'codeDesc',
                                            title: '분류코드설명',
                                            sortable: true,
                                            hidden: hideCols.includes('codeDesc'),
                                        },
                                        {
                                            accessor: 'delete',
                                            title: '수정',
                                            sortable: true,
                                            hidden: hideCols.includes('edit'),
                                            render: () => (
                                                <div className="flex h-8 w-12 items-center justify-center rounded-md bg-red-500 shadow-md transition-colors duration-200 hover:bg-red-600">
                                                    <Link href="/#">
                                                        <button className="font-semibold text-white">수정</button>
                                                    </Link>
                                                </div>
                                            ),
                                        },
                                        {
                                            accessor: 'edit',
                                            title: '수정',
                                            sortable: true,
                                            hidden: hideCols.includes('edit'),
                                            render: () => (
                                                <div className="flex h-8 w-12 items-center justify-center rounded-md bg-green-500 shadow-md transition-colors duration-200 hover:bg-green-600">
                                                    <Link href="/#">
                                                        <button className="font-semibold text-white">지우다</button>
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
                        </div>)}
                    {showEditForm && (
                        <div>
                            <div className="grid grid-cols-5 gap-px bg-gray-200">
                                <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">공통코드</div>
                                <div className="col-span-4 p-2 bg-white border-t border-r">
                                    <input
                                        type="text"
                                        name="sitename"
                                        value={""}
                                        placeholder='공통코드 ID 입력'
                                        className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                                    />
                                </div>
                                <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">상세코드</div>
                                <div className="col-span-4 p-2 bg-white border-t border-r">
                                    <input
                                        type="text"
                                        name="sitename"
                                        value={""}
                                        placeholder='상세코드 ID 입력'
                                        className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                                    />
                                </div>
                                <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">코드명</div>
                                <div className="col-span-4 p-2 bg-white border-t border-r border-b">
                                    <input
                                        type="text"
                                        name="sitename"
                                        value={""}
                                        placeholder='코드명 입력'
                                        className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                                    />
                                </div>
                                <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">코드설명</div>
                                <div className="col-span-4 p-2 bg-white border-r border-b">
                                    <input
                                        type="text"
                                        name="sitename"
                                        value={""}
                                        placeholder='코드설명 입력'
                                        className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                                    />
                                </div>

                            </div>
                            <div className="gap-2 flex justify-end">
                                <button
                                    onClick={handleAddClick}
                                    className="mt-4 px-4 py-2 border text-black rounded"
                                >
                                    목록
                                </button>
                                <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded" onClick={handleAddClick}>
                                    수정
                                </button>
                            </div>
                        </div>
                    )}
                </>

            ) : (
                <div>
                    <div className="grid grid-cols-5 gap-px bg-gray-200">
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">공통코드ID</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r">
                            <input
                                type="text"
                                name="sitename"
                                value={""}
                                placeholder='공통코드 ID 입력'
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">코드명</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r">
                            <input
                                type="text"
                                name="sitename"
                                value={""}
                                placeholder='코드명 입력'
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">사이트명</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r border-b">
                            <input
                                type="text"
                                name="sitename"
                                value={""}
                                placeholder='코드설명 입력'
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>

                    </div>
                    <div className="gap-2 flex justify-end">
                        <button
                            onClick={handleDetailButtonClick}
                            className="mt-4 px-4 py-2 border text-black rounded"
                        >
                            목록
                        </button>
                        <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded" onClick={handleDetailButtonClick}>
                            수정
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CodeManagerListTable;
