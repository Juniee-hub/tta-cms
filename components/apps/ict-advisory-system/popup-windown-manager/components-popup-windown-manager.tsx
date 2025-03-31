'use client';

import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import { FormField } from '@/components/common/form/FormField';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { CreatePopupWindowRequestDTO, DeletePopupWindowRequestDTO, GetPopupWindowDetailRequestDTO, GetPopupWindowRequestDTO, UpdatePopupWindowRequestDTO } from '@/types/advisorySystem/parameters';
import { GetPopupWindowDetailResponse, PopupWindow } from '@/types/advisorySystem/types';
import {
    CreatePopupWindowFormRequestDTO,
    CreatePopupWindowRequestSchema,
    UpdatePopupWindowFormRequestDTO,
    UpdatePopupWindowRequestSchema,
} from '@/types/apps/ict-advisory-system/popup-windown-manager/schema';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { ButtonFilter } from '@/components/common/search/button-filter';
import { DatePickerPeriodFilter } from '@/components/common/search/datepicker-filter';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';

import { DeleteButton, EditButton, SecondaryButton } from '@/components/common/datatable/button';
import CheckModal from '@/components/common/modal/check-modal';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { useForm } from 'react-hook-form';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import LoadingDialog from '@/components/common/form/Loading';

const defaultFilters = {
    title: '',
    url: '',
    startDate: '',
    endDate: '',
    activeFlag: '',
    siteCodeId: 4,
};

const defaultFormData: GetPopupWindowDetailResponse & UpdatePopupWindowRequestDTO = {
    popupId: 0,
    siteCodeId: 4,
    siteCodeIdName: '',
    title: '',
    url: '',
    positionX: 0,
    positionY: 0,
    sizeWidth: 1,
    sizeHeight: 1,
    startDate: new Date().toISOString(),
    endDate: new Date().toISOString(),
    notAgainFlag: 'N',
    activeFlag: 'Y',
    content: '',
    imageInfoList: [],
    deleteFileIds: [],
};

let fixedFilters = defaultFilters;

const PopupWindownManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<PopupWindow[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);

    const [previewmodal, setPreviewModal] = useState(false);
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [formData, setFormData] = useState<GetPopupWindowDetailResponse & UpdatePopupWindowRequestDTO>(defaultFormData);
    const [previewImage, setPreviewImage] = useState<string | null>(null);

    const { postGetPopupWindow, postGetPopupWindowDetail, postCreatePopupWindow, postUpdatePopupWindow, postDeletePopupWindow, getPopupImage } = useApiAdvisorySystem();

    // 필터 상태 추가
    const [filters, setFilters] = useState(defaultFilters);

    const [files, setFiles] = useState<any[]>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    // 확인 모달 상태 추가
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    
    const [deleteRow, setDeleteRow] = useState<PopupWindow | null>(null);
    
    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreatePopupWindowFormRequestDTO | UpdatePopupWindowFormRequestDTO>({
        resolver: zodResolver(isEditMode ? (UpdatePopupWindowRequestSchema as any) : (CreatePopupWindowRequestSchema as any)),
        defaultValues: {
            ...defaultFormData,
            files: [],
        },
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'siteCodeName',
            title: '분류',
            width: 250,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            width: 350,
            textAlign: 'left',
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep">
                    {row.title}
                </div>
            ),
        },
        {
            accessor: 'startDate',
            title: '게시기간',
            width: 250,
            textAlign: 'center',
            render: (row) => (
                <div>
                    {row.startDate.split('T')[0]} ~ {row.endDate.split('T')[0]}
                </div>
            ),
        },
        {
            accessor: 'url',
            title: '링크URL',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep">
                    {row.url}
                </div>
            ),
        },
        {
            accessor: 'activeFlag',
            title: '게시상태',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div className="flex items-center justify-center gap-2">
                    {row.activeFlag === 'Y' ? '게시' : '미게시'}
                </div>
            ),
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 250,
            textAlign: 'center',
            render: (row) => (
                <div className="flex items-center justify-center gap-2">
                    <SecondaryButton text="미리보기" onClick={() => handlePreviewClick(row)} />
                    <DeleteButton text="삭제" onClick={() => handleSetDeleteRow(row)} />
                    <EditButton text="수정" onClick={() => handleEditClick(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<PopupWindow>[];

    const onSubmit = handleSubmit(
        async (data) => {
            if (isEditMode) {
                setIsUpdateModalOpen(true);
            } else {
                setIsCreateModalOpen(true);
            }
        },
        (errors) => {
            console.log('errors', errors);
            console.log('formData', formData);
        }
    );

    // 검색 함수 수정
    const fetchGetPopupWindow = async () => {
        const request: GetPopupWindowRequestDTO = {
            siteCodeId: fixedFilters.siteCodeId ? fixedFilters.siteCodeId : 4,
            title: fixedFilters.title,
            startDate: fixedFilters.startDate,
            endDate: fixedFilters.endDate,
            activeFlag: fixedFilters.activeFlag,
            url: fixedFilters.url,
        };

        try {
            const response = await postGetPopupWindow(request);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFilters.activeFlag = '';
        filters.activeFlag = '';
        fetchGetPopupWindow();
    }, []);

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        fixedFilters.activeFlag = '';
        setPage(1);
    };

    useEffect(() => {
        fetchGetPopupWindow();
    }, [page, fixedFilters.activeFlag]);

    const getPopupWindowDetail = async (popupId: number) => {
        const request: GetPopupWindowDetailRequestDTO = {
            popupId: popupId,
        };

        try {
            const response = await postGetPopupWindowDetail(request);
            setFormData({ ...response, deleteFileIds: [] });
            reset({ ...response, files: response.imageInfoList || [] });
            setFiles(response?.imageInfoList);
            setModal2(true);
            setValue('positionX', response.positionX);
            setValue('positionY', response.positionY);
            setValue('sizeWidth', response.sizeWidth);
            setValue('sizeHeight', response.sizeHeight);
        } catch (error) {
            console.log(error);
        }
    };

    const createPopupWindow = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request: CreatePopupWindowRequestDTO = {
            siteCodeId: formData.siteCodeId,
            title: formData.title,
            url: formData.url,
            positionX: formData.positionX,
            positionY: formData.positionY,
            sizeWidth: formData.sizeWidth,
            sizeHeight: formData.sizeHeight,
            startDate: formData.startDate,
            endDate: formData.endDate,
            notAgainFlag: formData.notAgainFlag,
            activeFlag: formData.activeFlag,
            content: formData.content,
        };

        try {
            await postCreatePopupWindow(files, request);
            fetchGetPopupWindow();
        } catch (error) {
            console.log(error);
        }

        handleResetData();
        setIsLoading(false);
    };

    const updatePopupWindow = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        let deleteFileIds_refine = deleteFileIds;

        if (files.length > 0 && !files[0]?.imageApi) {
            formData.imageInfoList.forEach((file) => {
                if (file.imageApi) {
                    deleteFileIds_refine.push(parseInt(file.imageApi.split('/').pop() || '0'));
                }
            });
        }

        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request: UpdatePopupWindowRequestDTO = {
            popupId: formData.popupId,
            title: formData.title,
            url: formData.url,
            positionX: formData.positionX,
            positionY: formData.positionY,
            sizeWidth: formData.sizeWidth,
            sizeHeight: formData.sizeHeight,
            startDate: formData.startDate,
            endDate: formData.endDate,
            notAgainFlag: formData.notAgainFlag,
            activeFlag: formData.activeFlag,
            content: formData.content,
            deleteFileIds: deleteFileIds_refine,
        };

        try {
            await postUpdatePopupWindow(files, request);
            fetchGetPopupWindow();
        } catch (error) {
            console.log(error);
        }
        
        handleResetData();
        setIsLoading(false);
    };

    const deletePopupWindow = async (row) => {
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        const request: DeletePopupWindowRequestDTO = {
            popupId: row.popupId,
        };

        try {
            await postDeletePopupWindow(request);
            fetchGetPopupWindow();
        } catch (error) {
            console.log(error);
        }

        handleResetData();
        setIsLoading(false);
    };

    const handleCreateClick = () => {
        setFormData(defaultFormData);
        setValue('positionX', defaultFormData.positionX);
        setValue('positionY', defaultFormData.positionY);
        setValue('sizeWidth', defaultFormData.sizeWidth);
        setValue('sizeHeight', defaultFormData.sizeHeight);
        setIsEditMode(false);
        setModal2(true);
        setFiles([]);
        setDeleteFileIds([]);
    };

    const handleEditClick = async (row) => {
        setIsEditMode(true);
        setFormData(defaultFormData);
        getPopupWindowDetail(row.popupId);
    };

    const handleDelete = () => {
        deletePopupWindow(deleteRow);
        fetchGetPopupWindow();
        handleResetData();
    };

    const handleSetDeleteRow = (row) => {
        setDeleteRow(row);
        setIsDeleteModalOpen(true);
    };

    const handlePreviewClick = async (row) => {
        const request: GetPopupWindowDetailRequestDTO = {
            popupId: row.popupId,
        };
        const response = await postGetPopupWindowDetail(request);
        setFormData(response as GetPopupWindowDetailResponse & UpdatePopupWindowRequestDTO);
        setPreviewModal(true);
    };

    const handleSetFileDeleteIds = (fileId: number) => {
        setDeleteFileIds([...deleteFileIds, fileId]);
        setFiles((prevFiles) => prevFiles.filter((file: any) => file.imageApi.split('/').pop() !== fileId));
    };

    const handleCloseModal = () => {
        setPreviewModal(false);
        setModal2(false);
        handleResetData();
        reset(defaultFormData);
        setFiles([]);
        setDeleteFileIds([]);
    };

    const handleResetData = () => {
        setModal2(false);
        setFormData(defaultFormData);
        setFiles([]);
        setDeleteFileIds([]);
        setPreviewImage(null);
        // setErrors({});
        setDeleteRow(null);
        reset(defaultFormData);
    };

    // 검색 핸들러 함수 추가
    const handleSearch = () => {
        fixedFilters = {
            ...filters,
        };

        if (page === 1) {
            fetchGetPopupWindow();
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
        const loadImage = async () => {
            if (formData.imageInfoList && formData.imageInfoList.length > 0) {
                const imageId = formData.imageInfoList[0].imageApi.split('/').pop();
                if (imageId) {
                    const blob = await getPopupImage(Number(imageId));
                    const imageUrl = URL.createObjectURL(blob);
                    setPreviewImage(imageUrl);
                }
            }
        };
        loadImage();
    }, [formData.imageInfoList]);

    const handleSearchDateChange = (value, field) => {
        setFilters((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleDateChange = (value: Date | string | null, field: string) => {
        if (!value) return;

        const parsedDate = new Date(value);
        if (isNaN(parsedDate.getTime())) return;

        const formattedDate = parsedDate.toISOString().replace(".000Z", "");

        if (field === 'startDate' && new Date(formattedDate) > new Date(formData.endDate)) {
            setFormData((prev) => ({
                ...prev,
                startDate: formattedDate,
                endDate: '',
            }));
            setValue('endDate', '');
            setValue('startDate', formattedDate);
        } else if (field === 'endDate' && new Date(formattedDate) < new Date(formData.startDate)) {
            setFormData((prev) => ({
                ...prev,
                endDate: formattedDate,
                startDate: '',
            }));
            setValue('startDate', '');
            setValue('endDate', formattedDate);
        } else {
            setFormData((prev) => ({
                ...prev,
                [field]: formattedDate,
            }));
            if (field === 'startDate') {
                setValue('startDate', formattedDate);
            } else if (field === 'endDate') {
                setValue('endDate', formattedDate);
            }
        }
    };

    return (
        <div className="panel mt-0">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={handleCreateClick} />}>
                    <ButtonFilter
                        label="게시상태"
                        value={filters.activeFlag}
                        options={[
                            { label: '전체', value: '' },
                            { label: '게시', value: 'Y' },
                            { label: '미게시', value: 'N' },
                        ]}
                        onChange={(value) => {
                            setPage(1);
                            setFilters({ ...filters, activeFlag: value });
                            fixedFilters.activeFlag = value;
                        }}
                        // onChangeComplete={() => fetchGetPopupWindow(filters.activeFlag)}
                    />

                    <TextFilter label="제목" placeholder="제목 검색어 입력" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} onKeyPress={handleKeyPress} />

                    <TextFilter label="URL" placeholder="URL 검색어 입력" value={filters.url} onChange={(value) => setFilters({ ...filters, url: value })} onKeyPress={handleKeyPress} />

                    <DatePickerPeriodFilter
                        label="게시기간"
                        startDate={filters.startDate}
                        endDate={filters.endDate}
                        startDateChange={(value) => handleSearchDateChange(value.split('T')[0], 'startDate')}
                        endDateChange={(value) => handleSearchDateChange(value.split('T')[0], 'endDate')}
                    />
                </SearchFilter>

                <DataTableWrapper columns={columns} data={recordsData} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />

                <Transition appear show={modal2} as={Fragment}>
                    <Dialog as="div" open={modal2} onClose={handleCloseModal}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 py-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={handleCloseModal} />

                                        <ModalTitle title={isEditMode ? '팝업창 수정' : '팝업창 등록'} />

                                        <form onSubmit={onSubmit}>
                                            <FormField.Input
                                                label="제목"
                                                id="title"
                                                value={formData.title}
                                                // placeholder="팝업창 이름 입력"
                                                onChange={(e) => {
                                                    setFormData({ ...formData, title: e.target.value });
                                                    setValue('title', e.target.value);
                                                }}
                                                required
                                                maxLength={300}
                                                error={errors.title?.message}
                                            />
                                            <FormField.Input
                                                label="링크 URL"
                                                id="url"
                                                value={formData.url}
                                                // placeholder="팝업창 클릭시 이동할 URL 입력"
                                                onChange={(e) => {
                                                    setFormData({ ...formData, url: e.target.value });
                                                    setValue('url', e.target.value);
                                                }}
                                                required
                                                maxLength={1300}
                                                error={errors.url?.message}
                                            />

                                            <div className="mb-4 items-start justify-between gap-4 sm:flex">
                                                <label className="min-w-[6.25rem] shrink-0 md:pt-2 font-medium">
                                                    팝업창 위치
                                                    <span className="ml-1 text-red-500">*</span>
                                                </label>
                                                <div className="grid flex-1 grid-cols-4 gap-4">
                                                    <div className="col-span-2 flex flex-col gap-2">
                                                        <div className="flex gap-2">
                                                            <div className="flex w-8 items-center justify-center rounded border bg-gray-100">X</div>
                                                            <input
                                                                type="number"
                                                                className={`bg-white-100 border-white-300 form-input w-full rounded md:flex-1 ${
                                                                    errors.positionX ? 'border-red-500' : ''
                                                                }`}
                                                                placeholder="X px좌표 입력"
                                                                value={formData.positionX}
                                                                onChange={(e) => {
                                                                    setFormData({ ...formData, positionX: Number(e.target.value) });
                                                                    setValue('positionX', Number(e.target.value));
                                                                }}
                                                                min={0}
                                                            />
                                                        </div>
                                                        {errors.positionX && (
                                                            <div className="ml-10">
                                                                <ErrorMessage message={errors.positionX?.message} />
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="col-span-2 flex flex-col gap-2">
                                                        <div className="flex gap-2">
                                                            <div className="flex w-8 items-center justify-center rounded border bg-gray-100 ">Y</div>
                                                            <input
                                                                type="number"
                                                                className={`bg-white-100 border-white-300 form-input w-full rounded md:flex-1 ${
                                                                    errors.positionY ? 'border-red-500' : ''
                                                                }`}
                                                                placeholder="Y px좌표 입력"
                                                                value={formData.positionY}
                                                                onChange={(e) => {
                                                                    setFormData({ ...formData, positionY: Number(e.target.value) });
                                                                    setValue('positionY', Number(e.target.value));
                                                                }}
                                                                min={0}
                                                            />
                                                        </div>
                                                        {errors.positionY && (
                                                            <div className="ml-10">
                                                                <ErrorMessage message={errors.positionY?.message} />
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mb-4 items-start justify-between gap-4 sm:flex">
                                                <label className="min-w-[6.25rem] shrink-0 md:pt-2 font-medium">
                                                    팝업창 크기
                                                    <span className="ml-1 text-red-500">*</span>
                                                </label>
                                                <div className="grid flex-1 grid-cols-4 gap-4">
                                                    <div className="col-span-2 flex flex-col gap-2">
                                                        <div className="flex gap-2">
                                                        <div className="flex w-8 items-center justify-center rounded border bg-gray-100">W</div>
                                                        <input
                                                            type="number"
                                                                className={`bg-white-100 border-white-300 form-input w-full rounded md:flex-1 ${
                                                                    errors.sizeWidth ? 'border-red-500' : ''
                                                                }`}
                                                            placeholder="너비 입력"
                                                            value={formData.sizeWidth}
                                                            onChange={(e) => {
                                                                setFormData({ ...formData, sizeWidth: Number(e.target.value) });
                                                                setValue('sizeWidth', Number(e.target.value));
                                                            }}
                                                            min={1}
                                                        />
                                                        </div>
                                                        {errors.sizeWidth && (
                                                            <div className="ml-10">
                                                                <ErrorMessage message={errors.sizeWidth?.message} />
                                                            </div>
                                                        )}
                                                    </div>
                                                    
                                                    <div className="col-span-2 flex flex-col gap-2">
                                                        <div className="flex gap-2">
                                                        <div className="flex w-8 items-center justify-center rounded border bg-gray-100">H</div>
                                                        <input
                                                            type="number"
                                                                className={`bg-white-100 border-white-300 form-input w-full rounded md:flex-1 ${
                                                                    errors.sizeHeight ? 'border-red-500' : ''
                                                                }`}
                                                                placeholder="높이 입력"
                                                                value={formData.sizeHeight}
                                                                onChange={(e) => {
                                                                    setFormData({ ...formData, sizeHeight: Number(e.target.value) });
                                                                    setValue('sizeHeight', Number(e.target.value));
                                                                }}
                                                                min={1}
                                                            />
                                                        </div>
                                                        {errors.sizeHeight && (
                                                            <div className="ml-10">
                                                                <ErrorMessage message={errors.sizeHeight?.message} />
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <FormField.DatePickerPeriod
                                                label="게시기간"
                                                startDate={formData.startDate}
                                                endDate={formData.endDate}
                                                onStartDateChange={(date) => handleDateChange(date, 'startDate')}
                                                onEndDateChange={(date) => handleDateChange(date, 'endDate')}
                                                required
                                                error={[
                                                    errors.startDate?.message ? errors.startDate?.message : '',
                                                    errors.startDate?.message ? ' ' : '',
                                                    errors.endDate?.message ? errors.endDate?.message : '',
                                                ].filter(Boolean).join(' ')}
                                            />

                                            <FormField.Radio
                                                label="게시 상태"
                                                name="activeFlag"
                                                required
                                                options={[
                                                    { label: 'Y', value: 'Y' },
                                                    { label: 'N', value: 'N' },
                                                ]}
                                                value={formData.activeFlag as 'Y' | 'N'}
                                                onChange={(value) => {
                                                    setFormData((prev) => ({ ...prev, activeFlag: value }));
                                                    setValue('activeFlag', value);
                                                }}
                                                error={errors.activeFlag?.message}
                                            />

                                            <FormField.Radio
                                                label="재표시 여부"
                                                name="notAgainFlag"
                                                required
                                                options={[
                                                    { label: 'Y', value: 'Y' },
                                                    { label: 'N', value: 'N' },
                                                ]}
                                                value={formData.notAgainFlag as 'Y' | 'N'}
                                                onChange={(value) => {
                                                    setFormData((prev) => ({ ...prev, notAgainFlag: value }));
                                                    setValue('notAgainFlag', value);
                                                }}
                                                error={errors.notAgainFlag?.message}
                                            />

                                            <FormField.FileAttachmentForm
                                                files={files}
                                                setFiles={setFiles}
                                                activeDeleteFile={activeDeleteFile}
                                                setActiveDeleteFile={setActiveDeleteFile}
                                                handleSetFileDeleteIds={handleSetFileDeleteIds}
                                                error={errors.files?.message}
                                                required={true}
                                                accept="image/*"
                                                register={register}
                                                setValue={setValue}
                                            />

                                            <FormField.WebEditor
                                                label="내용"
                                                site="cnsut"
                                                name="content"
                                                value={formData.content}
                                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                                required
                                                error={errors.content?.message}
                                                setValue={setValue}
                                                editorConfig={{
                                                    id: 'content',
                                                    initData: formData.content,
                                                }}
                                            />

                                            <div className="mt-4 flex items-center justify-end gap-2">
                                                <ListFormButton
                                                    type="button"
                                                    onClick={() => {
                                                        setModal2(false);
                                                        handleResetData();
                                                    }}
                                                />
                                                {isEditMode ? <UpdateFormButton type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })}/> : <CreateFormButton type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })}/>}
                                            </div>
                                        </form>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={previewmodal} as={Fragment}>
                    <Dialog as="div" open={previewmodal} onClose={handleCloseModal}>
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

                                        <ModalTitle title="미리보기" />

                                        <div className="flex flex-col gap-4">
                                            <div className="mb-10 flex flex-col rounded border p-4">
                                                <div className="mb-4 flex items-center justify-center rounded">{formData.title}</div>

                                                {previewImage && (
                                                    <div className="mb-4 flex justify-center">
                                                        <img src={previewImage} alt="Preview" className="h-auto max-h-[300px] max-w-full" />
                                                    </div>
                                                )}
                                                <div
                                                    // className='min-h-[200px]'
                                                    dangerouslySetInnerHTML={{ __html: formData.content }}
                                                />
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={createPopupWindow} type="create" />
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={updatePopupWindow} type="update" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDelete} type="delete" />
                <LoadingDialog isLoading={isLoading} />
            </>
        </div>
    );
};

export default PopupWindownManagerListTable;
