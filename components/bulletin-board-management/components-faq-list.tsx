'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { Answer, GetBoardsItem } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { Fragment, useCallback, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import IconX from '../icon/icon-x';
import ComponentsFaqRegister from './components-faq-register';
import ComponentsFaqEdit from './components-faq-edit';
import { FaqFormType } from '@/types/bulletin-board/schema';
import TableEmpty from '../TableEmpty';
import { Korean } from 'flatpickr/dist/l10n/ko.js';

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
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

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
    const [errorModal, setErrorModal] = useState(false);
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
    const [showFilters, setShowFilters] = useState(true);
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

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const changeValue = (e: any) => {
        const { value, id } = e.target;
        setParams((prevParams) => ({ ...prevParams, [id]: value }));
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
        fetchBoardData(page);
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
                        <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">검색 조건</label>
                                    <select
                                        className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                        value={filters.searchType}
                                        onChange={(e) => {
                                            setFilters({ ...filters, searchType: e.target.value });
                                            if (e.target.value === 'createdDate') {
                                                setStartDate(new Date());
                                                setEndDate(new Date());
                                            } else {
                                                setStartDate(null);
                                                setEndDate(null);
                                            }
                                        }}
                                    >
                                        {cols.map((col, i) => (
                                            <option key={i} value={col.accessor}>
                                                {col.title}
                                            </option>
                                        ))}
                                    </select>
                                    {filters.searchType === 'createdDate' ? (
                                        <div className="ml-2 flex flex-1 items-center gap-2">
                                            <Flatpickr
                                                options={{
                                                    dateFormat: 'Y-m-d',
                                                    position: isRtl ? 'auto right' : 'auto left',
                                                    locale: Korean,
                                                    disableMobile: true,
                                                }}
                                                className="form-input"
                                                value={startDate || undefined}
                                                onChange={(dates) => {
                                                    if (dates[0]) {
                                                        setStartDate(dates[0]);
                                                    }
                                                }}
                                            />
                                            <span>~</span>
                                            <Flatpickr
                                                options={{
                                                    dateFormat: 'Y-m-d',
                                                    position: isRtl ? 'auto right' : 'auto left',
                                                    locale: Korean,
                                                    disableMobile: true,
                                                }}
                                                className="form-input"
                                                value={endDate || undefined}
                                                onChange={(dates) => {
                                                    if (dates[0]) {
                                                        setEndDate(dates[0]);
                                                    }
                                                }}
                                            />
                                        </div>
                                    ) : (
                                        <input
                                            type="text"
                                            className="form-input ml-2 h-10 flex-1"
                                            value={filters.keyword}
                                            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                            onKeyPress={handleKeyPress}
                                            placeholder="검색어 입력"
                                        />
                                    )}
                                </div>

                                <div className="mt-4 flex justify-end gap-2">
                                    <button type="button" className="btn btn-outline-danger" onClick={resetFilters}>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button type="button" className="btn btn-primary" onClick={handleSearch}>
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

                <div className="mb-4 text-right">
                    <button
                        type="button"
                        className="btn btn-primary inline-block"
                        onClick={() => {
                            setCreateMode(true);
                            openAddBoard();
                        }}
                    >
                        등록
                    </button>
                </div>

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
                                hidden: hideCols.includes('rowNum'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'faqClass',
                                title: '구분',
                                width: 150,
                                sortable: false,
                                hidden: hideCols.includes('faqClass'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: <div style={{ textAlign: 'center' }}>제목</div>,
                                width: 250,
                                sortable: false,
                                textAlign: 'left',
                                hidden: hideCols.includes('title'),
                            },
                            {
                                accessor: 'manage',
                                title: '관리',
                                width: 125,
                                textAlign: 'center',
                                render: ({ boardId }: any) => (
                                    <div className="flex justify-center gap-6">
                                        <button onClick={() => handleTitleClick(boardId)} type="button" className="btn btn-success">
                                            수정
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-danger"
                                            onClick={() => {
                                                handleDeleteBoard(boardId);
                                            }}
                                        >
                                            삭제
                                        </button>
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
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5 text-center mt-2">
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
