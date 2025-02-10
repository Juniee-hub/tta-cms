'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment, ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';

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
        number: "번호",
        processingStatus: "처리상태",
        field: "분야",
        title: "제목",
        author: "작성자",
        registrationDate: "등록일"
    },
    {
        number: "번호",
        processingStatus: "처리상태",
        field: "분야",
        title: "제목",
        author: "작성자",
        registrationDate: "등록일"
    }, {
        number: "번호",
        processingStatus: "처리상태",
        field: "분야",
        title: "제목",
        author: "작성자",
        registrationDate: "등록일"
    }, {
        number: "번호",
        processingStatus: "처리상태",
        field: "분야",
        title: "제목",
        author: "작성자",
        registrationDate: "등록일"
    }, {
        number: "번호",
        processingStatus: "처리상태",
        field: "분야",
        title: "제목",
        author: "작성자",
        registrationDate: "등록일"
    }, {
        number: "번호",
        processingStatus: "처리상태",
        field: "분야",
        title: "제목",
        author: "작성자",
        registrationDate: "등록일"
    }, {
        number: "번호",
        processingStatus: "처리상태",
        field: "분야",
        title: "제목",
        author: "작성자",
        registrationDate: "등록일"
    }, {
        number: "번호",
        processingStatus: "처리상태",
        field: "분야",
        title: "제목",
        author: "작성자",
        registrationDate: "등록일"
    }, {
        number: "번호",
        processingStatus: "처리상태",
        field: "분야",
        title: "제목",
        author: "작성자",
        registrationDate: "등록일"
    },
];


const QnAManagerListTable = () => {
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
    const [isEditMode, setIsEditMode] = useState(false);
    const [isAnswerEditing, setIsAnswerEditing] = useState(false);


    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };
    const [registerFormData, setRegisterFormData] = useState<RegisterFormData>({
        version: '',
        author: '',
        date: '',
        email: '',
        phone: '',
        title: '',
        content: '',
        attachment: '',
        confirmNumber: ''
    });

    const [formData, setFormData] = useState({
        question: {
            projectName: '',
            registrationDate: '',
            author: '',
            phone: '',
            email: '',
            content: '',
            attachmentName: ''
        },
        answer: {
            registrationDate: '',
            content: '',
            attachmentName: ''
        }
    });

    const handleRegisterClick = () => {
        setIsEditMode(false);
        setRegisterFormData({
            version: '',
            author: '',
            date: '',
            email: '',
            phone: '',
            title: '',
            content: '',
            attachment: '',
            confirmNumber: ''
        });
        setIsAnswerEditing(true);
    };

    const handleRowClick = (rowData) => {
        setSelectedCompany(rowData);
        setIsEditMode(true);
        setIsReadOnly(true);
        setFormData({
            question: {
                projectName: rowData.title || '',
                registrationDate: '2024.09.29',
                author: '김인수',
                phone: '010-9999-8888',
                email: 'ripefo@gmail.com',
                content: '질문 내용 입력(텍 에디터)',
                attachmentName: '첨부파일 이름'
            },
            answer: {
                registrationDate: '2024.09.30',
                content: '본문 작성에 넣어 니 표출',
                attachmentName: '첨부파일 이름'
            }
        });
        setModal(true);
    };

    const handleAnswerEdit = () => {
        setIsAnswerEditing(true);
        setFormData({
            ...formData,
            answer: {
                ...formData.answer,
                registrationDate: '등록예정일 선택',
                content: '원하는 답변 입력(텍스트에디터)',
                attachmentName: '파일찾기'
            }
        });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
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
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-primary text-nowrap  text-white">
                        질문목록 다운로드
                    </button>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={recordsData}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '번호',
                                width: 50,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'processingStatus',
                                title: '처리상태',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'field',
                                title: '분야',
                                width: 100,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: '제목',
                                width: 250,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="cursor-pointer text-left text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                        {row.title as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'author',
                                title: '작성자',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'registrationDate',
                                title: '등록일',
                                width: 75,
                                textAlign: 'center',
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-8 md:px-10 lg:px-20 text-black dark:text-white-dark">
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
                                                {/* Question Section */}
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="projectName" className="w-24 shrink-0 sm:w-32">
                                                        사업제목
                                                    </label>
                                                    <input
                                                        id="projectName"
                                                        type="text"
                                                        className="form-input w-full"
                                                        value={formData.question.projectName}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="registrationDate" className="w-24 shrink-0 sm:w-32">
                                                        등록일
                                                    </label>
                                                    <input
                                                        id="registrationDate"
                                                        type="text"
                                                        className="form-input"
                                                        value={formData.question.registrationDate}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="author" className="w-24 shrink-0 sm:w-32">
                                                        작성자
                                                    </label>
                                                    <input
                                                        id="author"
                                                        type="text"
                                                        className="form-input"
                                                        value={formData.question.author}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="email" className="w-24 shrink-0 sm:w-32">
                                                        E-mail
                                                    </label>
                                                    <input
                                                        id="email"
                                                        type="email"
                                                        className="form-input"
                                                        value={formData.question.email}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="phone" className="w-24 shrink-0 sm:w-32">
                                                        연락처
                                                    </label>
                                                    <input
                                                        id="phone"
                                                        type="text"
                                                        className="form-input"
                                                        value={formData.question.phone}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="questionContent" className="w-24 shrink-0 sm:w-32">
                                                        내용
                                                    </label>
                                                    <textarea
                                                        id="questionContent"
                                                        className="form-textarea"
                                                        rows={6}
                                                        value={formData.question.content}
                                                        readOnly={isReadOnly}
                                                        placeholder="질문 내용 입력(텍 에디터)"
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="questionAttachment" className="w-24 shrink-0 sm:w-32">
                                                        첨부파일
                                                    </label>
                                                    <input
                                                        id="questionAttachment"
                                                        type="text"
                                                        className="form-input"
                                                        value={formData.question.attachmentName}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="my-8 bg-gray-800 p-2 text-white">
                                                    <h3>답변</h3>
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="answerDate" className="w-24 shrink-0 sm:w-32">
                                                        답변일
                                                    </label>
                                                    <input
                                                        id="answerDate"
                                                        type="text"
                                                        className="form-input"
                                                        value={formData.answer.registrationDate}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="answerContent" className="w-24 shrink-0 sm:w-32">
                                                        답변내용
                                                    </label>
                                                    <textarea
                                                        id="answerContent"
                                                        className="form-textarea"
                                                        rows={6}
                                                        value={formData.answer.content}
                                                        readOnly={isReadOnly}
                                                        placeholder="본문 작성에 넣어 니 표출"
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="answerAttachment" className="w-24 shrink-0 sm:w-32">
                                                        첨부파일
                                                    </label>
                                                    <input
                                                        id="answerAttachment"
                                                        type="text"
                                                        className="form-input"
                                                        value={formData.answer.attachmentName}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>
                                            </form>
                                            <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
                                                <div className='flex flex-col sm:flex-row gap-2 w-full sm:w-auto'>
                                                    <button type="button" className="btn btn-outline-dark text-nowrap w-full sm:w-auto">
                                                        임시 저장하기
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark text-nowrap w-full sm:w-auto">
                                                        삭제
                                                    </button>
                                                </div>

                                                <div className='flex flex-col sm:flex-row gap-2 w-full sm:w-auto'>
                                                    <button type="button" className="btn btn-primary text-nowrap text-white w-full sm:w-auto">
                                                        답변쓰기
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark text-nowrap w-full sm:w-auto" onClick={handleAnswerEdit}>
                                                        삭제하기
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark text-nowrap w-full sm:w-auto" onClick={() => setModal(false)}>
                                                        목록
                                                    </button>
                                                </div>
                                            </div>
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

                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-8 md:px-10 lg:px-20 text-black dark:text-white-dark">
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
                                                    <label htmlFor="version" className="w-24 shrink-0 sm:w-32">
                                                        버전
                                                    </label>
                                                    <select
                                                        id="version"
                                                        className="form-select"
                                                        value={registerFormData.version}
                                                        onChange={(e) => setRegisterFormData({ ...registerFormData, version: e.target.value })}
                                                    >
                                                        <option value="">드랍다운</option>
                                                        <option value="선택 1">선택 1</option>
                                                        <option value="선택 2">선택 2</option>
                                                    </select>
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="author" className="w-24 shrink-0 sm:w-32">
                                                        작성자
                                                    </label>
                                                    <input
                                                        id="author"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="작성자명"
                                                        value={isEditMode ? "작성자명" : registerFormData.author}
                                                        onChange={(e) => setRegisterFormData({ ...registerFormData, author: e.target.value })}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="date" className="w-24 shrink-0 sm:w-32">
                                                        작성일자
                                                    </label>
                                                    <input
                                                        id="date"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="작성일자 표출"
                                                        value={isEditMode ? "작성일자 표출" : registerFormData.date}
                                                        onChange={(e) => setRegisterFormData({ ...registerFormData, date: e.target.value })}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="email" className="w-24 shrink-0 sm:w-32">
                                                        E-mail
                                                    </label>
                                                    <input
                                                        id="email"
                                                        type="email"
                                                        className="form-input"
                                                        placeholder="이메일 등록 (입력폼)"
                                                        value={isEditMode ? "이메일 등록 (입력폼)" : registerFormData.email}
                                                        onChange={(e) => setRegisterFormData({ ...registerFormData, email: e.target.value })}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="phone" className="w-24 shrink-0 sm:w-32">
                                                        연락처
                                                    </label>
                                                    <input
                                                        id="phone"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="유선전화 또는 핸드폰번호 입력(입력폼)"
                                                        value={isEditMode ? "유선전화 또는 핸드폰번호 입력(입력폼)" : registerFormData.phone}
                                                        onChange={(e) => setRegisterFormData({ ...registerFormData, phone: e.target.value })}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="title" className="w-24 shrink-0 sm:w-32">
                                                        상담제목
                                                    </label>
                                                    <input
                                                        id="title"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="상담제목 (입력폼)"
                                                        value={isEditMode ? "상담제목 (입력폼)" : registerFormData.title}
                                                        onChange={(e) => setRegisterFormData({ ...registerFormData, title: e.target.value })}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="content" className="w-24 shrink-0 sm:w-32">
                                                        상담내용
                                                    </label>
                                                    <textarea
                                                        id="content"
                                                        className="form-textarea"
                                                        rows={6}
                                                        placeholder="질문 내용 입력(웹 에디터)"
                                                        value={isEditMode ? "작성자명" : registerFormData.content}
                                                        onChange={(e) => setRegisterFormData({ ...registerFormData, content: e.target.value })}
                                                    />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="answerDate" className="w-24 shrink-0 sm:w-32">
                                                        첨부파일
                                                    </label>
                                                    <input
                                                        id="answerDate"
                                                        type="text"
                                                        className="form-input"
                                                        value={isEditMode ? "파일업로드" : registerFormData.confirmNumber}
                                                        onChange={(e) => setRegisterFormData({ ...registerFormData, confirmNumber: e.target.value })}
                                                        placeholder="등록예정일 선택"
                                                    />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="answerDate" className="w-24 shrink-0 sm:w-32">
                                                        확인번호
                                                    </label>
                                                    <input
                                                        id="answerDate"
                                                        type="text"
                                                        className="form-input"
                                                        value={isEditMode ? "질문 확인번호 입력" : registerFormData.confirmNumber}
                                                        onChange={(e) => setRegisterFormData({ ...registerFormData, confirmNumber: e.target.value })}
                                                        placeholder="등록예정일 선택"
                                                    />
                                                </div>
                                                <div className="mt-8 flex items-center justify-center gap-2">
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-dark text-nowrap mr-2"
                                                        onClick={() => {
                                                            setIsAnswerEditing(false);
                                                        }}
                                                    >
                                                        취소
                                                    </button>
                                                    <button type="button" className="btn btn-primary text-nowrap text-white">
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

export default QnAManagerListTable;
