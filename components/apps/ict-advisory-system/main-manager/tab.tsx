'use client';

import IconX from '@/components/icon/icon-x';

import { Fragment, useEffect, useState } from 'react';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetMainManagerContent, GetMainManagerResponse } from '@/types/advisorySystem/types';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import { CreateMainManagerRequest, DeleteMainManagerRequest, GetMainManagerRequest, GetMainManagersRequest, UpdateMainManagerRequest } from '@/types/advisorySystem/parameters';
import { TextFilter } from '@/components/common/search/text-filter';
import SearchFilter from '@/components/common/search/search-form';
import { DeleteButton, EditButton, UnderlineButton } from '@/components/common/datatable/button';
import { FormField } from '@/components/common/form/FormField';
import FileAttachmentForm from '@/components/common/form/FileAttachmentForm';

import RegisterButton from '@/components/common/datatable/register-button';
import { CreateFormButton, UpdateFormButton, ListFormButton, DeleteFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreateCmsMainSchema, UpdateCmsMainSchema, CreateCmsMainType, UpdateCmsMainType } from '@/types/apps/ict-advisory-system/main-manager/schema';
import LoadingDialog from '@/components/common/form/Loading';

interface MainManagerTabProps {
    type: number | null;
}

const type_config = [
    { label: '전체', value: '', hidden: true },
    { label: 'TTA ICT 표준활용정석', value: '1021' },
    { label: '메인화면 동영상', value: '1022' },
];

const subType_config_1021 = [
    { label: '전체', value: '', hidden: true },
    { label: '캐러셀', value: '01' },
    { label: 'PDF', value: '02' },
];

// Add this type definition before defaultFormData
type FormDataType = {
    bannerId: number;
    title: string;
    type: string | number;
    subType: string | null;
    typeName?: string;
    subTypeName?: string;
    activeFlag: string;
    displayOrder: number;
    mainBannerFileInfos: any[];
    thumbImage: {
        imageId: number;
        imageName: string;
    } | null;
    deleteFiles?: number[];
    deleteImage?: number;
};

const defaultFormData: FormDataType = {
    bannerId: 0,
    title: '',
    type: '',
    typeName: '',
    subType: '',
    subTypeName: '',
    activeFlag: 'Y',
    mainBannerFileInfos: [],
    displayOrder: 1,
    thumbImage: null as any,
    deleteFiles: [],
    deleteImage: 0,
};

const defaultFilters = {};

let fixedFilters = defaultFilters;

const MainManagerTab = ({ type }: MainManagerTabProps) => {
    const { getMainManagers, getMainManager, deleteMainManager, getDownloadMainFile, createMainManager, updateMainManager, getMainManagerThumbImage } = useApiAdvisorySystem();

    const [mainManagerData, setMainManagerData] = useState<GetMainManagerContent[]>([]);
    const [totalRecords, setTotalRecords] = useState<number>(0);

    const [page, setPage] = useState<number>(1);
    const pageSize = 10;

    const [filters, setFilters] = useState(defaultFilters);

    const [modal, setModal] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [formData, setFormData] = useState<FormDataType>(defaultFormData);
    const [files, setFiles] = useState<any>([]);
    const [imageFiles, setImageFiles] = useState<any>([]);
    const [imagePreview, setImagePreview] = useState<any>(null);

    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);
    // const [deleteImageIds, setDeleteImageIds] = useState<number>(0);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [selectedBannerId, setSelectedBannerId] = useState<number>(0);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        register,
        reset,
    } = useForm<CreateCmsMainType | UpdateCmsMainType>({
        resolver: zodResolver(isEdit ? UpdateCmsMainSchema : CreateCmsMainSchema),
        defaultValues: defaultFormData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(
        async (data) => {
            if (isEdit) {
                setIsUpdateModalOpen(true);
            } else {
                setIsCreateModalOpen(true);
            }
        },
        (errors) => {
            console.log('errors', errors);
            console.log('formData', formData);

            Object.keys(errors).forEach((field) => {
                const value = formData[field as keyof CreateCmsMainType];
                console.log(`Error in field ${field}:`, value);
            });
        }
    );

    const openModal = () => {
        setValue('type', 0);
        setValue('subType', '');

        setModal(true);
    };

    const fetchMainManagers = async () => {
        const request: GetMainManagersRequest = {
            type: type,
        };

        try {
            const response = await getMainManagers(request, page - 1, pageSize);
            setMainManagerData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchMainManagers();
    }, []);
    
    const handleGetMainManager = async (bannerId: number) => {
        setValue('type', 0);
        setValue('subType', '');

        setIsEdit(true);
        setSelectedBannerId(bannerId);

        const request: GetMainManagerRequest = {
            bannerId: bannerId,
        };

        try {
            const response = await getMainManager(request);
            const { subType, ...restResponse } = response;
            reset({
                ...restResponse,
                deleteFiles: [],
                files: response?.mainBannerFileInfos,
                ...(response?.thumbImage !== null && { image: response?.thumbImage }),
                ...(subType !== null && { subType }),
            } as any);

            setFormData(response as FormDataType);
            setFiles(response.mainBannerFileInfos);
            setImageFiles(response.thumbImage);

            if (response.thumbImage) {
                console.log(response.thumbImage);
                const data = await getMainManagerThumbImage(response.thumbImage.imageId);
                const blobFile = URL.createObjectURL(data);
                setImagePreview(blobFile);
            }
        } catch (error) {
            console.log(error);
        }

        setModal(true);
    };

    const handleCreateMainManager = async () => {
        const request: CreateMainManagerRequest = {
            title: (formData as CreateMainManagerRequest).title,
            type: (formData as CreateMainManagerRequest).type,
            subType: (formData as CreateMainManagerRequest).subType,
            displayOrder: formData.displayOrder,
            activeFlag: formData.activeFlag,
        };

        try {
            await createMainManager(files, imageFiles, request);
        } catch (error) {
            console.log(error);
        }

        fetchMainManagers();
    };

    const handleUpdateMainManager = async () => {
        const deleteImageIdsRefine = imageFiles instanceof File ? formData.thumbImage?.imageId : null;

        const request: UpdateMainManagerRequest = {
            bannerId: formData.bannerId,
            title: formData.title,
            type: formData.type,
            subType: formData.subType,
            displayOrder: formData.displayOrder,
            activeFlag: formData.activeFlag,
            deleteFiles: deleteFileIds,
            deleteImage: deleteImageIdsRefine,
        };

        try {
            await updateMainManager(files, imageFiles, request);
        } catch (error) {
            console.log(error);
        }

        fetchMainManagers();
    };

    const handleDeleteMainManager = async (bannerId: number) => {
        const request: DeleteMainManagerRequest = {
            bannerId: bannerId,
        };

        try {
            await deleteMainManager(request);
        } catch (error) {
            console.log(error);
        }

        handleCloseModal();

        fetchMainManagers();
    };

    const handleCloseModal = () => {
        setModal(false);
        setTimeout(() => {
            reset(defaultFormData as any);
            setFormData(defaultFormData);
            setIsEdit(false);
            setDeleteFileIds([]);
            setFiles([]);
            setImageFiles([]);
            setImagePreview(null);
        }, 200);
    };

    const handleFileDownload = async (file: any) => {
        setIsLoading(true);
        if (file.fileId) {
            const response = await getDownloadMainFile(file.fileId);
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = file.fileName;
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        }
        setIsLoading(false);
    };

    // file
    const handleSetFileDeleteIds = (fileId: number) => {
        setDeleteFileIds([...deleteFileIds, fileId]);
        setFiles((prevFiles) => prevFiles.filter((file: any) => file.fileId !== fileId));
    };

    const handleRemoveFile = () => {
        setImageFiles([]);
        setImagePreview(null);
        if (formData.thumbImage?.imageId) {
            console.log(formData.thumbImage.imageId);
            // setDeleteImageIds(formData.thumbImage.imageId);
        }
    };

    const handleCreate = () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        handleCreateMainManager();

        handleCloseModal();
        reset(defaultFormData as any);
        setIsLoading(false);
    };

    const handleEditBanner = () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        handleUpdateMainManager();

        handleCloseModal();
        reset();
        setSelectedBannerId(0); // closeModal에 넣으면 안됨
        setIsLoading(false);
    };

    const handleDeleteBanner = () => {
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        handleDeleteMainManager(selectedBannerId);
        setSelectedBannerId(0);

        setIsLoading(false);
    };

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            activeFlag: value,
        }));
    };

    useEffect(() => {
        fetchMainManagers();
    }, [page]);

    const handleSearch = () => {
        fixedFilters = {
            // title: filters.title,
        };

        if (page === 1) {
            fetchMainManagers();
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
        setPage(1);
    };

    useEffect(() => {
        if (formData.type.toString() !== '1021') {
            setFormData((prev) => ({ ...prev, subType: null }));
        }
    }, [formData.type]);

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'displayOrder',
            title: '표출 순서',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            width: 350,
            textAlign: 'left',
            render: (record) => <div className="whitespace-pre-wrap break-keep">{record.title}</div>,
        },
        {
            accessor: 'activeFlag',
            title: '활성화 여부',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 150,
            textAlign: 'center',
            render: (record) => <div className="text-center">{record.createdDate.split('T')[0]}</div>,
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 100,
            textAlign: 'center',
            render: (record) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        text="삭제"
                        onClick={() => {
                            setSelectedBannerId(record.bannerId);
                            setIsDeleteModalOpen(true);
                        }}
                    />
                    <EditButton
                        text="수정"
                        onClick={() => {
                            handleGetMainManager(record.bannerId);
                        }}
                    />
                </div>
            ),
        },
    ] as DataTableColumn<GetMainManagerContent>[];

    return (
        <>
            <div className="panel mt-0">
                {/* <SearchFilter
                    onSearch={handleSearch}
                    onReset={resetFilters}
                    initialFilters={defaultFilters}
                >
                    <TextFilter
                        label="임시"
                        value={filters}
                        onChange={(value) => setFilters({ ...filters, title: value })}
                        placeholder="임시"
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter> */}

                <RegisterButton onClick={openModal} className="mb-4 flex items-center justify-end" />

                <DataTableWrapper columns={columns} data={mainManagerData} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={setPage} />

                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={handleCloseModal}>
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
                                        <ModalCloseButton handleCloseModal={handleCloseModal} />

                                        <ModalTitle title={isEdit ? '메인관리 수정' : '메인관리 등록'} />

                                        <form onSubmit={onSubmit}>
                                            <FormField.Select
                                                label="구분값"
                                                name="type"
                                                options={type_config}
                                                onChange={(e) => {
                                                    setFormData((prev) => ({ ...prev, type: parseInt(e) }));
                                                    setValue('type', parseInt(e));
                                                    if (files.length > 0) {
                                                        setDeleteFileIds(files.map((file) => file.fileId));
                                                        setFiles([]);
                                                        setImageFiles(null);
                                                    }
                                                }}
                                                value={!isEdit ? type : formData.type.toString()}
                                                className={'relative z-20'}
                                                required
                                                error={errors.type?.message}
                                            />

                                            {formData.type.toString() !== '1022' && (
                                                <FormField.Select
                                                    label="하위 구분값"
                                                    name="subType"
                                                    options={subType_config_1021}
                                                    onChange={(e) => {
                                                        setFormData((prev) => ({ ...prev, subType: e }));
                                                        setValue('subType', e);
                                                        if (files.length > 0) {
                                                            setDeleteFileIds(files.map((file) => file.fileId));
                                                            setFiles([]);
                                                            setImageFiles(null);
                                                        }
                                                    }}
                                                    value={formData.subType?.toString()}
                                                    disabled={formData.type.toString() !== '1021'}
                                                    readOnly={formData.type.toString() !== '1021'}
                                                    required
                                                    error={errors.subType?.message}
                                                />
                                            )}

                                            <FormField.Input
                                                label="표출 순서"
                                                type="number"
                                                id="displayOrder"
                                                value={formData.displayOrder}
                                                onChange={(e) => {
                                                    setFormData((prev) => ({ ...prev, displayOrder: parseInt(e.target.value) }));
                                                }}
                                                count={false}
                                                required
                                                error={errors.displayOrder?.message}
                                            />

                                            <FormField.Input
                                                label="제목"
                                                id="title"
                                                value={formData.title}
                                                onChange={(e) => {
                                                    setFormData((prev) => ({ ...prev, title: e.target.value }));
                                                    setValue('title', e.target.value);
                                                }}
                                                count={false}
                                                required
                                                error={errors.title?.message}
                                            />

                                            <FormField.Radio
                                                label="활성화 여부"
                                                name="activeFlag"
                                                options={[
                                                    { label: '활성화', value: 'Y' },
                                                    { label: '비활성화', value: 'N' },
                                                ]}
                                                value={formData.activeFlag as 'Y' | 'N'}
                                                onChange={(e) => {
                                                    handleRadioChange(e);
                                                    setValue('activeFlag', e);
                                                }}
                                                required
                                                error={errors.activeFlag?.message}
                                            />

                                            <FormField.FileAttachmentForm
                                                label={
                                                    formData.type.toString() === '1022'
                                                        ? '동영상 파일'
                                                        : formData.subType === '01'
                                                        ? '이미지 파일'
                                                        : formData.subType === '02'
                                                        ? 'PDF 파일'
                                                        : '첨부 파일'
                                                }
                                                files={files}
                                                setFiles={setFiles}
                                                setValue={setValue}
                                                activeDeleteFile={activeDeleteFile}
                                                setActiveDeleteFile={setActiveDeleteFile}
                                                handleSetFileDeleteIds={handleSetFileDeleteIds}
                                                required={true}
                                                register={register}
                                                downloadHandler={handleFileDownload}
                                                accept={
                                                    formData.type.toString() === '1022'
                                                        ? '.mp4, .mov, .avi, .wmv, .mkv'
                                                        : formData.subType === '01'
                                                        ? '.jpg, .jpeg, .png, .gif, .bmp, .webp'
                                                        : formData.subType === '02'
                                                        ? '.pdf'
                                                        : '.jpg, .jpeg, .png, .gif, .bmp, .webp, .mp4, .mov, .avi, .wmv, .mkv, .pdf'
                                                }
                                                // isView={true}
                                                error={errors.files?.message}
                                            />

                                            {formData.type.toString() === '1022' && (
                                                <FormField.FileAttachmentFormWithPreview
                                                    label="썸네일"
                                                    files={imageFiles}
                                                    setFiles={setImageFiles}
                                                    isActiveDeleteFile={false}
                                                    handleSetFileDeleteIds={handleRemoveFile}
                                                    setValue={setValue}
                                                    required={true}
                                                    register={register}
                                                    imagePreview={imagePreview}
                                                    setImagePreview={setImagePreview}
                                                    setValueParameterName="image"
                                                    error={errors.image?.message}
                                                />
                                            )}

                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <ListFormButton type="button" text="목록" onClick={() => setModal(false)} />

                                                {!isEdit && <CreateFormButton type="submit" text="등록" />}

                                                {isEdit && <UpdateFormButton type="submit" text="수정" />}
                                            </div>
                                        </form>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                {/* 등록 확인 모달 */}
                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreate} type="create" />

                {/* 수정 확인 모달 */}
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleEditBanner} type="update" />

                {/* 삭제 확인 모달 */}
                <CheckModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={() => {
                        if (selectedBannerId) {
                            handleDeleteBanner();
                            setIsDeleteModalOpen(false);
                        }
                    }}
                    type="delete"
                />

                <LoadingDialog isLoading={isLoading} />
            </div>
        </>
    );
};

export default MainManagerTab;
