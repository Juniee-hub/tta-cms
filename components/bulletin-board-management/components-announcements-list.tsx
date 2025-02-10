'use client';

import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Link from 'next/link';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import IconX from '../icon/icon-x';
import { useApiPortals } from '@/services/portals';
import { NoticeSiteShow, NoticeSiteShowResponse } from '@/types/portals/types';
import { NoticeSiteShowRequest, NoticeSiteShowUpdateRequest } from '@/types/parameters';

const rowData = [
    {
        turn: '1',
        title: '표준화포탈',
        activate: 'O',
        detail: '/apps/bulletin-board-management/announcements/portal',
    },
    {
        turn: '2',
        title: '표준화위원회',
        activate: 'O',
        detail: '/apps/bulletin-board-management/announcements/committee',
    },
    {
        turn: '3',
        title: '사업참가자',
        activate: 'O',
        detail: '/apps/bulletin-board-management/announcements/business-participants',
    },
    {
        turn: '4',
        title: 'ICT표준화포럼',
        activate: 'O',
        detail: '/apps/bulletin-board-management/announcements/ict-standardization-forum',
    },
    {
        turn: '5',
        title: 'ICT표준기술자문시스템',
        activate: 'O',
        detail: '/apps/bulletin-board-management/announcements/ict-advisory-system',
    },
    {
        turn: '6',
        title: '국제표준전문가',
        activate: 'O',
        detail: '/apps/bulletin-board-management/announcements/international-standards-expert',
    },
    {
        turn: '7',
        title: 'ISO/IEC/JTC1',
        activate: 'O',
        detail: '/apps/bulletin-board-management/announcements/iso-iec-jct1',
    },
    {
        turn: '8',
        title: '3GPP',
        activate: 'X',
        detail: '/apps/bulletin-board-management/announcements/3gpp',
    },
    {
        turn: '9',
        title: '용어사전',
        activate: 'O',
        detail: '/apps/bulletin-board-management/announcements/glossary',
    },
    {
        turn: '10',
        title: '표준화전략',
        activate: 'O',
        detail: '/apps/bulletin-board-management/announcements/strategy',
    },
];

const ComponentsAnnouncementsList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultParams = {
        turn: '',
        title: '',
        activate: '',
    };

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [addContactModal, setAddContactModal] = useState<any>(false);
    const [date1, setDate1] = useState<any>('2024-11');
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [checkmodal, setModalCheck] = useState(false);

    const fetchBoardData = async () => {
        const response = await postGetBoards({
            siteCodeId: 2,
            boardType: 12,
            searchType: '',
            keyword: '',
            startDate: '',
            endDate: '',
        });
        // console.log('response api get update data levels', response);
    };
    
    const handleGetBoard = async () => {
        const response = await postGetBoard({
            boardId: 2,
            siteCodeId: 2,
            boardType: 12,
            faqClass: null,
        });
        console.log('response api get update data levels', response);
    };

    const handleDeleteBoard = async () => {
        const response = await postDeleteBoard({
            boardId: 2,
        });
        console.log('response api get update data levels', response);
    };

    // const handleCreateBoard = async () => {
    //     const response = await postCreateBoard({
    //         boardId: 2,
    //     });
    //     console.log('response api get update data levels', response);
    // };

    // const handleUpdateBoard = async () => {
    //     const response = await postUpdateBoard({
    //         boardId: 2,
    //     });
    //     console.log('response api get update data levels', response);
    // };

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

    const cols = [
        { accessor: 'turn', title: '순번' },
        { accessor: 'title', title: '사이트명' },
        { accessor: 'activate', title: '표출여부' },
    ];

    const { postGetNoticeSiteShows, postGetNoticeSiteShow, postUpdateNoticeSiteShow, postDeleteBoard, postGetBoard, postCreateBoard, postUpdateBoard, postGetBoards } = useApiPortals();
    const [noticeSiteShows, setNoticeSiteShows] = useState<NoticeSiteShow[]>([]);
    const [noticeSiteDetail, setNoticeSiteDetail] = useState<NoticeSiteShowResponse>();

    const handleTitleClick = async (showFlagId: number) => {
        setAddContactModal(true);
        const requestData: NoticeSiteShowRequest = {
            showFlagId,
        };
        try {
            const response = await postGetNoticeSiteShow(requestData);
            setNoticeSiteDetail(response);
            console.log('Fetched Notice Site Show:', response);
        } catch (error) {
            console.error('Error fetching notice site show:', error);
        }
    };
    
    const openAddPublication = () => {
        setAddContactModal(!addContactModal);
    };
    
    const onUpdateNoticeSite = async () => {
        setModalCheck(false);
        if (noticeSiteDetail) {
            const requestData: NoticeSiteShowUpdateRequest = {
                showFlagId: noticeSiteDetail.showFlagId,
                showFlag: noticeSiteDetail.showFlag,
            };
            try {
                const response = await postUpdateNoticeSiteShow(requestData);
                console.log('Fetched Notice Site Shows:', response);
            } catch (error) {
                console.error('Error fetching notice site shows:', error);
            }
        }
        setAddContactModal(false);
        fetchNoticeSiteShows();
    };

    const fetchNoticeSiteShows = async () => {
        try {
            const response = await postGetNoticeSiteShows();
            setNoticeSiteShows(response);
            console.log('Fetched Notice Site Shows:', response);
        } catch (error) {
            console.error('Error fetching notice site shows:', error);
        }
    };

    useEffect(() => {
        fetchNoticeSiteShows();
        fetchBoardData();
    }, []);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    useEffect(() => {
        setInitialRecords(() => {
            return rowData.filter((item) => {
                return item.title.toLowerCase().includes(search.toLowerCase());
            });
        });
    }, [search]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    return (
        <div className="mt-6">
            <div className="datatables">
                <DataTable<NoticeSiteShow>
                    className="table-hover whitespace-nowrap"
                    records={noticeSiteShows}
                    noRecordsText="등록된 데이터가 없습니다."
                    columns={[
                        {
                            accessor: 'showFlagId',
                            title: '순번',
                             // sortable: true,
                            // hidden: hideCols.includes('turn'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'siteNameEng',
                            title: '사이트명',
                             // sortable: true,
                            textAlign: 'center',
                            render: (row: NoticeSiteShow) => {
                                const matchingRow = rowData.find((item) => item.title === row.siteNameEng);
                                if (matchingRow) {
                                    return (
                                        <Link href={matchingRow.detail} className="text-blue-500 hover:text-blue-700">
                                            {row.siteNameEng}
                                        </Link>
                                    );
                                }
                                return row.siteNameEng;
                            },
                        },
                        {
                            accessor: 'showFlag',
                            title: '표출여부',
                             // sortable: true,
                            textAlign: 'center',
                            // hidden: hideCols.includes('activate'),
                        },
                        {
                            accessor: 'detail',
                            title: '상세',
                             // sortable: true,
                            textAlign: 'center',
                            render: (row: NoticeSiteShow) => (
                                <button className="btn btn-success mx-auto" onClick={() => handleTitleClick(row.showFlagId)}>
                                    상세
                                </button>
                            ),
                        },
                    ]}
                    highlightOnHover
                    minHeight={250}
                    withTableBorder={true}
                    // paginationWithEdges
                    // paginationActiveBackgroundColor="blue"
                    // getPaginationControlProps={(control) => ({
                    //     onClick: () => {
                    //         if (control === 'first') setPage(1);
                    //         else if (control === 'last') setPage(Math.ceil(noticeSiteShows.length / pageSize));
                    //         else if (control === 'previous') setPage(page - 1);
                    //         else if (control === 'next') setPage(page + 1);
                    //     }
                    // })}        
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
                                    <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">사이트 상세</div>
                                    {noticeSiteDetail && (
                                        <div className="p-5">
                                            <form>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="title" className="w-24 shrink-0">
                                                        사이트명
                                                    </label>
                                                    <input
                                                        id="title"
                                                        type="text"
                                                        placeholder="작성자를 입력해 주세요"
                                                        className="form-input"
                                                        value={noticeSiteDetail.siteNameEng}
                                                        onChange={(e) => changeValue(e)}
                                                    />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="activate" className="w-24 shrink-0">
                                                        표출여부
                                                    </label>
                                                    <div className="flex gap-4">
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input
                                                                type="radio"
                                                                className="form-radio"
                                                                name="type"
                                                                value="Y"
                                                                checked={noticeSiteDetail.showFlag === 'Y'} 
                                                                onChange={(e) => {
                                                                    setNoticeSiteDetail({
                                                                        ...noticeSiteDetail,
                                                                        showFlag: e.target.value
                                                                    });
                                                                }}
                                                            />
                                                            <span className="ltr:pl-2 rtl:pr-2">표출함</span>
                                                        </label>
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input
                                                                type="radio"
                                                                className="form-radio"
                                                                name="type"
                                                                value="N"
                                                                checked={noticeSiteDetail.showFlag === 'N'}
                                                                onChange={(e) => {
                                                                    setNoticeSiteDetail({
                                                                        ...noticeSiteDetail,
                                                                        showFlag: e.target.value
                                                                    });
                                                                }}
                                                            />
                                                            <span className="ltr:pl-2 rtl:pr-2">표출안함</span>
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModalCheck(true)}>
                                                        수정
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark" onClick={openAddPublication}>
                                                        목록
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    )}
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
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
                                            수정 요청 확인
                                        </div>
                                        <div className="p-5">
                                            <p className="text-center">
                                                표출여부 수정을 진행하시겠습니까?
                                            </p>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => {
                                                    onUpdateNoticeSite();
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

        </div>
    );
};

export default ComponentsAnnouncementsList;
