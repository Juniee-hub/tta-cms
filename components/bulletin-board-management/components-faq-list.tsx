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
import { Fragment, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import IconX from '../icon/icon-x';

const ComponentsFaqList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultParams = {
        turn: '',
        // division: '',
        title: '',
        user: '',
        author: '',
        faqClass: '',
    };

    // show/hide
    // const [page, setPage] = useState(1);
    // const PAGE_SIZES = [10, 20, 30, 50, 100];
    // const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    // const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 20; // Number of rows per page
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<GetBoardsItem[]>([]);
    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [addContactModal, setAddContactModal] = useState<any>(false);
    const [date1, setDate1] = useState<any>('2024-11-12');
    const [date, setDate] = useState<any>('2024-11-13');
    // const [modal2, setModal2] = useState(false);
    const [search, setSearch] = useState('');
    // const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
    //     columnAccessor: 'id',
    //     direction: 'asc',
    // });

    const fetchBoardData = async (page: number) => {
        try {
            const response = await postGetBoards(
                {
                    siteCodeId: 2,
                    boardType: 13,
                    searchType: '',
                    keyword: '',
                },
                page - 1,
                pageSize
            );
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching board data:', error);
        }
    };

    const handleGetBoard = async (boardId: number) => {
        try {
            const response = await postGetBoard({
                boardId: boardId,
            });
            return response;
        } catch (error) {
            console.error('Error fetching board details:', error);
        }
    };
    const handleDeleteBoard = async (boardId: number) => {
        try {
            await postDeleteBoard({
                boardId: boardId,
            });
            fetchBoardData(currentPage);
            toast({ title: 'Delete Success' });
        } catch (error) {
            console.error('Error delete board details:', error);
        }
    };

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: y) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const changeValue = (e: any) => {
        const { value, id } = e.target;
        setParams((prevParams) => ({ ...prevParams, [id]: value }));
    };

    const handleTitleClick = async (boardId: number) => {
        try {
            const [boardDetails, answersResponse] = await Promise.all([handleGetBoard(boardId), postGetAnswers({ boardId })]);
            setModeEdit(true);

            if (boardDetails && answersResponse.length > 0) {
                setParams({
                    ...defaultParams,
                    ...boardDetails,
                    answer: answersResponse[0].answer,
                    answerId: answersResponse[0].answerId,
                });
                setDate1(new Date(boardDetails.createdDate));
            } else if (boardDetails) {
                setParams({
                    ...defaultParams,
                    ...boardDetails,
                });
                setDate1(new Date(boardDetails.createdDate));
            }

            setAddContactModal(true);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const cols = [
        { accessor: 'turn', title: '순번' },
        // { accessor: 'division', title: '구분' },
        { accessor: 'title', title: '제목' },
        { accessor: 'dateIssue', title: '등록일' },
    ];

    const { toast } = useToast();
    const { postGetAnswers, postGetBoards, postGetBoard, postDeleteBoard, postCreateFaq, postUpdateFaq } = useApiPortals();
    const [modeEdit, setModeEdit] = useState<boolean>(false);
    // const [answers, setAnswers] = useState<Answer[]>([]);
    // const [answersDetail, setAnswersDetail] = useState<Answer>();

    const openAddPublication = () => {
        setAddContactModal(!addContactModal);
    };

    const openUpdateNewAws = async () => {
        try {
            postUpdateFaq({
                boardId: params.boardId,
                title: params.title,
                question: params.content,
                answerId: params.answerId,
                answer: params.answer,
                faqClass: params.faqClass,
            });
            setAddContactModal(false);
            fetchBoardData(currentPage);
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const openCreateNewAws = async () => {
        try {
            await postCreateFaq({
                title: params.title,
                question: params.content,
                answer: params.answer,
                faqClass: params.faqClass
            });

            setAddContactModal(false);
            fetchBoardData(currentPage);
            toast({
                title: 'Create Success',
            });
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const openOpenNewAws = () => {
        setModeEdit(false);
        setParams(JSON.parse(JSON.stringify(defaultParams)));
        setAddContactModal(true);
    };

    // const fetchAnswers = async () => {
    //     const requestData: GetAnswersRequest = {
    //         boardId: 1,
    //     };

    //     try {
    //         const response = await postGetAnswers(requestData);
    //         setAnswers(response);
    //         console.log('Fetched Answers:', response);
    //     } catch (error) {
    //         console.error('Error fetching answers:', error);
    //     }
    // };

    useEffect(() => {
        fetchBoardData(currentPage);
    }, [currentPage]);

    return (
        <div className="mt-6">
            <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                    {/* Dropdown */}
                    <div className="dropdown">
                        <Dropdown
                            placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                            btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                            button={
                                <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                    <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">타이틀</span>
                                    <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                </div>
                            }
                        >
                            <ul className="!min-w-[140px]">
                                {cols.map((col, i) => (
                                    <li
                                        key={i}
                                        className="flex flex-col"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                        }}
                                    >
                                        <div className="flex items-center px-4 py-1">
                                            <label className="mb-0 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={!hideCols.includes(col.accessor)}
                                                    className="form-checkbox"
                                                    defaultValue={col.accessor}
                                                    onChange={(event) => {
                                                        setHideCols(event.target.value);
                                                        showHideColumns(col.accessor, event.target.checked);
                                                    }}
                                                />
                                                <span>{col.title}</span>
                                            </label>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </Dropdown>
                    </div>

                    <div className="w-full">
                        <div className="flex">
                            <input type="text" className="form-input ltr:rounded-r-none rtl:rounded-l-none" placeholder="검색어 입력" value={search} onChange={(e) => setSearch(e.target.value)} />

                            <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                검색
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mb-4 text-right">
                <button type="button" className="btn btn-primary inline-block" onClick={openOpenNewAws}>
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
                    columns={[
                        {
                            accessor: 'boardId',
                            title: '순번',
                            sortable: true,
                            hidden: hideCols.includes('boardId'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'faqClass',
                            title: '구분',
                            sortable: true,
                            hidden: hideCols.includes('faqClass'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'title',
                            title: '제목',
                            sortable: true,
                            textAlign: 'center',
                            hidden: hideCols.includes('title'),
                        },
                        {
                            accessor: 'action1',
                            title: '수정',
                            sortable: true,
                            render: ({ boardId }: any) => (
                                <button onClick={() => handleTitleClick(boardId)} className="btn btn-success mx-auto">
                                    수정
                                </button>
                            ),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'action2',
                            title: '삭제',
                            sortable: true,
                            render: ({ boardId }: any) => (
                                <button onClick={() => handleDeleteBoard(boardId)} className="btn btn-danger mx-auto">
                                    삭제
                                </button>
                            ),
                            textAlign: 'center',
                        },
                    ]}
                    totalRecords={totalRecords}
                    recordsPerPage={pageSize}
                    page={currentPage}
                    onPageChange={setCurrentPage}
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
                                    <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                        {' '}
                                        {modeEdit ? 'FAQ 관리 수정' : 'FAQ 관리 등록'}
                                    </div>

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
                                                    onChange={(date) => setDate1(date)}
                                                />
                                                <input type="text" id="dateExport" value={date1} readOnly className="hidden" />
                                            </div>
                                            {params.turn && (
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0" htmlFor="dateExport">
                                                        수정일
                                                    </label>
                                                    <Flatpickr
                                                        value={date}
                                                        options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                        className="form-input"
                                                        onChange={(date) => setDate(date)}
                                                    />
                                                    <input type="text" id="dateExport" value={date} readOnly className="hidden" />
                                                </div>
                                            )}
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="dateExport">
                                                    수정일
                                                </label>
                                                <Flatpickr
                                                    value={date}
                                                    options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                    className="form-input"
                                                    onChange={(date) => setDate(date)}
                                                />
                                                <input type="text" id="dateExport" value={date} readOnly className="hidden" />
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="division">
                                                    구분
                                                </label>
                                                <select
                                                    id="faqClass"
                                                    name="faqClass"
                                                    className="form-select"
                                                    value={params.faqClass || ''}
                                                    onChange={(e) => changeValue(e)}
                                                >
                                                    <option value="">선택해주세요</option>
                                                    <option value="1">사이트이용</option>
                                                    <option value="2">사이트구분</option>
                                                    <option value="3">표준화포탈</option>
                                                </select>
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="title" className="w-24 shrink-0">
                                                    제목
                                                </label>
                                                <input id="title" type="text" placeholder="제목을 입력해주세요" className="form-input" value={params.title} onChange={(e) => changeValue(e)} />
                                            </div>
                                            {modeEdit && (
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="title" className="w-24 shrink-0">
                                                        작성자
                                                    </label>
                                                    <input id="creator" type="text" placeholder="TTA (단순표출)" className="form-input" value={params.creator} onChange={(e) => changeValue(e)} />
                                                </div>
                                            )}

                                            <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="desc">
                                                    Q 내용
                                                </label>
                                                <textarea
                                                    id="content"
                                                    rows={3}
                                                    className="form-textarea min-h-[130px] resize-none"
                                                    placeholder="요약(키워드)를 입력해주세요"
                                                    value={params.content}
                                                    onChange={(e) => changeValue(e)}
                                                ></textarea>
                                            </div>
                                            <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="desc">
                                                    A 내용
                                                </label>
                                                <textarea
                                                    id="answer"
                                                    rows={3}
                                                    className="form-textarea min-h-[130px] resize-none"
                                                    placeholder="요약(키워드)를 입력해주세요"
                                                    value={params.answer}
                                                    onChange={(e) => changeValue(e)}
                                                ></textarea>
                                            </div>
                                            <div className={`mt-8 flex items-center justify-end`}>
                                                <button type="button" className="btn btn-outline-dark gap-2" onClick={openAddPublication}>
                                                    목록
                                                </button>
                                                {modeEdit ? (
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={openUpdateNewAws}>
                                                        수정
                                                    </button>
                                                ) : (
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={openCreateNewAws}>
                                                        등록
                                                    </button>
                                                )}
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
            <Transition appear show={modal2} as={Fragment}>
                <Dialog as="div" open={modal2} onClose={() => setModal2(false)}>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => setModal2(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">Confirm Delete</div>
                                    <div className="p-5">
                                        <p>Do you want delete item?</p>
                                        <div className="mt-8 flex items-center justify-end">
                                            <button type="button" className="btn btn-outline-danger" onClick={() => setModal2(false)}>
                                                Cancel
                                            </button>
                                            <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => setModal2(false)}>
                                                OK
                                            </button>
                                        </div>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition> */}
        </div>
    );
};

export default ComponentsFaqList;
