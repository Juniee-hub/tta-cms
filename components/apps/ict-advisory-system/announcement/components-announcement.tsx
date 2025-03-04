'use client';

import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { Notices } from '@/types/advisorySystem/types';
import { GetNoticeResponse } from '@/types/advisorySystem/types';
import { CreateNoticeRequestDTO, UpdateNoticeRequestDTO } from '@/types/advisorySystem/parameters';
import { DEXT5Editor } from 'dext5editor-react';
import { z } from 'zod';
import { CreateNoticeRequestSchema, UpdateNoticeRequestSchema } from '@/types/apps/ict-advisory-system/announcement/schema';
import { FormField } from '@/components/common/form/FormField';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';

interface FileInfoResDTO {
    fileId: string;
    fileName: string;
}

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'content', title: '내용' },
];

const defaultFormData: GetNoticeResponse & UpdateNoticeRequestDTO & CreateNoticeRequestDTO = {
    boardId: 0,
    title: '',
    content: '',
    creator: '',
    updater: '',
    createdDate: new Date().toISOString(),
    updatedDate: new Date().toISOString(),
    fileInfoResDTOs: [],
    deleteFileIds: [],
    showFlag: 'Y',
};

const defaultFilter = {
    searchType: cols[0].accessor,
    keyword: '',
};

let fixedFilter = defaultFilter;

const AnnouncementListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<Notices[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({
        searchType: cols[0].accessor,
        keyword: '',
    });
    const [modal, setModal] = useState(false);
    // const [isReadOnly, setIsReadOnly] = useState(true);
    const [isAnswerEditing, setIsAnswerEditing] = useState(false);
    const [formData, setFormData] = useState<GetNoticeResponse & UpdateNoticeRequestDTO>(defaultFormData);
    const [isEdit, setIsEdit] = useState(false);
    const [files, setFiles] = useState<any>([]);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const { postGetNotices, postGetNotice, postCreateNotice, postUpdateNotice, postDeleteNotice } = useApiAdvisorySystem();

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            fixedFilter = filters;
            setPage(1);
            fetchGetNotices();
        }
    };

    const validateForm = (schema, data) => {
        try {
            schema.parse(data);
            setErrors({});
            return true;
        } catch (err) {
            if (err instanceof z.ZodError) {
                const formattedErrors = err.errors.reduce((acc, e) => {
                    const field = e.path
                        .map((part) => (typeof part === 'number' ? `[${part}]` : `.${part}`))
                        .join('')
                        .replace(/^\./, '');
                    acc[field] = e.message;
                    return acc;
                }, {});
                setErrors(formattedErrors);
                console.log(formattedErrors);
            }
            return false;
        }
    };

    const handleSearch = () => {
        fixedFilter = {
            searchType: filters.searchType,
            keyword: filters.keyword,
        };

        if (page === 1) {
            fetchGetNotices();
        } else {
            setPage(1);
        }
    };

    const handleReset = () => {
        const resetFilters = {
            searchType: cols[0].accessor,
            keyword: '',
        };
        setFilters(resetFilters);
        fixedFilter = defaultFilter;
        setPage(1);
        fetchGetNotices();
    };

    const fetchGetNotices = async () => {
        const request = {
            keyword: fixedFilter.keyword,
            searchType: fixedFilter.searchType,
        };

        try {
            const response = await postGetNotices(request, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching notices:', error);
        }
    };

    const fetchGetNotice = async (boardId: number) => {
        try {
            const response = await postGetNotice({ boardId });
            setFormData({ ...response, deleteFileIds: [], showFlag: '' });
            setIsEdit(true);
            setModal(true);
        } catch (error) {
            console.error('Error fetching notice:', error);
        }
    };

    const fetchCreateNotice = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request = {
            title: formData.title,
            content: formData.content,
            showFlag: formData.showFlag,
        };
        const isValid = validateForm(CreateNoticeRequestSchema, {
            ...request,
            files: files,
        });
        if (!isValid) return;
        try {
            const response = await postCreateNotice(files, request);
            fetchGetNotices();
        } catch (error) {
            console.error('Error updating notice:', error);
        }
        setModal(false);
        setIsAnswerEditing(false);
        handleResetForm();
    };

    const fetchUpdateNotice = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request = {
            boardId: formData.boardId,
            title: formData.title,
            content: formData.content,
            deleteFileIds: formData.deleteFileIds,
            showFlag: formData.showFlag,
        };
        const isValid = validateForm(UpdateNoticeRequestSchema, {
            ...request,
            files: formData.fileInfoResDTOs,
        });
        if (!isValid) return;
        try {
            const response = await postUpdateNotice(files, request);
            fetchGetNotices();
        } catch (error) {
            console.error('Error updating notice:', error);
        }
        setModal(false);
        handleResetForm();
    };

    const fetchDeleteNotice = async () => {
        const request = {
            boardId: formData.boardId,
        };

        try {
            const response = await postDeleteNotice(request);
        } catch (error) {
            console.error('Error deleting notice:', error);
        }
    };

    const handleRowClick = (rowData) => {
        fetchGetNotice(rowData.boardId);
        // setIsEdit(true);
        // setModal(true);
    };

    const handleRegisterClick = () => {
        handleResetForm();
        setIsAnswerEditing(true);
    };

    const handleEditNotice = () => {
        fetchUpdateNotice();
    };

    const handleDeleteNotice = () => {
        fetchDeleteNotice();
        setModal(false);
        handleResetForm();
        fetchGetNotices();
    };

    const handleResetForm = () => {
        setFormData(defaultFormData);
        setFiles([]);
        setIsEdit(false);
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const uploadedFile = e.target.files[0];
        if (uploadedFile) {
            setFiles((prev) => [...prev, uploadedFile]);
        }
    };

    useEffect(() => {
        fetchGetNotices();
    }, [page, pageSize]);

    useEffect(() => {
        console.log(files);
    }, [files]);

    // useEffect(() => {
    //     let previousContent = '';
    //     // Function to capture value on changes
    //     const handleValueChange = () => {
    //         const content = (window as any).DEXT5?.getBodyValue('content');
    //         if (content !== previousContent) {
    //             previousContent = content; // Update the previous content
    //             // console.log({ content });
    //             setFormData((prev) => ({ ...prev, content }));
    //         }
    //     };

    //     // Add a periodic check to simulate `onChange`
    //     const interval = setInterval(() => {
    //         handleValueChange();
    //     }, 500);

    //     return () => clearInterval(interval); // Clean up on unmount
    // }, []);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-4 flex flex-wrap gap-4">
                    <button
                        type="button"
                        className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} flex items-center gap-2 rounded-lg px-4 py-2`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                            />
                        </svg>
                        {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                    </button>

                    {showFilters && (
                        <div className="w-full rounded-lg bg-white shadow-md dark:bg-gray-800">
                            <div className="space-y-6 p-6">
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center">
                                        <label className="w-32 text-sm font-medium">검색 조건</label>
                                        <select
                                            className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                            value={filters.searchType}
                                            onChange={(e) => setFilters({ ...filters, searchType: e.target.value })}
                                        >
                                            {cols.map((col, i) => (
                                                <option key={i} value={col.accessor}>
                                                    {col.title}
                                                </option>
                                            ))}
                                        </select>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={filters.keyword}
                                            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                            onKeyPress={handleKeyPress}
                                            placeholder="검색어 입력"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3 pt-4">
                                    <button type="button" className="btn btn-outline-danger flex items-center gap-2 rounded-lg px-6 py-2" onClick={handleReset}>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button type="button" className="btn btn-primary flex items-center gap-2 rounded-lg px-6 py-2" onClick={handleSearch}>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="datatables">
                    <DataTable<Notices>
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
                                accessor: 'title',
                                title: <div style={{ textAlign: 'center' }}>제목</div>,
                                width: 200,
                                textAlign: 'left',
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                        {row.title as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'creator',
                                title: '작성자',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'createdDate',
                                title: '등록일',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => <div>{row.createdDate.split('T')[0]}</div>,
                            },
                            {
                                accessor: 'potShowFlag',
                                title: '게시여부',
                                width: 75,
                                textAlign: 'center',
                            },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={setPage}
                        minHeight={250}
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
                    <div className="mb-5 flex items-center justify-end gap-2">
                        <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleRegisterClick}>
                            등록
                        </button>
                    </div>
                </div>

                <Transition appear show={modal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={modal}
                        onClose={() => {
                            setModal(false);
                            setErrors({});
                            handleResetForm();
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
                                    {/* <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark"> */}
                                    <Dialog.Panel as="div" className="w-full max-w-screen-xl transform overflow-hidden rounded-lg bg-white p-4 shadow-xl transition-all sm:p-8 lg:p-14">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setModal(false);
                                                handleResetForm();
                                            }}
                                        />
                                        <ModalTitle title="공지사항 세부 사항" />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setModal(false);
                                                    setErrors({})
                                                    handleResetForm();
                                                }}
                                                className="absolute right-2 top-2 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 sm:right-4 sm:top-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <>
                                            {/* <h1 className="mb-6 text-center text-2xl font-bold">공지사항 세부 사항</h1> */}
                                            <form className="">
                                                <FormField.Input
                                                    label="제목"
                                                    id="author"
                                                    value={formData.title}
                                                    count={false}
                                                    className="!gap-[3.25rem]"
                                                    placeholder="공지사항 제목"
                                                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                                                    required
                                                    error={errors.title}
                                                />

                                                <div className="mb-5 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-28">
                                                        등록일
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" value={formData.createdDate ? formData.createdDate.split('T')[0] : ''} readOnly={true} />
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-20">
                                                        작성자
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" value={formData.creator} readOnly={true} />
                                                </div>

                                                <div className="mb-5 items-center gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-28">게시 여부</label>
                                                    <div className="flex items-center gap-4">
                                                        {/* Y 체크박스 */}
                                                        <label className="flex items-center gap-2 font-normal">
                                                            <input
                                                                type="radio"
                                                                className="form-radio hover:border-tta-bg/primary"
                                                                checked={formData.showFlag === 'Y'}
                                                                onChange={() => setFormData({ ...formData, showFlag: 'Y' })}
                                                            />
                                                            <span>예</span>
                                                        </label>
                                                        {/* N 체크박스 */}
                                                        <label className="flex items-center gap-2 font-normal">
                                                            <input
                                                                type="radio"
                                                                className="form-radio hover:border-tta-bg/primary"
                                                                checked={formData.showFlag === 'N'}
                                                                onChange={() => setFormData({ ...formData, showFlag: 'N' })}
                                                            />
                                                            <span>아니오</span>
                                                        </label>
                                                        <ErrorMessage message={errors.showFlag} />
                                                    </div>
                                                </div>

                                                <div className="mb-5 gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-28">
                                                        공지사항 상세
                                                    </label>
                                                    <div className="flex-1 bg-white">
                                                        <DEXT5Editor
                                                            id="content"
                                                            initData={formData.content}
                                                            config={{
                                                                HandlerUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL + '/api/v1/cnsut/web-editor',
                                                                ImageBaseUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL,
                                                            }}
                                                        />
                                                        <ErrorMessage message={errors.content} />
                                                    </div>
                                                </div>

                                                <div className="mb-5 gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-28">
                                                        첨부파일
                                                    </label>
                                                    <div className="flex w-full flex-col gap-4">
                                                        {formData.fileInfoResDTOs &&
                                                            formData.fileInfoResDTOs.length > 0 &&
                                                            formData.fileInfoResDTOs.map((file, index) => (
                                                                <div key={index} className="flex w-full items-center gap-4">
                                                                    <input
                                                                        type="text"
                                                                        className="form-input w-full max-w-[85%]" // 입력 필드 너비 제한
                                                                        value={file.fileName}
                                                                        readOnly
                                                                    />
                                                                    <button
                                                                        type="button"
                                                                        className="tta-btn tta-btn--md tta-btn-delete w-" // 버튼 너비 제한
                                                                        onClick={() => {
                                                                            setFormData((prev) => ({
                                                                                ...prev,
                                                                                deleteFileIds: [...prev.deleteFileIds, file.fileId],
                                                                                fileInfoResDTOs: prev.fileInfoResDTOs.filter((f) => f.fileId !== file.fileId),
                                                                            }));
                                                                            setFiles((prev) =>
                                                                                prev.filter((f, index) => index !== files.findIndex((existingFile) => existingFile.fileId === file.fileId))
                                                                            );
                                                                        }}
                                                                    >
                                                                        삭제
                                                                    </button>
                                                                </div>
                                                            ))}

                                                        <div className="flex items-center gap-2">
                                                            <input
                                                                type="file"
                                                                id="image"
                                                                className="hidden"
                                                                accept="image/*"
                                                                multiple
                                                                ref={fileInputRef}
                                                                onChange={(e) => {
                                                                    const files = e.target.files;
                                                                    if (files) {
                                                                        const newFiles = Array.from(files).map((file) => ({
                                                                            file,
                                                                            fileId: `${Date.now()}_${Math.random().toString(36).substring(2)}`,
                                                                        }));

                                                                        setFormData((prev) => ({
                                                                            ...prev,
                                                                            fileInfoResDTOs: [
                                                                                ...(prev.fileInfoResDTOs || []),
                                                                                ...newFiles.map(({ file, fileId }) => ({
                                                                                    fileId: Number(fileId),
                                                                                    fileName: file.name,
                                                                                })),
                                                                            ],
                                                                        }));

                                                                        // 새 파일들을 기존 파일 배열에 추가
                                                                        setFiles((prev) => [...prev, ...newFiles.map(({ file, fileId }) => Object.assign(file, { fileId }))]);
                                                                    }
                                                                    e.target.value = '';
                                                                }}
                                                            />

                                                            <div className="flex flex-col">
                                                                <div className="flex items-center gap-2">
                                                                    <label htmlFor="image" className="tta-btn tta-btn--md tta-btn-primary">
                                                                        파일 선택
                                                                    </label>
                                                                    {formData.fileInfoResDTOs && formData.fileInfoResDTOs.length === 0 && (
                                                                        <span className="text-sm text-gray-500">이미지 파일을 선택해주세요</span>
                                                                    )}
                                                                </div>
                                                                <ErrorMessage message={errors.files} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="mt-8 flex items-center justify-end gap-2">
                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={handleEditNotice}>
                                                        수정
                                                    </button>
                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-delete" onClick={handleDeleteNotice}>
                                                        삭제
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="tta-btn tta-btn--md tta-btn-tertiary"
                                                        onClick={() => {
                                                            setModal(false), setErrors({});
                                                        }}
                                                    >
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
                    <Dialog
                        as="div"
                        open={isAnswerEditing}
                        onClose={() => {
                            setIsAnswerEditing(false);
                            setErrors({});
                            handleResetForm();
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
                                    {/* <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark md:px-10 lg:px-20"> */}
                                    <Dialog.Panel as="div" className="w-full max-w-screen-xl transform overflow-hidden rounded-lg bg-white p-4 shadow-xl transition-all sm:p-8 lg:p-14">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setIsAnswerEditing(false);
                                                setErrors({});
                                                handleResetForm();
                                            }}
                                        />
                                        <ModalTitle title="공지사항 등록" />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setIsAnswerEditing(false);
                                                    setErrors({});
                                                    handleResetForm();
                                                }}
                                                className="absolute right-2 top-2 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 sm:right-4 sm:top-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <>
                                            {/* <h1 className="mb-6 text-center text-2xl font-bold">공지사항 등록</h1> */}
                                            <form className="">
                                                <FormField.Input
                                                    label="제목"
                                                    id="author"
                                                    value={formData.title}
                                                    count={false}
                                                    className="!gap-[4rem]"
                                                    placeholder="공지사항 제목"
                                                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                                                    required
                                                    error={errors.title}
                                                />

                                                {/* <div className="mb-5 items-center gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32">게시 여부</label>
                                                    <div className="flex items-center gap-4">
                                                        <input
                                                            type="radio"
                                                            id="showFlagY"
                                                            name="showFlag"
                                                            value="Y"
                                                            checked={formData.showFlag === 'Y'}
                                                            onChange={() => setFormData((prev) => ({ ...prev, showFlag: 'Y' }))}
                                                        />
                                                        <label htmlFor="Y">예</label>
                                                        <input
                                                            type="radio"
                                                            id="showFlagN"
                                                            name="showFlag"
                                                            value="N"
                                                            checked={formData.showFlag === 'N'}
                                                            onChange={() => setFormData((prev) => ({ ...prev, showFlag: 'N' }))}
                                                        />
                                                        <label htmlFor="N">아니오</label>
                                                    </div>
                                                </div> */}

                                                <div className="mb-5 items-center gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32">게시 여부</label>
                                                    <div className="flex items-center gap-4">
                                                        {/* Y 체크박스 */}
                                                        <label className="flex items-center gap-2 font-normal">
                                                            <input
                                                                type="radio"
                                                                className="form-radio hover:border-tta-bg/primary"
                                                                checked={formData.showFlag === 'Y'}
                                                                onChange={() => setFormData({ ...formData, showFlag: 'Y' })}
                                                            />
                                                            <span>예</span>
                                                        </label>
                                                        <ErrorMessage message={errors.showFlag} />
                                                        {/* N 체크박스 */}
                                                        <label className="flex items-center gap-2 font-normal">
                                                            <input
                                                                type="radio"
                                                                className="form-radio hover:border-tta-bg/primary"
                                                                checked={formData.showFlag === 'N'}
                                                                onChange={() => setFormData({ ...formData, showFlag: 'N' })}
                                                            />
                                                            <span>아니오</span>
                                                        </label>
                                                    </div>
                                                </div>

                                                <div className="mb-5 gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-32">
                                                        공지사항 상세
                                                    </label>
                                                    <div className="flex-1 bg-white">
                                                        <DEXT5Editor
                                                            id="content"
                                                            initData={formData.content}
                                                            config={{
                                                                HandlerUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL + '/api/v1/cnsut/web-editor',
                                                                ImageBaseUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL,
                                                            }}
                                                        />
                                                        <ErrorMessage message={errors.content} />
                                                    </div>
                                                </div>

                                                <div className="mb-5 gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-32">
                                                        첨부파일
                                                    </label>
                                                    <div className="flex w-full flex-col gap-4">
                                                        {formData.fileInfoResDTOs &&
                                                            formData.fileInfoResDTOs.length > 0 &&
                                                            formData.fileInfoResDTOs.map((file, index) => (
                                                                <div key={index} className="flex w-full items-center gap-4">
                                                                    <input
                                                                        type="text"
                                                                        className="form-input w-full max-w-[85%]" // 입력 필드 너비 제한
                                                                        value={file.fileName}
                                                                        readOnly
                                                                    />
                                                                    <button
                                                                        type="button"
                                                                        className="tta-btn tta-btn--md tta-btn-delete w-" // 버튼 너비 제한
                                                                        onClick={() => {
                                                                            setFormData((prev) => ({
                                                                                ...prev,
                                                                                deleteFileIds: [...prev.deleteFileIds, file.fileId],
                                                                                fileInfoResDTOs: prev.fileInfoResDTOs.filter((f) => f.fileId !== file.fileId),
                                                                            }));
                                                                            setFiles((prev) =>
                                                                                prev.filter((f, index) => index !== files.findIndex((existingFile) => existingFile.fileId === file.fileId))
                                                                            );
                                                                        }}
                                                                    >
                                                                        삭제
                                                                    </button>
                                                                </div>
                                                            ))}

                                                        <div className="flex items-center gap-2">
                                                            <input
                                                                type="file"
                                                                id="image"
                                                                className="hidden"
                                                                accept="image/*"
                                                                multiple
                                                                ref={fileInputRef}
                                                                onChange={(e) => {
                                                                    const files = e.target.files;
                                                                    if (files) {
                                                                        const newFiles = Array.from(files).map((file) => ({
                                                                            file,
                                                                            fileId: `${Date.now()}_${Math.random().toString(36).substring(2)}`,
                                                                        }));

                                                                        setFormData((prev) => ({
                                                                            ...prev,
                                                                            fileInfoResDTOs: [
                                                                                ...(prev.fileInfoResDTOs || []),
                                                                                ...newFiles.map(({ file, fileId }) => ({
                                                                                    fileId: Number(fileId),
                                                                                    fileName: file.name,
                                                                                })),
                                                                            ],
                                                                        }));

                                                                        // 새 파일들을 기존 파일 배열에 추가
                                                                        setFiles((prev) => [...prev, ...newFiles.map(({ file, fileId }) => Object.assign(file, { fileId }))]);
                                                                    }
                                                                    e.target.value = '';
                                                                }}
                                                            />
                                                            <div className="flex flex-col">
                                                                <div className="flex items-center gap-2">
                                                                    <label htmlFor="image" className="tta-btn tta-btn--md tta-btn-primary">
                                                                        파일 선택
                                                                    </label>
                                                                    {formData.fileInfoResDTOs && formData.fileInfoResDTOs.length === 0 && (
                                                                        <span className="text-sm text-gray-500">이미지 파일을 선택해주세요</span>
                                                                    )}
                                                                </div>
                                                                <ErrorMessage message={errors.files} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="mt-8 flex items-center justify-center gap-2">
                                                    {/* <button
                                                        type="button"
                                                        className="btn btn-primary text-nowrap"
                                                        onClick={() => {
                                                            setIsAnswerEditing(false);
                                                        }}
                                                    >
                                                        미리보기
                                                    </button> */}
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary"
                                                        onClick={() => {
                                                            fetchCreateNotice();
                                                        }}
                                                    >
                                                        저장
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="tta-btn tta-btn--md tta-btn-tertiary"
                                                        onClick={() => {
                                                            setIsAnswerEditing(false);
                                                            setErrors({});
                                                            handleResetForm();
                                                        }}
                                                    >
                                                        취소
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
