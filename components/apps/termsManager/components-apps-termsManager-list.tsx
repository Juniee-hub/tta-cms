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
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const rowData = [
    { turn: 2, title: '개인정보 수집 및 이용 동의', modificationDate: '2024.10.10', registrationDate: '2024.07.21' },
    { turn: 1, title: '개인정보 활용 동의', modificationDate: '2024.10.10', registrationDate: '2024.07.21' },
];

type RowData = {
    turn: string;
    title: string;
    modificationDate: string;
    registrationDate: string;
};

const TermsManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [showEditForm, setShowEditForm] = useState(false);
    const [selectedRow, setSelectedRow] = useState<RowData | null>(null);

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

    const [formData, setFormData] = useState({
        turn: '',
        title: '',
        registrationDate: '',
        registrationDate_by: '김표준 (단순표출)',
        modificationDate: '',
        Last_modified_by: "김표준 (단순표출)"
    });

    useEffect(() => {
        if (selectedRow) {
            setFormData({
                turn: selectedRow.turn,
                title: selectedRow.title,
                registrationDate: selectedRow.registrationDate,
                registrationDate_by: '김표준 (단순표출)',
                modificationDate: selectedRow.modificationDate,
                Last_modified_by: "김표준 (단순표출)"
            });
        }
    }, [selectedRow]);

    const cols = [
        { accessor: 'turn', title: '순번' },
        { accessor: 'title', title: '제목' },
        { accessor: 'modificationDate', title: '수정일' },
        { accessor: 'registrationDate', title: '등록일' },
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
                    item.title.toLowerCase().includes(search.toLowerCase()) ||
                    item.modificationDate.toLowerCase().includes(search.toLowerCase()) ||
                    item.registrationDate.toLowerCase().includes(search.toLowerCase())
                );
            });
        });
    }, [search]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    const handleDetailClick = (record: RowData) => {
        setSelectedRow(record);
        setShowEditForm(true);
    };

    const handleListClick = () => {
        setShowEditForm(false);
        setSelectedRow(null);
    };

    const [content, setContent] = useState('');

    const handleChange = (value) => {
        setContent(value);
    };

    const quillModules = {
        toolbar: [
            [{ header: '1' }, { header: '2' }, { font: [] }],
            [{ size: [] }],
            ['bold', 'italic', 'underline', 'strike', 'blockquote'],
            [{ align: [] }],
            [{ list: 'ordered' }, { list: 'bullet' }],
            [{ color: [] }, { background: [] }],
            ['link', 'image'],
            ['clean']
        ],
    };

    const quillFormats = [
        'header', 'font', 'size',
        'bold', 'italic', 'underline', 'strike', 'blockquote',
        'align',
        'list', 'bullet',
        'color', 'background',
        'link', 'image'
    ];

    return (
        <div className="panel mt-6">
            {!showEditForm ? (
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
                        <Link href="" className="btn btn-primary gap-2">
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
                                    accessor: 'title',
                                    title: '제목',
                                    sortable: true,
                                    hidden: hideCols.includes('title'),
                                },
                                {
                                    accessor: 'modificationDate',
                                    title: '수정일',
                                    sortable: true,
                                    hidden: hideCols.includes('modificationDate'),
                                },
                                {
                                    accessor: 'registrationDate',
                                    title: '등록일',
                                    sortable: true,
                                    hidden: hideCols.includes('registrationDate'),
                                },
                                {
                                    accessor: 'edit',
                                    title: '수정',
                                    sortable: true,
                                    hidden: hideCols.includes('edit'),
                                    render: (record) => (
                                        <div className="flex h-8 w-12 items-center justify-center rounded-md bg-green-500 shadow-md transition-colors duration-200 hover:bg-green-600">
                                            <button className="font-semibold text-white" onClick={() => handleDetailClick(record as RowData)}>수정</button>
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
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">행사명</div>
                        <div className="col-span-4 p-2 bg-white">
                            <input
                                type="text"
                                name="sitename"
                                value={formData.turn}
                                className="w-full h-8 ps-2 border rounded p-1r focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">구분</div>
                        <div className="col-span-4 p-2 bg-white">
                            <input
                                type="text"
                                name="category"
                                value={formData.title}
                                className="w-full h-8 ps-2 border rounded p-1r focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">행사기간</div>
                        <div className="col-span-4 p-2 bg-white">
                            <input
                                type="text"
                                name="displayPeriod"
                                value={formData.registrationDate}
                                className="w-full h-8 ps-2 border rounded p-1 focus:outline-none"
                            />
                        </div>

                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">행사기간</div>
                        <div className="col-span-4 p-2 bg-white">
                            <input
                                type="text"
                                name="displayPeriod"
                                value={formData.registrationDate_by}
                                className="w-full h-8 ps-2 border rounded p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">행사기간</div>
                        <div className="col-span-4 p-2 bg-white">
                            <input
                                type="text"
                                name="displayPeriod"
                                value={formData.modificationDate}
                                className="w-full h-8 ps-2 border rounded p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">행사기간</div>
                        <div className="col-span-4 p-2 bg-white">
                            <input
                                type="text"
                                name="displayPeriod"
                                value={formData.Last_modified_by}
                                className="w-full h-8 ps-2 border rounded p-1 focus:outline-none"
                            />
                        </div>
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">행사내용</div>
                        <div className="col-span-4 p-2 bg-white">

                            <ReactQuill
                                value={content}
                                onChange={handleChange}
                                modules={quillModules}
                                formats={quillFormats}
                                placeholder="내용을 입력하세요..."
                                style={{ height: '80%', borderRadius: '8px' }}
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

export default TermsManagerListTable;
