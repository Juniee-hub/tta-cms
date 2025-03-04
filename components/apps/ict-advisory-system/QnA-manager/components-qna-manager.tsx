'use client';

import FileAttachmentForm from '@/components/common/form/FileAttachmentForm';
import { FormField } from '@/components/common/form/FormField';
import { ButtonFilter } from '@/components/common/search/button-filter';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import IconX from '@/components/icon/icon-x';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { CreateQnARequest, DeleteQnARequest, GetQnARequest, GetQnAsRequest, UpdateQnARequest } from '@/types/advisorySystem/parameters';
import { GetQnAResponse, QnAs } from '@/types/advisorySystem/types';
import { Dialog, Transition } from '@headlessui/react';
import { DEXT5Editor } from 'dext5editor-react';
import { DataTable } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';

interface RegisterFormData {
    boardId: number;
    answer: string;
}

interface EditFormData {
    answerId: number;
    answer: string;
    deleteFileIds: number[];
    createdDate?: string;
}

const processStatusList = [
    { value: '', label: '전체' },
    { value: '17', label: '답변완료' },
    { value: '18', label: '답변대기' },
];

const qnaTypeList = [
    { value: '', label: '전체' },
    { value: '351', label: 'ICT 표준의 제품/서비스 적용' },
    { value: '352', label: 'ICT 표준기술 및 동향파악' },
    { value: '353', label: '보유 기술의 국내외 표준화' },
    { value: '354', label: '표준특허 개발 및 대응' },
    { value: '355', label: '자문 서비스 이용' },
    { value: '356', label: '기타' },
];

const defaultFilters = {
    processStatus: '',
    qnaType: '',
    title: '',
    creator: '',
};

let fixedFilters: GetQnAsRequest = {
    processStatus: '',
    qnaType: '',
    title: '',
    creator: '',
};

// files 상태의 타입을 명시적으로 정의
interface FileType {
    fileName: string;
    name: string;
    fileId?: number;
}

const QnAManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<QnAs[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const [formData, setFormData] = useState<GetQnAResponse>({} as GetQnAResponse);
    const [files, setFiles] = useState<FileType[]>([]);
    const [uploadFiles, setUploadFiles] = useState<File[]>([]);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    // show/hide
    const [modal, setModal] = useState(false);
    const [isReadOnly, setIsReadOnly] = useState(true);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isAnswerEditing, setIsAnswerEditing] = useState(false);
    const [registerFormData, setRegisterFormData] = useState<RegisterFormData>({} as RegisterFormData);
    const [editFormData, setEditFormData] = useState<EditFormData>({} as EditFormData);

    const { postGetQnAs, postDownloadQnAs, postGetQnA, postCreateQnA, postUpdateQnA, postDeleteQnA } = useApiAdvisorySystem();

    const fetchQnAsData = async () => {
        let reqDTO: GetQnAsRequest = {
            processStatus: fixedFilters.processStatus || '',
            qnaType: fixedFilters.qnaType || '',
            title: fixedFilters.title || '',
            creator: fixedFilters.creator || '',
        };

        try {
            const response = await postGetQnAs(reqDTO, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const downloadQnAs = async () => {
        let reqDTO: GetQnAsRequest = {
            processStatus: fixedFilters.processStatus || '',
            qnaType: fixedFilters.qnaType || '',
            title: fixedFilters.title || '',
            creator: fixedFilters.creator || '',
        };

        try {
            const response = await postDownloadQnAs(reqDTO);
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'QnA 리스트.xlsx';
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchQnAData = async (boardId: number) => {
        let reqDTO: GetQnARequest = {
            boardId: boardId,
        };

        try {
            const response = await postGetQnA(reqDTO);
            setFormData(response);

            setFiles(
                response.files.length > 0
                    ? response.files.map((file) => ({
                          fileName: file.fileName,
                          name: file.fileName,
                          fileId: file.fileId,
                      }))
                    : []
            );
            if (response.answerList.length > 0) {
                editFormData.answerId = response.answerList[response.answerList.length - 1].answerId;
            }
            setModal(true);
        } catch (error) {
            setFormData({} as GetQnAResponse);
            console.error('Error:', error);
        }
    };

    const postCreateQnAanswer = async () => {
        const request: CreateQnARequest = {
            boardId: registerFormData.boardId,
            answer: registerFormData.answer,
        };

        try {
            const response = await postCreateQnA(request, uploadFiles);
            setModal(false);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const postUpdateQnAanswer = async () => {
        const request: UpdateQnARequest = {
            answerId: editFormData.answerId,
            answer: editFormData.answer,
            deleteFileIds: editFormData.deleteFileIds,
        };

        try {
            const response = await postUpdateQnA(request, uploadFiles);
            setModal(false);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const postDeleteQnAanswer = async () => {
        const request: DeleteQnARequest = {
            answerId: editFormData.answerId,
        };

        try {
            const response = await postDeleteQnA(request);
            setModal(false);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleRowClick = (rowData: QnAs) => {
        setIsEditMode(true);
        fetchQnAData(rowData.boardId);
        registerFormData.boardId = rowData.boardId;
    };

    const handleCreateQnA = () => {
        const editorContent = (window as any).DEXT5.getBodyValue('answerContent');
        registerFormData.answer = editorContent;

        postCreateQnAanswer();
        setIsEditMode(false);
        setRegisterFormData({} as RegisterFormData);
        setIsAnswerEditing(false);
        fetchQnAsData();
    };

    const handleAnswerEdit = () => {
        const editorContent = (window as any).DEXT5.getBodyValue('answerContent');
        editFormData.answer = editorContent;
        editFormData.deleteFileIds = deleteFileIds;

        postUpdateQnAanswer();
        setFormData({} as GetQnAResponse);
        setEditFormData({} as EditFormData);
        setIsAnswerEditing(false);
        fetchQnAsData();
    };

    const handleAnswerDelete = () => {
        postDeleteQnAanswer();
        setFormData({} as GetQnAResponse);
        setEditFormData({} as EditFormData);
        setIsAnswerEditing(false);
        fetchQnAsData();
    };

    // 파일 업로드 관련 함수들 추가
    const handleUploadClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(e.target.files || []);
        // File 객체 배열로 직접 설정
        setUploadFiles((prevFiles) => [...prevFiles, ...selectedFiles]);

        // 표시용 파일 목록 업데이트
        setFiles((prevFiles) => [
            ...prevFiles,
            ...selectedFiles.map((file) => ({
                fileName: file.name,
                name: file.name,
            })),
        ]);
        setActiveDeleteFile(true);
    };

    const handleSetFileDeleteIds = (fileId: number | null, index: number) => {
        if (fileId) {
            setDeleteFileIds([...deleteFileIds, fileId]);
        }

        // uploadFiles 배열에서도 해당 파일 제거
        setUploadFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
        setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));

        if (files.length === 1) {
            setActiveDeleteFile(false);
        }
    };

    const resetDataformat = () => {
        setFormData({} as GetQnAResponse);
        setFiles([]);
        setUploadFiles([]); // File 객체 배열 초기화
        setDeleteFileIds([]);
        setRegisterFormData({} as RegisterFormData);
        setEditFormData({} as EditFormData);
    };

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setPage(1);
        fetchQnAsData();
    };

    const handleSearch = () => {
        fixedFilters = {
            processStatus: filters.processStatus,
            qnaType: filters.qnaType,
            title: filters.title,
            creator: filters.creator,
        };

        if (page === 1) {
            fetchQnAsData();
        } else {
            setPage(1);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    useEffect(() => {
        fetchQnAsData();
    }, [page]);

    return (
        <div className="panel mt-6">
            <>
                {' '}
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <ButtonFilter
                        label="처리상태"
                        value={filters.processStatus}
                        options={processStatusList.map((col) => ({
                            label: col.label,
                            value: col.value,
                        }))}
                        onChange={(value) => {
                            setFilters({ ...filters, processStatus: value });
                            fixedFilters.processStatus = value;
                        }}
                        onChangeComplete={fetchQnAsData}
                    />
                    <ButtonFilter
                        label="분야"
                        value={filters.qnaType}
                        options={qnaTypeList.map((col) => ({
                            label: col.label,
                            value: col.value,
                        }))}
                        onChange={(value) => {
                            setFilters({ ...filters, qnaType: value });
                            fixedFilters.qnaType = value;
                        }}
                        onChangeComplete={fetchQnAsData}
                    />
                    <TextFilter label="제목" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>
                <div className="mb-4 mt-6 flex justify-end gap-2">
                    <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={downloadQnAs}>
                        질문 목록 다운로드
                    </button>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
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
                                accessor: 'processStatusName',
                                title: '처리상태',
                                width: 75,
                                textAlign: 'center',
                                render: (row) =>
                                    row.processStatusName === '답변완료' ? (
                                        <div className="text-center text-blue-600">{row.processStatusName as ReactNode}</div>
                                    ) : (
                                        <div className="text-center text-red-600">{row.processStatusName as ReactNode}</div>
                                    ),
                            },
                            {
                                accessor: 'qnaTypeName',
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
                                accessor: 'creatorName',
                                title: '작성자',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'createdDate',
                                title: '등록일',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => row.createdDate?.split('T')[0],
                            },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={setPage}
                        minHeight={250}
                        paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                        paginationWithEdges
                        paginationActiveBackgroundColor="blue"
                        getPaginationControlProps={(control) => ({
                            onClick: () => {
                                if (control === 'first') setPage(1);
                                else if (control === 'last') setPage(Math.ceil(totalRecords / pageSize));
                                else if (control === 'previous') setPage(page - 1);
                                else if (control === 'next') setPage(page + 1);
                            },
                        })}
                    />
                </div>
                <Transition appear show={modal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={modal}
                        onClose={() => {
                            setModal(false);
                            resetDataformat();
                        }}
                    >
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setModal(false);
                                                resetDataformat();
                                            }}
                                        />
                                        <ModalTitle title="Q&amp;A 관리" />

                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setModal(false);
                                                    resetDataformat();
                                                }}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <>
                                            <div className="px-4 pt-4">
                                                <h1 className="mb-4 text-center text-2xl font-bold">세부 사항</h1>

                                                <form>
                                                    {/* Question Section */}
                                                    <FormField.Input
                                                        label="제목"
                                                        id="title"
                                                        value={formData?.title}
                                                        maxLength={100}
                                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                        readOnly={isReadOnly}
                                                    />
                                                    <FormField.Input
                                                        label="등록일"
                                                        id="createdDate"
                                                        value={formData?.createdDate?.split('T')[0]}
                                                        maxLength={100}
                                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                        readOnly={isReadOnly}
                                                    />
                                                    <FormField.Input
                                                        label="작성자"
                                                        id="createdDate"
                                                        value={formData?.creator}
                                                        maxLength={100}
                                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                        readOnly={isReadOnly}
                                                    />

                                                    <div className="mb-4 items-center gap-4 sm:flex">
                                                        <label htmlFor="content" className="w-[6.25rem] shrink-0">
                                                            질문 내용
                                                        </label>
                                                        <div className="flex max-w-[calc(100%-136px)] grow flex-col">
                                                            <DEXT5Editor
                                                                id="content"
                                                                initData={formData.content}
                                                                config={{
                                                                    HandlerUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL + '/api/v1/cnsut/web-editor',
                                                                    ImageBaseUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL,
                                                                }}
                                                            />
                                                        </div>
                                                    </div>

                                                    <h1 className="mb-4 mt-10 justify-center gap-10 text-2xl font-bold sm:flex md:gap-10">답변 사항</h1>
                                                    <FormField.Input
                                                        label="답변일"
                                                        id="answerDate"
                                                        value={formData.createdDate?.split('T')[0] || new Date().toISOString().split('T')[0]}
                                                        readOnly={isReadOnly}
                                                    />

                                                    <div className="mb-4 items-center gap-4 sm:flex">
                                                        <label htmlFor="answerContent" className="w-[6.25rem] shrink-0">
                                                            답변내용
                                                        </label>
                                                        <div className="flex max-w-[calc(100%-136px)] grow flex-col">
                                                            <DEXT5Editor
                                                                id="answerContent"
                                                                initData={formData?.answerList?.[formData?.answerList?.length - 1]?.answer || registerFormData.answer}
                                                                config={{
                                                                    HandlerUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL + '/api/v1/cnsut/web-editor',
                                                                    ImageBaseUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL,
                                                                }}
                                                            />
                                                        </div>
                                                    </div>
                                                    <FileAttachmentForm files={files} setFiles={setFiles} activeDeleteFile={false} required={true} isView={true} />
                                                </form>

                                                <div className="mt-8 flex w-full flex-col items-center justify-between gap-4 sm:flex-row">
                                                    <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-secondary">
                                                            인쇄
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-secondary">
                                                            답글 이메일 발송
                                                        </button>
                                                    </div>

                                                    <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                                                        {formData?.answerList?.length > 0 ? (
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={handleAnswerEdit}>
                                                                답변수정
                                                            </button>
                                                        ) : (
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={handleCreateQnA}>
                                                                답변등록
                                                            </button>
                                                        )}
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-delete" onClick={handleAnswerDelete}>
                                                            답변삭제
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => setModal(false)}>
                                                            목록
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                {/* 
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

                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-0 px-8 md:px-10 lg:px-20 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setIsAnswerEditing(false)}
                                            className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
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
                </Transition> */}
            </>
        </div>
    );
};

export default QnAManagerListTable;
