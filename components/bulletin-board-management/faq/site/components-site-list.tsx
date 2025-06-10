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
import { useApiPortals } from '@/services/portals';
import { FaqFormSchema, FaqFormType, FaqUpdateFormSchema, FaqUpdateFormType } from '@/types/bulletin-board/schema';
import { CreateFaqRequest, DeleteBoardRequest, UpdateFaqRequest, UpdateBoardShowFlagRequest } from '@/types/parameters';
import { GetBoardsItem } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import LoadingDialog from '@/components/common/form/Loading';
import { useRouter } from 'next/navigation';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import { boardType } from '@/components/bulletin-board-management/faq/components-faq-list';

interface FaqListProps {
    siteCodeId: number;
    title: string;
}

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'creator', title: '작성자 ID' },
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
        potShowFlag: 'Y',
        pinnedFlag: 'N' as 'Y' | 'N',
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

    const { postGetAnswers, postGetBoards, postGetBoard, postDeleteBoard, postCreateFaq, postUpdateFaq, postGetFaqClass, postUpdateBoardShowFlag } = useApiPortals();
    const [isEdit, setIsEdit] = useState<boolean>(false);
    const [faqClasses, setFaqClasses] = useState<any>([]); // FAQ Class 목록 상태

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<FaqUpdateFormType | FaqFormType>({
        resolver: siteCodeId === 2 ? zodResolver(isEdit ? FaqUpdateFormSchema : FaqFormSchema) : undefined,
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
                // setFormData(boardDetails);

                const _faqClass = faqClasses.find((faq: any) => faq.faqClassNm === boardDetails?.faqClass);
                // console.log(1111, _faqClass);
                // console.log(1111, boardDetails);

                setValue('title', boardDetails?.title || '');
                setValue('faqClass', Number(_faqClass?.faqClassId));
                setValue('question', boardDetails?.content || '');
                setValue('answer', answersResponse[0]?.answer || '');
                setValue('pinnedFlag', boardDetails?.pinnedFlag as 'Y' | 'N');

                if (boardDetails && answersResponse.length > 0) {
                    setFormData({
                        ...defaultParams,
                        ...boardDetails,
                        answer: answersResponse[0].answer,
                        answerId: answersResponse[0].answerId,
                        faqClass: _faqClass?.faqClassId,
                        potShowFlag: boardDetails?.potShowFlag || "Y",
                    });
                } else if (boardDetails) {
                    setFormData({
                        ...defaultParams,
                        ...boardDetails,
                        faqClass: _faqClass?.faqClassId,
                        potShowFlag: boardDetails?.potShowFlag || "Y",
                    });
                }

                if (!boardDetails) {
                    tempToolTip();
                } else {
                    setOpenModal(true);
                }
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
            potShowFlag: formData.potShowFlag,
            pinnedFlag: formData.pinnedFlag,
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
            potShowFlag: formData.potShowFlag,
            pinnedFlag: formData.pinnedFlag,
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
                setIsUpdateModalOpen(true);
            } else {
                setIsCreateModalOpen(true);
            }
        }
    },(errors) => {
        console.log('errors', errors);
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
            render: (row) => {
                if(row.rowNum){
                  return row.rowNum;
                }else{
                  return (
                    <div className="flex items-center justify-center">
                      <img src={"/cms/assets/pin.svg"} alt="loading" className="w-4 h-4" />
                    </div>
                  )
                }
              },
        },
        {
            accessor: 'faqClass',
            title: '구분',
            width: 150,
            sortable: false,
            textAlign: 'center',
            render: (row) => row.faqClass || '-',
        },
        {
            accessor: 'title',
            title: <div className='text-center'>질문</div>,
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
            title: '작성자 ID',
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
                    <EditButton
                        text="수정"
                        onClick={() => {
                            setSelectedBoardId(row.boardId);
                            handleClickEditButton(row.boardId);
                        }}
                    />
                </div>
            ),
        },
    ] as DataTableColumn<GetBoardsItem>[];

    const tempToolTip = () => {
        alert("관리 부분은 API 개발/수정 후 기능 추가 예정입니다.");
    };

    return (
        <div className="panel mt-0">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={
                <div className="flex gap-2">
                    <PreviouslyButton text="이전으로" onClick={handleBack} />
                    {siteCodeId === 2 && <RegisterButton onClick={() => setOpenModal(true)} />}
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
                                    <ModalTitle title={`${title} FAQ ${isEdit ? '수정' : '등록'}`} />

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
                                            required={siteCodeId === 2}
                                            error={errors.faqClass?.message}
                                            disabled={siteCodeId !== 2}
                                        />

                                        <FormField.Radio
                                            label="표출 여부"
                                            name="potShowFlag"
                                            value={formData.potShowFlag || 'Y'}
                                            options={[
                                                { label: '표출', value: 'Y' },
                                                { label: '미표출', value: 'N' },
                                            ]}
                                            onChange={(value) => {
                                                setFormData({ ...formData, potShowFlag: value });
                                            }}
                                            required={true}
                                        />

                                        <FormField.Radio
                                            label="상단고정"
                                            name="pinnedFlag"
                                            value={formData.pinnedFlag || 'N'}
                                            options={[
                                                { label: '고정', value: 'Y' },
                                                { label: '미고정', value: 'N' },
                                            ]}
                                            onChange={(value) => {
                                                setValue('pinnedFlag', value);
                                                setFormData({ ...formData, pinnedFlag: value });
                                            }}
                                            required={true}

                                        />

                                        <FormField.TextArea
                                            label="Q 질문"
                                            name="title"
                                            value={formData.title || ''}
                                            onChange={(e) => {
                                                setValue('title', e.target.value);
                                                setValue('question', e.target.value);
                                                setFormData({ ...formData, title: e.target.value, content: e.target.value });
                                            }}
                                            required={siteCodeId === 2}
                                            error={errors.title?.message}
                                            maxLength={300}
                                            // disabled={siteCodeId !== 2}
                                            readOnly={siteCodeId !== 2}
                                            count={siteCodeId === 2}
                                        />

                                        {/* {siteCodeId === 2 ? (
                                            <FormField.TextArea
                                                label="Q 질문"
                                                name="question"
                                                value={formData.content || ''}
                                                onChange={(e) => {
                                                    setValue('question', e.target.value);
                                                    setFormData({ ...formData, content: e.target.value });
                                                }}
                                                required={siteCodeId === 2}
                                                error={errors.question?.message}
                                                disabled={siteCodeId !== 2}
                                            />
                                        ) : (
                                            <FormField.WebEditor
                                                label="Q 질문"
                                                name="question"
                                                value={formData.content || ''}
                                                site="portal"
                                                editorConfig={{
                                                    id: 'question',
                                                    initData: formData.content,
                                                }}
                                                required={siteCodeId === 2}
                                                readOnly={siteCodeId !== 2}
                                            />
                                        )} */}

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
                                            required={siteCodeId === 2}
                                            error={errors.answer?.message}
                                            readOnly={siteCodeId !== 2}
                                        />

                                        <div className="mt-8 flex items-center justify-end gap-2">
                                            <ListFormButton text="목록" className="btn btn-outline-dark" onClick={handleReset} />
                                            {siteCodeId !== 2 ? <UpdateFormButton text="수정" type="submit"/> : 
                                                isEdit ? <UpdateFormButton text="수정" type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'answer' })}/> : 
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

            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={siteCodeId !== 2 ? handleUpdateBoardShowFlag : handleUpdate} type="update" />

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
