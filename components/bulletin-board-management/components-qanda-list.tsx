'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import IconX from '../icon/icon-x';
import { useApiPortals } from '@/services/portals';
import { GetBoardsItem, GetBoardsResponse } from '@/types/portals/types';
import TableEmpty from '../TableEmpty';
import { Korean } from 'flatpickr/dist/l10n/ko.js';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { DeleteButton, EditButton } from '../common/datatable/button';
import CheckModal from '../common/modal/check-modal';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { FormField } from '@/components/common/form/FormField';
import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';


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

const ComponentsQAndAList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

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
    };

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedBoardId, setSelectedBoardId] = useState<number | null>(null);

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    // const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<GetBoardsItem[]>([]);
    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [addContactModal, setAddContactModal] = useState<any>(false);
    const [updateModal, setUpdateModal] = useState<any>(false);
    const [date1, setDate1] = useState<any>('2024-11');
    const [modal2, setModal2] = useState(false);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const { postGetBoards, postGetBoard, postDeleteBoard, postGetAnswers, postCreateAnswers, postUpdateAnswer, postCreateQnaAnswers } = useApiPortals();
    const [modaldel, setModalDel] = useState(false);
    const [delBoardId, setDelBoardId] = useState<number>(0);
    const [checkmodal, setModalCheck] = useState(false);
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);
    const [updatemode, setUpdateMode] = useState(false);
    const [startDate, setStartDate] = useState<Date | null>(new Date());
    const [endDate, setEndDate] = useState<Date | null>(new Date());
    const [file, setFile] = useState<any>(null);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const fetchBoardData = async (page: number, searchType = searchtype, keyword = search) => {
        setDeleteMode(false);
        setCreateMode(false);

        if (keyword === null) {
            setSearchType(null);
            searchType = null;
        }
        if (searchType === 'createdDate' && (!startDate || !endDate)) {
            setSearchType(null);
            searchType = null;
        }

        const requestData = {
            siteCodeId: 2,
            boardType: 14,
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

    const handleGetBoard = async (boardId: number) => {
        try {
            const response = await postGetBoard({
                boardId: boardId,
                siteCodeId: 2,
                boardType: 14,
                faqClass: null,
            });
            return response;
        } catch (error) {
            console.error('Error fetching board details:', error);
        }
    };

    const handleDeleteBoard = async (boardId: number) => {
        try {
            const response = await postDeleteBoard({
                boardId: boardId,
            });
            fetchBoardData(page);
        
            setModalCheck(false);
            setModalDel(false);
            setDelBoardId(0);
        
            return response;
        } catch (error) {
            console.error('Error delete board details:', error);
        }
    };

    useEffect(() => {
        fetchBoardData(page);
        // }, [page, pageSize, search, sortStatus]);
    }, [page]);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((cols: any) => cols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const openAddPublication = () => {
        setParams(JSON.parse(JSON.stringify(defaultParams)));
        setAddContactModal(true);
    };

    const closeAddPublication = () => {
        setAddContactModal(false);
        setTimeout(() => {
            setParams({});
        }, 200);
    };

    const openCreateNewAws = async () => {
        setModalCheck(false);
        const requestData = {
            boardId: params.boardId,
            answer: params.description,
        };

        try {
            const response = await postCreateAnswers(requestData);
            // const response = await postCreateQnaAnswers(file, requestData);

            if (response) {
                openAddPublication();
                fetchBoardData(page);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const openUpdateNewAws = async () => {
        // setModalCheck(false);
        try {
            console.log(params);
            if (createmode) {
                await postCreateAnswers({
                    boardId: params.boardId,
                    answer: params.description,
                });
                setCreateMode(false);
            } else {
                await postUpdateAnswer({
                    answerId: params.answerId,
                    answer: params.description,
                });
            }
            
            fetchBoardData(page);
            closeAddPublication();
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const changeValue = (e: any) => {
        const { value, id } = e.target;
        setParams((prevParams: any) => ({ ...prevParams, [id]: value }));
    };

    const handleTitleClick = async (boardId: number) => {
        try {
            const [boardDetails, answersResponse] = await Promise.all([handleGetBoard(boardId), postGetAnswers({ boardId })]);

            if (boardDetails && answersResponse.length > 0) {
                setParams({
                    ...defaultParams,
                    ...boardDetails,
                    answerId: answersResponse[0].answerId,
                    description: answersResponse[0].answer,
                });
                setDate1(new Date(boardDetails.createdDate));
                setUpdateMode(true);
            } else if (boardDetails) {
                // 답변이 없는 경우
                setParams({
                    ...defaultParams,
                    ...boardDetails,
                });
                setDate1(new Date(boardDetails.createdDate));
                setCreateMode(true);
            } else if (answersResponse.length === 0) {
                setCreateMode(true);
            }
            setAddContactModal(true);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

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

    const columns=[
        {
            accessor: 'rowNum',
            title: '순번',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'processStatus',
            title: '처리상태',
            width: 150,
            render: ({ processStatus }: any) => <span className={`${processStatus === '답변완료' ? 'text-blue-600' : 'text-red-600'}`}>{processStatus}</span>,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: '제목',
            maxWidth: 500,
            sortable: false,
            textAlign: 'center',
            render: (row) => (
                <div className="truncate text-left max-w-[500px]" title={row.title}>{row.title}</div>
            ),
        },
        {
            accessor: 'creator',
            title: '작성자',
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
            title: '답변달기',
            width: 125,
            textAlign: 'center',
            render: (row) => (
                <EditButton text="답변달기" onClick={() => handleTitleClick(row.boardId)} />
            ),
        },
        {
            accessor: 'action1',
            title: '관리',
            width: 100,
            hidden: hideCols.includes('action1'),
            render: (row) => (
                <DeleteButton
                    text="삭제"
                    onClick={() => {
                        setSelectedBoardId(row.boardId);
                        setIsDeleteModalOpen(true);
                    }}
                />
            ),
        },
    ]

    return (
        <div className="panel mt-6">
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

            <DataTableWrapper data={recordsData} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

            <Transition appear show={addContactModal} as={Fragment}>
                <Dialog
                    as="div"
                    open={addContactModal}
                    onClose={closeAddPublication}
                >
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
                                    
                                    <ModalCloseButton handleCloseModal={closeAddPublication} />
                                    
                                    <ModalTitle title='Q&A 관리 상세'/>

                                    <div className="">
                                        <FormField.Input
                                            label="등록일"
                                            id="createdDate"
                                            type="text"
                                            value={params.createdDate?.split('T')[0]}
                                            readOnly
                                        />
                                        <FormField.Input
                                            label="제목"
                                            id="title"
                                            type="text"
                                            value={params.title}
                                            readOnly
                                        />
                                        <FormField.Input
                                            label="작성자"
                                            id="creator"
                                            type="text"
                                            value={params.creator}
                                            readOnly
                                        />
                                        <FormField.TextArea
                                            label="Q 내용"
                                            id="content"
                                            value={params.content}
                                            readOnly
                                        />

                                        <FormField.TextArea
                                            label="A 내용"
                                            id="answer"
                                            value={params.description}
                                            placeholder="답변을 입력해주세요"
                                            onChange={(e) =>
                                                setParams({
                                                    ...params,
                                                    description: e.target.value, // 변경된 값을 params.description에 업데이트
                                                })
                                            }
                                            required
                                        />

                                        <div className="mt-8 flex flex-row items-center justify-end gap-2">
                                            <ListFormButton type="button" onClick={closeAddPublication} />
                                            <UpdateFormButton type="submit" onClick={openUpdateNewAws} />
                                        </div>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <CheckModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={() => {
                    if (selectedBoardId) {
                        handleDeleteBoard(selectedBoardId);
                        setSelectedBoardId(null);
                        setIsDeleteModalOpen(false);
                    }
                }}
                type="delete"
            />
        </div>
    );
};

export default ComponentsQAndAList;
