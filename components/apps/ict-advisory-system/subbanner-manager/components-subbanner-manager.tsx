'use client';

import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { UnderlineButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import { FormField } from '@/components/common/form/FormField';
import IconFilter from '@/components/common/icon/icon-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import IconX from '@/components/icon/icon-x';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { CreateBannerRequestDTO, GetBannersRequestDTO, UpdateBannerRequestDTO } from '@/types/advisorySystem/parameters';
import { Banners, GetBannerResponse } from '@/types/advisorySystem/types';
import { CreateSubBannerSchema, CreateSubBannerType, UpdateSubBannerSchema, UpdateSubBannerType } from '@/types/apps/ict-advisory-system/subbanner-manager/schema';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { z } from 'zod';

const defaultFormData: GetBannerResponse & UpdateBannerRequestDTO = {
    bannerId: 0,
    siteCodeId: 4,
    siteCodeIdName: '',
    title: '',
    url: '',
    activeFlag: 'Y',
    displayOrder: 1,
    imageInfoList: [],
    deleteFileIds: [],
};

const SubbannerManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<Banners[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [modal, setModal] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [formData, setFormData] = useState(defaultFormData);

    const { postGetBanners, postGetBanner, postCreateBanner, postUpdateBanner, postDeleteBanner } = useApiAdvisorySystem();

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<UpdateSubBannerType | CreateSubBannerType>({
        resolver: zodResolver(isEditMode ? (UpdateSubBannerSchema as any) : (CreateSubBannerSchema as any)),
        defaultValues: {
            ...defaultFormData,
            files: [],
        },
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(async (data) => {
        if (isEditMode) {
            handleUpdateBanner();
        } else {
            handleCreateBanner();
        }
    });

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            textAlign: 'center',
            width: 50,
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>배너명</div>,
            textAlign: 'left',
            width: 200,
            render: (row) => (
                // <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                //     {row.title as ReactNode}
                // </div>
                <UnderlineButton onClick={() => handleRowClick(row)} text={row.title as ReactNode} />
            ),
        },
        // {
        //     accessor: 'bannerType',
        //     title: '배너타입',
        //     textAlign: 'center',
        // width: 75,
        // },
        {
            accessor: 'url',
            title: 'URL',
            textAlign: 'center',
            width: 75,
            render: (row) => <div className="break-words text-center">{row.url}</div>,
        },
        {
            accessor: 'displayOrder',
            title: '표출 순서',
            textAlign: 'center',
            width: 75,
        },
        {
            accessor: 'activeFlag',
            title: '표시 여부',
            textAlign: 'center',
            width: 75,
        },
    ];

    // 필터 상태 추가
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({
        title: '',
        url: '',
    });

    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const resetFilters = () => {
        setFilters({
            title: '',
            url: '',
        });
        setPage(1);
        fetchGetBanners();
    };

    const handleSearch = () => {
        if (page === 1) {
            fetchGetBanners();
        } else {
            setPage(1);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const fetchGetBanners = async () => {
        const request: GetBannersRequestDTO = {
            title: filters.title,
            url: filters.url,
        };

        try {
            const response = await postGetBanners(request, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error(error);
        }
    };

    const getBannerInfo = async (bannerId: number) => {
        const request = {
            bannerId: bannerId,
        };

        try {
            const response = await postGetBanner(request);
            setFormData({ ...response, deleteFileIds: [] });
            reset({ ...response, files: response.imageInfoList || [] });
        } catch (error) {
            console.error(error);
        }
    };

    const handleCreateBanner = async () => {
        const request = {
            siteCodeId: formData.siteCodeId,
            title: formData.title,
            url: formData.url,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
        };

        try {
            await postCreateBanner(selectedFile, request);
            setModal(false);
            fetchGetBanners();
            handleResetData();
        } catch (error) {
            console.error(error);
        }
    };

    const handleUpdateBanner = async () => {
        const request = {
            bannerId: formData.bannerId,
            title: formData.title,
            url: formData.url,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
            deleteFileIds: formData.deleteFileIds,
        };

        try {
            await postUpdateBanner(selectedFile, request);
            setModal(false);
            fetchGetBanners();
            handleResetData();
        } catch (error) {
            console.error(error);
        }
    };

    const handleDeleteBanner = async () => {
        const request = {
            bannerId: formData.bannerId,
        };

        try {
            await postDeleteBanner(request);
            setModal(false);
            fetchGetBanners();
            handleResetData();
        } catch (error) {
            console.error(error);
        }
    };

    const handleResetData = () => {
        setFormData(defaultFormData);
        setSelectedFile(null);
        reset();
        // setErrors({});
    };

    useEffect(() => {
        fetchGetBanners();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    const handleRowClick = (row: Banners) => {
        setIsEditMode(true);
        setModal(true);
        getBannerInfo(row.bannerId);
    };

    const handleCreate = () => {
        setIsEditMode(false);
        setModal(true);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);

            // 편집 모드이고 기존 이미지가 있는 경우
            if (isEditMode && formData.imageInfoList?.[0]) {
                // 기존 이미지 ID를 deleteFileIds에 추가
                const imageId = parseInt(formData.imageInfoList[0].imageApi.split('/').pop() || '0');
                setFormData({
                    ...formData,
                    deleteFileIds: [...formData.deleteFileIds, imageId],
                    imageInfoList: [
                        {
                            imageName: file.name,
                            imageApi: '',
                        },
                    ],
                });
                setValue('files', formData.imageInfoList);
            } else {
                // 새로운 파일 정보로 업데이트
                setFormData({
                    ...formData,
                    imageInfoList: [
                        {
                            imageName: file.name,
                            imageApi: '',
                        },
                    ],
                });
                setValue('files', [file]);
            }
        }
    };

    const handleDeleteImage = () => {
        if (isEditMode && formData.imageInfoList?.[0]) {
            // 기존 이미지를 삭제하는 경우 deleteFileIds에 추가
            setFormData({
                ...formData,
                deleteFileIds: [...formData.deleteFileIds, parseInt(formData.imageInfoList[0].imageApi.split('/').pop() || '0')],
                imageInfoList: [],
            });
        } else {
            // 새로 업로드한 이미지를 삭제하는 경우
            setSelectedFile(null);
            setFormData({
                ...formData,
                imageInfoList: [],
            });
        }

        // 파일 입력창 초기화
        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
        if (fileInput) {
            fileInput.value = '';
        }
    };

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5">
                    <div className="flex flex-wrap gap-4">
                        <button type="button" className={`tta-btn tta-btn--md ${showFilters ? 'tta-btn-open' : 'tta-btn-secondary'}`} onClick={() => setShowFilters(!showFilters)}>
                            <IconFilter />
                            {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                        </button>

                        {showFilters && (
                            <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                                <div className="flex flex-col gap-4">
                                    <div className="flex flex-col gap-4 md:flex-row md:items-center">
                                        <label className="mb-0 min-w-[6.25rem] text-body-sm md:text-body-md">제목</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={filters.title}
                                            onChange={(e) => setFilters({ ...filters, title: e.target.value })}
                                            onKeyPress={handleKeyPress}
                                            placeholder="제목 검색어 입력"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-4 md:flex-row md:items-center">
                                        <label className="mb-0 min-w-[6.25rem] text-body-sm md:text-body-md">URL</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={filters.url}
                                            onChange={(e) => setFilters({ ...filters, url: e.target.value })}
                                            onKeyPress={handleKeyPress}
                                            placeholder="URL 검색어 입력"
                                        />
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
                </div>
                {/* <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleCreate}>
                        등록
                    </button>
                </div> */}
                <RegisterButton onClick={handleCreate} />
                <DataTableWrapper columns={columns} data={recordsData} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />

                <Transition appear show={modal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={modal}
                        onClose={() => {
                            setModal(false);
                            handleResetData();
                        }}
                    >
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setModal(false);
                                                handleResetData();
                                            }}
                                        />
                                        <ModalTitle title={isEditMode ? '배너 수정' : '배너 등록'} />

                                        <form onSubmit={onSubmit}>
                                            <div className="flex flex-col gap-4">
                                                <div className="flex flex-col gap-4">
                                                    <FormField.Input
                                                        label="배너명"
                                                        id="title"
                                                        value={formData.title}
                                                        maxLength={100}
                                                        placeholder="배너명을 입력하세요"
                                                        onChange={(e) => {
                                                            setFormData((prev) => ({ ...prev, title: e.target.value }));
                                                            setValue('title', e.target.value);
                                                        }}
                                                        error={errors.title?.message}
                                                    />

                                                    <FormField.Input
                                                        label="링크 URL"
                                                        id="url"
                                                        value={formData.url}
                                                        maxLength={100}
                                                        placeholder="링크 URL을 입력하세요"
                                                        onChange={(e) => {
                                                            setFormData((prev) => ({ ...prev, url: e.target.value }));
                                                            setValue('url', e.target.value);
                                                        }}
                                                        error={errors.url?.message}
                                                    />

                                                    <FormField.Input
                                                        label="표출 순서"
                                                        id="displayOrder"
                                                        value={formData.displayOrder}
                                                        maxLength={100}
                                                        placeholder="표출 순서를 입력하세요"
                                                        onChange={(e) => {
                                                            setFormData((prev) => ({ ...prev, displayOrder: parseInt(e.target.value) }));
                                                            setValue('displayOrder', parseInt(e.target.value));
                                                        }}
                                                        error={errors.displayOrder?.message}
                                                    />

                                                    <FormField.Radio
                                                        label="표시 여부"
                                                        name="activeFlag"
                                                        options={[
                                                            { label: '활성화', value: 'Y' },
                                                            { label: '비활성화', value: 'N' },
                                                        ]}
                                                        value={formData.activeFlag as 'Y' | 'N'}
                                                        onChange={(value) => {
                                                            setFormData((prev) => ({ ...prev, activeFlag: value }));
                                                            setValue('activeFlag', value);
                                                        }}
                                                        error={errors.activeFlag?.message}
                                                    />

                                                    <div className="flex flex-col gap-4 md:flex-row md:items-center">
                                                        <label className="min-w-[6.25rem]">이미지 첨부</label>
                                                        <div className="flex-1">
                                                            <div className="flex gap-2">
                                                                {formData.imageInfoList?.[0] ? (
                                                                    <div className="flex flex-1 items-center gap-2">
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-primary"
                                                                            onClick={() => (document.querySelector('input[type="file"]') as HTMLInputElement)?.click()}
                                                                        >
                                                                            파일 변경
                                                                        </button>
                                                                        <input
                                                                            type="text"
                                                                            className="form-input flex-1"
                                                                            value={formData.imageInfoList[0].imageName}
                                                                            readOnly
                                                                            placeholder="이미지 배너 파일 업로드 및 선택"
                                                                        />
                                                                        <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                                                                        <button type="button" className="btn btn-danger" onClick={handleDeleteImage}>
                                                                            삭제
                                                                        </button>
                                                                    </div>
                                                                ) : (
                                                                    <div className="flex flex-1 items-center gap-2">
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-primary"
                                                                            onClick={() => (document.querySelector('input[type="file"]') as HTMLInputElement)?.click()}
                                                                        >
                                                                            파일 선택
                                                                        </button>
                                                                        <input
                                                                            type="text"
                                                                            className="form-input flex-1"
                                                                            value={selectedFile?.name || ''}
                                                                            readOnly
                                                                            placeholder="이미지 배너 파일 업로드 및 선택"
                                                                        />
                                                                        <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                                                                        {selectedFile && (
                                                                            <button type="button" className="btn btn-danger" onClick={handleDeleteImage}>
                                                                                삭제
                                                                            </button>
                                                                        )}
                                                                    </div>
                                                                )}
                                                            </div>
                                                            <ErrorMessage message={errors.files?.message} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mt-4 flex items-center justify-end gap-2">
                                                <ListFormButton
                                                    type="button"
                                                    onClick={() => {
                                                        setModal(false);
                                                        handleResetData();
                                                    }}
                                                />
                                                {isEditMode && <DeleteFormButton type="button" onClick={handleDeleteBanner} />}
                                                {isEditMode ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" />}
                                            </div>
                                        </form>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </>
        </div>
    );
};

export default SubbannerManagerListTable;
