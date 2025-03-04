'use client';

import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import { FormField } from '@/components/common/form/FormField';
import IconFilter from '@/components/common/icon/icon-filter';
import IconX from '@/components/icon/icon-x';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { CreatePopupWindowRequestDTO, DeletePopupWindowRequestDTO, GetPopupWindowDetailRequestDTO, GetPopupWindowRequestDTO, UpdatePopupWindowRequestDTO } from '@/types/advisorySystem/parameters';
import { GetPopupWindowDetailResponse, PopupWindow } from '@/types/advisorySystem/types';
import { CreatePopupWindowRequestSchema, UpdatePopupWindowRequestSchema } from '@/types/apps/ict-advisory-system/popup-windown-manager/schema';
import { Dialog, Transition } from '@headlessui/react';
import { DEXT5Editor } from 'dext5editor-react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { z } from 'zod';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';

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

        const isValid = validateForm(CreatePopupWindowRequestSchema, {
            ...request,
            files: [file],
        });
        if (!isValid) return;

        try {
            await postCreatePopupWindow(file, request);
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

        const isValid = validateForm(UpdatePopupWindowRequestSchema, {
            ...request,
            files: formData.imageInfoList,
        });
        if (!isValid) return;

        try {
            await postUpdatePopupWindow(file, request);
            setModal2(false);
            handleResetData();
            fetchGetPopupWindow();
        } catch (error) {
            console.error(error);
        }
    };

    const deletePopupWindow = async () => {
        const request: DeletePopupWindowRequestDTO = {
            popupId: formData.popupId,
        };

        try {
            await postDeletePopupWindow(request);
            fetchGetPopupWindow();
        } catch (error) {
            console.error(error);
        }
    };

    const handleCreateClick = (row) => {
        setFormData(defaultFormData);
        setIsEditMode(false);
        setModal2(true);
    };

    const handleEditClick = (row) => {
        setIsEditMode(true);
        setFormData(defaultFormData);
        getPopupWindowDetail(row.popupId);
    };

    const handleDeleteClick = (row) => {
        setModal2(false);
        deletePopupWindow();
        fetchGetPopupWindow();
        handleResetData();
    };

    const handlePreviewClick = async (row) => {
        const request: GetPopupWindowDetailRequestDTO = {
            popupId: row.popupId,
        };
        const response = await postGetPopupWindowDetail(request);
        setFormData(response as GetPopupWindowDetailResponse & UpdatePopupWindowRequestDTO);
        setPreviewModal(true);
    };

    const handleResetData = () => {
        setModal2(false);
        setFormData(defaultFormData);
        setFile(null);
        setPreviewImage(null);
        setErrors({});
    };

    // 검색 핸들러 함수 추가
    const handleSearch = () => {
        if (page === 1) {
            fetchGetPopupWindow();
        } else {
            setPage(1);
        }
    };

    // 엔터 키 이벤트 핸들러 추가
    // const handleKeyPress = (e: React.KeyboardEvent) => {
    //     if (e.key === 'Enter') {
    //         handleSearch();
    //     }
    // };

    // useEffect(() => {
    //     let previousContent = '';
    //     // Function to capture value on changes
    //     const handleValueChange = () => {
    //         const content = (window as any).DEXT5?.getBodyValue('content');
    //         if (content !== previousContent) {
    //             previousContent = content; // Update the previous content
    //             setFormData((prev) => ({ ...prev, content }));
    //         }
    //     };

    //     // Add a periodic check to simulate `onChange`
    //     const interval = setInterval(() => {
    //         handleValueChange();
    //     }, 500);

    //     return () => clearInterval(interval); // Clean up on unmount
    // }, []);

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

    // const handleImageDelete = () => {
    //     if (formData.imageInfoList && formData.imageInfoList.length > 0) {
    //         const imageId = formData.imageInfoList[0].imageApi.split('/').pop();
    //         if (imageId) {
    //             setFormData((prev) => ({
    //                 ...prev,
    //                 deleteFileIds: [...(prev.deleteFileIds || []), Number(imageId)],
    //                 imageInfoList: [],
    //             }));
    //         } else {
    //             setFormData((prev) => ({
    //                 ...prev,
    //                 imageInfoList: [],
    //             }));
    //         }
    //     }
    //     setPreviewImage(null);
    // };

    const handleDateChange = (value, field) => {
        setFilters((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5">
                    <div className="flex flex-wrap gap-2 md:gap-4">
                        <button type="button" className={`tta-btn tta-btn--md ${showFilters ? 'tta-btn-open' : 'tta-btn-secondary'}`} onClick={() => setShowFilters(!showFilters)}>
                            <IconFilter />
                            {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                        </button>

                        {showFilters && (
                            <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                                <FormField.Input
                                    label="제목"
                                    id="title"
                                    value={filters.title}
                                    maxLength={100}
                                    placeholder="제목 검색어 입력"
                                    onChange={(e) => setFilters((prev) => ({ ...prev, title: e.target.value }))}
                                />

                                <FormField.Input
                                    label="URL"
                                    id="url"
                                    value={filters.url}
                                    maxLength={100}
                                    placeholder="URL 검색어 입력"
                                    onChange={(e) => setFilters((prev) => ({ ...prev, url: e.target.value }))}
                                />

                                <FormField.Select
                                    label="게시상태"
                                    name="type"
                                    options={[
                                        { label: '전체', value: '' },
                                        { label: 'Y', value: 'Y' },
                                        { label: 'N', value: 'N' },
                                    ]}
                                    onChange={(value) => setFilters({ ...filters, activeFlag: value })}
                                    placeholder=""
                                    value={''}
                                />

                                <FormField.DatePickerPeriod
                                    label="게시기간"
                                    startDate={filters.startDate}
                                    endDate={filters.endDate}
                                    onStartDateChange={(value) => handleDateChange(value, 'startDate')}
                                    onEndDateChange={(value) => handleDateChange(value, 'endDate')}
                                    // readOnly={true}
                                    required
                                />

                                <div className="mt-8 flex justify-end gap-2">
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
                        )}
                    </div>
                </div>

                <div className="datatables">
                    <DataTable<PopupWindow>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={recordsData}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '번호',
                                width: 50,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'siteCodeName',
                                title: '분류',
                                width: 100,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: <div style={{ textAlign: 'center' }}>제목</div>,
                                width: 250,
                                textAlign: 'left',
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleEditClick(row)}>
                                        {row.title as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'startDate',
                                title: '게시기간',
                                width: 150,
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
                                width: 75,
                                textAlign: 'center',
                                render: (row) => <div className="break-words text-center">{row.url}</div>,
                            },
                            {
                                accessor: 'activeFlag',
                                title: '게시상태',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'preview',
                                title: '미리보기',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="flex justify-center">
                                        <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={() => handlePreviewClick(row)}>
                                            미리보기
                                        </button>
                                    </div>
                                ),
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
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleCreateClick}>
                        등록
                    </button>
                </div>

                <Transition appear show={modal2} as={Fragment}>
                    <Dialog
                        as="div"
                        open={modal2}
                        onClose={() => {
                            setModal2(false);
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 py-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setModal2(false);
                                                handleResetData();
                                            }}
                                        />
                                        <ModalTitle title={isEditMode ? '팝업창 수정' : '팝업창 등록'} />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setModal2(false);
                                                    handleResetData();
                                                }}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <h3 className="mb-4 pt-4 text-heading-md font-bold md:mb-6">{isEditMode ? '팝업창 수정' : '팝업창 등록'}</h3>

                                        <FormField.Input
                                            label="제목"
                                            id="title"
                                            value={formData.title}
                                            maxLength={100}
                                            placeholder="팝업창 이름 입력"
                                            onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                                            required
                                            error={errors.title}
                                        />

                                        <FormField.Input
                                            label="링크 URL"
                                            id="url"
                                            value={formData.url}
                                            maxLength={100}
                                            placeholder="팝업창 클릭시 이동할 URL 입력"
                                            onChange={(e) => setFormData((prev) => ({ ...prev, url: e.target.value }))}
                                            error={errors.url}
                                            required
                                        />
                                        </div> */}
                                        {/* {isEditMode ? <h1 className="mt-6 text-center text-2xl font-bold">팝업창 수정</h1> : <h1 className="mt-6 text-center text-2xl font-bold">팝업창 등록</h1>} */}
                                        <div className="mb-4 mt-10 flex flex-col md:flex-row md:items-center">
                                            <label className="mb-1 w-full text-center font-medium md:mb-0 md:w-32">제목</label>
                                            <input
                                                type="text"
                                                className="bg-white-100 border-white-300 form-input w-full rounded md:flex-1"
                                                placeholder="팝업창 이름 입력"
                                                value={formData.title}
                                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            />
                                        </div>

                                        <div className="mb-4 flex flex-col md:flex-row md:items-center">
                                            <label className="mb-1 w-full text-center font-medium md:mb-0 md:w-32">링크 URL</label>
                                            <input
                                                type="text"
                                                className="bg-white-100 border-white-300 form-input w-full rounded md:flex-1"
                                                placeholder="팝업창 클릭시 이동할 URL 입력"
                                                value={formData.url}
                                                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                            />
                                        </div>

                                        <div className="mb-4 items-start justify-between gap-4 sm:flex">
                                            <label className="min-w-[6.25rem] shrink-0 md:pt-2">팝업창 위치</label>
                                            <div className="grid flex-1 grid-cols-4 gap-4">
                                                <div className="col-span-2 flex gap-2">
                                                    <div className="flex items-center rounded border bg-gray-100 px-2">X</div>
                                                    <input
                                                        type="number"
                                                        className="bg-white-100 border-white-300 form-input w-full rounded md:flex-1"
                                                        placeholder="X px좌표 입력"
                                                        value={formData.positionX}
                                                        onChange={(e) => setFormData({ ...formData, positionX: Number(e.target.value) })}
                                                    />
                                                </div>
                                                <div className="col-span-2 flex gap-2">
                                                    <div className="flex items-center rounded border bg-gray-100 px-2">Y</div>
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
                                            <label className="min-w-[6.25rem] shrink-0 md:pt-2">팝업창 크기</label>
                                            <div className="grid flex-1 grid-cols-4 gap-4">
                                                <div className="col-span-2 flex gap-2">
                                                    <div className="flex items-center rounded border bg-gray-100 px-2">W</div>
                                                    <input
                                                        type="number"
                                                        className="bg-white-100 border-white-300 form-input w-full rounded md:flex-1"
                                                        placeholder="너비 입력"
                                                        value={formData.sizeWidth}
                                                        onChange={(e) => setFormData({ ...formData, sizeWidth: Number(e.target.value) })}
                                                    />
                                                </div>
                                                <div className="col-span-2 flex gap-2">
                                                    <div className="flex items-center rounded border bg-gray-100 px-2">H</div>
                                                    <input
                                                        type="number"
                                                        className="bg-white-100 border-white-300 form-input w-full rounded md:flex-1"
                                                        placeholder="높이 입력"
                                                        value={formData.sizeHeight}
                                                        onChange={(e) => setFormData({ ...formData, sizeHeight: Number(e.target.value) })}
                                                    />
                                                </div>
                                                <div className="col-span-4">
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

                                        <div className="mb-4 items-start justify-between gap-4 sm:flex">
                                            <label className="min-w-[6.25rem] shrink-0 md:pt-2">이미지</label>
                                            <div className="flex flex-col gap-4 md:flex-1">
                                                <div className="flex items-center gap-4">
                                                    <div className="relative flex flex-1">
                                                        <label
                                                            className={`btn flex min-w-[100px] cursor-pointer items-center justify-center font-normal ${
                                                                formData.imageInfoList?.length ? 'btn-danger' : 'btn-primary'
                                                            }`}
                                                        >
                                                            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                                                            {formData.imageInfoList?.length ? '파일 변경' : '파일 첨부'}
                                                        </label>
                                                        <input
                                                            type="text"
                                                            className="form-input ml-2 flex-1"
                                                            value={formData.imageInfoList?.[0]?.imageName || ''}
                                                            readOnly
                                                            placeholder="파일을 선택해주세요"
                                                        />
                                                    </div>
                                                </div>
                                                {previewImage && (
                                                    <div className="mt-4">
                                                        <label className="mb-2 block font-medium">이미지 미리보기</label>
                                                        <img src={previewImage} alt="Preview" className="h-auto max-h-[200px] max-w-full rounded border" />
                                                    </div>
                                                )}
                                                <ErrorMessage message={errors.files} />
                                            </div>
                                        </div>

                                        <div className="mb-4 items-start justify-between gap-4 sm:flex">
                                            <label className="min-w-[6.25rem] shrink-0 md:pt-2">내용</label>
                                            <div className="md:flex-1">
                                                <DEXT5Editor
                                                    id="content"
                                                    initData={formData.content}
                                                    config={{
                                                        HandlerUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL + '/api/v1/cnsut/web-editor',
                                                        ImageBaseUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL,
                                                    }}
                                                />
                                                <ErrorMessage message={errors.content} />
                                            </div>
                                        </div>

                                        <div className="mt-8 flex items-center justify-end gap-2">
                                            <ListFormButton
                                                type="button"
                                                onClick={() => {
                                                    setModal2(false);
                                                    handleResetData();
                                                }}
                                            />
                                            {isEditMode ? <UpdateFormButton type="button" onClick={updatePopupWindow} /> : <CreateFormButton type="button" onClick={createPopupWindow} />}

                                            {isEditMode && (
                                                <button type="button" className="btn bg-red-500 text-white" onClick={handleDeleteClick}>
                                                    삭제
                                                </button>
                                            )}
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
                        onClose={() => {
                            setPreviewModal(false);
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
                                                setPreviewModal(false);
                                                handleResetData();
                                            }}
                                        />
                                        <ModalTitle title="미리보기" />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setPreviewModal(false);
                                                    handleResetData();
                                                }}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div>

                                        <h1 className="mb-10 mt-6 text-center text-2xl font-bold">팝업 미리보기</h1> */}
                                        <div className="flex flex-col gap-4">
                                            <div className="flex items-center justify-center rounded border p-2">{formData.title}</div>
                                            <div className="mb-10 flex flex-col rounded border p-4">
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
            </>
        </div>
    );
};

export default PopupWindownManagerListTable;
