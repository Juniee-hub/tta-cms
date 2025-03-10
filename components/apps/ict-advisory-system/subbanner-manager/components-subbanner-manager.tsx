'use client';

import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { EditButton, DeleteButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { GetBannersRequestDTO, UpdateBannerRequestDTO } from '@/types/advisorySystem/parameters';
import { Banners, GetBannerResponse } from '@/types/advisorySystem/types';
import { CreateSubBannerSchema, UpdateSubBannerSchema } from '@/types/apps/ict-advisory-system/subbanner-manager/schema';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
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
    const [errors, setErrors] = useState<Record<string, string>>({});

    const [file, setFile] = useState<any>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [deleteFileIds, setDeleteIds] = useState<any>([]);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedBannerId, setSelectedBannerId] = useState<number | null>(null);
    
        // 필터 상태 추가
        const [filters, setFilters] = useState(defaultFilters);
    

    const { postGetBanners, postGetBanner, postCreateBanner, postUpdateBanner, postDeleteBanner, getPreviewImage } = useApiAdvisorySystem();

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
            width: 200,
            render: (row) => (
                <div className="text-left">
                    {row.title}
                </div>
            ),
        },
        {
            accessor: 'url',
            title: 'URL',
            textAlign: 'center',
            width: 150,
            render: (row) => <div className="break-words text-center">{row.url}</div>,
        },
        {
            accessor: 'displayOrder',
            title: '표출 순서',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'activeFlag',
            title: '표시 여부',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'manage',
            title: '관리',
            textAlign: 'center',
            width: 150,
            render: (row) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton text="삭제" onClick={() => {
                        setSelectedBannerId(row.bannerId);
                        setIsDeleteModalOpen(true);
                    }} />
                    <EditButton text="수정" onClick={() => handleRowClick(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<Banners>[];

    const validateForm = (schema, data) => {
        try {
            schema.parse(data);
            setErrors({});
            return true;
        } catch (err) {
            if (err instanceof z.ZodError) {
                const formattedErrors = err.errors.reduce((acc, e) => {
                    const field = e.path
                        .map((part) => (typeof part === 'number' ? `[${part}]` : `.${part}`))
                        .join('')
                        .replace(/^\./, '');
                    acc[field] = e.message;
                    return acc;
                }, {});
                setErrors(formattedErrors);
            }
            return false;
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

            if (response.imageInfoList && response.imageInfoList.length > 0) {
                const ImageResponse = await getPreviewImage(response.imageInfoList[0].imageApi);
                const blobFile = URL.createObjectURL(ImageResponse);
                setImagePreview(blobFile);
                setFile(response.imageInfoList[0].imageApi);
            }
        } catch (error) {
            console.error(error);
        }
        setModal(true);
    };

    const handleCreateBanner = async () => {

        setIsCreateModalOpen(false);

        const request = {
            siteCodeId: formData.siteCodeId,
            title: formData.title,
            url: formData.url,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
        };

        const isValid = validateForm(CreateSubBannerSchema, {
            ...request,
            files: [file],
        });
        if (!isValid) return;

        try {
            await postCreateBanner(file, request);
        } catch (error) {
            console.error(error);
        }
        setModal(false);
        fetchGetBanners();
        handleResetData();
    };

    const handleUpdateBanner = async () => {

        setIsUpdateModalOpen(false);

        const request = {
            bannerId: formData.bannerId,
            title: formData.title,
            url: formData.url,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
            deleteFileIds: deleteFileIds?.map((id) => parseInt(id)),
        };

        const isValid = validateForm(UpdateSubBannerSchema, {
            ...request,
            // files: file&&file.length > 0 ? [file] : formData.imageInfoList, // 수정의 파일 경우, 이미지 스키마 제외
        });
        if (!isValid) return console.log(errors);

        try {
            await postUpdateBanner(file, request);
        } catch (error) {
            console.error(error);
        }
        setModal(false);
        fetchGetBanners();
        handleResetData();
    };

    const handleDeleteBanner = async (bannerId: number) => {

        setIsDeleteModalOpen(false);

        const request = {
            bannerId: bannerId,
        };

        try {
            await postDeleteBanner(request);
        } catch (error) {
            console.error(error);
        }
        setModal(false);
        fetchGetBanners();
        handleResetData();
    };

    const handleResetData = () => {
        setFormData(defaultFormData);
        setErrors({});
        setFile(null);
        setImagePreview(null);
        setDeleteIds([]);
    };

    const handleRowClick = (row: Banners) => {
        setIsEditMode(true);
        getBannerInfo(row.bannerId);
    };

    const handleCreate = () => {
        setIsEditMode(false);
        setModal(true);
    };

    const handleDeleteImage = () => {
        setFile(null);
        setImagePreview(null);
        const deleteIdList = formData.imageInfoList?.map((image) => image.imageApi.split('/').pop() || '0');
        setDeleteIds([...deleteFileIds, ...deleteIdList]);
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setPage(1);
        fetchGetBanners();
    };

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
            url: filters.url,
        };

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

    useEffect(() => {
        fetchGetBanners();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5">
                    <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                        <TextFilter label="배너명" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                        <TextFilter label="URL" value={filters.url} onChange={(value) => setFilters({ ...filters, url: value })} placeholder="URL 검색어 입력" onKeyPress={handleKeyPress} />
                    </SearchFilter>
                </div>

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

                                        <div className="flex flex-col gap-4">
                                            <div className="flex flex-col gap-4">
                                                <FormField.Input
                                                    label="배너명"
                                                    id="title"
                                                    value={formData.title}
                                                    maxLength={100}
                                                    placeholder="배너명을 입력하세요"
                                                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                                                    error={errors.title}
                                                />

                                                <FormField.Input
                                                    label="링크 URL"
                                                    id="url"
                                                    value={formData.url}
                                                    maxLength={100}
                                                    placeholder="링크 URL을 입력하세요"
                                                    onChange={(e) => setFormData((prev) => ({ ...prev, url: e.target.value }))}
                                                    error={errors.url}
                                                />

                                                <FormField.Input
                                                    label="표출 순서"
                                                    id="displayOrder"
                                                    value={formData.displayOrder}
                                                    maxLength={100}
                                                    placeholder="표출 순서를 입력하세요"
                                                    onChange={(e) => setFormData((prev) => ({ ...prev, displayOrder: parseInt(e.target.value) }))}
                                                    error={errors.displayOrder}
                                                />

                                                <FormField.Radio
                                                    label="표시 여부"
                                                    name="activeFlag"
                                                    options={[
                                                        { label: '활성화', value: 'Y' },
                                                        { label: '비활성화', value: 'N' },
                                                    ]}
                                                    value={formData.activeFlag as 'Y' | 'N'}
                                                    onChange={(value) => setFormData((prev) => ({ ...prev, activeFlag: value }))}
                                                    error={errors.activeFlag}
                                                />

                                                <FormField.FileAttachmentFormWithPreview
                                                    label="이미지"
                                                    files={file}
                                                    setFiles={setFile}
                                                    error={errors.files}
                                                    isActiveDeleteFile={true}
                                                    handleSetFileDelete={handleDeleteImage}
                                                    required={true}
                                                    // setValue={setValue}
                                                    // register={register}
                                                    imagePreview={imagePreview}
                                                    setImagePreview={setImagePreview}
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
                                            {isEditMode ? <UpdateFormButton type="button" onClick={() => setIsUpdateModalOpen(true)} /> : 
                                            <CreateFormButton type="button" onClick={() => setIsCreateModalOpen(true)} />}
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                {/* 등록 확인 모달 */}
                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreateBanner} type="create" />

                {/* 수정 확인 모달 */}
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateBanner} type="update" />

                {/* 삭제 확인 모달 */}
                <CheckModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={() => {
                        if (selectedBannerId) {
                            handleDeleteBanner(selectedBannerId);
                            setSelectedBannerId(null);
                            setIsDeleteModalOpen(false);
                        }
                    }}
                    type="delete"
                />
            </>
        </div>
    );
};

export default SubbannerManagerListTable;
