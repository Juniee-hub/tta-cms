'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { CreateVideoRequest, UpdateVideoRequest, VideoRequest, VideosRequest } from '@/types/parameters';
import { Video, VideoResponse } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Image from 'next/image';
import { Fragment, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import IconX from '../icon/icon-x';

const rowData = [
    {
        turn: '7',
        classification: '표준동영상',
        title: 'ISO/IEC JTC1 소개',
        activate: 'Y',
        video: {
            videoId: '761ae_KDg_Q',
            thumb: 'img-video-ytb4.png',
        },
    },
    {
        turn: '8',
        classification: '표준동영상',
        title: '코로나19 확진자 동선은 어떻게 파악하는 걸까?',
        activate: 'Y',
        video: {
            videoId: '761ae_KDg_Q',
            thumb: 'img-video-ytb3.png',
        },
    },
    {
        turn: '9',
        classification: '표준동영상',
        title: 'PS-LTE 표준 (재난으로 통신이 끊겼을 때 경찰과 소방관은 어떻게 연락할까?)',
        activate: 'Y',
        video: {
            videoId: '761ae_KDg_Q',
            thumb: 'img-video-ytb2.png',
        },
    },
    {
        turn: '10',
        classification: '표준동영상',
        title: '한국방송통신 기술의 역사와 표준',
        activate: 'Y',
        video: {
            videoId: '761ae_KDg_Q',
            thumb: 'img-video-ytb1.png',
        },
    },
    {
        turn: '11',
        classification: '표준동영상',
        title: '방송기술분야 - TTA 표준',
        activate: 'Y',
        video: {
            videoId: '761ae_KDg_Q',
            thumb: 'img-video-ytb.jpg',
        },
    },
];

const ComponentsStandardVideoList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultParams = {
        turn: '',
        dateExport: '',
        classification: '',
        title: '',
        activate: '',
        video: {
            videoId: '',
            thumb: '',
        },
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
    const [modeEdit, setModeEdit] = useState<boolean>(false);

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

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

    const cols = [
        { accessor: 'turn', title: '순번' },
        { accessor: 'classification', title: '분류' },
        { accessor: 'title', title: '제목' },
        { accessor: 'activate', title: '활성화 여부' },
        { accessor: 'video', title: '동영상 보기' },
    ];

    const { postGetVideos, postGetVideo, postCreateVideo, postUpdateVideo } = useApiPortals();
    const [videos, setVideos] = useState<Video[]>([]);
    const [videoDetail, setVideoDetail] = useState<VideoResponse>();

    const handleTitleClick = async (videoId: number) => {
        setModeEdit(true);
        setAddContactModal(true);
        const requestData: VideoRequest = {
            videoId,
        };

        try {
            const response = await postGetVideo(requestData);
            setVideoDetail(response);
            console.log('Fetched Video:', response);
        } catch (error) {
            console.error('Error fetching video:', error);
        }
    };

    const openAddPublication = () => {
        setModeEdit(false);
        setAddContactModal(true);
    };

    const openUpdateVideo = async (videoId: number) => {
        const requestData: UpdateVideoRequest = {
            videoId,
            videoType: 27,
            publishedDate: '2024-11-08T03:13:33.761Z',
            title: 'ISO/IEC JTC1 소개',
            activeFlag: 'Y',
            url: 'https://youtu.be/NPavxVLCS0w?si=lU8L4HcW9okdjCwx',
        };

        try {
            const response = await postUpdateVideo(requestData);
            if (response.success) {
                console.log('Video updated successfully:', response);
            } else {
                console.error('Video update failed:', response.message);
            }
        } catch (error) {
            console.error('Error updating video:', error);
        }
    };

    const openCreateVideo = async () => {
        const requestData: CreateVideoRequest = {
            videoType: 27,
            publishedDate: '2024-11-08T03:13:33.761Z',
            title: 'ISO/IEC JTC1 소개',
            activeFlag: 'Y',
            url: 'https://youtu.be/NPavxVLCS0w?si=lU8L4HcW9okdjCwx',
        };

        try {
            const response = await postCreateVideo(requestData);
            if (response.success) {
                console.log('Video created successfully:', response);
            } else {
                console.error('Video creation failed:', response.message);
            }
        } catch (error) {
            console.error('Error creating video:', error);
        }
    };

    const fetchVideos = async () => {
        const requestData: VideosRequest = {
            searchType: 'title',
            keyword: '글로벌',
            videoType: 67,
        };

        try {
            const response = await postGetVideos(requestData);
            setVideos(response.content);
            console.log('Fetched Videos:', response.content);
            console.log('Pagination Info:', response.pageable);
        } catch (error) {
            console.error('Error fetching videos:', error);
        }
    };

    useEffect(() => {
        fetchVideos();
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
                return item.title.toLowerCase().includes(search.toLowerCase()) || item.classification.toLowerCase().includes(search.toLowerCase());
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
                <button type="button" className="btn btn-primary inline-block" onClick={openAddPublication}>
                    등록
                </button>
            </div>

            <div className="datatables">
                <DataTable<Video>
                    className="table-hover whitespace-nowrap"
                    records={videos}
                    columns={[
                        {
                            accessor: 'videoId',
                            title: '순번',
                            sortable: true,
                            hidden: hideCols.includes('videoId'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'videoType',
                            title: '분류',
                            sortable: true,
                            textAlign: 'center',
                            hidden: hideCols.includes('videoType'),
                        },
                        {
                            accessor: 'title',
                            title: '제목',
                            sortable: true,
                            textAlign: 'center',
                            render: ({ videoId, title }) => <button onClick={() => handleTitleClick(videoId)}>{`${title}`}</button>,
                        },
                        {
                            accessor: 'activeFlag',
                            title: '활성화 여부',
                            sortable: true,
                            textAlign: 'center',
                            hidden: hideCols.includes('activeFlag'),
                        },
                        {
                            accessor: 'url',
                            title: '동영상 보기',
                            sortable: true,
                            textAlign: 'center',
                            render: (video: Video) => <Image className="mx-auto" src={video.url} alt="thumb" width={110} height={62} />,
                        },
                    ]}
                    highlightOnHover
                    minHeight={200}
                    withTableBorder={true}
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
                                        {modeEdit ? '표준동영상 상세' : 'ICT 우수표준-핫이슈 등록'}
                                    </div>
                                    <div className="p-5">
                                        <form>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="classification" className="w-24 shrink-0">
                                                    구분
                                                </label>
                                                <input
                                                    id="classification"
                                                    type="text"
                                                    placeholder="제목을 입력해주세요"
                                                    className="form-input"
                                                    value={videoDetail ? videoDetail.videoType : ''}
                                                    onChange={(e) => changeValue(e)}
                                                />
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="dateExport">
                                                    발행일
                                                </label>
                                                <Flatpickr
                                                    value={videoDetail ? videoDetail.createdDate : ''}
                                                    options={{ dateFormat: 'Y-m', position: isRtl ? 'auto right' : 'auto left' }}
                                                    className="form-input"
                                                    onChange={(date) => setDate1(date)}
                                                />
                                                <input type="text" id="dateExport" value={videoDetail ? videoDetail.createdDate : ''} readOnly className="hidden" />
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="title" className="w-24 shrink-0">
                                                    제목
                                                </label>
                                                <input
                                                    id="title"
                                                    type="text"
                                                    placeholder="작성자를 입력해 주세요"
                                                    className="form-input"
                                                    value={videoDetail ? videoDetail.title : ''}
                                                    onChange={(e) => changeValue(e)}
                                                />
                                            </div>
                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="activate" className="w-24 shrink-0">
                                                    활성화 여부
                                                </label>
                                                <div className="flex gap-4">
                                                    <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                        <input
                                                            type="radio"
                                                            className="form-radio"
                                                            name="type"
                                                            value="Y"
                                                            checked={videoDetail ? videoDetail.createdDate === 'Y' : false}
                                                            onChange={(e) => setParams({ ...params, activate: e.target.value })}
                                                        />
                                                        <span className="ltr:pl-2 rtl:pr-2">활성화</span>
                                                    </label>
                                                    <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                        <input
                                                            type="radio"
                                                            className="form-radio"
                                                            name="type"
                                                            value="N"
                                                            checked={videoDetail ? videoDetail.createdDate === 'N' : false}
                                                            onChange={(e) => setParams({ ...params, activate: e.target.value })}
                                                        />
                                                        <span className="ltr:pl-2 rtl:pr-2">비활성화</span>
                                                    </label>
                                                </div>
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="video" className="w-24 shrink-0">
                                                    youtube URL
                                                </label>
                                                <input
                                                    id="video"
                                                    type="text"
                                                    placeholder="이름을 입력하세요"
                                                    className="form-input"
                                                    value={videoDetail ? videoDetail.url : ''}
                                                    onChange={(e) => changeValue(e)}
                                                />
                                            </div>
                                            <div className={`mt-8 flex items-center justify-end`}>
                                                <button type="button" className="btn btn-outline-dark" onClick={() => setAddContactModal(false)}>
                                                    목록
                                                </button>
                                                {modeEdit && (
                                                    <button type="button" className="btn btn-outline-danger ltr:ml-3 rtl:mr-3" onClick={() => setAddContactModal(false)}>
                                                        삭제
                                                    </button>
                                                )}
                                                {modeEdit ? (
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => openUpdateVideo(videoDetail?.videoId || 0)}>
                                                        수정
                                                    </button>
                                                ) : (
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={openCreateVideo}>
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
        </div>
    );
};

export default ComponentsStandardVideoList;
