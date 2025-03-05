'use client';

import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import { FormField } from '@/components/common/form/FormField';
import IconFilter from '@/components/common/icon/icon-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { CreatePopupWindowRequestDTO, DeletePopupWindowRequestDTO, GetPopupWindowDetailRequestDTO, GetPopupWindowRequestDTO, UpdatePopupWindowRequestDTO } from '@/types/advisorySystem/parameters';
import { GetPopupWindowDetailResponse, PopupWindow } from '@/types/advisorySystem/types';
import { CreatePopupWindowRequestSchema, UpdatePopupWindowRequestSchema } from '@/types/apps/ict-advisory-system/popup-windown-manager/schema';
import { Dialog, Transition } from '@headlessui/react';
import { DEXT5Editor } from 'dext5editor-react';
import 'flatpickr/dist/flatpickr.css';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { z } from 'zod';

import SearchFilter from '@/components/common/search/search-form';
import { TextFilter,  } from '@/components/common/search/text-filter';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { ButtonFilter } from '@/components/common/search/button-filter';
import { DatePickerPeriodFilter } from '@/components/common/search/datepicker-filter';

import { EditButton, DeleteButton, SecondaryButton } from '@/components/common/datatable/button';
import CheckModal from '@/components/common/modal/check-modal';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';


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
    sizeWidth: 0,
    sizeHeight: 0,
    startDate: new Date().toISOString(),
    endDate: new Date().toISOString(),
    notAgainFlag: 'N',
    activeFlag: 'Y',
    content: '',
    imageInfoList: [],
    deleteFileIds: [],
};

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
    const [resetfilters, setResetfilters] = useState(false);

    const [showFilters, setShowFilters] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // 확인 모달 상태 추가
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deleteRow, setDeleteRow] = useState<PopupWindow | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors: errors2 },
        setValue,
        reset,
    } = useForm<CreatePopupWindowRequestDTO | UpdatePopupWindowRequestDTO>({
        resolver: zodResolver(isEditMode ? (UpdatePopupWindowRequestSchema as any) : (CreatePopupWindowRequestSchema as any)),
        defaultValues: defaultFormData,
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
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            // width: 250,
            textAlign: 'left',
            // render: (row) => (
            //     <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleEditClick(row)}>
            //         {row.title as ReactNode}
            //     </div>
            // ),
        },
        {
            accessor: 'startDate',
            title: '게시기간',
            width: 300,
            textAlign: 'center',
            render: (row) => (
                <div>
                    {new Date(row.startDate).toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' })} ~{' '}
                    {new Date(row.endDate).toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' })}
                </div>
            ),
        },
        {
            accessor: 'url',
            title: '링크URL',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="break-words text-center">{row.url}</div>,
        },
        {
            accessor: 'activeFlag',
            title: '게시상태',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'preview',
            title: '미리보기',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center items-center gap-2">
                    <SecondaryButton text="미리보기" onClick={() => handlePreviewClick(row)} />
                </div>
            ),
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center items-center gap-2">
                    <DeleteButton text="삭제" onClick={() => handleSetDeleteRow(row)} />
                    <EditButton text="수정" onClick={() => handleEditClick(row)} />
                </div>
            ),
        },
    ];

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

    // 검색 함수 수정
    const fetchGetPopupWindow = async () => {
        const request: GetPopupWindowRequestDTO = {
            siteCodeId: filters.siteCodeId ? filters.siteCodeId : 4,
            title: filters.title,
            startDate: filters.startDate,
            endDate: filters.endDate,
            activeFlag: filters.activeFlag,
            url: filters.url,
        };

        const response = await postGetPopupWindow(request);
        setRecordsData(response.content);
        setTotalRecords(response.totalElements);
    };

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        setResetfilters(true);
        setPage(1);
    };

    // 필터나 페이지 변경 시 API 호출
    useEffect(() => {
        fetchGetPopupWindow();
        setResetfilters(false);
    }, [page, resetfilters]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    const getPopupWindowDetail = async (popupId: number) => {
        const request: GetPopupWindowDetailRequestDTO = {
            popupId: popupId,
        };

        const response = await postGetPopupWindowDetail(request);

        setFormData(response as GetPopupWindowDetailResponse & UpdatePopupWindowRequestDTO);
        setModal2(true);
    };

    const createPopupWindow = async () => {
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
            await postCreatePopupWindow(file, request);
            setIsCreateModalOpen(false)
            setModal2(false);
            handleResetData();
            fetchGetPopupWindow();
        } catch (error) {
            console.error(error);
        }
    };

    const updatePopupWindow = async () => {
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
            deleteFileIds: formData.deleteFileIds,
        };

        try {
            await postUpdatePopupWindow(file, request);
            setIsUpdateModalOpen(false)
            setModal2(false);
            handleResetData();
            fetchGetPopupWindow();
        } catch (error) {
            console.error(error);
        }
    };

    const openCreateModal = () => {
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

        const isValid = validateForm(CreatePopupWindowRequestSchema, {
            ...request,
            files: [file],
        });
        if (!isValid) return;

        setIsCreateModalOpen(true);
    };

    const openUpdateModal = () => {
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
            deleteFileIds: formData.deleteFileIds,
        };

        const isValid = validateForm(UpdatePopupWindowRequestSchema, {
            ...request,
            files: formData.imageInfoList,
        });
        if (!isValid) return;

        setIsUpdateModalOpen(true);
    };

    const deletePopupWindow = async (row) => {
        const request: DeletePopupWindowRequestDTO = {
            popupId: row.popupId,
        };

        try {
            await postDeletePopupWindow(request);
            fetchGetPopupWindow();
        } catch (error) {
            console.error(error);
        }
    };

    const handleCreateClick = () => {
        setFormData(defaultFormData);
        setIsEditMode(false);
        setModal2(true);
    };

    const handleEditClick = async (row) => {
        setIsEditMode(true);
        setFormData(defaultFormData);
        getPopupWindowDetail(row.popupId);
    };

    const handleDelete = () => {
        deletePopupWindow(deleteRow);
        fetchGetPopupWindow();
        setIsDeleteModalOpen(false);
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


    const handleCloseModal = () => {
        setPreviewModal(false);
        setModal2(false);
        setTimeout(() => {
            handleResetData();
        }, 100);

    };

    const handleResetData = () => {
        setModal2(false);
        setFormData(defaultFormData);
        setFile(null);
        setPreviewImage(null);
        setErrors({});
        setDeleteRow(null);
    };

    // 검색 핸들러 함수 추가
    const handleSearch = () => {
        if (page === 1) {
            fetchGetPopupWindow();
        } else {
            setPage(1);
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

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file_ = e.target.files?.[0];
        if (file_) {
            setFile(file_);
            // 기존 이미지가 있었다면 deleteFileIds에 추가
            if (formData.imageInfoList?.[0]?.imageApi) {
                const imageId = Number(formData.imageInfoList[0].imageApi.split('/').pop());
                if (!isNaN(imageId)) {
                    setFormData((prev) => ({
                        ...prev,
                        deleteFileIds: [...(prev.deleteFileIds || []), imageId],
                        imageInfoList: [
                            {
                                imageId: 0,
                                imageName: file_.name,
                                imageApi: '',
                                newFile: file_,
                            },
                        ],
                    }));
                }
            } else {
                setFormData((prev) => ({
                    ...prev,
                    imageInfoList: [
                        {
                            imageId: 0,
                            imageName: file_.name,
                            imageApi: '',
                            newFile: file_,
                        },
                    ],
                }));
            }

            // 이미지 미리보기 생성
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result as string);
            };
            reader.readAsDataURL(file_);
        }
    };

    const handleDateChange = (value, field) => {
        setFilters((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <TextFilter
                        label="제목"
                        placeholder="제목 검색어 입력"
                        value={filters.title}
                        onChange={(value) => setFilters({ ...filters, title: value })}
                    />
                    <TextFilter
                        label="URL"
                        placeholder="URL 검색어 입력"
                        value={filters.url}
                        onChange={(value) => setFilters({ ...filters, url: value })}
                    />
                    <ButtonFilter
                        label="게시상태"
                        value={filters.activeFlag}
                        options={[
                            { label: '전체', value: '' },
                            { label: 'Y', value: 'Y' },
                            { label: 'N', value: 'N' },
                        ]}
                        onChange={(value) => {
                            setFilters({ ...filters, activeFlag: value });
                        }}
                    />
                    <DatePickerPeriodFilter
                        label="게시기간"
                        startDate={filters.startDate}
                        endDate={filters.endDate}
                        startDateChange={(value) => handleDateChange(value.split('T')[0], 'startDate')}
                        endDateChange={(value) => handleDateChange(value.split('T')[0], 'endDate')}
                    />
                </SearchFilter>

                <RegisterButton onClick={handleCreateClick} />
                <DataTableWrapper columns={columns} data={recordsData} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />

                <Transition appear show={modal2} as={Fragment}>
                    <Dialog
                        as="div"
                        open={modal2}
                        onClose={handleCloseModal}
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 py-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={handleCloseModal} />

                                        <ModalTitle title={isEditMode ? '팝업창 수정' : '팝업창 등록'} />

                                        <FormField.Input
                                            label="제목"
                                            id="title"
                                            value={formData.title}
                                            placeholder="팝업창 이름 입력"
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            required
                                            error={errors.title}
                                        />
                                        <FormField.Input
                                            label="링크 URL"
                                            id="url"
                                            value={formData.url}
                                            placeholder="팝업창 클릭시 이동할 URL 입력"
                                            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                            required
                                            error={errors.url}
                                        />

                                        <div className="mb-4 items-start justify-between gap-4 sm:flex">
                                            <label className="min-w-[6.25rem] shrink-0 md:pt-2">
                                                팝업창 위치
                                                <span className="ml-1 text-red-500">*</span>
                                            </label>
                                            <div className="grid flex-1 grid-cols-4 gap-4">
                                                <div className="col-span-2 flex gap-2">
                                                    <div className="flex w-8 items-center justify-center rounded border bg-gray-100">X</div>
                                                    <input
                                                        type="number"
                                                        className="bg-white-100 border-white-300 form-input w-full rounded md:flex-1"
                                                        placeholder="X px좌표 입력"
                                                        value={formData.positionX}
                                                        onChange={(e) => setFormData({ ...formData, positionX: Number(e.target.value) })}
                                                    />
                                                </div>
                                                <div className="col-span-2 flex gap-2">
                                                    <div className="flex w-8 items-center justify-center rounded border bg-gray-100 ">Y</div>
                                                    <input
                                                        type="number"
                                                        className="bg-white-100 border-white-300 form-input w-full rounded md:flex-1"
                                                        placeholder="Y px좌표 입력"
                                                        value={formData.positionY}
                                                        onChange={(e) => setFormData({ ...formData, positionY: Number(e.target.value) })}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-4 items-start justify-between gap-4 sm:flex">
                                            <label className="min-w-[6.25rem] shrink-0 md:pt-2">
                                                팝업창 크기
                                                <span className="ml-1 text-red-500">*</span>
                                            </label>
                                            <div className="grid flex-1 grid-cols-4 gap-4">
                                                <div className="col-span-2 flex gap-2">
                                                    <div className="flex w-8 items-center justify-center rounded border bg-gray-100">W</div>
                                                    <input
                                                        type="number"
                                                        className="bg-white-100 border-white-300 form-input w-full rounded md:flex-1"
                                                        placeholder="너비 입력"
                                                        value={formData.sizeWidth}
                                                        onChange={(e) => setFormData({ ...formData, sizeWidth: Number(e.target.value) })}
                                                    />
                                                </div>
                                                <div className="col-span-2 flex gap-2">
                                                    <div className="flex w-8 items-center justify-center rounded border bg-gray-100">H</div>
                                                    <input
                                                        type="number"
                                                        className="bg-white-100 border-white-300 form-input w-full rounded md:flex-1"
                                                        placeholder="높이 입력"
                                                        value={formData.sizeHeight}
                                                        onChange={(e) => setFormData({ ...formData, sizeHeight: Number(e.target.value) })}
                                                    />
                                                </div>
                                                <div className="col-span-4 mt-[-0.75rem]">
                                                    {(errors.sizeWidth && <ErrorMessage message={errors.sizeWidth} />) || (errors.sizeHeight && <ErrorMessage message={errors.sizeHeight} />)}
                                                </div>
                                            </div>
                                        </div>

                                        <FormField.DatePickerPeriod
                                            label="게시기간"
                                            startDate={filters.startDate}
                                            endDate={filters.endDate}
                                            onStartDateChange={(value) => setFormData((prev) => ({ ...prev, startDate: value }))}
                                            onEndDateChange={(value) => setFormData((prev) => ({ ...prev, endDate: value }))}
                                            // readOnly={true}
                                            required
                                            error={errors.startDate}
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
                                            onChange={(value) => setFormData((prev) => ({ ...prev, activeFlag: value }))}
                                            error={errors.activeFlag}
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
                                            onChange={(value) => setFormData((prev) => ({ ...prev, notAgainFlag: value }))}
                                            error={errors.notAgainFlag}
                                        />

                                        <FormField.FileAttachmentFormWithPreview
                                                label="이미지"
                                                files={file}
                                                setFiles={setFile}
                                                error={errors.files}
                                                setActiveDeleteFile={() => {}}
                                                handleSetFileDeleteIds={() => {}}
                                                required={true}
                                                setValue={setValue}
                                                register={register}
                                                imagePreview={previewImage}
                                                setImagePreview={setPreviewImage}
                                            />

                                        <FormField.WebEditor
                                            label="내용"
                                            site="cnsut"
                                            name="content"
                                            value={formData.content}
                                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                            required
                                            error={errors.content}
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
                                            {isEditMode ? <UpdateFormButton type="submit" onClick={openUpdateModal} /> : <CreateFormButton type="submit" onClick={openCreateModal} />}

                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={previewmodal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={previewmodal}
                        onClose={handleCloseModal}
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
                                        <ModalCloseButton handleCloseModal={handleCloseModal} />

                                        <ModalTitle title="미리보기" />

                                        <div className="flex flex-col gap-4">
                                            {/* <div className="flex items-center justify-center rounded border p-2">{formData.title}</div> */}
                                            <div className="mb-10 flex flex-col rounded border p-4">
                                                {previewImage && (
                                                    <div className="mb-4 flex justify-center">
                                                        <img src={previewImage} alt="Preview" className="h-auto max-h-[300px] max-w-full" />
                                                    </div>
                                                )}
                                                {/* <div
                                                    // className='min-h-[200px]'
                                                    dangerouslySetInnerHTML={{ __html: formData.content }}
                                                /> */}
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
            </>
        </div>
    );
};

export default PopupWindownManagerListTable;
