'use client';

import IconPlus from '@/components/icon/icon-plus';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const rowData = [
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
];

const PermissionsManagerListTable = () => {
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
            <div className="mb-4 flex items-center justify-end gap-2">
                <Link href="/apps/popups/add" className="btn btn-primary gap-2">
                    <IconPlus />
                    권한 생성
                </Link>
            </div>
            <div className="datatables">
                <DataTable
                    className="table-hover whitespace-nowrap"
                    records={recordsData}
                    columns={[
                        {
                            accessor: 'permissionName',
                            title: '권한 명',
                            sortable: true,
                        },
                        {
                            accessor: 'registrationDate',
                            title: '등록일',
                            sortable: true,
                        },
                        {
                            accessor: 'modificationDate',
                            title: '수정일',
                            sortable: true,
                        },
                        {
                            accessor: 'delete',
                            title: '삭제',
                            sortable: true,
                            render: () => (
                                <div className="flex h-8 w-12 items-center justify-center rounded-md bg-red-500 shadow-md transition-colors duration-200 hover:bg-red-600">
                                    <Link href="/">
                                        <button className="font-semibold text-white">삭제</button>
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

export default PermissionsManagerListTable;
