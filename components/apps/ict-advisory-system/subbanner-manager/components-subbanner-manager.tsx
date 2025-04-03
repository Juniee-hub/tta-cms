'use client';

import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton, UnderlineButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { CreateBannerRequestDTO, GetBannersRequestDTO, UpdateBannerRequestDTO } from '@/types/advisorySystem/parameters';
import { Banners, GetBannerResponse } from '@/types/advisorySystem/types';
import { CreateSubBannerSchema, CreateSubBannerType, UpdateSubBannerSchema, UpdateSubBannerType } from '@/types/apps/ict-advisory-system/subbanner-manager/schema';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import LoadingDialog from '@/components/common/form/Loading';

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

const defaultFilters = {
    title: '',
    url: '',
};

let fixedFilters = defaultFilters;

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

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [deleteBannerId, setDeleteBannerId] = useState<number>(0);
    const [files, setFiles] = useState<File[]>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState<boolean>(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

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
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    }, (errors) => {
        console.log(errors);
    });

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>배너명</div>,
            textAlign: 'left',
            width: 350,
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep">
                    {row.title}
                </div>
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
            title: '링크',
            textAlign: 'center',
            width: 250,
            render: (row) => (
                <div className="whitespace-pre-wrap break-words text-center">
                    {row.url}
                </div>
            ),
        },
        {
            accessor: 'displayOrder',
            title: '표출 순서',
            textAlign: 'center',
            width: 150,
        },
        {
            accessor: 'activeFlag',
            title: '표출 여부',
            textAlign: 'center',
            width: 150,
        },
        {
            accessor: 'manage',
            title: '관리',
            textAlign: 'center',
            width: 150,
            render: (row) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton text="삭제" onClick={() => {
                        setDeleteBannerId(row.bannerId);
                        setIsDeleteModalOpen(true);
                    }} />
                    <EditButton text="수정" onClick={() => handleRowClick(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<Banners>[];

    // 필터 상태 추가
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setPage(1);
        fetchGetBanners();
    };

    const handleSearch = () => {
        fixedFilters = filters;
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
            title: fixedFilters.title,
            url: fixedFilters.url,
        };

        try {
            const response = await postGetBanners(request, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchGetBanners();
    }, []);
    
    const getBannerInfo = async (bannerId: number) => {
        const request = {
            bannerId: bannerId,
        };

        try {
            const response = await postGetBanner(request);
            setFormData({ ...response, deleteFileIds: [] });
            reset({ ...response, files: response.imageInfoList || [] });
            setFiles(response.imageInfoList || []);
            setValue('files', response.imageInfoList || []);
        } catch (error) {
            console.log(error);
        }
        setModal(true);
    };

    const handleCreateBanner = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const request = {
            siteCodeId: formData.siteCodeId,
            title: formData.title,
            url: formData.url,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
        };

        try {
            await postCreateBanner(files, request);
            fetchGetBanners();
        } catch (error) {
            console.log(error);
        }

        handleResetData();
        setIsLoading(false);
    };

    const handleUpdateBanner = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        let deleteFileIds_refine = deleteFileIds;

        if (files.length === 1) {
            if (files[0].imageApi) {
                deleteFileIds_refine = [];
            } else {
                formData.imageInfoList.forEach((file) => {
                    if (file.imageApi) {
                        deleteFileIds_refine.push(parseInt(file.imageApi.split('/').pop() || '0'));
                    }
                });
            }
        } else {
            formData.imageInfoList.forEach((file) => {
                if (file.imageApi) {
                    deleteFileIds_refine.push(parseInt(file.imageApi.split('/').pop() || '0'));
                }
            });
        }

        const request = {
            bannerId: formData.bannerId,
            title: formData.title,
            url: formData.url,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
            deleteFileIds: deleteFileIds_refine,
        };

        try {
            await postUpdateBanner(files, request);
            fetchGetBanners();
        } catch (error) {
            console.log(error);
        }

        handleResetData();
        setIsLoading(false);
    };

    const handleDeleteBanner = async () => {
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        const request = {
            bannerId: deleteBannerId,
        };

        try {
            await postDeleteBanner(request);
            fetchGetBanners();
        } catch (error) {
            console.log(error);
        }

        handleResetData();
        setIsLoading(false);
    };

    const handleResetData = () => {
        setModal(false);
        setTimeout(() => {
            setFormData(defaultFormData);
            reset();
            setFiles([]);
            setDeleteFileIds([]);
            // setErrors({});
        }, 200);
    };
    

    useEffect(() => {
        fetchGetBanners();
    }, [page]);

    const handleRowClick = (row: Banners) => {
        setIsEditMode(true);
        getBannerInfo(row.bannerId);
    };

    const handleCreate = () => {
        setIsEditMode(false);
        setModal(true);
    };

    const handleSetFileDeleteIds = (fileId: number) => {
        setDeleteFileIds([...deleteFileIds, fileId]);
        setFiles((prevFiles) => prevFiles.filter((file: any) => file.imageApi.split('/').pop() !== fileId));
    };

    return (
        <div className="panel mt-0">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={handleCreate} />}>
                    <TextFilter label="배너명" placeholder="배너명 검색어 입력" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} onKeyPress={handleKeyPress} />

                    <TextFilter label="URL" placeholder="URL 검색어 입력" value={filters.url} onChange={(value) => setFilters({ ...filters, url: value })} onKeyPress={handleKeyPress} />
                </SearchFilter>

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
                                                        maxLength={300}
                                                        // placeholder="배너명을 입력하세요"
                                                        onChange={(e) => {
                                                            setFormData((prev) => ({ ...prev, title: e.target.value }));
                                                            setValue('title', e.target.value);
                                                        }}
                                                        required
                                                        error={errors.title?.message}
                                                    />

                                                    <FormField.Input
                                                        label="링크"
                                                        id="url"
                                                        value={formData.url}
                                                        maxLength={300}
                                                        // placeholder="링크 URL을 입력하세요"
                                                        onChange={(e) => {
                                                            setFormData((prev) => ({ ...prev, url: e.target.value }));
                                                            setValue('url', e.target.value);
                                                        }}
                                                        required
                                                        error={errors.url?.message}
                                                    />

                                                    <FormField.Input
                                                        label="표출 순서"
                                                        id="displayOrder"
                                                        value={formData.displayOrder}
                                                        // placeholder="표출 순서를 입력하세요"
                                                        onChange={(e) => {
                                                            setFormData((prev) => ({ ...prev, displayOrder: parseInt(e.target.value) }));
                                                            setValue('displayOrder', parseInt(e.target.value));
                                                        }}
                                                        required
                                                        count={false}
                                                        error={errors.displayOrder?.message}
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
                                                            setFormData((prev) => ({ ...prev, activeFlag: value }));
                                                            setValue('activeFlag', value);
                                                        }}
                                                        required
                                                        error={errors.activeFlag?.message}
                                                    />

                                                    <FormField.FileAttachmentForm
                                                        label="이미지 첨부"
                                                        files={files}
                                                        setFiles={setFiles}
                                                        activeDeleteFile={activeDeleteFile}
                                                        setActiveDeleteFile={setActiveDeleteFile}
                                                        handleSetFileDeleteIds={handleSetFileDeleteIds}
                                                        required={true}
                                                        error={errors.files?.message}
                                                        onlyOneFile={true}
                                                        setValue={setValue}
                                                        accept="image/*"
                                                    />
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
                                                {isEditMode ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" />}
                                            </div>
                                        </form>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal
                    isOpen={isCreateModalOpen}
                    onClose={() => setIsCreateModalOpen(false)}
                    onConfirm={handleCreateBanner}
                    type="create"
                />

                <CheckModal
                    isOpen={isUpdateModalOpen}
                    onClose={() => setIsUpdateModalOpen(false)}
                    onConfirm={handleUpdateBanner}
                    type="update"
                />

                <CheckModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={handleDeleteBanner}
                    type="delete"
                />

                <LoadingDialog isLoading={isLoading} />
            </>
        </div>
    );
};

export default SubbannerManagerListTable;
