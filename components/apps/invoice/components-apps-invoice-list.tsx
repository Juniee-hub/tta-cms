'use client';
import IconEdit from '@/components/icon/icon-edit';
import IconPlus from '@/components/icon/icon-plus';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import { sortBy } from 'lodash';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export type Table_Book = {
    id: number;
    title: string;
    priority: string;
    display_period: string;
    status: string;
    registration_date: string;
    last_modified_date: string;
};

const ComponentsAppsInvoiceList = () => {
    const [items, setItems] = useState<Table_Book[]>([
        {
            id: 1,
            title: '표준화포털 테스트용',
            priority: '1',
            display_period: '2024.07.10 ~ 2024.12.31',
            status: '활성화',
            registration_date: '2024.07.10',
            last_modified_date: '2024.07.21',
        },
        {
            id: 2,
            title: '표준화포털 테스트용',
            priority: '2',
            display_period: '2024.07.10 ~ 2024.12.31',
            status: '활성화',
            registration_date: '2024.07.10',
            last_modified_date: '2024.07.21',
        },
        {
            id: 3,
            title: '표준화포털 테스트용',
            priority: '3',
            display_period: '2024.07.10 ~ 2024.12.31',
            status: '활성화',
            registration_date: '2024.07.10',
            last_modified_date: '2024.07.21',
        },
        {
            id: 4,
            title: '표준화포털 테스트용',
            priority: '4',
            display_period: '2024.07.10 ~ 2024.12.31',
            status: '활성화',
            registration_date: '2024.07.10',
            last_modified_date: '2024.07.21',
        },
        {
            id: 5,
            title: '표준화포털 테스트용',
            priority: '5',
            display_period: '2024.07.10 ~ 2024.12.31',
            status: '활성화',
            registration_date: '2024.07.10',
            last_modified_date: '2024.07.21',
        },
        {
            id: 6,
            title: '표준화포털 테스트용',
            priority: '6',
            display_period: '2024.07.10 ~ 2024.12.31',
            status: '활성화',
            registration_date: '2024.07.10',
            last_modified_date: '2024.07.21',
        },
        {
            id: 7,
            title: '표준화포털 테스트용',
            priority: '7',
            display_period: '2024.07.10 ~ 2024.12.31',
            status: '활성화',
            registration_date: '2024.07.10',
            last_modified_date: '2024.07.21',
        },
        {
            id: 8,
            title: '표준화포털 테스트용',
            priority: '8',
            display_period: '2024.07.10 ~ 2024.12.31',
            status: '활성화',
            registration_date: '2024.07.10',
            last_modified_date: '2024.07.21',
        },
        {
            id: 9,
            title: '표준화포털 테스트용',
            priority: '9',
            display_period: '2024.07.10 ~ 2024.12.31',
            status: '활성화',
            registration_date: '2024.07.10',
            last_modified_date: '2024.07.21',
        },
        {
            id: 10,
            title: '표준화포털 테스트용',
            priority: '10',
            display_period: '2024.07.10 ~ 2024.12.31',
            status: '활성화',
            registration_date: '2024.07.10',
            last_modified_date: '2024.07.21',
        },
    ]);

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(items, 'invoice'));
    const [records, setRecords] = useState(initialRecords);
    const [selectedRecords, setSelectedRecords] = useState<any>([]);

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus<Table_Book>>({
        columnAccessor: 'title',
        direction: 'asc',
    });

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecords([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    useEffect(() => {
        setInitialRecords(() => {
            return items.filter((item) => {
                return (
                    item.title.toLowerCase().includes(search.toLowerCase()) ||
                    item.priority.toLowerCase().includes(search.toLowerCase()) ||
                    item.display_period.toLowerCase().includes(search.toLowerCase()) ||
                    item.registration_date.toLowerCase().includes(search.toLowerCase()) ||
                    item.last_modified_date.toLowerCase().includes(search.toLowerCase())
                );
            });
        });
    }, [search]);

    useEffect(() => {
        const data2 = sortBy(initialRecords, sortStatus.columnAccessor);
        setRecords(sortStatus.direction === 'desc' ? data2.reverse() : data2);
        setPage(1);
    }, [sortStatus]);

    const deleteRow = (id: any = null) => {
        if (window.confirm('Are you sure want to delete selected row ?')) {
            if (id) {
                setRecords(items.filter((user) => user.id !== id));
                setInitialRecords(items.filter((user) => user.id !== id));
                setItems(items.filter((user) => user.id !== id));
                setSelectedRecords([]);
                setSearch('');
            } else {
                let selectedRows = selectedRecords || [];
                const ids = selectedRows.map((d: any) => {
                    return d.id;
                });
                const result = items.filter((d) => !ids.includes(d.id as never));
                setRecords(result);
                setInitialRecords(result);
                setItems(result);
                setSelectedRecords([]);
                setSearch('');
                setPage(1);
            }
        }
    };

    return (
        <>
            <div className="panel border-white-light px-0 dark:border-[#1b2e4b]">
                <div className="invoice-table">
                    <div className="mb-4.5 flex flex-col gap-5 px-5 md:flex-row md:items-center">
                        <div className="ml-auto flex items-center gap-2">
                            <Link href="/apps/invoice/add" className="btn btn-primary gap-2">
                                <IconPlus />
                                Add New
                            </Link>
                        </div>
                    </div>

                    <div className="datatables pagination-padding">
                        <DataTable<Table_Book>
                            className="table-hover whitespace-nowrap"
                            records={records}
                            columns={[
                                {
                                    accessor: 'title',
                                    sortable: true,
                                },
                                {
                                    accessor: 'priority',
                                    sortable: true,
                                },
                                {
                                    accessor: 'display_period',
                                    sortable: true,
                                },
                                {
                                    accessor: 'status',
                                    sortable: true,
                                },
                                {
                                    accessor: 'registration_date',
                                    sortable: true,
                                },
                                {
                                    accessor: 'last_modified_date',
                                    sortable: true,
                                },
                                {
                                    accessor: 'action',
                                    title: 'Actions',
                                    sortable: false,
                                    textAlign: 'center',
                                    render: ({ id }) => (
                                        <div className="mx-auto flex w-max items-center gap-4">
                                            <Link href="/apps/invoice/edit" className="flex hover:text-info">
                                                <IconEdit className="h-4.5 w-4.5" />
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
                            recordsPerPageOptions={PAGE_SIZES}
                            onRecordsPerPageChange={setPageSize}
                            sortStatus={sortStatus}
                            onSortStatusChange={setSortStatus}
                            selectedRecords={selectedRecords}
                            onSelectedRecordsChange={setSelectedRecords}
                            paginationText={({ from, to, totalRecords }) => `Showing  ${from} to ${to} of ${totalRecords} entries`}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default ComponentsAppsInvoiceList;
