'use client';

import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

interface TableRecord {
    number: string;
    processingStatus: string;
    field: string;
    title: string;
    author: string;
    registrationDate: string;
    question?: {
        projectName: string;
        registrationDate: string;
        author: string;
        phone: string;
        email: string;
        content: string;
        attachmentName: string;
    };
    answer?: {
        registrationDate: string;
        content: string;
        attachmentName: string;
    };
}

interface RegisterFormData {
    version: string;
    author: string;
    date: string;
    email: string;
    phone: string;
    title: string;
    content: string;
    attachment: string;
    confirmNumber: string;
}

const rowData = [
    {
        number: '번호',
        title: '제목',
        author: '작성자',
        registrationDate: '등록일',
        postingStatus: '게시여부',
    },
    {
        number: '번호',
        title: '제목',
        author: '작성자',
        registrationDate: '등록일',
        postingStatus: '게시여부',
    },
    {
        number: '번호',
        title: '제목',
        author: '작성자',
        registrationDate: '등록일',
        postingStatus: '게시여부',
    },
    {
        number: '번호',
        title: '제목',
        author: '작성자',
        registrationDate: '등록일',
        postingStatus: '게시여부',
    },
    {
        number: '번호',
        title: '제목',
        author: '작성자',
        registrationDate: '등록일',
        postingStatus: '게시여부',
    },
    {
        number: '번호',
        title: '제목',
        author: '작성자',
        registrationDate: '등록일',
        postingStatus: '게시여부',
    },
    {
        number: '번호',
        title: '제목',
        author: '작성자',
        registrationDate: '등록일',
        postingStatus: '게시여부',
    },
    {
        number: '번호',
        title: '제목',
        author: '작성자',
        registrationDate: '등록일',
        postingStatus: '게시여부',
    },
    {
        number: '번호',
        title: '제목',
        author: '작성자',
        registrationDate: '등록일',
        postingStatus: '게시여부',
    },
];

const AnnouncementListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'no'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'no',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal, setModal] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState<TableRecord | null>(null);
    const [isReadOnly, setIsReadOnly] = useState(true);
    const [isAnswerEditing, setIsAnswerEditing] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        question: '',
        post: '',
        ttached_file: '',
    });
    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const handleRowClick = (rowData) => {
        setSelectedCompany(rowData);
        setIsReadOnly(true);
        setModal(true);
    };

    const handleRegisterClick = () => {
        setFormData({
            title: '',
            question: '',
            post: '',
            ttached_file: '',
        });
        setIsAnswerEditing(true);
    };

    const handleEditClick = () => {
        setFormData({
            title: `${selectedCompany?.title}`,
            question: `${selectedCompany?.question}`,
            post: '드랍다운',
            ttached_file: '첨부파일 업로드',
        });
        setIsAnswerEditing(true);
    };

    const cols = [
        { accessor: 'number', title: '번호' },
        { accessor: 'name', title: '성명' },
        { accessor: 'id', title: '아이디' },
        { accessor: 'department_name', title: '부서명' },
        { accessor: 'contact', title: '연락처' },
        { accessor: 'selected', title: '선택' },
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
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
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
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={recordsData}
                        columns={[
                            {
                                accessor: 'number',
                                title: '번호',
                                sortable: true,
                            },
                            {
                                accessor: 'title',
                                title: '제목',
                                sortable: true,
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                        {row.title as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'author',
                                title: '작성자',
                                sortable: true,
                            },
                            {
                                accessor: 'registrationDate',
                                title: '등록일',
                                sortable: true,
                            },
                            {
                                accessor: 'postingStatus',
                                title: '게시여부',
                                sortable: true,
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
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleRegisterClick}>
                            등록
                        </button>
                    </div>
                </div>

                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={() => setModal(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-8 text-black dark:text-white-dark md:px-10 lg:px-20">
                                        <button
                                            type="button"
                                            onClick={() => setModal(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <h1 className="mt-6 text-center text-2xl font-bold">세부 사항</h1>
                                            <form className="py-10">
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="number" className="w-24 shrink-0 sm:w-28">
                                                        제목
                                                    </label>
                                                    <input id="number" type="text" className="form-input w-full" value={selectedCompany?.title} readOnly={isReadOnly} />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-28">
                                                        첨부파일
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" value="등록일 표출" readOnly={true} />
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-20">
                                                        이미지등록
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" value="작성자 표출" readOnly={true} />
                                                </div>

                                                <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-28">
                                                        공지사항 상세
                                                    </label>
                                                    <textarea id="codeDesc" className="form-textarea" rows={10} placeholder="공지사항 상세내용 표출" />
                                                </div>

                                                <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-28">
                                                        첨부파일
                                                    </label>
                                                    <div className="flex w-full flex-col gap-4">
                                                        <input type="text" className="form-input w-full" value={'첨부파일 표출'} readOnly={isReadOnly} />
                                                        <input type="text" className="form-input w-full" value={'첨부파일 표출'} readOnly={isReadOnly} />
                                                        <input type="text" className="form-input w-full" value={'첨부파일 표출'} readOnly={isReadOnly} />
                                                    </div>
                                                </div>

                                                <div className="mt-8 flex items-center justify-end gap-2" onClick={handleEditClick}>
                                                    <button type="button" className="btn btn-primary">
                                                        수정
                                                    </button>
                                                    <button type="button" className="btn btn-danger">
                                                        삭제
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark" onClick={() => setModal(false)}>
                                                        목록
                                                    </button>
                                                </div>
                                            </form>
                                        </>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={isAnswerEditing} as={Fragment}>
                    <Dialog as="div" open={isAnswerEditing} onClose={() => setIsAnswerEditing(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-8 text-black dark:text-white-dark md:px-10 lg:px-20">
                                        <button
                                            type="button"
                                            onClick={() => setIsAnswerEditing(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <h1 className="mt-6 text-center text-2xl font-bold">추가하다</h1>
                                            <form className="py-10">
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="author" className="w-24 shrink-0 sm:w-32">
                                                        작성자
                                                    </label>
                                                    <input id="author" type="text" className="form-input" value={formData.title} placeholder="작성자명" />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="version" className="w-24 shrink-0 sm:w-32">
                                                        버전
                                                    </label>
                                                    <select id="version" className="form-select">
                                                        <option value="">드랍다운</option>
                                                        <option value="선택 1">선택 1</option>
                                                        <option value="선택 2">선택 2</option>
                                                    </select>
                                                    <label htmlFor="version" className="w-24 shrink-0 sm:w-32">
                                                        버전
                                                    </label>
                                                    <select id="version" className="form-select">
                                                        <option value="">드랍다운</option>
                                                        <option value="선택 1">선택 1</option>
                                                        <option value="선택 2">선택 2</option>
                                                    </select>
                                                </div>
                                                <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-32">
                                                        공지사항 상세
                                                    </label>
                                                    <textarea id="codeDesc" className="form-textarea" rows={10} value={formData.post} placeholder="공지사항 상세내용 표출" />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="date" className="w-24 shrink-0 sm:w-32">
                                                        작성일자
                                                    </label>
                                                    <input id="date" type="text" className="form-input" value={formData.ttached_file} placeholder="작성일자 표출" />
                                                </div>
                                                <div className="mt-8 flex items-center justify-center gap-2">
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary text-nowrap"
                                                        onClick={() => {
                                                            setIsAnswerEditing(false);
                                                        }}
                                                    >
                                                        미리보디
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary text-nowrap text-white"
                                                        onClick={() => {
                                                            setIsAnswerEditing(false);
                                                        }}
                                                    >
                                                        취소
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary text-nowrap text-white"
                                                        onClick={() => {
                                                            setIsAnswerEditing(false);
                                                        }}
                                                    >
                                                        저장
                                                    </button>
                                                </div>
                                            </form>
                                        </>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </>
        </div>
    );
};

export default AnnouncementListTable;
