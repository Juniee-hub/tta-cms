'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment, ReactNode, useRef } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { CreateQnARequest, DeleteQnARequest, GetQnARequest, GetQnAsRequest, UpdateQnARequest } from '@/types/advisorySystem/parameters';
import { GetQnAResponse, QnAs } from '@/types/advisorySystem/types';
import { DEXT5Editor } from 'dext5editor-react';
import IconPdf from '@/components/icon/icon-pdf';

interface RegisterFormData {
    boardId: number;
    answer: string;
}

interface EditFormData {
    answerId: number;
    answer: string;
    deleteFileIds: number[];
}

const processStatusList = [
    { value: '', label: '전체' },
    { value: '17', label: '답변완료' },
    { value: '18', label: '답변대기' },
]

const qnaTypeList = [
    { value: '', label: '전체' },
    { value: '351', label: 'ICT 표준의 제품/서비스 적용' },
    { value: '352', label: 'ICT 표준기술 및 동향파악' },
    { value: '353', label: '보유 기술의 국내외 표준화' },
    { value: '354', label: '표준특허 개발 및 대응' },
    { value: '355', label: '자문 서비스 이용' },
    { value: '356', label: '기타' },
]

const defaultFilters = {
    processStatus: '',
    qnaType: '',
    title: '',
    creator: '',
}

let fixedFilters: GetQnAsRequest = {
    processStatus: '',
    qnaType: '',
    title: '',
    creator: '',
}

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
    const [showFilters, setShowFilters] = useState(true);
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

    
    const {
        postGetQnAs,
        postDownloadQnAs,
        postGetQnA,
        postCreateQnA,
        postUpdateQnA,
        postDeleteQnA,
    } = useApiAdvisorySystem();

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
    }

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
    }

    const fetchQnAData = async (boardId: number) => {
        let reqDTO: GetQnARequest = {
            boardId: boardId,
        };

        try {
            const response = await postGetQnA(reqDTO);
            setFormData(response);
            setFiles(response.files.length > 0 ? response.files.map((file) => ({
                fileName: file.fileName,
                name: file.fileName,
                fileId: file.fileId
            })) : []);
            if (response.answerList.length > 0) {
                editFormData.answerId = response.answerList[response.answerList.length - 1].answerId;
            }
            setModal(true);
        } catch (error) {
            setFormData({} as GetQnAResponse);
            console.error('Error:', error);
        }
    }
    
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
    }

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
    }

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
        editFormData.deleteFileIds = deleteFileIds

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
        setUploadFiles(prevFiles => [...prevFiles, ...selectedFiles]);
        
        // 표시용 파일 목록 업데이트
        setFiles(prevFiles => [...prevFiles, ...selectedFiles.map(file => ({
            fileName: file.name,
            name: file.name
        }))]);
        setActiveDeleteFile(true);
    };

    const handleSetFileDeleteIds = (fileId: number | null, index: number) => {
        if (fileId) {
            setDeleteFileIds([...deleteFileIds, fileId]);
        }
        
        // uploadFiles 배열에서도 해당 파일 제거
        setUploadFiles(prevFiles => prevFiles.filter((_, i) => i !== index));
        setFiles(prevFiles => prevFiles.filter((_, i) => i !== index));
        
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
    }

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

        setPage(1);
        fetchQnAsData();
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
                <div className="mb-4 flex flex-wrap gap-4">
                    <button
                        type="button"
                        className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} px-4 py-2 rounded-lg flex items-center gap-2`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                        </svg>
                        {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                    </button>

                    {showFilters && (
                        <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                            <div className="flex flex-col gap-4">

                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">처리상태</label>
                                    <select
                                        className="form-select w-48"
                                        value={filters.processStatus}
                                        onChange={(e) => setFilters({ ...filters, processStatus: e.target.value })}
                                    >
                                        {processStatusList.map((item) => (
                                            <option key={item.value} value={item.value}>
                                                {item.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">분야</label>
                                    <select
                                        className="form-select w-48"
                                        value={filters.qnaType}
                                        onChange={(e) => setFilters({ ...filters, qnaType: e.target.value })}
                                    >
                                        {qnaTypeList.map((item) => (
                                            <option key={item.value} value={item.value}>
                                                {item.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">제목</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.title}
                                        onChange={(e) => setFilters({ ...filters, title: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="제목 검색어 입력"
                                    />
                                </div>

                                <div className="flex justify-end gap-2 mt-4">
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger"
                                        onClick={resetFilters}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={handleSearch}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                

                <div className="flex justify-end gap-2 mt-6 mb-4">
                    <button type="button" className="btn btn-primary text-nowrap w-full sm:w-auto" onClick={downloadQnAs}>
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
                                render: (row) => (
                                    row.processStatusName === '답변완료' ?
                                    <div className="text-center text-blue-600">
                                        {row.processStatusName as ReactNode}
                                    </div>
                                    :
                                    <div className="text-center text-red-600">
                                        {row.processStatusName as ReactNode}
                                    </div>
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
                            }
                        })}
                    />
                </div>

                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={() => {
                        setModal(false);
                        resetDataformat();
                    }}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-0 px-8 md:px-10 lg:px-20 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setModal(false);
                                                resetDataformat();
                                            }}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <h1 className="mt-6 text-center text-2xl font-bold">세부 사항</h1>

                                            <form className="py-10">
                                                {/* Question Section */}
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="title" className="w-24 shrink-0 sm:w-32">
                                                        제목
                                                    </label>
                                                    <input
                                                        id="title"
                                                        type="text"
                                                        className="form-input w-full"
                                                        value={formData?.title}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="createdDate" className="w-24 shrink-0 sm:w-32">
                                                        등록일
                                                    </label>
                                                    <input
                                                        id="createdDate"
                                                        type="text"
                                                        className="form-input"
                                                        value={formData?.createdDate?.split('T')[0]}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="creator" className="w-24 shrink-0 sm:w-32">
                                                        작성자
                                                    </label>
                                                    <input
                                                        id="creator"
                                                        type="text"
                                                        className="form-input"
                                                        value={formData?.creator}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="content" className="w-24 shrink-0 sm:w-32">
                                                        질문 내용
                                                    </label>
                                                    <div className="flex grow flex-col max-w-[calc(100%-136px)]">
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

                                                <h1 className="mt-10 justify-center gap-10 sm:flex md:gap-10 text-2xl font-bold">답변 사항</h1>
                                                <h1 className="mt-10 justify-center gap-10 sm:flex md:gap-10 text-2xl font-bold"></h1>

                                                <div className="mb-5 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="answerDate" className="w-24 shrink-0 sm:w-32">
                                                        답변일
                                                    </label>
                                                    <input
                                                        id="answerDate"
                                                        type="text"
                                                        className="form-input"
                                                        value={formData?.answerList?.[formData?.answerList?.length - 1]?.createdDate?.split('T')[0] || new Date().toISOString().split('T')[0]}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="answerContent" className="w-24 shrink-0 sm:w-32">
                                                        답변내용
                                                    </label>
                                                    <div className="flex grow flex-col max-w-[calc(100%-136px)]">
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

                                                <div className="mb-5 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="attachment" className="w-24 shrink-0 sm:w-32">
                                                        첨부파일
                                                    </label>
                                                    <div className="flex grow">
                                                        <button type="button" className="btn btn-info shrink-0 rounded-md" onClick={handleUploadClick}>
                                                            파일선택
                                                        </button>
                                                        <input 
                                                            ref={fileInputRef} 
                                                            id="fileInput" 
                                                            type="file" 
                                                            accept=".pdf, .docx" 
                                                            onChange={handleFileChange} 
                                                            className="hidden" 
                                                            multiple
                                                        />
                                                        <input
                                                            type="text"
                                                            id="attachment"
                                                            placeholder="현재 등록된 파일이 없습니다."
                                                            value={files.length > 0 ? `${files.length}개의 파일이 등록되었습니다.` : '현재 등록된 파일이 없습니다.'}
                                                            readOnly
                                                            className={`form-input rounded-md`}
                                                        />

                                                        {/* {activeDeleteFile && (
                                                            <button type="button" className="btn btn-danger shrink-0 rounded-md" onClick={handleRemoveFile}>
                                                                파일삭제
                                                            </button>
                                                        )} */}
                                                    </div>
                                                </div>

                                                <div className="mb-5 items-center gap-5 sm:flex md:gap-10">
                                                    <div className="w-24 shrink-0 sm:w-32"></div>
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        {files.length > 0 &&
                                                            files.map((file: FileType, index: number) => (
                                                                <div key={index} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-2 py-1">
                                                                    <IconPdf className="!h-5 !w-5" />
                                                                    <span>{file?.fileName || file?.name || `파일 ${index + 1}`}</span>
                                                                    <button 
                                                                        type="button" 
                                                                        onClick={() => handleSetFileDeleteIds(file?.fileId || null, index)}
                                                                    >
                                                                        <IconX />
                                                                    </button>
                                                                </div>
                                                            ))}
                                                    </div>
                                                </div>
                                            </form>

                                            <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
                                                <div className='flex flex-col sm:flex-row gap-2 w-full sm:w-auto'>
                                                    <button type="button" className="btn btn-outline-dark text-nowrap w-full sm:w-auto">
                                                        인쇄
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark text-nowrap w-full sm:w-auto">
                                                        답글 이메일 발송
                                                    </button>
                                                </div>

                                                <div className='flex flex-col sm:flex-row gap-2 w-full sm:w-auto'>
                                                    {formData?.answerList?.length >0 ?
                                                        <button type="button" className="btn btn-primary text-nowrap text-white w-full sm:w-auto" onClick={handleAnswerEdit}>
                                                            답변수정
                                                        </button>
                                                        :
                                                        <button type="button" className="btn btn-primary text-nowrap text-white w-full sm:w-auto" onClick={handleCreateQnA}>
                                                            답변등록
                                                        </button>
                                                    }
                                                    <button type="button" className="btn btn-outline-dark text-nowrap w-full sm:w-auto" onClick={handleAnswerDelete}>
                                                        답변삭제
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
                </Transition> */}
            </>
        </div>
    );
};

export default QnAManagerListTable;
