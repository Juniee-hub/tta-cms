'use client';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const rowData = [
    { turn: 1, sitename: '표준화위원회', status: 'O' },
    { turn: 2, sitename: '사업참가자', status: 'O' },
    { turn: 3, sitename: 'ICT 표준화 포럼', status: 'O' },
    { turn: 4, sitename: 'ICT 자료시스템', status: 'O' },
    { turn: 5, sitename: '국제표준전문가', status: 'O' },
    { turn: 6, sitename: 'ISO/IEC/JTC1', status: 'O' },
    { turn: 7, sitename: '3GPP', status: 'X' },
    { turn: 8, sitename: '용어사전', status: 'O' },
    { turn: 5, sitename: '국제표준전문가', status: 'O' },
    { turn: 6, sitename: 'ISO/IEC/JTC1', status: 'O' },
    { turn: 7, sitename: '3GPP', status: 'X' },
    { turn: 8, sitename: '용어사전', status: 'O' },
    { turn: 5, sitename: '국제표준전문가', status: 'O' },
    { turn: 6, sitename: 'ISO/IEC/JTC1', status: 'O' },
    { turn: 7, sitename: '3GPP', status: 'X' },
    { turn: 8, sitename: '용어사전', status: 'O' },
];

const MajorEventListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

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
                            accessor: 'turn',
                            title: '순번',
                            sortable: true,
                            // textAlign: 'center',
                        },
                        {
                            accessor: 'sitename',
                            title: '사이트명',
                            sortable: true,
                            // textAlign: 'center',
                        },
                        {
                            accessor: 'status',
                            title: '표출여부',
                            sortable: true,
                            // textAlign: 'center',
                        },
                        {
                            accessor: 'details',
                            title: '상세',
                            sortable: true,
                            // textAlign: 'center',
                            render: () => (
                                <div className="flex h-8 w-12 items-center justify-center rounded-md bg-green-500 shadow-md transition-colors duration-200 hover:bg-green-600">
                                    <Link href="/apps/popups/add">
                                        <button className="font-semibold text-white">상세</button>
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

export default MajorEventListTable;
