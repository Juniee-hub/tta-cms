'use client';

import { CreateFormButton, ListFormButton, PreviouslyButton, UpdateFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiPortals } from '@/services/portals';
import { QnaCreateFormSchema, QnaCreateFormType, QnaUpdateFormSchema, QnaUpdateFormType } from '@/types/bulletin-board/schema';
import { GetBoardsItem } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Fragment, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import LoadingDialog from '@/components/common/form/Loading';
import { useRouter } from 'next/navigation';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import { boardType } from '@/components/bulletin-board-management/qna/components-qna-list';
import { UpdateBoardShowFlagRequest } from '@/types/parameters';

interface QnAListProps {
    siteCodeId: number;
    title: string;
}

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'creator', title: '작성자' },
    { accessor: 'creatorNm', title: '작성자명' },
    { accessor: 'content', title: '내용' },
    { accessor: 'createdDate', title: '등록일' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    category: '',
};

let fixedFilters = defaultFilters;

const ComponentsList = ({ siteCodeId, title }: QnAListProps) => {
    const router = useRouter();

    const defaultParams = {
        boardId: 0,
        siteNameEng: '',
        boardType: 0,
        title: '',
        content: '',
        faqClass: 0,
        processStatus: 0,
        faqClassName: '',
        processStatusName: '',
        secretFlag: '',
        potShowFlag: '',
        createdDate: '',
        updatedDate: '',
        creator: '',
        updaterName: '',
        fileId: 0,
        fileName: '',
        startDate: '',
        endDate: '',
        answer: '',
    };

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    // const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<GetBoardsItem[]>([]);
    const [openModal, setOpenModal] = useState<any>(false);

    const { postGetBoards, postGetBoard, postDeleteBoard, postGetAnswers, postUpdateAnswer, postCreateQnaAnswers, postUpdateBoardShowFlag } = useApiPortals();

    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const [isEdit, setIsEdit] = useState(false);
    const [selectedBoardId, setSelectedBoardId] = useState<number>(0);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const [formData, setFormData] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const [files, setFiles] = useState<File[]>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<QnaCreateFormType | QnaUpdateFormType>({
        resolver: siteCodeId === 2 ? zodResolver(isEdit ? QnaUpdateFormSchema : QnaCreateFormSchema) : undefined,
        defaultValues: defaultParams as any,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const fetchBoardData = async (page: number, searchType = searchtype, keyword = filters.keyword) => {
        if (keyword === null) {
            setSearchType(null);
            searchType = null;
        }
        if (searchType === 'createdDate' && (!startDate || !endDate)) {
            setSearchType(null);
            searchType = null;
        }

        const request = {
            siteCodeId: siteCodeId,
            boardType: 14,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            startDate: startDate ? new Date(startDate.getTime() + 9 * 60 * 60 * 1000).toISOString().split('T')[0] + 'T00:00:00' : null,
            endDate: endDate ? new Date(endDate.getTime() + 9 * 60 * 60 * 1000).toISOString().split('T')[0] + 'T23:59:59' : null,
        };

        try {
            const response = await postGetBoards(request, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error fetching board data:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchBoardData(page);
    }, []);

    const handleGetBoard = async (boardId: number) => {
        const request = {
            boardId: boardId,
            siteCodeId: siteCodeId,
            boardType: 14,
            faqClass: null,
        };

        try {
            const response = await postGetBoard(request);
            setFiles(response.files);
            return response;
        } catch (error) {
            console.log('Error fetching board details:', error);
        }
    };

    const handleClickEditButton = async (boardId: number) => {
        try {
            const [boardDetails, answersResponse] = await Promise.all([handleGetBoard(boardId), postGetAnswers({ boardId })]);
            const answer = answersResponse.find((answer) => answer.answerId === Math.max(...answersResponse.map((a) => a.answerId)));
            setValue('answer', answer?.answer || '');

            if (boardDetails && answersResponse.length > 0) {
                setFormData({
                    ...defaultParams,
                    ...boardDetails,
                    answerId: answersResponse[0].answerId,
                    answer: answer?.answer || '',
                });
                setIsEdit(true);
            } else {
                // 답변이 없는 경우
                setFormData({
                    ...defaultParams,
                    ...boardDetails,
                    answer: '',
                });
                setIsEdit(false);
            }
            
            if (!boardDetails) {
                tempToolTip();
            } else {
                setOpenModal(true);
            }
        } catch (error) {
            console.log('Error fetching data:', error);
        }
    };

    const handleCreate = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const request = {
            boardId: formData.boardId,
            answer: formData.answer,
        };

        try {
            await postCreateQnaAnswers(files, request);
        } catch (error) {
            console.log('Error:', error);
        }

        fetchBoardData(page);
        handleReset();
        setIsLoading(false);
    };

    // const handleUpdate = async () => {
    //     setIsUpdateModalOpen(false);
    //     setIsLoading(true);

    //     const request = {
    //         answerId: formData.answerId,
    //         answer: formData.answer,
    //     };

    //     try {
    //         await postUpdateAnswer(request);
    //     } catch (error) {
    //         console.log('Error:', error);
    //     }

    //     fetchBoardData(page);
    //     handleReset();
    //     setIsLoading(false);
    // };

    const handleDelete = async () => {
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        const request = {
            boardId: selectedBoardId,
        };

        try {
            await postDeleteBoard(request);
        } catch (error) {
            console.log('Error delete board details:', error);
        }

        fetchBoardData(page);
        handleReset();
        setIsLoading(false);
    };
    
    const handleUpdateBoardShowFlag = async () => {

        setIsUpdateModalOpen(false);
        setIsLoading(true);
        handleReset();

        const request: UpdateBoardShowFlagRequest = {
            boardId: selectedBoardId,
            boardType: boardType,
            siteCodeId: siteCodeId,
            potShowFlag: formData.potShowFlag,
        };

        try {
            await postUpdateBoardShowFlag(request);
            fetchBoardData(page);
        } catch (error) {
            console.log('Error updating board show flag:', error);
        }

        setIsLoading(false);
    }

    const onSubmit = handleSubmit(async (data) => {
        if (siteCodeId !== 2) {
            setIsUpdateModalOpen(true);
        } else {
            if (isEdit) {
                // setIsUpdateModalOpen(true);
            } else {
                setIsCreateModalOpen(true);
            }
        }
    });

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };

        if (page === 1) {
            fetchBoardData(page);
        } else {
            setPage(1);
        }
    };

    const handleBack = () => {
        router.push('/apps/bulletin-board-management/q&a');
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        fetchBoardData(page);
    };

    const handleReset = () => {
        setOpenModal(false);

        setTimeout(() => {
            setIsEdit(false);
            setFormData(JSON.parse(JSON.stringify(defaultParams)));
            setSelectedBoardId(0);

            setValue('answer', '');
            reset({});
        }, 200);
    };

    const handleSetFileDeleteIds = (fileId: number) => {
        setDeleteFileIds([...deleteFileIds, fileId]);
        setFiles((prevFiles) => prevFiles.filter((file: any) => file.fileId !== fileId));
    };


    useEffect(() => {
        if (filters.searchType === 'createdDate') {
            setStartDate(new Date());
            setEndDate(new Date());
        } else {
            setStartDate(null);
            setEndDate(null);
        }
    }, [filters.searchType]);

    useEffect(() => {
        fetchBoardData(page);
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        if (resetfilters) {
            fetchBoardData(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'processStatus',
            title: '처리상태',
            width: 150,
            textAlign: 'center',
            render: ({ processStatus }: any) => <span className={`${processStatus === '답변완료' ? 'text-blue-600' : 'text-red-600'}`}>{processStatus}</span>,
        },
        {
            accessor: 'title',
            title: '제목',
            width: 350,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep text-left" title={row.title}>
                    {row.title}
                </div>
            ),
        },
        {
            accessor: 'creator',
            title: '작성자',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'creatorNm',
            title: '작성자명',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 150,
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'potShowFlag',
            title: '표출 여부',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center gap-2">
                    {siteCodeId === 2 && (
                        <>
                            <DeleteButton
                                text="삭제"
                                onClick={() => {
                                    setSelectedBoardId(row.boardId);
                                    setIsDeleteModalOpen(true);
                                }}
                            />
                            {row.processStatus === '답변완료' ? 
                                <EditButton text="답변확인" onClick={() => handleClickEditButton(row.boardId)} /> : 
                                <EditButton text="답변등록" onClick={() => handleClickEditButton(row.boardId)} />}
                        </>
                    )}

                    {siteCodeId !== 2 && (
                        <>
                            <EditButton
                                text="수정"
                                onClick={() => {
                                    setSelectedBoardId(row.boardId);
                                    handleClickEditButton(row.boardId);
                                }}
                            />
                        </>
                    )}
                </div>
            ),
        },
        // {
        //     accessor: 'action1',
        //     title: '관리',
        //     width: 100,
        //     textAlign: 'center',
        //     render: (row) => (
        //         <DeleteButton
        //             text="삭제"
        //             onClick={() => {
        //                 setSelectedBoardId(row.boardId);
        //                 setIsDeleteModalOpen(true);
        //             }}
        //         />
        //     ),
        // },
    ] as any;

    const tempToolTip = () => {
        alert("관리 부분은 API 개발/수정 후 기능 추가 예정입니다.");
    };

    return (
        <div className="panel mt-0">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={
                <div className="flex gap-2">
                    <PreviouslyButton text="이전으로" onClick={handleBack} />
                </div>
            }>
                <SearchConditionFilter
                    searchType={filters.searchType}
                    keyword={filters.keyword}
                    options={cols}
                    onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                    onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                    onKeyPress={handleKeyPress}
                    DateParams={['createdDate']}
                    startDate={startDate?.toISOString()}
                    endDate={endDate?.toISOString()}
                    onStartDateChange={(value) => setStartDate(new Date(value))}
                    onEndDateChange={(value) => setEndDate(new Date(value))}
                />
            </SearchFilter>

            <DataTableWrapper data={recordsData} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

            <Transition appear show={openModal} as={Fragment}>
                <Dialog as="div" open={openModal} onClose={handleReset}>
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                <Dialog.Panel className="panel w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton handleCloseModal={handleReset} />
                                    <ModalTitle title={isEdit ? `${title} 답변수정` : `${title} 답변등록`} />

                                    <form onSubmit={onSubmit}>
                                        <FormField.Input
                                            label="등록일"
                                            id="createdDate"
                                            type="text"
                                            value={formData.createdDate?.split('T')[0]}
                                            readOnly
                                            count={false}
                                        />

                                        <FormField.Input
                                            label="제목"
                                            id="title"
                                            type="text"
                                            value={formData.title}
                                            readOnly
                                            count={false}
                                        />

                                        <FormField.Input
                                            label="작성자"
                                            id="creator"
                                            type="text"
                                            value={formData.creator}
                                            readOnly
                                            count={false}
                                        />

                                        {siteCodeId !== 2 && (
                                            <FormField.Radio
                                                label="표출 여부"
                                                name="potShowFlag"
                                                value={formData.potShowFlag || 'Y'}
                                                options={[
                                                    { label: '표출함', value: 'Y' },
                                                    { label: '표출안함', value: 'N' },
                                                ]}
                                                onChange={(value) => {
                                                    setFormData({ ...formData, potShowFlag: value });
                                                }}
                                                required={true}
                                            />
                                        )}

                                        <FormField.TextArea
                                            label="Q 질문"
                                            id="content"
                                            value={formData.content}
                                            readOnly
                                            count={false}
                                        />

                                        {/* <FormField.TextArea
                                            label="A 답변"
                                            id="answer"
                                            value={formData.answer}
                                            placeholder="답변을 입력해주세요"
                                            onChange={(e) => {
                                                setFormData({
                                                    ...formData,
                                                    answer: e.target.value,
                                                });
                                                setValue('answer', e.target.value);
                                            }}
                                            required
                                            maxLength={1300}
                                            error={errors.answer?.message}
                                            disabled={isEdit}
                                            readOnly={isEdit}
                                        /> */}

                                        <FormField.WebEditor
                                            label="A 답변"
                                            name="answer"
                                            value={formData.answer || ''}
                                            placeholder="답변을 입력해주세요"
                                            setValue={setValue}
                                            site="portal"
                                            editorConfig={{
                                                id: 'answer',
                                                initData: formData.answer,
                                            }}
                                            required
                                            readOnly={isEdit || siteCodeId !== 2}
                                            error={errors.answer?.message}
                                        />

                                        <FormField.FileAttachmentForm
                                            files={files}
                                            setFiles={setFiles}
                                            activeDeleteFile={activeDeleteFile}
                                            setActiveDeleteFile={setActiveDeleteFile}
                                            handleSetFileDeleteIds={handleSetFileDeleteIds}
                                            readOnly={isEdit || siteCodeId !== 2}
                                        />

                                        <div className="mt-8 flex items-center justify-end gap-2">
                                            <ListFormButton text="목록" className="btn btn-outline-dark" onClick={handleReset} />
                                            {/* {isEdit && <UpdateFormButton text="답변수정" type="submit" />} */}
                                            {siteCodeId !== 2 ? <UpdateFormButton text="수정" type="submit" /> : 
                                                isEdit ? undefined : 
                                                <CreateFormButton text="답변등록" type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'answer' })}/>}
                                        </div>
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreate} type="create" />

            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateBoardShowFlag} type="update" />

            <CheckModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={() => {
                    if (selectedBoardId) {
                        handleDelete();
                        setSelectedBoardId(0);
                    }
                }}
                type="delete"
            />

            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default ComponentsList;
