'use client';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import Link from 'next/link';
import IconPlus from '@/components/icon/icon-plus';

const rowData = [
    {
        id: 1,
        title: '표준화포털 테스트용',
        priority: '1',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 2,
        title: '표준화포털 테스트용',
        priority: '2',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 3,
        title: '표준화포털 테스트용',
        priority: '3',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 4,
        title: '표준화포털 테스트용',
        priority: '4',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 5,
        title: '표준화포털 테스트용',
        priority: '5',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 6,
        title: '표준화포털 테스트용',
        priority: '6',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 7,
        title: '표준화포털 테스트용',
        priority: '7',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 8,
        title: '표준화포털 테스트용',
        priority: '8',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 9,
        title: '표준화포털 테스트용',
        priority: '9',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 10,
        title: '표준화포털 테스트용',
        priority: '10',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 11,
        title: '표준화포털 테스트용',
        priority: '11',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 12,
        title: '표준화포털 테스트용',
        priority: '12',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 13,
        title: '표준화포털 테스트용',
        priority: '13',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 14,
        title: '표준화포털 테스트용',
        priority: '14',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 15,
        title: '1111',
        priority: '15',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 16,
        title: '1122',
        priority: '16',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 17,
        title: '표준화포털 테스트용',
        priority: '17',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 18,
        title: '표준화포털 테스트용',
        priority: '18',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 19,
        title: '표준화포털 테스트용',
        priority: '19',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 20,
        title: '표준화포털 테스트용',
        priority: '20',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
];

const PopUpsListTable = () => {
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

    const formatDate = (date: any) => {
        if (date) {
            const dt = new Date(date);
            const month = dt.getMonth() + 1 < 10 ? '0' + (dt.getMonth() + 1) : dt.getMonth() + 1;
            const day = dt.getDate() < 10 ? '0' + dt.getDate() : dt.getDate();
            return day + '/' + month + '/' + dt.getFullYear();
        }
        return '';
    };

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const cols = [
        { accessor: 'title', title: '우선순위' },
        { accessor: 'priority', title: '우선순위' },
        { accessor: 'display_period', title: '표출기간' },
        { accessor: 'status', title: '활성화 여부' },
        { accessor: 'registration_date', title: '등록일' },
        { accessor: 'last_modified_date', title: '마지막 수정일' },
        { accessor: 'edit', title: '수정' },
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
                    item.id.toString().includes(search.toLowerCase()) ||
                    item.title.toLowerCase().includes(search.toLowerCase()) ||
                    item.priority.toLowerCase().includes(search.toLowerCase()) ||
                    item.display_period.toLowerCase().includes(search.toLowerCase()) ||
                    item.status.toLowerCase().includes(search.toLowerCase()) ||
                    item.registration_date.toString().toLowerCase().includes(search.toLowerCase()) ||
                    item.last_modified_date.toLowerCase().includes(search.toLowerCase())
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

                            <button type="button" className="btn btn-outline-primary bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                Button
                            </button>
                        </div>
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
                            accessor: 'title',
                            title: '우선순위',
                            sortable: true,
                            hidden: hideCols.includes('title'),
                            // textAlign: 'center',
                        },
                        {
                            accessor: 'priority',
                            title: '우선순위',
                            sortable: true,
                            hidden: hideCols.includes('priority'),
                            // textAlign: 'center',
                        },
                        {
                            accessor: 'display_period',
                            title: '표출기간',
                            sortable: true,
                            hidden: hideCols.includes('display_period'),
                            // textAlign: 'center',
                        },
                        {
                            accessor: 'status',
                            title: '활성화 여부',
                            sortable: true,
                            hidden: hideCols.includes('status'),
                            // textAlign: 'center',
                        },
                        {
                            accessor: 'registration_date',
                            title: '등록일',
                            sortable: true,
                            hidden: hideCols.includes('registration_date'),
                            // textAlign: 'center',
                        },
                        {
                            accessor: 'last_modified_date',
                            title: '마지막 수정일',
                            sortable: true,
                            hidden: hideCols.includes('last_modified_date'),
                            // textAlign: 'center',
                        },
                        {
                            accessor: 'edit',
                            title: '수정',
                            sortable: true,
                            hidden: hideCols.includes('edit'),
                            // textAlign: 'center',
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
                    sortStatus={sortStatus}
                    onSortStatusChange={setSortStatus}
                    recordsPerPageOptions={[10, 20, 30, 50, 100]}
                    minHeight={200}
                />
            </div>
        </div>
    );
};

export default PopUpsListTable;
