'use client';

import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { CreateVideoRequest, UpdateVideoRequest, VideoRequest, VideosRequest } from '@/types/parameters';
import { Video, VideoTypesResponse } from '@/types/portals/types';
import { CreateCmsVideoSchema, CreateCmsVideoType, UpdateCmsVideoSchema, UpdateCmsVideoType } from '@/types/publications-management/schema';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from 'flatpickr/dist/l10n/ko.js';
import { DataTable } from 'mantine-datatable';
import Image from 'next/image';
import { Fragment, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { CreateFormButton, ListFormButton, UpdateFormButton } from '../common/button/form';
import RegisterButton from '../common/datatable/register-button';
import { FormField } from '../common/form/FormField';
import CheckModal from '../common/modal/check-modal';
import { ButtonFilter } from '../common/search/button-filter';
import SearchFilter from '../common/search/search-form';
import { TextFilter } from '../common/search/text-filter';
import IconX from '../icon/icon-x';

const category_list = [
    { accessor: '', title: '전체', hidden: true },
    { accessor: '47', title: '동향조사', hidden: false },
];

const cols = [
    { accessor: 'title', title: '제목' },
    // { accessor: 'writer', title: '저자' },
    // { accessor: 'summary', title: '요약' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    videoType: '',
};

let fixedFilters = defaultFilters;

const ComponentsStandardVideoList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultValue: UpdateVideoRequest = {
        videoId: 1,
        title: '',
        videoType: 47,
        publishedDate: '',
        activeFlag: 'Y',
        url: '',
    };

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const { postGetVideos, postGetVideo, postCreateVideo, postUpdateVideo, postDeleteVideo, postGetVideoTypes } = useApiPortals();
    const [videos, setVideos] = useState<Video[]>([]);
    const [videoTypes, setVideoTypes] = useState<VideoTypesResponse[]>([]);

    const [formData, setFormData] = useState<UpdateVideoRequest>(defaultValue);
    const [editmode, setEditmode] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);
    const [modalOpen, setModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    // const [videoDetail, setFormData] = useState<VideoResponse>(defaultVideos);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<UpdateCmsVideoType | CreateCmsVideoType>({
        resolver: zodResolver(editmode ? (UpdateCmsVideoSchema as any) : (CreateCmsVideoSchema as any)),
        defaultValues: defaultValue,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const fetchVideosType = async () => {
        try {
            const response = await postGetVideoTypes();

            if (Array.isArray(response)) {
                setVideoTypes(response);
            } else {
                setVideoTypes([response]);
            }
        } catch (error) {
            console.error('Error fetching video types:', error);
        }
    };

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const onSubmit = handleSubmit((data) => {
        console.log('Form Submitted:', data);
        if (editmode) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    });

    const handleTitleClick = async (video: Video) => {
        setEditmode(true);
        setModalOpen(true);

        const requestData: VideoRequest = {
            videoId: video.videoId,
        };

        try {
            const response = await postGetVideo(requestData);
            const data = {
                ...defaultValue,
                ...response,
                videoType: response.videoType ? parseInt(response.videoType, 10) : 0,
            };

            setFormData(data);
            reset(data);
            console.log('Fetched Video:', data);
        } catch (error) {
            console.error('Error fetching video:', error);
        }
    };

    const handleRegisterClick = () => {
        setEditmode(false);
        setModalOpen(true);
        setFormData(defaultValue);
        reset(defaultValue);
    };

    const updateVideo = async (videoId: number) => {
        setEditmode(true);
        const requestData: UpdateVideoRequest = {
            videoId,
            videoType: formData.videoType,
            publishedDate: formData.publishedDate,
            title: formData.title,
            activeFlag: formData.activeFlag,
            url: formData.url,
        };

        try {
            const response = await postUpdateVideo(requestData);
            setModalOpen(false);
            setFormData(defaultValue);
            fetchVideos(page);
            setIsUpdateModalOpen(false);
        } catch (error) {
            console.error('Error updating video:', error);
        }
    };

    useEffect(() => {
        fetchVideosType();
        console.log('Validation Errors:', errors);
    }, [errors]);

    const createVideo = async () => {
        setEditmode(false);

        const requestData: CreateVideoRequest = {
            videoType: formData.videoType,
            publishedDate: formData.publishedDate,
            title: formData.title,
            activeFlag: formData.activeFlag,
            url: formData.url,
        };

        try {
            const response = await postCreateVideo(requestData);
            setModalOpen(false);
            setFormData(defaultValue);
            fetchVideos(page);
            setIsCreateModalOpen(false);
        } catch (error) {
            console.error('Error creating video:', error);
        }
    };

    const deleteVideo = async () => {
        const requestData: VideoRequest = {
            videoId: formData.videoId,
        };

        try {
            const response = await postDeleteVideo(requestData);
            setEditmode(false);
            setModalOpen(false);
            setFormData(defaultValue);
            fetchVideos(page);
        } catch (error) {
            console.error('Error deleting video:', error);
        }
    };

    const fetchVideos = async (page: number) => {
        const requestData: VideosRequest = {
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            videoType: fixedFilters.videoType === '' ? '' : fixedFilters.videoType.toString(),
        };

        try {
            const response = await postGetVideos(requestData, page - 1, pageSize);
            if (!response.content.length && page > 1) {
                setPage(page - 1);
                const response = await postGetVideos(requestData, page - 1, pageSize);
            }
            const sortedVideos = response.content.map((video, index) => ({
                ...video,
                order: response.totalElements - (page - 1) * pageSize - index, // 역순으로 매기기
            }));
            setVideos(sortedVideos);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching videos:', error);
        }
    };

    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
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
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                <ButtonFilter
                    label="검색 조건"
                    value={filters.videoType}
                    options={[{ label: '전체', value: '전체' }]}
                    onChange={(value) => {
                        setFilters({ ...filters, videoType: value });
                        fixedFilters.videoType = value;
                    }}
                    onChangeComplete={() => fetchVideos(1)}
                />

                <TextFilter label="제목" value={filters.keyword} onChange={(value) => setFilters({ ...filters, keyword: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
            </SearchFilter>

            <RegisterButton onClick={handleRegisterClick} />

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
                                return <Image className="mx-auto" src={thumbnailUrl} alt="YouTube Thumbnail" width={110} height={62} />;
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
                        },
                    })}
                />
            </div>

            <Transition appear show={modalOpen} as={Fragment}>
                <Dialog
                    as="div"
                    open={modalOpen}
                    onClose={() => {
                        setModalOpen(false);
                        setFormData(defaultValue);
                        setFormData(defaultValue);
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
                                            setModalOpen(false);
                                            setFormData(defaultValue);
                                            setFormData(defaultValue);
                                        }}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                        {editmode ? '표준동영상 상세' : '표준동영상 등록'}
                                    </div>
                                    <div className="p-5">
                                        <form onSubmit={onSubmit}>
                                            {videoTypes ? (
                                                <FormField.Select
                                                    label="분류"
                                                    name="videoType"
                                                    options={[
                                                        { label: '전체', value: '전체' },
                                                        ...videoTypes.map((type) => ({
                                                            label: type.videoTypeNm,
                                                            value: type.videoTypeId,
                                                        })),
                                                    ]}
                                                    value={formData.videoType}
                                                    onChange={(value) => {
                                                        setFormData((prev) => ({ ...prev, videoType: Number(value) }));
                                                        setValue('videoType', value);
                                                    }}
                                                    error={errors.videoType?.message}
                                                    required
                                                    placeholder="동영상 분류 선택"
                                                />
                                            ) : (
                                                <p>Loading...</p>
                                            )}

                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="dateExport">
                                                    발행일
                                                </label>
                                                <Flatpickr
                                                    id="publishedDate"
                                                    value={formData.publishedDate ? formData.publishedDate : new Date().toISOString()}
                                                    options={{
                                                        dateFormat: 'Y-m',
                                                        position: isRtl ? 'auto right' : 'auto left',
                                                        defaultDate: new Date(),
                                                        locale: Korean,
                                                        disableMobile: true,
                                                        onReady: function (selectedDates, dateStr, instance) {
                                                            instance.monthElements.forEach((month) => {
                                                                month.style.order = '2';
                                                            });
                                                            instance.yearElements.forEach((year) => {
                                                                year.style.order = '1';
                                                            });
                                                        },
                                                    }}
                                                    className="form-input"
                                                    onChange={(date) => {
                                                        console.log('Selected date:', date);
                                                        const formattedDate = date.length > 0 ? date[0].toISOString() : new Date().toISOString();
                                                        console.log('Selected date:', formattedDate);
                                                        setFormData((prevParams) => ({ ...prevParams, publishedDate: formattedDate }));
                                                    }}
                                                />
                                                {/* <input 
                                                    id="publishedDate" 
                                                    type="text" 
                                                    defaultValue={modeEdit ? formData.publishedDate : ''} 
                                                    className="hidden" 
                                                    readOnly 
                                                /> */}
                                            </div>
                                            <FormField.Input
                                                label="제목"
                                                id="title"
                                                value={formData.title}
                                                onChange={(e) => {
                                                    handleInputChange(e);
                                                    setValue('title', e.target.value);
                                                }}
                                                error={errors.title?.message}
                                                required
                                                maxLength={100}
                                            />

                                            <FormField.Radio
                                                label="활성화 여부"
                                                name="activeFlag"
                                                options={[
                                                    { label: '활성화', value: 'Y' },
                                                    { label: '비활성화', value: 'N' },
                                                ]}
                                                value={formData.activeFlag as 'Y' | 'N'}
                                                onChange={(value) => {
                                                    handleRadioChange(value);
                                                    setValue('activeFlag', value);
                                                }}
                                                error={errors.activeFlag?.message}
                                                required
                                            />
                                            <FormField.Input
                                                label="youtube URL"
                                                id="url"
                                                value={formData.url}
                                                onChange={(e) => {
                                                    handleInputChange(e);
                                                    setValue('url', e.target.value);
                                                }}
                                                error={errors.url?.message}
                                                required
                                                maxLength={300}
                                            />

                                            <div className="mt-4 flex justify-end gap-2">
                                                {editmode ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" />}
                                                <ListFormButton type="button" onClick={() => setModalOpen(false)} />
                                            </div>
                                        </form>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={createVideo} type="create" />
            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={() => updateVideo(formData?.videoId || 0)} type="update" />
            <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={deleteVideo} type="delete" />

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
