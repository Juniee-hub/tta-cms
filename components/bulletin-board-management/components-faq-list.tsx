'use client';

import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { FaqFormType } from '@/types/bulletin-board/schema';
import { Answer, GetBoardsItem } from '@/types/portals/types';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { DeleteButton, EditButton } from '../common/datatable/button';
import RegisterButton from '../common/datatable/register-button';
import SearchFilter from '../common/search/search-form';
import { SearchConditionFilter } from '../common/search/searchtype-filter';
import TableEmpty from '../TableEmpty';
import ComponentsFaqEdit from './components-faq-edit';
import ComponentsFaqRegister from './components-faq-register';

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'creator', title: '등록자' },
    { accessor: 'creatorNm', title: '등록자명' },
    { accessor: 'content', title: '내용' },
    { accessor: 'createdDate', title: '등록일' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    category: '',
};

let fixedFilters = defaultFilters;

const ComponentsFaqList = () => {
    // const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultParams = {
        turn: '',
        // division: '',
        title: '',
        user: '',
        author: '',
        faqClass: '',
        startDate: '',
        endDate: '',
    };

    // show/hide
    const [page, setPage] = useState(1);
    const pageSize = 20; // Number of rows per page
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<GetBoardsItem[]>([]);
    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [addContactModal, setAddContactModal] = useState<boolean>(false);
    const [date1, setDate1] = useState<any>('2024-11-12');
    const [date, setDate] = useState<any>('2024-11-13');
    // const [modal2, setModal2] = useState(false);
    const [search, setSearch] = useState('');
    // const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
    //     columnAccessor: 'id',
    //     direction: 'asc',
    // });
    // const [delBoardId, setDelBoardId] = useState<number>(0);
    // const [checkmodal, setModalCheck] = useState(false);
    // const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [updateModal, setUpdateModal] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    // const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const { toast } = useToast();
    const { postGetAnswers, postGetBoards, postGetBoard, postDeleteBoard, postCreateFaq, postUpdateFaq, postGetFaqClass } = useApiPortals();
    const [modeEdit, setModeEdit] = useState<boolean>(false);
    const [faqClasses, setFaqClasses] = useState<any>([]); // FAQ Class 목록 상태

    const fetchBoardData = async (page: number, searchType = searchtype, keyword = search) => {
        // setDeleteMode(false);
        setCreateMode(false);

        if (keyword === '' && searchType !== 'createdDate') {
            searchType = '';
        }

        if (searchType === 'createdDate' && (!startDate || !endDate)) {
            searchType = '';
            keyword = '';
        }

        const requestData = {
            siteCodeId: 2,
            boardType: 13,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            startDate: startDate ? new Date(startDate.getTime() + 9 * 60 * 60 * 1000).toISOString().split('T')[0] + 'T00:00:00' : null,
            endDate: endDate ? new Date(endDate.getTime() + 9 * 60 * 60 * 1000).toISOString().split('T')[0] + 'T23:59:59' : null,
        };

        try {
            const response = await postGetBoards(requestData, page - 1, pageSize);
            const sortedResponse = response.content.map((data, index) => ({
                ...data,
                order: response.totalElements - (page - 1) * pageSize - index, // 역순으로 매기기
            }));
            setRecordsData(sortedResponse);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching board data:', error);
        }
    };

    useEffect(() => {
        if (searchtype === 'createdDate') {
            setStartDate(new Date());
            setEndDate(new Date());
            setSearch('');
        } else {
            setStartDate(null);
            setEndDate(null);
        }
    }, [searchtype]);

    const handleGetBoard = async (boardId: number) => {
        try {
            const response = await postGetBoard({
                boardId: boardId,
                siteCodeId: 2,
                boardType: 13,
                faqClass: null,
            });
            return response;
        } catch (error) {
            console.error('Error fetching board details:', error);
        }
    };
    const handleDeleteBoard = async (boardId: number) => {
        // setModalCheck(false);
        // setDelBoardId(0);
        try {
            await postDeleteBoard({
                boardId: boardId,
            });
            fetchBoardData(page);
            toast({ title: 'Delete Success' });
        } catch (error) {
            console.error('Error delete board details:', error);
        }
    };

    // const [answers, setAnswers] = useState<Answer[]>([]);
    // const [answersDetail, setAnswersDetail] = useState<Answer>();

    const handleTitleClick = useCallback(
        async (boardId: number) => {
            try {
                const [boardDetails, answersResponse] = await Promise.all([handleGetBoard(boardId), postGetAnswers({ boardId })]);
                setModeEdit(true);

                const _faqClass = faqClasses.find((faq: any) => faq.faqClassNm === boardDetails?.faqClass);
                if (boardDetails && answersResponse.length > 0) {
                    setParams({
                        ...defaultParams,
                        ...boardDetails,
                        answer: answersResponse[0].answer,
                        answerId: answersResponse[0].answerId,
                        faqClass: _faqClass?.faqClassId,
                    });
                    setDate1(new Date(boardDetails.createdDate));
                    setDate(new Date(boardDetails.updatedDate));
                } else if (boardDetails) {
                    setParams({
                        ...defaultParams,
                        ...boardDetails,
                        faqClass: _faqClass?.faqClassNm,
                    });
                    setDate1(new Date(boardDetails.createdDate));
                }
                setUpdateModal(true);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        },
        [faqClasses, handleGetBoard, postGetAnswers]
    );

    const openAddBoard = () => {
        // setModalCheck(false);
        setAddContactModal(!addContactModal);
        setParams(JSON.parse(JSON.stringify(defaultParams)));
    };

    const openUpdatePublication = () => {
        setUpdateModal(false);
        setAddContactModal(false);
    };

    const handleAdd = async (data: FaqFormType) => {
        // setModalCheck(false);
        setAddContactModal(!addContactModal);
        // setDeleteMode(false);
        setCreateMode(false);

        try {
            await postCreateFaq({
                title: data.title,
                question: data.question,
                answer: data.answer,
                faqClass: Number(data.faqClass),
            });

            fetchBoardData(page);
            toast({
                title: 'Create Success',
            });
        } catch (error) {
            console.error('Error creating FAQ:', error);
        }
    };

    const handleEdit = async (data: FaqFormType) => {
        // setModalCheck(false);
        // setDeleteMode(false);
        setCreateMode(false);

        try {
            await postUpdateFaq({
                boardId: params.boardId,
                title: data.title,
                question: data.question,
                answerId: params.answerId,
                answer: data.answer,
                faqClass: Number(data.faqClass),
            });

            setUpdateModal(!updateModal);
            fetchBoardData(page);
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.error('Error updating FAQ:', error);
        }
    };

    const fetchFaqClasses = async () => {
        try {
            const response = await postGetFaqClass();
            setFaqClasses(response);
        } catch (error) {
            console.error('FAQ Class 데이터를 가져오는 중 오류가 발생했습니다:', error);
        }
    };

    useEffect(() => {
        fetchFaqClasses();
    }, []);

    useEffect(() => {
        fetchBoardData(page);
    }, [page]);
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

    useEffect(() => {
        if (resetfilters) {
            fetchBoardData(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <SearchConditionFilter
                        searchType={filters.searchType}
                        keyword={filters.keyword}
                        options={cols}
                        onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                        onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <RegisterButton
                    onClick={() => {
                        setCreateMode(true);
                        openAddBoard();
                    }}
                />

                <div className="datatables">
                    <DataTable<Answer>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={recordsData as any[]}
                        emptyState={<TableEmpty />}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '순번',
                                width: 75,
                                sortable: false,
                                // hidden: hideCols.includes('rowNum'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'faqClass',
                                title: '구분',
                                width: 150,
                                sortable: false,
                                // hidden: hideCols.includes('faqClass'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: <div style={{ textAlign: 'center' }}>제목</div>,
                                width: 250,
                                sortable: false,
                                textAlign: 'left',
                                // hidden: hideCols.includes('title'),
                            },
                            {
                                accessor: 'manage',
                                title: '관리',
                                width: 125,
                                textAlign: 'center',
                                render: ({ boardId }: any) => (
                                    <div className="flex justify-center gap-4">
                                        <DeleteButton
                                            text="삭제"
                                            onClick={() => {
                                                handleDeleteBoard(boardId);
                                            }}
                                        />
                                        <EditButton text="수정" onClick={() => handleTitleClick(boardId)} />
                                    </div>
                                ),
                            },
                            // {
                            //     accessor: 'action1',
                            //     title: '수정',
                            //     width: 75,
                            //     sortable: false,
                            //     render: ({ boardId }: any) => (
                            //         <button onClick={() => handleTitleClick(boardId)} className="btn btn-success mx-auto">
                            //             수정
                            //         </button>
                            //     ),
                            //     textAlign: 'center',
                            // },
                            // {
                            //     accessor: 'action2',
                            //     title: '삭제',
                            //     width: 75,
                            //     sortable: false,
                            //     render: ({ boardId }: any) => (
                            //         // <button onClick={() => { setDeleteMode(true); setModalCheck(true); setDelBoardId(boardId); handleDeleteBoard(boardId); } } className="btn btn-danger mx-auto">
                            //         <button onClick={() => { handleDeleteBoard(boardId); } } className="btn btn-danger mx-auto">
                            //             삭제
                            //         </button>
                            //     ),
                            //     textAlign: 'center',
                            // },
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
                </div>

                <ComponentsFaqRegister
                    isOpen={addContactModal}
                    onClose={openAddBoard}
                    onSubmit={handleAdd}
                    initialData={{
                        title: '',
                        question: '',
                        answer: '',
                        faqClass: '',
                    }}
                    isEdit={false}
                    faqClasses={faqClasses}
                />

                <ComponentsFaqEdit
                    isOpen={updateModal}
                    onClose={openUpdatePublication}
                    onSubmit={handleEdit}
                    initialData={{
                        title: params.title || '',
                        question: params.content || '',
                        answer: params.answer || '',
                        faqClass: params.faqClass ? String(params.faqClass) : '',
                        boardId: params.boardId || 0,
                        answerId: params.answerId || 0,
                        createdDate: params.createdDate || '',
                        updatedDate: params.updatedDate || '',
                        creator: params.creator || '',
                        creatorNm: params.creatorNm || '',
                    }}
                    faqClasses={faqClasses}
                />

                {/* <Transition appear show={errorModal} as={Fragment}>
                    <Dialog as="div" open={errorModal} onClose={() => setErrorModal(false)} className="relative z-[1050]">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <div className="fixed inset-0 bg-black bg-opacity-25" />
                        </Transition.Child>

                        <div className="fixed inset-0 z-50 flex items-center justify-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-lg bg-white p-6 text-center align-middle shadow-xl transition-all">
                                    <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
                                        구분 값 선택 필요
                                    </Dialog.Title>
                                    <div className="mt-4">
                                        <p className="text-sm text-gray-500">
                                            구분 값을 선택해주세요.
                                        </p>
                                    </div>
                                    <div className="mt-6 flex justify-center">
                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={() => setErrorModal(false)}
                                        >
                                            확인
                                        </button>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={checkmodal} as={Fragment}>
                    <Dialog as="div" open={checkmodal} onClose={() => { setModalCheck(false); }}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setModalCheck(false)}
                                            className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="mb-6 text-center mt-2">
                                            {deletemode ? '삭제 요청 확인' : createmode ? '등록 요청 확인' : '수정 요청 확인'}
                                        </div>
                                        <div className="">
                                            <p className="text-center">{deletemode ? '삭제를 진행하시겠습니까?' : createmode ? '등록을 진행하시겠습니까?' : '수정을 진행하시겠습니까?'}</p>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => {
                                                    if (deletemode) {
                                                        handleDeleteBoard(delBoardId);
                                                    } else if (createmode) {
                                                        openAddBoard();
                                                    } else {
                                                        openUpdatePublication();
                                                    }
                                                }}>
                                                    확인
                                                </button>
                                                <button type="button" className="btn btn-outline-danger ltr:ml-2 rtl:mr-2" onClick={() => setModalCheck(false)}>
                                                    취소
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition> */}
                <style jsx>{`
                    :global(.flatpickr-current-month) {
                        display: flex !important;
                        flex-direction: row !important;
                        align-items: center !important;
                        gap: 8px !important;
                    }

                    :global(.flatpickr-current-month .cur-month) {
                        order: 2 !important;
                    }

                    :global(.flatpickr-current-month .numInputWrapper) {
                        order: 1 !important;
                    }
                `}</style>
            </>
        </div>
    );
};

export default ComponentsFaqList;
