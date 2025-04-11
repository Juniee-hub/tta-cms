'use client';

import { CreateFormButton, DeleteFormButton, ListFormButton, SecondaryFormButton, UpdateFormButton } from '@/components/common/button/form';
import { EditButton, UnderlineButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import { ButtonFilter } from '@/components/common/search/button-filter';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { CreateQnARequest, DeleteQnARequest, GetQnARequest, GetQnAsRequest, UpdateQnARequest } from '@/types/advisorySystem/parameters';
import { GetQnAResponse, QnAs } from '@/types/advisorySystem/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import { useReactToPrint } from 'react-to-print';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import { CreateCmsQnaAnswerRequestDTO, UpdateCmsQnaAnswerRequestDTO, CreateCmsQnaAnswerRequestSchema, UpdateCmsQnaAnswerRequestSchema } from '@/types/apps/ict-advisory-system/QnA-manager/schema';
import LoadingDialog from '@/components/common/form/Loading';

interface RegisterFormData {
    boardId: number;
    answer: string;
    deleteFileIds: number[];
}

const processStatusList = [
    { value: '', label: '전체' },
    { value: '18', label: '답변대기' },
    { value: '17', label: '답변완료' },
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

const defaultAnswerData: RegisterFormData = {
    boardId: 0,
    answer: '',
    deleteFileIds: [],
};

const defaultFormData: GetQnAResponse = {
    boardId: 0,
    typeCd: 0,
    typeNm: '',
    title: '',
    content: '',
    creator: '',
    createdDate: '',
    answerList: [],
    files: [],
};

const defaultFilters = {
    processStatus: '',
    qnaType: '',
    title: '',
    creator: '',
};

let fixedFilters: GetQnAsRequest = defaultFilters;

const QnAManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<QnAs[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [filters, setFilters] = useState(defaultFilters);

    const [files, setFiles] = useState<File[]>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    // show/hide
    const [modal, setModal] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    const [registerFormData, setRegisterFormData] = useState<RegisterFormData>(defaultAnswerData);
    const [formData, setFormData] = useState<GetQnAResponse>(defaultFormData);

    const [answerData, setAnswerData] = useState<any>({ answer: '', answerId: 0, content: '' });

    const [isCreateCheckModal, setIsCreateCheckModal] = useState(false);
    const [isUpdateCheckModal, setIsUpdateCheckModal] = useState(false);
    const [isDeleteCheckModal, setIsDeleteCheckModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const contentRef = useRef<HTMLDivElement>(null);
    const reactToPrintFn = useReactToPrint({ contentRef });
    const [printAnswer, setPrintAnswer] = useState('');

    const { postGetQnAs, postDownloadQnAs, postGetQnA, postCreateQnA, postUpdateQnA, postDeleteQnA } = useApiAdvisorySystem();

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'processStatusName',
            title: '처리상태',
            width: 150,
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
            width: 250,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            width: 350,
            textAlign: 'left',
            render: (row) => <div className="whitespace-pre-wrap break-words">{row.title as ReactNode}</div>,
        },
        {
            accessor: 'creatorName',
            title: '작성자명',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-words">{row.creatorName as ReactNode}</div>,
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 150,
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0],
        },
        {
            accessor: 'manage',
            title: '답변달기',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center">
                    <EditButton onClick={() => handleRowClick(row)} text="답변달기" />
                </div>
            ),
        },
    ] as DataTableColumn<QnAs>[];

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreateCmsQnaAnswerRequestDTO | UpdateCmsQnaAnswerRequestDTO>({
        resolver: zodResolver(isEdit ? (UpdateCmsQnaAnswerRequestSchema as any) : (CreateCmsQnaAnswerRequestSchema as any)),
        defaultValues: {
            ...defaultFormData,
            ...defaultAnswerData,
        },
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(
        async (data) => {
            if (isEdit) {
                setIsUpdateCheckModal(true);
            } else {
                setIsCreateCheckModal(true);
            }
        },
        (errors) => {
            console.log('errors', errors);
            console.log('formData', formData);
        }
    );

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
            console.log('Error:', error);
        }
    };
    
    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFilters.processStatus = '';
        fixedFilters.qnaType = '';
        fetchQnAsData();
    }, []);


    const downloadQnAs = async () => {
        let reqDTO: GetQnAsRequest = {
            processStatus: fixedFilters.processStatus || '',
            qnaType: fixedFilters.qnaType || '',
            title: fixedFilters.title || '',
            creator: fixedFilters.creator || '',
        };

        setIsLoading(true);

        try {
            const response = await postDownloadQnAs(reqDTO);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = 'QnA 리스트.xlsx';
            }
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.log('Error:', error);
        }
        setIsLoading(false);
    };

    const fetchQnAData = async (boardId: number) => {
        let reqDTO: GetQnARequest = {
            boardId: boardId,
        };

        try {
            const response = await postGetQnA(reqDTO);
            setFormData(response);

            setFiles(response.files);

            if (response.answerList.length > 0) {
                const answer =
                    response.answerList.find((answer) => answer.answerId === Math.max(...response.answerList.map((a) => a.answerId))) || response.answerList.map[response.answerList.length - 1];

                setAnswerData({ answer: answer.answer, answerId: answer.answerId, content: answer.answer });
                setPrintAnswer(answer.answer);

                setIsEdit(true);
            }
            setModal(true);
        } catch (error) {
            setFormData({} as GetQnAResponse);
            console.log('Error:', error);
        }
    };

    const postCreateQnAanswer = async () => {
        const request: CreateQnARequest = {
            boardId: registerFormData.boardId,
            answer: registerFormData.answer,
        };

        try {
            await postCreateQnA(files, request);
            setModal(false);
        } catch (error) {
            console.log('Error:', error);
        }

        setModal(false);
        fetchQnAsData();
    };

    const postUpdateQnAanswer = async () => {
        setIsEdit(false);

        const request: UpdateQnARequest = {
            answerId: answerData.answerId,
            answer: answerData.answer,
            deleteFileIds: deleteFileIds,
        };

        try {
            await postUpdateQnA(files, request);
            setModal(false);
        } catch (error) {
            console.log('Error:', error);
        }

        setModal(false);
        fetchQnAsData();
    };

    const postDeleteQnAanswer = async () => {
        const request: DeleteQnARequest = {
            answerId: answerData.answerId,
        };

        try {
            await postDeleteQnA(request);
            setModal(false);
        } catch (error) {
            console.log('Error:', error);
        }

        setModal(false);
        fetchQnAsData();
    };

    const handleRowClick = (rowData: QnAs) => {
        // setIsEdit(true);
        setValue('boardId', rowData.boardId);
        fetchQnAData(rowData.boardId);
        registerFormData.boardId = rowData.boardId;
    };

    const handleCreateQnA = () => {
        setIsCreateCheckModal(false);
        setIsLoading(true);

        const editorContent = (window as any).DEXT5.getBodyValue('answer');
        registerFormData.answer = editorContent;

        postCreateQnAanswer();
        setIsEdit(false);
        setRegisterFormData({} as RegisterFormData);

        resetDataformat();
        setIsLoading(false);
    };

    const handleAnswerEdit = () => {
        setIsUpdateCheckModal(false);
        setIsLoading(true);

        const editorContent = (window as any).DEXT5.getBodyValue('answer');
        answerData.answer = editorContent;

        postUpdateQnAanswer();
        resetDataformat();
        setIsLoading(false);
    };

    const handleAnswerDelete = () => {
        setIsDeleteCheckModal(false);
        setIsLoading(true);

        postDeleteQnAanswer();

        resetDataformat();
        setIsLoading(false);
    };

    const handleSetFileDeleteIds = (fileId: number) => {
        setDeleteFileIds([...deleteFileIds, fileId]);
        setFiles((prevFiles) => prevFiles.filter((file: any) => file.fileId !== fileId));
    };

    const resetDataformat = () => {
        setTimeout(() => {
            setFormData({} as GetQnAResponse);
            setFiles([]);
            setDeleteFileIds([]);
            setRegisterFormData({} as RegisterFormData);
            setAnswerData({ answer: '', answerId: 0, content: '' });
            reset(defaultAnswerData);
        }, 200);
    };

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        fixedFilters.processStatus = '';
        fixedFilters.qnaType = '';
        setPage(1);
        fetchQnAsData();
    };

    useEffect(() => {
        fetchQnAsData();
    }, [page, fixedFilters.processStatus, fixedFilters.qnaType]);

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

    const handlePrint = () => {
        const editorContent = (window as any).DEXT5.getBodyValue('answer');
        setPrintAnswer(editorContent);
        setTimeout(() => {
            reactToPrintFn();
        }, 100);
    };

    return (
        <div className="panel mt-0">
            <>
                <SearchFilter
                    onSearch={handleSearch}
                    onReset={resetFilters}
                    initialFilters={defaultFilters}
                    additionalComponent={<SecondaryFormButton type="button" text="질문 목록 다운로드" onClick={downloadQnAs} />}
                >
                    <ButtonFilter
                        label="처리상태"
                        value={filters.processStatus}
                        options={processStatusList.map((col) => ({
                            label: col.label,
                            value: col.value,
                        }))}
                        onChange={(value) => {
                            setPage(1);
                            setFilters({ ...filters, processStatus: value });
                            fixedFilters.processStatus = value;
                        }}
                        // onChangeComplete={fetchQnAsData}
                    />
                    <ButtonFilter
                        label="분야"
                        value={filters.qnaType}
                        options={qnaTypeList.map((col) => ({
                            label: col.label,
                            value: col.value,
                        }))}
                        onChange={(value) => {
                            setPage(1);
                            setFilters({ ...filters, qnaType: value });
                            fixedFilters.qnaType = value;
                        }}
                        // onChangeComplete={fetchQnAsData}
                    />
                    <TextFilter label="제목" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>

                <DataTableWrapper columns={columns} data={recordsData} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />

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
                            <div className="flex min-h-screen items-center justify-center px-4" ref={contentRef}>
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 py-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setModal(false);
                                                resetDataformat();
                                            }}
                                        />
                                        <ModalTitle title="Q&A 관리 상세" />

                                        <form onSubmit={onSubmit}>
                                            <FormField.Input label="등록일" id="createdDate" type="text" value={formData.createdDate?.split('T')[0]} readOnly count={false} />

                                            <FormField.Input label="제목" id="title" type="text" value={formData.title} readOnly count={false} />

                                            <FormField.Input label="작성자명" id="creator" type="text" value={formData.creator} readOnly count={false} />

                                            <FormField.TextArea label="Q 질문" id="content_refine" value={formData.content} readOnly count={false} />

                                            <FormField.WebEditor
                                                label="A 답변"
                                                site="cnsut"
                                                name="answer"
                                                value={answerData?.answer || ''}
                                                editorConfig={{
                                                    id: 'answer',
                                                    initData: answerData?.answer || '',
                                                }}
                                                required
                                                error={errors.answer?.message}
                                                className="print:hidden"
                                            />

                                            <div id="printable-content" ref={contentRef} className="hidden justify-between gap-4 print:mb-4 print:flex">
                                                <label className="min-w-[6.25rem] text-sm font-semibold text-gray-700 dark:text-white" htmlFor="answer">
                                                    A 답변<span className="text-red-500"> *</span>
                                                </label>

                                                <div className="flex grow flex-col">
                                                    <div
                                                        id="editor-print-content"
                                                        className="cursor-not-allowed form-input form-textarea border border-gray-300 bg-[#f1f2f3] text-[16px] leading-relaxed text-black h-auto"
                                                        dangerouslySetInnerHTML={{
                                                            __html: printAnswer.replace(
                                                                /src="\/api\/v1\/web-editor\/image/g,
                                                                `src="${process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL}/api/v1/web-editor/image`
                                                            ) || '',
                                                        }}
                                                    />
                                                </div>
                                            </div>

                                            <FormField.FileAttachmentForm
                                                files={files}
                                                setFiles={setFiles}
                                                activeDeleteFile={activeDeleteFile}
                                                setActiveDeleteFile={setActiveDeleteFile}
                                                handleSetFileDeleteIds={handleSetFileDeleteIds}
                                                accept="*.*"
                                            />

                                            <div className="mt-8 flex w-full flex-col items-center justify-end gap-4 sm:flex-row">
                                                {/* <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row"> */}
                                                {/* <SecondaryFormButton type="button" text="인쇄" onClick={() => reactToPrintFn()} /> */}
                                                {/* <SecondaryFormButton type="button" text="답글 이메일 발송" /> */}
                                                {/* </div> */}

                                                <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                                                    <ListFormButton type="button" text="목록" onClick={() => setModal(false)} />
                                                    <SecondaryFormButton type="button" text="인쇄" onClick={handlePrint} />
                                                    <DeleteFormButton type="button" text="답변삭제" onClick={() => setIsDeleteCheckModal(true)} />
                                                    {formData?.answerList?.length > 0 ? (
                                                        <UpdateFormButton
                                                            type="submit"
                                                            text="답변수정"
                                                            onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'answer' })}
                                                        />
                                                    ) : (
                                                        <CreateFormButton
                                                            type="submit"
                                                            text="답변등록"
                                                            onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'answer' })}
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        </form>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal
                    isOpen={isCreateCheckModal}
                    onClose={() => setIsCreateCheckModal(false)}
                    onConfirm={handleCreateQnA}
                    type="create"
                    title="Q&A 답변 등록 확인"
                    message="Q&A 답변을 등록하시겠습니까?"
                />

                <CheckModal
                    isOpen={isUpdateCheckModal}
                    onClose={() => setIsUpdateCheckModal(false)}
                    onConfirm={handleAnswerEdit}
                    type="update"
                    title="Q&A 답변 수정 확인"
                    message="Q&A 답변을 수정하시겠습니까?"
                />

                <CheckModal
                    isOpen={isDeleteCheckModal}
                    onClose={() => setIsDeleteCheckModal(false)}
                    onConfirm={handleAnswerDelete}
                    type="delete"
                    title="Q&A 답변 삭제 확인"
                    message="Q&A 답변을 삭제하시겠습니까?"
                />

                <LoadingDialog isLoading={isLoading} />
            </>
        </div>
    );
};

export default QnAManagerListTable;
