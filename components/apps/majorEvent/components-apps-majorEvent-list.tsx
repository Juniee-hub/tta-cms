'use client';
import IconArrowBackward from '@/components/icon/icon-arrow-backward';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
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
const rowData2 = [
    { turn: 1, sitename: '사이트 1', displayPeriod: '2024.10.10 - 2024.10.11', status: 'O' },
    { turn: 2, sitename: '사이트 2', displayPeriod: '2024.10.11', status: 'O' },
    { turn: 3, sitename: '사이트 3', displayPeriod: '2024.10.12', status: 'O' },
    { turn: 4, sitename: '사이트 4', displayPeriod: '2024.10.12 - 2024.10.13', status: 'O' },
    { turn: 5, sitename: '사이트 5', displayPeriod: '2024.10.13', status: 'O' },
    { turn: 6, sitename: '사이트 6', displayPeriod: '2024.10.13 - 2024.10.14', status: 'X' },
    { turn: 7, sitename: '사이트 7', displayPeriod: '2024.10.14', status: 'O' },
    { turn: 8, sitename: '사이트 8', displayPeriod: '2024.10.15', status: 'O' },
    { turn: 9, sitename: '사이트 9', displayPeriod: '2024.10.16', status: 'O' },
    { turn: 10, sitename: '사이트 10', displayPeriod: '2024.10.16', status: 'O' },
];

type RowData = {
    turn: number;
    sitename: string;
    status: string;
};

type RowData2 = {
    turn: number;
    sitename: string;
    displayPeriod: string;
    status: string;
};

const MajorEventListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [initialRecords2, setInitialRecords2] = useState(sortBy(rowData2, 'id'));
    const [recordsData2, setRecordsData2] = useState(initialRecords2);
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [showDetailTable, setShowDetailTable] = useState(false);
    const [showDetailContent, setShowDetailContent] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [selectedTitle, setSelectedTitle] = useState<string>('');
    const [selectedRow, setSelectedRow] = useState<RowData2 | null>(null);
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [formData, setFormData] = useState({
        sitename: '',
        category: '표준화위원회',
        status: 'O',
        displayPeriod: '',
        content: '',
    });

    useEffect(() => {
        if (selectedRow) {
            setFormData({
                sitename: selectedRow.sitename,
                category: '표준화위원회',
                status: selectedRow.status,
                displayPeriod: selectedRow.displayPeriod,
                content: '행사내용 단순 표출',
            });
        }
    }, [selectedRow]);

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
        setInitialRecords2(() => {
            return rowData2.filter((item) => {
                return item.sitename.toString().includes(search.toLowerCase()) || item.status.toString().includes(search.toLowerCase());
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

    const handleRowClick = (record: RowData) => {
        setSelectedTitle(record.sitename);
        setShowDetailTable(true);
    };

    const handleDetailClick = (record: RowData2) => {
        setSelectedRow(record);
        setShowEditForm(true);
    };

    const handleBackClick = () => {
        setShowDetailTable(false);
        setShowEditForm(false);
        setSelectedRow(null);
    };

    const handleListClick = () => {
        setShowEditForm(false);
        setSelectedRow(null);
    };

    const handleDetailButtonClick = (record) => {
        setSelectedTitle(record.sitename);
        setShowDetailContent(!showDetailContent);
    };

    const handleChange = (e: { target: { name: any; value: any } }) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    return (
        <div className="panel mt-6">
            <div className="detail-table">
                <DataTable
                    className="table-hover whitespace-nowrap"
                    records={recordsData}
                    columns={[
                        {
                            accessor: 'turn',
                            title: '순번',
                            sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'sitename',
                            title: '사이트명',
                            sortable: true,
                            render: (record) => (
                                <button onClick={() => setModal2(true)} className="w-full text-left text-blue-500 underline">
                                    {(record as RowData).sitename}
                                </button>
                            ),
                        },
                        {
                            accessor: 'status',
                            title: '표출여부',
                            sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'details',
                            title: '상세',
                            render: (record: Record<string, unknown>) => (
                                <button
                                    onClick={() => {
                                        const row = record as RowData;
                                        setFormData({
                                            sitename: row.sitename as string,
                                            category: '표준화위원회',
                                            status: row.status as string,
                                            displayPeriod: '',
                                            content: '',
                                        });
                                        setModal3(true);
                                    }}
                                    type="button"
                                    className="btn btn-success"
                                >
                                    상세
                                </button>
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
                                                <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">사이트명</div>
                                                <div className="col-span-4 border-r border-t bg-white p-2">
                                                    <input
                                                        type="text"
                                                        name="sitename"
                                                        value={formData.sitename}
                                                        readOnly
                                                        className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                    />
                                                </div>
                                                <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">표출여부</div>
                                                <div className="col-span-4 flex items-center border-b border-r bg-white p-2">
                                                    <label className="ml-2 mr-4">
                                                        <input type="radio" name="status" value="O" checked={formData.status === 'O'} onChange={handleChange} />
                                                        표출함
                                                    </label>
                                                    <label>
                                                        <input type="radio" name="status" value="X" checked={formData.status === 'X'} onChange={handleChange} /> 표출안함
                                                    </label>
                                                </div>
                                            </div>
                                            <div className={`mt-8 flex items-center justify-end`}>
                                                <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                    목록
                                                </button>
                                                <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModal3(false)}>
                                                    수정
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                        <div className="datatables">
                                            <button onClick={() => setModal2(false)} type="button" className="btn btn-primary">
                                                <IconArrowBackward /> 이전으로
                                            </button>
                                            <h2 className="mb-8 text-2xl font-bold">{selectedTitle}</h2>
                                            <div className="mb-4 w-full">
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
                                            <DataTable
                                                className="table-hover whitespace-nowrap"
                                                records={recordsData2}
                                                columns={[
                                                    {
                                                        accessor: 'turn',
                                                        title: '순번',
                                                        sortable: true,
                                                        textAlign: 'center',
                                                    },
                                                    {
                                                        accessor: 'sitename',
                                                        title: '사이트명',
                                                        sortable: true,
                                                        textAlign: 'center',
                                                    },
                                                    {
                                                        accessor: 'displayPeriod',
                                                        title: '표출기간',
                                                        sortable: true,
                                                        textAlign: 'center',
                                                    },
                                                    {
                                                        accessor: 'status',
                                                        title: '표출여부',
                                                        sortable: true,
                                                        textAlign: 'center',
                                                        render: (record) => <span className="font-bold">{record.status as React.ReactNode}</span>,
                                                    },
                                                    {
                                                        accessor: 'details',
                                                        title: '상세',
                                                        render: (record: Record<string, unknown>) => (
                                                            <button
                                                                onClick={() => {
                                                                    const row = record as RowData2;
                                                                    setFormData({
                                                                        sitename: row.sitename as string,
                                                                        category: '표준화위원회',
                                                                        status: row.status as string,
                                                                        displayPeriod: (row.displayPeriod as string) || '',
                                                                        content: '',
                                                                    });
                                                                    setModal1(true);
                                                                    setModal2(false);
                                                                }}
                                                                type="button"
                                                                className="btn btn-success"
                                                            >
                                                                상세
                                                            </button>
                                                        ),
                                                    },
                                                ]}
                                                highlightOnHover
                                                totalRecords={rowData2.length}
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
                                                <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">행사명</div>
                                                <div className="col-span-4 bg-white p-2">
                                                    <input
                                                        type="text"
                                                        name="sitename"
                                                        value={formData.sitename}
                                                        onChange={handleChange}
                                                        className="p-1r h-8 w-full rounded border ps-2 focus:outline-none"
                                                    />
                                                </div>
                                                <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">구분</div>
                                                <div className="col-span-4 bg-white p-2">
                                                    <input
                                                        type="text"
                                                        name="category"
                                                        value={formData.category}
                                                        readOnly
                                                        className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                    />
                                                </div>
                                                <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">표출여부</div>
                                                <div className="col-span-4 flex items-center bg-white p-2 ">
                                                    <label className="ml-2 mr-4">
                                                        <input type="radio" name="status" value="O" checked={formData.status === 'O'} onChange={handleChange} />
                                                        표출함
                                                    </label>
                                                    <label>
                                                        <input type="radio" name="status" value="X" checked={formData.status === 'X'} onChange={handleChange} /> 표출안함
                                                    </label>
                                                </div>
                                                <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">행사기간</div>
                                                <div className="col-span-4 bg-white p-2">
                                                    <input
                                                        type="text"
                                                        name="displayPeriod"
                                                        value={formData.displayPeriod}
                                                        onChange={handleChange}
                                                        className="h-8 w-full rounded border p-1 ps-2 focus:outline-none"
                                                    />
                                                </div>
                                                <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">행사내용</div>
                                                <div className="col-span-4 bg-white p-2">
                                                    <textarea name="content" value={formData.content} onChange={handleChange} className="h-80 w-full rounded border p-1 ps-2 focus:outline-none" />
                                                </div>
                                            </div>
                                            <div className={`mt-8 flex items-center justify-end`}>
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
                                                <button
                                                    type="button"
                                                    className="btn btn-primary ltr:ml-3 rtl:mr-3"
                                                    onClick={() => {
                                                        setModal1(false);
                                                        setModal2(true);
                                                    }}
                                                >
                                                    수정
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
        </div>
    );
};

export default MajorEventListTable;
