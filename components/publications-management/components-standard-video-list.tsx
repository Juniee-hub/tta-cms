'use client';

import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { CreateVideoRequest, UpdateVideoRequest, VideoRequest, VideosRequest } from '@/types/parameters';
import { Video, VideoTypesResponse } from '@/types/portals/types';
import { CreateCmsVideoSchema, CreateCmsVideoType, UpdateCmsVideoSchema, UpdateCmsVideoType } from '@/types/publications-management/schema';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import Image from 'next/image';
import { Fragment, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '../common/button/form';
import RegisterButton from '../common/datatable/register-button';
import { FormField } from '../common/form/FormField';
import CheckModal from '../common/modal/check-modal';
import SearchFilter from '../common/search/search-form';
import { TextFilter } from '../common/search/text-filter';
import DataTableWrapper from '../common/datatable/data-table';
import { SelectFilter } from '../common/search/select-filter';
import { ModalCloseButton, ModalTitle } from '../common/title/modal-title';
import { EditButton, DeleteButton } from '../common/datatable/button';
import { BeatLoader } from 'react-spinners';

const cols = [{ accessor: 'title', title: '제목' }];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    videoType: '',
};

let fixedFilters = defaultFilters;

const ComponentsStandardVideoList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultValue = {
        videoId: 1,
        title: '',
        videoType: '',
        publishedDate: new Date().toISOString(),
        activeFlag: 'Y',
        url: '',
        pinnedFlag: 'N' as 'Y' | 'N',
    };

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const { postGetVideos, postGetVideo, postCreateVideo, postUpdateVideo, postDeleteVideo, postGetVideoTypes } = useApiPortals();
    const [videos, setVideos] = useState<Video[]>([]);
    const [videoTypes, setVideoTypes] = useState<VideoTypesResponse[]>([{ videoTypeId: 0, videoTypeNm: '전체', rowNum: 0 }]);

    const [formData, setFormData] = useState<UpdateVideoRequest>(defaultValue);
    const [editmode, setEditmode] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);
    const [modalOpen, setModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedVideo, setSelectedVideo] = useState<Video|null>(null);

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
            console.log('Error fetching video types:', error);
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
                videoType: videoTypes.find((type) => type.videoTypeNm === response.videoType)?.videoTypeId || 0,
            };

            setFormData(data);
            reset(data);

            console.log('Fetched Video:', data);
        } catch (error) {
            console.log('Error fetching video:', error);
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
            pinnedFlag: formData.pinnedFlag as 'Y' | 'N'
        };

        try {
            const response = await postUpdateVideo(requestData);
            setModalOpen(false);
            setFormData(defaultValue);
            fetchVideos(page);
            setIsUpdateModalOpen(false);
        } catch (error) {
            console.log('Error updating video:', error);
        }
    };

    useEffect(() => {
        fetchVideosType();
    }, []);

    const createVideo = async () => {
        setEditmode(false);

        const requestData: CreateVideoRequest = {
            videoType: Number(formData.videoType),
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
            console.log('Error creating video:', error);
        }
    };

    const deleteVideo = async () => {
        if (!selectedVideo) return;
        const requestData: VideoRequest = {
            videoId: selectedVideo.videoId,
        };

        try {
            const response = await postDeleteVideo(requestData);
            setEditmode(false);
            setModalOpen(false);
            setFormData(defaultValue);
            fetchVideos(page);
        } catch (error) {
            console.log('Error deleting video:', error);
        }

        setSelectedVideo(null);
        setIsDeleteModalOpen(false);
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
            console.log('Error fetching videos:', error);
        }
    };

    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            activeFlag: value,
        }));
    };

    const handleCloseModal = () => {

        setModalOpen(false);

        setTimeout(() => {
            resetData();
        }, 200);
    };

    const resetData = () => {
        setFormData(defaultValue);
        setEditmode(false);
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

        if (page === 1) {
            fetchVideos(page);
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
            title: '번호',
            width: 100,
            textAlign: 'center',
            render: (row) => {
                if(row.rowNum){
                  return row.rowNum;
                }else{
                  return (
                    <div className="flex items-center justify-center">
                      <img src={"/cms/assets/pin.svg"} alt="loading" className="w-4 h-4" />
                    </div>
                  )
                }
              },
        },
        {
            accessor: 'videoType',
            title: '분류',
            // width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            // width: 250,
            textAlign: 'left',
            // render: (video: Video) => (
            //     <div className="justify-left flex">
            //         <UnderlineButton onClick={() => handleTitleClick(video)} text={video.title} />
            //     </div>
            // ),
        },
        {
            accessor: 'activeFlag',
            title: '표출 여부',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'url',
            title: '동영상 보기',
            width: 200,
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
        {
            accessor: 'edit',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (video: Video) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton 
                        text="삭제" 
                        onClick={() => {
                            setSelectedVideo(video);
                            setIsDeleteModalOpen(true);
                        }}
                    />
                    <EditButton text="수정" onClick={() => handleTitleClick(video)} />
                </div>
            ),
        },
    ] as DataTableColumn<Video>[];

    return (
        <div className="panel mt-0">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={handleRegisterClick} />}>
                <SelectFilter
                    label="분류"
                    value={filters.videoType}
                    options={[{ label: '전체', value: '' }, ...videoTypes.map((type) => ({ label: type.videoTypeNm, value: type.videoTypeId.toString() }))]}
                    onChange={(value) => {
                        setFilters({ ...filters, videoType: value });
                        fixedFilters.videoType = value;
                    }}
                    selectMinWidth="w-auto"
                />

                <TextFilter label="제목" value={filters.keyword} onChange={(value) => setFilters({ ...filters, keyword: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
            </SearchFilter>

            <DataTableWrapper data={videos} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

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
                                <Dialog.Panel className="panel w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton handleCloseModal={handleCloseModal} />
                                    <ModalTitle title={editmode ? '표준 동영상 상세' : '표준 동영상 등록'}/>
                                    <div className="">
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
                                                            videoTypeId: selectedType?.videoTypeId || 0,
                                                        }));
                                                        setValue('videoType', value);
                                                    }}
                                                    error={errors.videoType?.message}
                                                    required
                                                />
                                            ) : (
                                                <div className="flex items-center justify-center h-full w-full">
                                                    <BeatLoader color='#6edeac' size={8} />
                                                </div>
                                            )}
                                             <FormField.Radio
                                                label="상단 고정"
                                                name="pinnedFlag"
                                                options={[
                                                    { label: '고정', value: 'Y' },
                                                    { label: '미고정', value: 'N' },
                                                ]}
                                                value={formData.pinnedFlag as 'Y' | 'N'}
                                                onChange={(value) => {
                                                    setFormData((prev) => ({
                                                        ...prev,
                                                        pinnedFlag: value,
                                                    }));
                                                    setValue('pinnedFlag', value);
                                                }}
                                                error={errors.activeFlag?.message}
                                                required
                                            />

                                            <FormField.DatePicker
                                                label="발행일"
                                                value={formData.publishedDate || new Date().toISOString()}
                                                onChange={(value: string) => {
                                                    setFormData((prev) => ({
                                                        ...prev,
                                                        publishedDate: value,
                                                    }));
                                                    setValue('publishedDate', value);
                                                }}
                                                format="Y-m-d"
                                                required
                                            />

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
                                                label="표출 여부"
                                                name="activeFlag"
                                                options={[
                                                    { label: '표출', value: 'Y' },
                                                    { label: '미표출', value: 'N' },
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
                                                label="유튜브 주소"
                                                id="url"
                                                value={formData.url}
                                                onChange={(e) => {
                                                    handleInputChange(e);
                                                    setValue('url', e.target.value);
                                                }}
                                                error={errors.url?.message}
                                                required
                                                maxLength={300}
                                                placeholder="https://youtu.be/..."
                                            />

                                            <div className="mt-4 flex justify-end gap-2">
                                                <ListFormButton type="button" onClick={() => setModalOpen(false)} text={editmode ? '목록' : '취소'} />
                                                {editmode ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" />}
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
