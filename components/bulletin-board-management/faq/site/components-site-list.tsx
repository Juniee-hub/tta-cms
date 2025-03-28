'use client';

import { CreateFormButton, ListFormButton, UpdateFormButton, PreviouslyButton } from '@/components/common/button/form';
import { DeleteButton, EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { FaqFormSchema, FaqFormType, FaqUpdateFormSchema, FaqUpdateFormType } from '@/types/bulletin-board/schema';
import { CreateFaqRequest, DeleteBoardRequest, UpdateFaqRequest } from '@/types/parameters';
import { GetBoardsItem } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import LoadingDialog from '@/components/common/form/Loading';
import { useRouter } from 'next/navigation';
import { handleUpdateContent } from '@/components/common/validation/web-editor';

interface FaqListProps {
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

const ComponentsFaqList = ({ siteCodeId, title }: FaqListProps) => {
    const router = useRouter();

    const defaultParams = {
        turn: '',
        // division: '',
        title: '',
        user: '',
        author: '',
        faqClass: 0,
        startDate: '',
        endDate: '',
    };

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedBoardId, setSelectedBoardId] = useState<number>(0);
    const [isLoading, setIsLoading] = useState(false);

    // show/hide
    const [page, setPage] = useState(1);
    const pageSize = 10;

    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<GetBoardsItem[]>([]);
    const [openModal, setOpenModal] = useState<any>(false);

    const [formData, setFormData] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));

    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const { toast } = useToast();
    const { postGetAnswers, postGetBoards, postGetBoard, postDeleteBoard, postCreateFaq, postUpdateFaq, postGetFaqClass } = useApiPortals();
    const [isEdit, setIsEdit] = useState<boolean>(false);
    const [faqClasses, setFaqClasses] = useState<any>([]); // FAQ Class 목록 상태

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<FaqUpdateFormType | FaqFormType>({
        resolver: zodResolver(isEdit ? FaqUpdateFormSchema : FaqFormSchema),
        defaultValues: defaultParams,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const fetchFaqClasses = async () => {
        try {
            const response = await postGetFaqClass();
            setFaqClasses(response);
            console.log(response);
        } catch (error) {
            console.log('FAQ Class 데이터를 가져오는 중 오류가 발생했습니다:', error);
        }
    };

    const fetchBoardData = async (page: number, searchType = searchtype, keyword = fixedFilters.keyword) => {
        if (keyword === '' && searchType !== 'createdDate') {
            searchType = '';
        }

        if (searchType === 'createdDate' && (!startDate || !endDate)) {
            searchType = '';
            keyword = '';
        }

        const request = {
            siteCodeId: siteCodeId,
            boardType: 13,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            startDate: startDate ? new Date(startDate.getTime() + 9 * 60 * 60 * 1000).toISOString().split('T')[0] + 'T00:00:00' : null,
            endDate: endDate ? new Date(endDate.getTime() + 9 * 60 * 60 * 1000).toISOString().split('T')[0] + 'T23:59:59' : null,
        };

        try {
            const response = await postGetBoards(request, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);

            if (response.content && response.content.length > 0 && tempActiveFlag === 'N') {
                await tempActiveFlagChecker(response.content[0].boardId);
            }
        } catch (error) {
            console.log('Error fetching board data:', error);
        }
    };

    const handleGetBoard = async (boardId: number) => {
        const request = {
            boardId: boardId,
            siteCodeId: siteCodeId,
            boardType: 13,
            faqClass: null,
        };

        try {
            const response = await postGetBoard(request);
            return response;
        } catch (error) {
            console.log('Error fetching board details:', error);
            return null;
        }
    };

    const handleClickEditButton = useCallback(
        async (boardId: number) => {
            setIsEdit(true);

            try {
                const [boardDetails, answersResponse] = await Promise.all([handleGetBoard(boardId), postGetAnswers({ boardId })]);
                setFormData(boardDetails);

                const _faqClass = faqClasses.find((faq: any) => faq.faqClassNm === boardDetails?.faqClass);

                setValue('title', boardDetails?.title || '');
                setValue('faqClass', Number(_faqClass?.faqClassId));
                setValue('question', boardDetails?.content || '');
                setValue('answer', answersResponse[0]?.answer || '');

                if (boardDetails && answersResponse.length > 0) {
                    setFormData({
                        ...defaultParams,
                        ...boardDetails,
                        answer: answersResponse[0].answer,
                        answerId: answersResponse[0].answerId,
                        faqClass: _faqClass?.faqClassId,
                    });
                } else if (boardDetails) {
                    setFormData({
                        ...defaultParams,
                        ...boardDetails,
                        faqClass: _faqClass?.faqClassNm,
                    });
                }
                setOpenModal(true);
            } catch (error) {
                console.log('Error fetching data:', error);
            }
        },
        [faqClasses, handleGetBoard, postGetAnswers]
    );

    const handleCreate = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const request: CreateFaqRequest = {
            title: formData.title,
            question: formData.content,
            answer: formData.answer,
            faqClass: formData.faqClass,
        };

        try {
            await postCreateFaq(request);
            fetchBoardData(page);
        } catch (error) {
            console.log('Error creating faq:', error);
        }

        handleReset();
        setIsLoading(false);
    };

    const handleUpdate = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        const request: UpdateFaqRequest = {
            boardId: formData.boardId,
            title: formData.title,
            question: formData.content,
            answer: formData.answer,
            faqClass: formData.faqClass,
            answerId: formData.answerId,
        };

        try {
            await postUpdateFaq(request);
            fetchBoardData(page);
        } catch (error) {
            console.log('Error updating faq:', error);
        }

        handleReset();
        setIsLoading(false);
    };

    const handleDelete = async () => {
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        const request: DeleteBoardRequest = {
            boardId: selectedBoardId,
        };

        try {
            await postDeleteBoard(request);
            fetchBoardData(page);
        } catch (error) {
            console.log('Error deleting faq:', error);
        }

        handleReset();
        setIsLoading(false);
    };

    const onSubmit = handleSubmit(async (data) => {
        console.log(formData);
        if (isEdit) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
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
        router.push('/apps/bulletin-board-management/faq');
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
            reset({});
        }, 200);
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
        fetchFaqClasses();
    }, []);

    useEffect(() => {
        fetchBoardData(page);
    }, [page]);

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
            sortable: false,
            textAlign: 'center',
        },
        {
            accessor: 'faqClass',
            title: '구분',
            width: 150,
            sortable: false,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div className='text-center'>제목</div>,
            sortable: false,
            width: 350,
            textAlign: 'left',
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep" title={row.title}>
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
            accessor: 'action',
            title: '관리',
            width: 150,
            sortable: false,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center gap-2">
                    {siteCodeId === 2 && (
                        <DeleteButton
                            text="삭제"
                            onClick={() => {
                                setSelectedBoardId(row.boardId);
                                setIsDeleteModalOpen(true);
                            }}
                        />
                    )}
                    <EditButton text="수정" onClick={() => handleClickEditButton(row.boardId)} disabled={tempActiveFlag === 'N'} />
                </div>
            ),
        },
    ] as DataTableColumn<GetBoardsItem>[];



    const [tempActiveFlag, setTempActiveFlag] = useState<string>('N');
    useEffect(() => {
        if (siteCodeId === 2) {
            setTempActiveFlag('Y');
        }
    }, []);

    const tempActiveFlagChecker = async (boardId: number) => {
        const request = {
            boardId: boardId,
            siteCodeId: siteCodeId,
            boardType: 13,
            faqClass: null,
        };

        try {
            await postGetBoard(request);
            setTempActiveFlag('Y');
        } catch (error) {
            console.log('Error fetching board details:', error);
        }
    }




    return (
        <div className="panel mt-0">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={
                <div className="flex gap-2">
                    <PreviouslyButton text="이전으로" onClick={handleBack} />
                    <RegisterButton onClick={() => setOpenModal(true)} />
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
                <Dialog as="div" open={openModal} onClose={handleReset} className="relative z-50">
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
                                <Dialog.Panel className="panel w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton handleCloseModal={handleReset} />
                                    <ModalTitle title={`FAQ ${isEdit ? '수정' : '등록'}`} />

                                    <form onSubmit={onSubmit}>
                                        <FormField.Select
                                            label="구분"
                                            name="faqClass"
                                            value={formData.faqClass || ''}
                                            options={faqClasses.map((faq: any) => ({ label: faq.faqClassNm, value: faq.faqClassId }))}
                                            onChange={(value) => {
                                                setValue('faqClass', value);
                                                setFormData({ ...formData, faqClass: value });
                                            }}
                                            required
                                            error={errors.faqClass?.message}
                                        />

                                        <FormField.Input
                                            label="제목"
                                            name="title"
                                            value={formData.title || ''}
                                            onChange={(e) => {
                                                setValue('title', e.target.value);
                                                setFormData({ ...formData, title: e.target.value });
                                            }}
                                            required
                                            error={errors.title?.message}
                                            maxLength={300}
                                        />

                                        <FormField.TextArea
                                            label="Q 질문"
                                            name="question"
                                            value={formData.content || ''}
                                            onChange={(e) => {
                                                setValue('question', e.target.value);
                                                setFormData({ ...formData, content: e.target.value });
                                            }}
                                            required
                                            error={errors.question?.message}
                                        />

                                        <FormField.WebEditor
                                            label="A 답변"
                                            name="answer"
                                            value={formData.answer || ''}
                                            setValue={setValue}
                                            site="portal"
                                            editorConfig={{
                                                id: 'answer',
                                                initData: formData.answer,
                                            }}
                                            required
                                            error={errors.answer?.message}
                                        />

                                        <div className="mt-8 flex items-center justify-end gap-2">
                                            <ListFormButton text="목록" className="btn btn-outline-dark" onClick={handleReset} />
                                            {isEdit ? <UpdateFormButton text="수정" type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'answer' })}/> : 
                                                <CreateFormButton text="등록" type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'answer' })}/>}
                                        </div>
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreate} type="create" />
            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdate} type="update" />
            <CheckModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={() => {
                    if (selectedBoardId) {
                        handleDelete();
                        setSelectedBoardId(0);
                        setIsDeleteModalOpen(false);
                    }
                }}
                type="delete"
            />

            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default ComponentsFaqList;
