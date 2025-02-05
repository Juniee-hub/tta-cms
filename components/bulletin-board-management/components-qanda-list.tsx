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
import { Korean } from "flatpickr/dist/l10n/ko.js";
const rowData = [
    { turn: '57', status: '답변대기', title: '표준기술 자문전문가 등록', author: '김철수', dateIssue: '2024.08', description: '등록시 입력된 Q 내용' },
    { turn: '58', status: '답변대기', title: '표준기술 자문전문가 등록', author: '김철수', dateIssue: '2024.08', description: '등록시 입력된 Q 내용' },
    { turn: '59', status: '답변완료', title: '표준기술 자문전문가 등록', author: '김철수', dateIssue: '2024.08', description: '등록시 입력된 Q 내용' },
    { turn: '60', status: '답변완료', title: '표준기술 자문전문가 등록 ', author: '김철수', dateIssue: '2024.08', description: '등록시 입력된 Q 내용' },
    { turn: '61', status: '답변완료', title: '표준기술 자문전문가 등록 ', author: '김철수', dateIssue: '2024.08', description: '등록시 입력된 Q 내용' },
];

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
    const { postGetBoards, postGetBoard, postDeleteBoard, postGetAnswers, postCreateAnswers, postUpdateAnswer } = useApiPortals();
    const [modaldel, setModalDel] = useState(false);
    const [delBoardId, setDelBoardId] = useState<number>(0);
    const [checkmodal, setModalCheck] = useState(false);
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);
    const [updatemode, setUpdateMode] = useState(false);
    const [startDate, setStartDate] = useState<Date | null>(new Date());
    const [endDate, setEndDate] = useState<Date | null>(new Date());

    const fetchBoardData = async (page: number, searchType = searchtype, keyword = search) => {
        setDeleteMode(false);
        setCreateMode(false);

        if (keyword === null) {
            setSearchType(null);
            searchType = null;
        }
        if (searchType === "createdDate" && (!startDate || !endDate)) {
            setSearchType(null);
            searchType = null;
        }

        const requestData = {
            siteCodeId: 2,
            boardType: 14,
            searchType: searchType,
            keyword: keyword,
            startDate: startDate ? new Date(startDate.getTime() + (9 * 60 * 60 * 1000)).toISOString().split('T')[0] + 'T00:00:00' : null,
            endDate: endDate ? new Date(endDate.getTime() + (9 * 60 * 60 * 1000)).toISOString().split('T')[0] + 'T23:59:59' : null
        };
        
        try {
            const response = await postGetBoards(requestData, page -1, pageSize);
            const sortedResponse = response.content
            .map((data, index) => ({
                ...data,
                order: response.totalElements - ((page - 1) * pageSize) - index // 역순으로 매기기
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
        setModalCheck(false);
        setModalDel(false);
        setDelBoardId(0);
        try {
            const response = await postDeleteBoard({
                boardId: boardId,
            });
            fetchBoardData(page);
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
        setAddContactModal(!addContactModal);
    };

    const openCreateNewAws = async () => {
        setModalCheck(false);
        try {
            const response = await postCreateAnswers({
                boardId: params.boardId,
                answer: params.description,
            });

            if (response) {
                openAddPublication();
                fetchBoardData(page);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const openUpdateNewAws = async () => {
        setModalCheck(false);
        try {
            await postUpdateAnswer({
                answerId: params.answerId,
                answer: params.description,
            });
            openAddPublication()
            fetchBoardData(page);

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
            } else if (boardDetails) { // 답변이 없는 경우
                setParams({
                    ...defaultParams,
                    ...boardDetails,
                });
                setDate1(new Date(boardDetails.createdDate));
                setCreateMode(true);
            } else if (answersResponse.length===0) {
                setCreateMode(true);
            }
            setAddContactModal(true);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const cols = [
        // { accessor: 'turn', title: '순번' },
        // { accessor: 'status', title: '처리상태' },
        { accessor: 'title', title: '제목' },
        { accessor: 'content', title: '내용' },
        { accessor: 'creator', title: '작성자' },
        { accessor: 'createdDate', title: '등록일' },
    ];

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);


    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        <select
                            className="form-select border border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                            value={searchtype}
                            onChange={(e) => {
                                setSearchType(e.target.value);
                                if(e.target.value !== 'createdDate') {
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

                        {searchtype === 'createdDate' ? (
                            <div className="flex w-full items-center gap-2">
                                <Flatpickr
                                    options={{
                                        dateFormat: 'Y-m-d',
                                        position: isRtl ? 'auto right' : 'auto left',
                                        altInput: false,
                                        defaultDate: new Date(),
                                        locale: Korean,
                                        disableMobile: true,
                                        onReady: function(selectedDates, dateStr, instance) {
                                            instance.monthElements.forEach(month => {
                                                month.style.order = '2';
                                            });
                                            instance.yearElements.forEach(year => {
                                                year.style.order = '1';
                                            });
                                        },
                                    }}
                                    className="form-input w-full"
                                    placeholder="검색 시작일"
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
                                        altInput: false,
                                        defaultDate: new Date(),
                                        locale: Korean,
                                        disableMobile: true,
                                        onReady: function(selectedDates, dateStr, instance) {
                                            instance.monthElements.forEach(month => {
                                                month.style.order = '2';
                                            });
                                            instance.yearElements.forEach(year => {
                                                year.style.order = '1';
                                            });
                                        },
                                    }}
                                    className="form-input w-full"
                                    placeholder="검색 종료일"
                                    onChange={(dates) => {
                                        if (dates[0]) {
                                            setEndDate(dates[0]);
                                        }
                                    }}
                                />
                                <button 
                                    type="button" 
                                    className="btn btn-outline-primary text-nowrap bg-blue-500 text-white"
                                    onClick={() => { setPage(1); fetchBoardData(page, searchtype, search); }}
                                >
                                    검색
                                </button>
                            </div>
                        ) : (
                            <div className="w-full">
                                <div className="flex">
                                    <input 
                                        type="text" 
                                        className="form-input ltr:rounded-r-none rtl:rounded-l-none" 
                                        placeholder="검색어 입력" 
                                        value={search} 
                                        onChange={(e) => setSearch(e.target.value)} 
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                setPage(1);
                                                fetchBoardData(page, searchtype, search);
                                            }
                                        }}
                                    />
                                    <button 
                                        type="button" 
                                        className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                        onClick={() => { setPage(1); fetchBoardData(page, searchtype, search); }}
                                    >
                                        검색
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={recordsData as any[]}
                        emptyState={<TableEmpty />}
                        columns={[
                            {
                                accessor: 'order',
                                title: '순번',
                                 // sortable: true,
                                hidden: hideCols.includes('order'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'processStatus',
                                title: '처리상태',
                                 // sortable: true,
                                render: ({ processStatus }: any) => <span className={`${processStatus === '답변완료' ? 'text-blue-600' : 'text-red-600'}`}>{processStatus}</span>,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: <div style={{ textAlign: 'center' }}>제목</div>,
                                 // sortable: true,
                                textAlign: 'left',
                                hidden: hideCols.includes('title'),
                            },
                            {
                                accessor: 'creator',
                                title: '작성자',
                                 // sortable: true,
                                hidden: hideCols.includes('creator'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'createdDate',
                                title: '등록일',
                                 // sortable: true,
                                hidden: hideCols.includes('createdDate'),
                                textAlign: 'center',
                                render: ({ createdDate }: any) => {
                                    const date = new Date(createdDate);
                                    return date
                                        .toLocaleDateString('ko-KR', {
                                            year: 'numeric',
                                            month: '2-digit',
                                            day: '2-digit',
                                        })
                                        .split('.')
                                        .slice(0, 3)
                                        .join('-')
                                        .trim();
                                },
                            },
                            {
                                accessor: 'action',
                                title: '답변달기',
                                 // sortable: true,
                                render: ({ boardId }: any) => (
                                    <button onClick={() => handleTitleClick(boardId)} className="btn btn-success mx-auto">
                                        답변달기
                                    </button>
                                ),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'action1',
                                title: '삭제',
                                 // sortable: true,
                                render: ({ boardId }: any) => (
                                    <button onClick={() => { setDeleteMode(true); setModalCheck(true); setDelBoardId(boardId); } } className="btn btn-danger mx-auto">
                                        삭제
                                    </button>
                                ),
                                textAlign: 'center',
                            },
                        ]}
                        highlightOnHover
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={(p) => setPage(p)}
                        onRecordsPerPageChange={setPageSize}
                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                        sortStatus={sortStatus}
                        onSortStatusChange={setSortStatus}
                        minHeight={250}
                        withTableBorder={true}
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

                <Transition appear show={addContactModal} as={Fragment}>
                    <Dialog as="div" open={addContactModal} onClose={openAddPublication} className="relative z-50">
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
                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={openAddPublication}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">Q&A 관리 상세</div>
                                        <div className="p-5">
                                            <form>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0" htmlFor="dateExport">
                                                        등록일
                                                    </label>
                                                    <Flatpickr
                                                        value={date1}
                                                        options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                        className="form-input"
                                                        // onChange={(date) => setDate1(date)}
                                                        disabled
                                                    />
                                                    <input type="text" id="dateExport" value={date1} readOnly className="hidden" />
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="title" className="w-24 shrink-0">
                                                        제목
                                                    </label>
                                                    {/* <input id="title" type="text" placeholder="제목을 입력해주세요" className="form-input" value={params.title} onChange={(e) => changeValue(e)} /> */}
                                                    <input id="title" type="text" placeholder="제목을 입력해주세요" className="form-input" value={params.title} readOnly />
                                                </div>

                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="creator" className="w-24 shrink-0">
                                                        작성자
                                                    </label>
                                                    {/* <input id="creator" type="text" placeholder="김철수" className="form-input" value={params.creator} onChange={(e) => changeValue(e)} /> */}
                                                    <input id="creator" type="text" placeholder="작성자" className="form-input" value={params.creator} readOnly />
                                                </div>

                                                <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0" htmlFor="content">
                                                        Q 내용
                                                    </label>
                                                    <textarea
                                                        id="content"
                                                        rows={3}
                                                        className="form-textarea min-h-[130px] resize-none"
                                                        placeholder={params.content}
                                                        value={params.content}
                                                        readOnly
                                                    ></textarea>
                                                </div>
                                                <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0" htmlFor="answer">
                                                        A 내용
                                                    </label>
                                                    <textarea
                                                        id="answer"
                                                        rows={3}
                                                        className="form-textarea min-h-[130px] resize-none"
                                                        placeholder="답변을 입력해주세요"
                                                        value={params.description}
                                                        onChange={(e) => setParams({
                                                            ...params, 
                                                            description: e.target.value // 변경된 값을 params.description에 업데이트
                                                        })}
                                                    ></textarea>
                                                </div>
                                                <div className={`mt-8 flex items-center justify-end`}>
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={openAddPublication}>
                                                        목록
                                                    </button>
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={ () => { setModalCheck(true) }}>
                                                        {createmode ? '등록' : '수정'}
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
{/* 
                <Transition appear show={modaldel} as={Fragment}>
                    <Dialog as="div" open={modaldel} onClose={() => setModalDel(false)}>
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
                                            onClick={() => setModalDel(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">삭제 요청 확인</div>
                                        <div className="p-5">
                                            <p>삭제를 진행하시겠습니까?</p>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-outline-danger" onClick={() => setModalDel(false)}>
                                                    취소
                                                </button>
                                                <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => handleDeleteBoard(delBoardId)}>

                                                    확인
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition> */}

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
                                        <div className="p-5">
                                            <p className="text-center">{deletemode ? '삭제를 진행하시겠습니까?' : createmode ? '등록을 진행하시겠습니까?' : '수정을 진행하시겠습니까?'}</p>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => {
                                                    if (deletemode) {
                                                        handleDeleteBoard(delBoardId);
                                                    } else if (createmode) {
                                                        openCreateNewAws();
                                                    } else {
                                                        openUpdateNewAws();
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
                </Transition>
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

export default ComponentsQAndAList;
