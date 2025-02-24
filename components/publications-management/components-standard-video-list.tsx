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
import { DataTableColumn } from 'mantine-datatable';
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
import DataTableWrapper from '../common/datatable/data-table';
import { UnderlineButton } from '../common/datatable/button';
import { SelectFilter } from '../common/search/select-filter';
import DatePicker from '@/components/common/datepicker/date-picker';

const category_list = [
    { accessor: '', title: '전체', hidden: true },
    { accessor: '47', title: '동향조사', hidden: false },
];

const cols = [
    { accessor: 'title', title: '제목' },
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
        videoType: '',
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
    const [videoTypes, setVideoTypes] = useState<VideoTypesResponse[]>([{videoTypeId: 0, videoTypeNm: '전체', rowNum: 0}]);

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
            setVideoTypes(response);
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

        const requestData: VideoRequest = {
            videoId: video.videoId,
        };

        try {
            const response = await postGetVideo(requestData);
            const data = {
                ...defaultValue,
                ...response,
                videoType: videoTypes.find((type) => type.videoTypeNm === response.videoType)?.videoTypeId || 0
            };

            setFormData(data);
            reset(data);

            console.log('Fetched Video:', data);
        } catch (error) {
            console.error('Error fetching video:', error);
        }

        setModalOpen(true);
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
    }, []);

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

    useEffect(() => {
        fetchVideos(page);
    }, [fixedFilters.videoType]);
    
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

    const columns = [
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
                <div className="flex justify-left">
                    <UnderlineButton onClick={() => handleTitleClick(video)} text={video.title}/>
                </div>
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
    ] as DataTableColumn<Video>[]

    return (
        <div className="panel mt-6">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                <SelectFilter
                    label="분류"
                    value={filters.videoType}
                    options={[
                        { label: '전체', value: '' },
                        ...videoTypes.map((type) => ({ label: type.videoTypeNm, value: type.videoTypeId.toString() })),
                    ]}
                    onChange={(value) => {
                        setFilters({ ...filters, videoType: value });
                        fixedFilters.videoType = value;
                    }}
                />

                <TextFilter label="제목" value={filters.keyword} onChange={(value) => setFilters({ ...filters, keyword: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
            </SearchFilter>

            <RegisterButton onClick={handleRegisterClick} />

            <DataTableWrapper
                data={videos}
                columns={columns}
                totalRecords={totalRecords}
                page={page}
                pageSize={pageSize}
            />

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
                                                        { label: '전체', value: '', hidden: true },
                                                        ...videoTypes.map((type) => ({
                                                            label: type.videoTypeNm,
                                                            value: type.videoTypeId,
                                                            hidden: false,
                                                        })),
                                                    ]}
                                                    value={formData.videoType}
                                                    onChange={(value) => {
                                                        const selectedType = videoTypes.find((type) => type.videoTypeNm === value);
                                                        setFormData((prev) => ({ 
                                                            ...prev, 
                                                            videoType: value,
                                                            videoTypeId: selectedType?.videoTypeId || 0
                                                        }));
                                                        setValue('videoType', value);
                                                    }}
                                                    error={errors.videoType?.message}
                                                    required
                                                />
                                            ) : (
                                                <p>Loading...</p>
                                            )}

                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="dateExport">
                                                    발행일
                                                </label>
                                                <DatePicker
                                                    value={formData.publishedDate || new Date().toISOString()}
                                                    dateFormat="Y-m"
                                                    onChange={(selectedDates) => {
                                                        const selectedDate = selectedDates[0] || new Date();
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            publishedDate: selectedDate.toISOString()
                                                        }));
                                                    }}
                                                />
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

        </div>
    );
};

export default ComponentsStandardVideoList;
