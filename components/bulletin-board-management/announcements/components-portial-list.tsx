'use client';

import Dropdown from '@/components/dropdown';
import IconArrowBackward from '@/components/icon/icon-arrow-backward';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Link from 'next/link';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';

const rowData = [
    { turn: '55', title: '해외 ICT 표준화 동향정보(2024년 8월)', dateIssue: '2024.08', attachment: 'pdf', downloadNumber: '131', activate: 'O', description: '기존 공지사항 내용', author: '김철수' },
    { turn: '56', title: '해외 ICT 표준화 동향정보(2024년 8월)', dateIssue: '2024.08', attachment: 'pdf', downloadNumber: '131', activate: 'O', description: '기존 공지사항 내용', author: '김철수' },
    { turn: '57', title: '해외 ICT 표준화 동향정보(2024년 8월)', dateIssue: '2024.08', attachment: 'pdf', downloadNumber: '131', activate: 'O', description: '기존 공지사항 내용', author: '김철수' },
    { turn: '58', title: '해외 ICT 표준화 동향정보(2024년 8월)', dateIssue: '2024.08', attachment: 'pdf', downloadNumber: '131', activate: 'O', description: '기존 공지사항 내용', author: '김철수' },
    { turn: '59', title: '해외 ICT 표준화 동향정보(2024년 8월)', dateIssue: '2024.08', attachment: 'pdf', downloadNumber: '131', activate: 'O', description: '기존 공지사항 내용', author: '김철수' },
    { turn: '60', title: '해외 ICT 표준화 동향정보(2024년 8월)', dateIssue: '2024.08', attachment: 'pdf', downloadNumber: '131', activate: 'O', description: '기존 공지사항 내용', author: '김철수' },
    { turn: '61', title: '해외 ICT 표준화 동향정보(2024년 8월)', dateIssue: '2024.08', attachment: 'pdf', downloadNumber: '131', activate: 'O', description: '기존 공지사항 내용', author: '김철수' },
    { turn: '62', title: '해외 ICT 표준화 동향정보(2024년 8월)', dateIssue: '2024.08', attachment: 'pdf', downloadNumber: '131', activate: 'O', description: '기존 공지사항 내용', author: '김철수' },
    { turn: '63', title: '해외 ICT 표준화 동향정보(2024년 8월)', dateIssue: '2024.08', attachment: 'pdf', downloadNumber: '131', activate: 'X ', description: '기존 공지사항 내용', author: '김철수' },
    { turn: '64', title: '해외 ICT 표준화 동향정보(2024년 8월)', dateIssue: '2024.08', attachment: 'pdf', downloadNumber: '131', activate: 'O', description: '기존 공지사항 내용', author: '김철수' },
    { turn: '65', title: '해외 ICT 표준화 동향정보(2024년 8월)', dateIssue: '2024.08', attachment: 'pdf', downloadNumber: '131', activate: 'O', description: '기존 공지사항 내용', author: '김철수' },
    { turn: '66', title: '해외 ICT 표준화 동향정보(2024년 8월)', dateIssue: '2024.08', attachment: 'pdf', downloadNumber: '131', activate: 'O', description: '기존 공지사항 내용', author: '김철수' },
    { turn: '67', title: '해외 ICT 표준화 동향정보(2024년 8월)', dateIssue: '2024.08', attachment: 'pdf', downloadNumber: '131', activate: 'O', description: '기존 공지사항 내용', author: '김철수' },
];

const ComponentsPortalList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultParams = {
        turn: '',
        title: '',
        user: '',
    };

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [addContactModal, setAddContactModal] = useState<any>(false);
    const [date1, setDate1] = useState<any>('2024-11-10');
    const [dateModify, setdateModify] = useState<any>('2024-11-14');
    const [file, setFile] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [isEdit, setIsEdit] = useState<any>(false);

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: y) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const openAddPublication = () => {
        setParams(JSON.parse(JSON.stringify(defaultParams)));
        setAddContactModal(!addContactModal);
        setIsEdit(false);
    };

    const changeValue = (e: any) => {
        const { value, id } = e.target;
        setParams((prevParams) => ({ ...prevParams, [id]: value }));
    };

    const handleTitleClick = (id: string) => {
        const filteredData = rowData.find((row) => row.turn === id);
        if (filteredData) {
            setParams(filteredData);
        }
        setAddContactModal(true);
        setIsEdit(true);
    };

    const handleFileChange = (e) => {
        const uploadedFile = e.target.files[0];
        if (uploadedFile) {
            setFile(uploadedFile);
        }
    };

    const handleRemoveFile = () => {
        setFile(null);
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const cols = [
        { accessor: 'turn', title: '순번' },
        { accessor: 'title', title: '제목' },
        { accessor: 'dateIssue', title: '등록일' },
        { accessor: 'attachment', title: '첨부파일' },
        { accessor: 'downloadNumber', title: '파일 다운로드 수' },
        { accessor: 'activate', title: '표출여부' },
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
                return item.title.toLowerCase().includes(search.toLowerCase()) || item.dateIssue.toLowerCase().includes(search.toLowerCase());
            });
        });
    }, [search]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    return (
        <div className="mt-6">
            <Link href="/apps/bulletin-board-management/announcements/" className="mb-3 inline-flex items-center gap-2 rounded border border-dark/40 px-2 py-1 hover:border-dark/70">
                <IconArrowBackward />
                이전으로
            </Link>
            <h4 className="mb-5 text-xl font-semibold dark:text-white-light">표준화포털</h4>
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

                            <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                검색
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mb-4 text-right">
                <button type="button" className="btn btn-primary inline-block" onClick={openAddPublication}>
                    등록
                </button>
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
                            textAlign: 'center',
                        },
                        {
                            accessor: 'title',
                            title: '제목',
                            sortable: true,
                            hidden: hideCols.includes('title'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'dateIssue',
                            title: '등록일',
                            sortable: true,
                            hidden: hideCols.includes('dateIssue'),
                        },
                        {
                            accessor: 'attachment',
                            title: '첨부파일',
                            sortable: true,
                            render: () => <IconPdf className="!mx-auto" />,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'downloadNumber',
                            title: '파일 다운로드 수',
                            sortable: true,
                            hidden: hideCols.includes('downloadNumber'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'activate',
                            title: '표출여부',
                            sortable: true,
                            hidden: hideCols.includes('activate'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'action',
                            title: '상세',
                            sortable: true,
                            hidden: hideCols.includes('action'),
                            textAlign: 'center',
                            render: ({ turn, title }) => <button className="btn btn-success mx-auto" onClick={() => handleTitleClick(`${turn}`)}>{`수정`}</button>,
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

            <Transition appear show={addContactModal} as={Fragment}>
                <Dialog as="div" open={addContactModal} onClose={openAddPublication} className="relative z-50">
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0 bg-[black]/60" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center px-4 py-8">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={openAddPublication}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                        {params.turn ? '공지사항 수정' : '표준화포털 공지사항 관리 등록'}
                                    </div>
                                    <div className="p-5">
                                        <form>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="dateExport">
                                                    등록일
                                                </label>
                                                <Flatpickr
                                                    value={date1}
                                                    options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                    className="form-input"
                                                    onChange={(date) => setDate1(date)}
                                                    disabled={isEdit}
                                                />
                                                <input type="text" id="dateExport" value={date1} readOnly className="hidden" />
                                            </div>
                                            {params.turn && (
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0" htmlFor="dateExport">
                                                        수정일
                                                    </label>
                                                    <Flatpickr
                                                        value={dateModify}
                                                        options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                        className="form-input"
                                                        onChange={(date) => setdateModify(date)}
                                                        disabled={isEdit}
                                                    />
                                                    <input type="text" id="dateExport" value={dateModify} readOnly className="hidden" />
                                                </div>
                                            )}
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="title" className="w-24 shrink-0">
                                                    제목
                                                </label>
                                                <input id="title" type="text" placeholder="제목을 입력해주세요" className="form-input" value={params.title} onChange={(e) => changeValue(e)} />
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="author" className="w-24 shrink-0">
                                                    작성자
                                                </label>
                                                <input id="author" type="text" placeholder="작성자를 입력해 주세요" className="form-input" value={params.author} onChange={(e) => changeValue(e)} />
                                            </div>
                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="activate" className="w-24 shrink-0">
                                                    표출여부
                                                </label>
                                                <div className="flex gap-4">
                                                    <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                        <input
                                                            type="radio"
                                                            className="form-radio"
                                                            name="type"
                                                            value="O"
                                                            checked={params.activate === 'O'}
                                                            onChange={(e) => setParams({ ...params, activate: e.target.value })}
                                                        />
                                                        <span className="ltr:pl-2 rtl:pr-2">표출함</span>
                                                    </label>
                                                    <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                        <input
                                                            type="radio"
                                                            className="form-radio"
                                                            name="type"
                                                            value="X"
                                                            checked={params.activate === 'X'}
                                                            onChange={(e) => setParams({ ...params, activate: e.target.value })}
                                                        />
                                                        <span className="ltr:pl-2 rtl:pr-2">표출안함</span>
                                                    </label>
                                                </div>
                                            </div>
                                            <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="desc">
                                                    내용
                                                </label>
                                                <textarea
                                                    id="description"
                                                    rows={3}
                                                    className="form-textarea min-h-[130px] resize-none"
                                                    placeholder="요약(키워드)를 입력해주세요"
                                                    value={params.description}
                                                    readOnly
                                                    onChange={(e) => changeValue(e)}
                                                ></textarea>
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="attachment" className="w-24 shrink-0">
                                                    첨부파일
                                                </label>
                                                <div className="flex grow">
                                                    <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                                                        파일선택
                                                    </button>
                                                    <input ref={fileInputRef} id="fileInput" type="file" accept=".pdf, .docx" onChange={handleFileChange} className="hidden" />
                                                    <input
                                                        type="text"
                                                        id="attachment"
                                                        placeholder="No file selected"
                                                        value={file ? file.name : ''}
                                                        readOnly
                                                        className={`form-input rounded-l-none ${file && 'rounded-none'}`}
                                                    />
                                                    {file && (
                                                        <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                            파일삭제
                                                        </button>
                                                    )}
                                                </div>
                                            </div>

                                            <div className={`mt-8 flex items-center justify-end`}>
                                                <button type="button" className="btn btn-outline-dark" onClick={openAddPublication}>
                                                    목록
                                                </button>
                                                {params.turn && (
                                                    <button type="button" className="btn btn-outline-danger ltr:ml-3 rtl:mr-3" onClick={openAddPublication}>
                                                        삭제
                                                    </button>
                                                )}
                                                <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={openAddPublication}>
                                                    {params.turn ? '수정' : '등록'}
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
};

export default ComponentsPortalList;
