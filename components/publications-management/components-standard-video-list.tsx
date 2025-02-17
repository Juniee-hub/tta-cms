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
import { pages } from 'next/dist/build/templates/app-page';
import { Korean } from "flatpickr/dist/l10n/ko.js";

const category_list = [
    { accessor: '', title: '전체', hidden: true },
    // { accessor: '47', title: '동향조사', hidden: false },
]

const cols = [
    { accessor: 'title', title: '제목' },
    // { accessor: 'writer', title: '저자' },
    // { accessor: 'summary', title: '요약' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    videoType: '',
}

let fixedFilters = defaultFilters;

const ComponentsStandardVideoList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultParams = {
        videoId: '',
        title: '',
        videoType: '',
        publishedDate: new Date().toISOString(),
        activeFlag: '',
        url: '',
        createdDate: '',
        updatedDate: '',
        creator: '',
        updater: '',
    };

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [Checkmode, setModalCheck] = useState(false);
    const [deletemode, setDelete] = useState(false);

    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [addContactModal, setAddContactModal] = useState<any>(false);
    const [date1, setDate1] = useState<any>(new Date());
    const [modeEdit, setModeEdit] = useState<boolean>(false);

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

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

    const { postGetVideos, postGetVideo, postCreateVideo, postUpdateVideo, postDeleteVideo } = useApiPortals();
    const [videos, setVideos] = useState<Video[]>([]);
    // const [videoDetail, setParams] = useState<VideoResponse>(defaultVideos);

    const handleTitleClick = async (video: Video) => {
        setModeEdit(true);
        setAddContactModal(true);
        const requestData: VideoRequest = {
            videoId: video.videoId,
        };

        try {
            const response = await postGetVideo(requestData);
            const data = {
                ...defaultParams,
                ...response,
            }
    
            setParams(data);
            console.log('Fetched Video:', data);
        } catch (error) {
            console.error('Error fetching video:', error);
        }
    };

    const openAddPublication = () => {
        setModeEdit(false);
        setAddContactModal(true);
        setParams(defaultParams);
    };

    const openUpdateVideo = async (videoId: number) => {
        setModalCheck(false);
        const requestData: UpdateVideoRequest = {
            videoId,
            videoType: params.videoType,
            publishedDate: params.publishedDate,
            title: params.title,
            activeFlag: params.activeFlag,
            url: params.url,
        };
        
        try {
            const response = await postUpdateVideo(requestData);
            setModeEdit(false);
            setAddContactModal(false);
            setParams(defaultParams);
            fetchVideos(page);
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
        setModeEdit(false);
        const requestData: CreateVideoRequest = {
            videoType: params.videoType,
            publishedDate: params.publishedDate,
            title: params.title,
            activeFlag: params.activeFlag,
            url: params.url,
        };

        try {
            const response = await postCreateVideo(requestData);
            setModalCheck(false);
            setAddContactModal(false);
            setParams(defaultParams);
            fetchVideos(page);
            if (response.success) {
                console.log('Video created successfully:', response);
            } else {
                console.error('Video creation failed:', response.message);
            }
        } catch (error) {
            console.error('Error creating video:', error);
        }
    };

    const openDeleteVideo = async () => {
        setModalCheck(false);
        const requestData: VideoRequest = {
            videoId: params.videoId
        };

        try {
            const response = await postDeleteVideo(requestData);
            setModeEdit(false);
            setAddContactModal(false);
            setParams(defaultParams);
            fetchVideos(page);
            if (response.success) {
                console.log('Video deleted successfully:', response);
            } else {
                console.error('Video deleted failed:', response.message);
            }
        } catch (error) {
            console.error('Error deleting video:', error);
        }
    };

    const fetchVideos = async (page: number) => {
        const requestData: VideosRequest = {
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            videoType: fixedFilters.videoType === '' ? '' : parseInt(fixedFilters.videoType),
        };

        try {
            const response = await postGetVideos(requestData, page - 1, pageSize);
            if (!response.content.length && page > 1) {
                setPage(page - 1);
                const response = await postGetVideos(requestData, page - 1, pageSize);
            }
            const sortedVideos = response.content
                .map((video, index) => ({
                    ...video,
                    order: response.totalElements - ((page - 1) * pageSize) - index // 역순으로 매기기
                }));
            setVideos(sortedVideos);
            setTotalRecords(response.totalElements);
            console.log('Fetched Videos:', response.content);
            console.log('Pagination Info:', response.pageable);
        } catch (error) {
            console.error('Error fetching videos:', error);
        }
    };

    const handleRadioChange = (value: string) => {
        setParams((prev) => ({
            ...prev,
            activeFlag: value,
        }));
    };

    useEffect(() => {
        fetchVideos(page);
    }, [page]);

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            videoType: filters.videoType,
        };
        fetchVideos(page);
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
        fetchVideos(page);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchVideos(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    return (
        <div className="panel mt-6">
            <div className="mb-4 flex flex-wrap gap-4">
                <button
                    type="button"
                    className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} px-4 py-2 rounded-lg flex items-center gap-2`}
                    onClick={() => setShowFilters(!showFilters)}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                    </svg>
                    {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                </button>

                {showFilters && (
                    <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center">
                                <label className="w-32 text-sm font-medium">검색 조건</label>
                                <select
                                    className="form-select h-10 w-full rounded-md border border-white-light px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                    value={filters.videoType}
                                    onChange={(e) => {
                                        setPage(1);
                                        setFilters({ ...filters, videoType: e.target.value });
                                        fixedFilters.videoType = e.target.value;
                                        fetchVideos(1);
                                    }}
                                >
                                    {category_list.map((col, i) => (
                                        <option key={i} value={col.accessor}>
                                            {col.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex items-center">
                                <label className="w-32 text-sm font-medium">제목</label>
                                <input
                                    type="text"
                                    className="form-input flex-1"
                                    value={filters.keyword}
                                    onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                    onKeyPress={handleKeyPress}
                                    placeholder="제목 검색어 입력"
                                />
                            </div>

                            <div className="flex justify-end gap-2 mt-4">
                                <button
                                    type="button"
                                    className="btn btn-outline-danger"
                                    onClick={resetFilters}
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                    초기화
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={handleSearch}
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                <button type="button" className="btn btn-primary inline-block" onClick={openAddPublication}>
                    등록
                </button>
            </div>

            <div className="datatables">
                <DataTable<Video>
                    className="table-hover whitespace-nowrap"
                    withTableBorder={true}
                    withColumnBorders
                    striped
                    highlightOnHover
                    records={videos}
                    noRecordsText="등록된 데이터가 없습니다."
                    columns={[
                        {
                            accessor: 'rowNum',
                            title: '순번',
                            width: 75,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'videoType',
                            title: '분류',
                            width: 200,
                            textAlign: 'center',
                            hidden: hideCols.includes('videoType'),
                        },
                        {
                            accessor: 'title',
                            title: <div style={{ textAlign: 'center' }}>제목</div>,
                            width: 250,
                            textAlign: 'left',
                            render: (video: Video) => (
                                <button className="text-primary underline" onClick={() => handleTitleClick(video)}>
                                    {video.title}
                                </button>
                            ),
                        },
                        {
                            accessor: 'activeFlag',
                            title: '활성화 여부',
                            width: 75,
                            textAlign: 'center',
                            hidden: hideCols.includes('activeFlag'),
                        },
                        {
                            accessor: 'url',
                            title: '동영상 보기',
                            width: 75,
                            textAlign: 'center',
                            render: (video: Video) => {
                                // YouTube 동영상 ID 추출 함수
                                const extractYouTubeId = (url: string) => {
                                    const match = url.match(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
                                    return match ? match[1] : null;
                                };
                        
                                const videoId = extractYouTubeId(video.url);
                                if (!videoId) return <span>Invalid URL</span>;
                        
                                const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`; // YouTube 썸네일 URL
                                return (
                                    <Image
                                        className="mx-auto"
                                        src={thumbnailUrl}
                                        alt="YouTube Thumbnail"
                                        width={110}
                                        height={62}
                                    />
                                );
                            },
                        },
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
                        }
                    })}        
                />
            </div>

            <Transition appear show={addContactModal} as={Fragment}>
                <Dialog
                        as="div"
                        open={addContactModal}
                        onClose={() => {
                            setAddContactModal(false);
                            setParams(defaultParams);
                            setParams(defaultParams);
                        }}
                        className="relative z-50"
                    >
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
                                        // onClick={openAddPublication}
                                        onClick={() => {
                                            setAddContactModal(false);
                                            setParams(defaultParams);
                                            setParams(defaultParams);
                                        }}

                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                        {modeEdit ? '표준동영상 상세' : '표준동영상 등록'}
                                    </div>
                                    <div className="p-5">
                                        <form>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="classification" className="w-24 shrink-0">
                                                    분류
                                                </label>
                                                <select
                                                    id="videoType"
                                                    className="form-select"
                                                    defaultValue={modeEdit ? params.videoType : ''}
                                                    onChange={(e) => changeValue(e)}
                                                >
                                                    {category_list.map((col, i) => (
                                                        <option key={i} value={col.accessor}>
                                                            {col.title}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="dateExport">
                                                    발행일
                                                </label>
                                                <Flatpickr
                                                    id="publishedDate"
                                                    value={ 
                                                        params.publishedDate ? params.publishedDate : new Date().toISOString()
                                                    }
                                                    options={{ 
                                                        dateFormat: 'Y-m', 
                                                        position: isRtl ? 'auto right' : 'auto left',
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
                                                    className="form-input"
                                                    onChange={(date) => {
                                                        console.log('Selected date:', date); 
                                                        const formattedDate = date.length > 0 ? date[0].toISOString() : new Date().toISOString();
                                                        console.log('Selected date:', formattedDate); 
                                                        setParams((prevParams) => ({ ...prevParams, publishedDate: formattedDate }))
                                                    }}
                                                />
                                                {/* <input 
                                                    id="publishedDate" 
                                                    type="text" 
                                                    defaultValue={modeEdit ? params.publishedDate : ''} 
                                                    className="hidden" 
                                                    readOnly 
                                                /> */}
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="title" className="w-24 shrink-0">
                                                    제목
                                                </label>
                                                <input
                                                    id="title"
                                                    type="text"
                                                    placeholder="제목을 입력해 주세요"
                                                    className="form-input"
                                                    defaultValue={modeEdit ? params.title : ''}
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
                                                        name="status"
                                                        checked={params.activeFlag === 'Y'}
                                                        onChange={() => handleRadioChange('Y')}
                                                    />
                                                    <span className="ltr:pl-2 rtl:pr-2">활성화</span>
                                                </label>
                                                <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                    <input
                                                        type="radio"
                                                        className="form-radio"
                                                        name="status"
                                                        checked={params.activeFlag === 'N'}
                                                        onChange={() => handleRadioChange('N')}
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
                                                    id="url"
                                                    type="text"
                                                    placeholder="이름을 입력하세요"
                                                    className="form-input"
                                                    defaultValue={modeEdit ? params.url : ''}
                                                    onChange={(e) => changeValue(e)}
                                                />
                                            </div>
                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                {modeEdit ? (
                                                    <button type="button" className="btn btn-primary" onClick={() => setModalCheck(true) }>
                                                        수정
                                                    </button>
                                                ) : (
                                                    <button type="button" className="btn btn-primary" onClick={() => setModalCheck(true) }>
                                                        등록
                                                    </button>
                                                )}
                                                {modeEdit && (
                                                    <button type="button" className="btn btn-danger" onClick={() => { setDelete(true); setModalCheck(true); } }>
                                                        삭제
                                                    </button>
                                                )}
                                                <button type="button" className="btn btn-outline-dark" onClick={() => setAddContactModal(false)}>
                                                    목록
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

            <Transition appear show={Checkmode} as={Fragment}>
                <Dialog as="div" open={Checkmode} onClose={() => { setDelete(false); }}>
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
                                    <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                        {deletemode ? '삭제 요청 확인' : modeEdit ? '수정 요청 확인' : '등록 요청 확인'}
                                    </div>
                                    <div className="p-5">
                                        <p>{deletemode ? '삭제를 진행하시겠습니까?' : modeEdit ? '수정을 진행하시겠습니까?' : '등록을 진행하시겠습니까?'}</p>
                                        <div className="mt-8 flex items-center justify-end">
                                            <button 
                                                type="button" 
                                                className="btn btn-primary ltr:ml-4 rtl:mr-4" 
                                                onClick={() => {
                                                    if (deletemode) {
                                                        openDeleteVideo();
                                                    } else if (modeEdit) {
                                                        openUpdateVideo(params?.videoId || 0);
                                                    } else {
                                                        openCreateVideo();
                                                    }
                                                }}
                                            >
                                                확인
                                            </button>
                                            <button type="button" className="btn btn-outline-danger" onClick={() => setModalCheck(false)}>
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
        </div>
    );
};

export default ComponentsStandardVideoList;
