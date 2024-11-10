'use client';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Link from 'next/link';
import React from 'react';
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
const rowData2 =
    [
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
    const [selectedTitle, setSelectedTitle] = useState<string>("");
    const [selectedRow, setSelectedRow] = useState<RowData2 | null>(null);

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
                return (
                    item.sitename.toString().includes(search.toLowerCase()) ||
                    item.status.toString().includes(search.toLowerCase())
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


    const handleChange = (e: { target: { name: any; value: any; }; }) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    return (
        <div className="panel mt-6">
            {!showDetailTable && !showDetailContent ? (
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
                                    <button
                                        onClick={() => handleRowClick(record as RowData)}
                                        className="w-full text-left"
                                    >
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
                                sortable: true,
                                textAlign: 'center',
                                render: (record) => (
                                    <div className="flex h-8 w-12 items-center justify-center rounded-md bg-green-500 shadow-md transition-colors duration-200 hover:bg-green-600">
                                        <button onClick={() => handleDetailButtonClick(record)} className="font-semibold text-white">상세</button>
                                    </div>
                                ),
                            }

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
            ) : showDetailContent ? (
                <div>
                    <div className="grid grid-cols-5 gap-px bg-gray-200">
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">사이트명</div>
                        <div className="col-span-4 p-2 bg-white border-t border-r">
                            <input
                                type="text"
                                name="sitename"
                                value={selectedTitle}
                                readOnly
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">표출여부</div>
                        <div className="col-span-4 p-2 bg-white flex items-center border-b border-r">
                            <label className="mr-4 ml-2">
                                <input
                                    type="radio"
                                    name="status"
                                    value="O"
                                    checked={formData.status === 'O'}
                                    onChange={handleChange}
                                />
                                표출함
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="status"
                                    value="X"
                                    checked={formData.status === 'X'}
                                    onChange={handleChange}
                                />{' '}
                                표출안함
                            </label>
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
            ) : !showEditForm ? (
                <div className="datatables">
                    <button onClick={handleBackClick} className="mb-4 text-sm px-4 py-2 bg-blue-500 text-white rounded">
                        {`< - 이전으로`}
                    </button>
                    <h2 className='text-2xl font-bold mb-8'>{selectedTitle}</h2>
                    <div className="w-full mb-4">
                        <div className="flex">
                            <input type="text" className="form-input ltr:rounded-r-none rtl:rounded-l-none" placeholder="검색어 입력" value={search} onChange={(e) => setSearch(e.target.value)} />

                            <button type="button" className="btn btn-outline-primary bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none text-nowrap">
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
                            },
                            {
                                accessor: 'details',
                                title: '상세',
                                render: (record) => (
                                    <button
                                        onClick={() => handleDetailClick(record as RowData2)}
                                        className="flex h-8 w-12 items-center justify-center rounded-md bg-green-500 shadow-md transition-colors duration-200 hover:bg-green-600 font-semibold text-white"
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
            ) : (
                <div>
                    <div className="grid grid-cols-5 gap-px bg-gray-200">
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">행사명</div>
                        <div className="col-span-4 p-2 bg-white">
                            <input
                                type="text"
                                name="sitename"
                                value={formData.sitename}
                                onChange={handleChange}
                                className="w-full h-8 ps-2 border rounded p-1r focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">구분</div>
                        <div className="col-span-4 p-2 bg-white">
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                readOnly
                                className="w-full h-8 ps-2 border-none bg-transparent p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">표출여부</div>
                        <div className="col-span-4 p-2 bg-white flex items-center ">
                            <label className="mr-4 ml-2">
                                <input
                                    type="radio"
                                    name="status"
                                    value="O"
                                    checked={formData.status === 'O'}
                                    onChange={handleChange}
                                />
                                표출함
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="status"
                                    value="X"
                                    checked={formData.status === 'X'}
                                    onChange={handleChange}
                                />{' '}
                                표출안함
                            </label>
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">행사기간</div>
                        <div className="col-span-4 p-2 bg-white">
                            <input
                                type="text"
                                name="displayPeriod"
                                value={formData.displayPeriod}
                                onChange={handleChange}
                                className="w-full h-8 ps-2 border rounded p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">행사내용</div>
                        <div className="col-span-4 p-2 bg-white">
                            <textarea
                                name="content"
                                value={formData.content}
                                onChange={handleChange}
                                className="w-full ps-2 border rounded p-1 h-80 focus:outline-none"
                            />
                        </div>
                    </div>
                    <div className="gap-2 flex justify-end">
                        <button
                            onClick={handleListClick}
                            className="mt-4 px-4 py-2 border text-black rounded"
                        >
                            목록
                        </button>
                        <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded" onClick={handleListClick}>
                            수정
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MajorEventListTable;