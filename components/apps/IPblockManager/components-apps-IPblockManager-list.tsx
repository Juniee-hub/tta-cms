'use client';

import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import Link from 'next/link';
import IconPlus from '@/components/icon/icon-plus';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';

const rowData = [
    { turn: 1, name: '관리용 이름 01', ip: '73.227.130.85', status: '차단' },
    { turn: 2, name: '관리용 이름 01', ip: '73.227.130.85', status: '차단' },
    { turn: 3, name: '관리용 이름 01', ip: '73.227.130.85', status: '차단' },
    { turn: 4, name: '관리용 이름 01', ip: '73.227.130.85', status: '차단' },
    { turn: 5, name: '관리용 이름 01', ip: '73.227.130.85', status: '차단' },
    { turn: 6, name: '관리용 이름 01', ip: '73.227.130.85', status: '차단' },
    { turn: 7, name: '관리용 이름 01', ip: '73.227.130.85', status: '차단' },
    { turn: 8, name: '관리용 이름 01', ip: '73.227.130.85', status: '차단' },
    { turn: 9, name: '관리용 이름 01', ip: '73.227.130.85', status: '차단' },
    { turn: 10, name: '관리용 이름 01', ip: '73.227.130.85', status: '차단' },
];

const IPblockManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);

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
        { accessor: 'name', title: '관리용 이름' },
        { accessor: 'ip', title: 'IP주소' },
        { accessor: 'status', title: '허용/차단 여부' },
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
                    item.turn.toString().includes(search.toLowerCase()) ||
                    item.name.toLowerCase().includes(search.toLowerCase()) ||
                    item.ip.toLowerCase().includes(search.toLowerCase()) ||
                    item.status.toLowerCase().includes(search.toLowerCase())
                );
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
            <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                    {/* Dropdown */}
                    <div className="dropdown">
                        <Dropdown
                            placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                            btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-[150px] h-10 px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                            button={
                                <div className="flex w-full items-center justify-center gap-10">
                                    <span className="ltr:mr-2 rtl:ml-2">타이틀</span>
                                    <IconCaretDown className="h-5 w-5" />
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

                    <div className="flex w-full">
                        <input
                            type="text"
                            className="form-input h-10 flex-grow rounded-l-md rounded-r-none border border-gray-300 px-4 py-2 focus:outline-none focus:ring-0"
                            placeholder="검색어 입력"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <button className="h-10 w-40 rounded-r-md bg-blue-900 px-6 font-semibold text-white hover:bg-blue-700">검색</button>
                    </div>
                </div>
            </div>
            <div className="mb-4 flex items-center justify-end gap-2">
                <Link href="/apps/popups/add" className="btn btn-primary gap-2">
                    <IconPlus />
                    등록
                </Link>
            </div>
            <div className="datatables">
                <DataTable
                    className="table-hover whitespace-nowrap"
                    records={recordsData}
                    columns={[
                        {
                            accessor: 'turn',
                            title: '순번',
                            sortable: true,
                            hidden: hideCols.includes('turn'),
                        },
                        {
                            accessor: 'name',
                            title: '관리용 이름',
                            sortable: true,
                            hidden: hideCols.includes('name'),
                        },
                        {
                            accessor: 'ip',
                            title: 'IP주소',
                            sortable: true,
                            hidden: hideCols.includes('modificipationDate'),
                        },
                        {
                            accessor: 'status',
                            title: '허용/차단 여부',
                            sortable: true,
                            hidden: hideCols.includes('status'),
                        },
                        {
                            accessor: 'edit',
                            title: '수정',
                            sortable: true,
                            hidden: hideCols.includes('edit'),
                            render: () => (
                                <div className="flex h-8 w-12 items-center justify-center rounded-md bg-green-500 shadow-md transition-colors duration-200 hover:bg-green-600">
                                    <Link href="/apps/popups/add">
                                        <button className="font-semibold text-white">수정</button>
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
        </div>
    );
};

export default IPblockManagerListTable;
