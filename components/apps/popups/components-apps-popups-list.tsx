'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPlus from '@/components/icon/icon-plus';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { PopupRequestDTO, PopupRequestEditDTO } from '@/types/parameters';
import { PopupGetInfo, PopupInfo, UserDetails } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Image from 'next/image';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { useSelector } from 'react-redux';
import { useToast } from '@/hooks/use-toast';
import { Korean } from "flatpickr/dist/l10n/ko.js";
import { commonToolbarStyles } from 'mantine-react-table';

const defaultFormData : PopupGetInfo = {
    popupId: 0,
    siteCodeId: 2,
    displayOrder: 1,
    title: '',
    startDate: new Date().toISOString(),
    endDate: new Date().toISOString(),
    notAgainFlag: 'Y',
    activeFlag: 'Y',
    createdDate: new Date().toISOString(),
    updatedDate: new Date().toISOString(),
    creator: '',
    creatorNm: '',
    updater: '',
    updaterNm: '',
    imageUrl: ''

};

const defaultFilters = {
    title: '',
}

// 필터에 검색어 입력만하고, 페이지 변경 시 문제가 생김 --> 고정 필터 추가
let fixedFilters = defaultFilters;

const PopUpsListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [popups, setPopups] = useState<PopupInfo[]>([]);
    const { postGetPopups, postGetPopup, postCreatePopup, postUpdatePopup, getBannerImage } = useApiPortals();

    // show/hide
    const { toast } = useToast();
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);

    const [file, setFile] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [search, setSearch] = useState('');
    const [popupId, setPopupId] = useState<number>(0);
    const [totalRecords, setTotalRecords] = useState(0);

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal3, setModal3] = useState(false);
    const [editmode, setEditmode] = useState(false);
    const [Checkmode, setModalCheck] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [formData, setFormData] = useState(defaultFormData);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    const mountedRef = useRef(false);
    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const fetchPopupInfos = async (page: number) => {
        const requestData = {
            siteCodeId: 2,
            searchType: 'title',
            keyword: fixedFilters.title || '',
        };
        try {
            const data = await postGetPopups(requestData, page - 1, pageSize);
            setPopups(data.content);
            setTotalRecords(data.totalElements);
        } catch (err) {
            setPopups([]);
            setTotalRecords(0);
            console.log({ err });
        }
    };

    const handleFileChange = (e) => {
        const uploadedFile = e.target.files[0];
        if (uploadedFile) {
            setFile(uploadedFile);

            const fileUrl = URL.createObjectURL(uploadedFile);
            setImagePreview(fileUrl);
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleRemoveFile = () => {
        // imageUrl에서 fileId 추출
        const parts = formData.imageUrl.split('/');
        const lastPart = parts[parts.length - 1];
        const match = lastPart ? lastPart.match(/\d+/) : null;
        const extractedNumber = match ? parseInt(match[0], 10) : 1;
        console.log(extractedNumber);

        setDeleteFileIds([...deleteFileIds, extractedNumber]);
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
            setImagePreview(null);
        }

        setFile(null);
    };

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
        };

        setPage(1);
        setSearch(search);
        fetchPopupInfos(page);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        setPage(1);
    };

    const handleRegisterClick = () => {
        setModal3(true);
        setEditmode(false);
        setFormData(defaultFormData);
        setFile(null);
        setImagePreview('');
        setDeleteFileIds([]);
    };

    const handleCreate = async (page: number) => {
        const reqDTO: PopupRequestDTO = formData;

        try {
            const response = await postCreatePopup(file, reqDTO);
            console.log('Popup created without user details:', response);
            setModal3(false);
            setEditmode(false);
            setModalCheck(false);
            fetchPopupInfos(page);
            toast({
                title: 'Create Success',
            });
        } catch (error) {
            console.error('Error creating Popup:', error);
            setModal3(false);
            setEditmode(false);
        }
    };

    const handleEdit = async (page: number) => {
        const reqDTO: PopupRequestEditDTO = {
            ...formData,
            popupId: formData.popupId,
            activeFlag: 'Y',
            deleteFileIds: deleteFileIds,
        };

        try {
            const response = await postUpdatePopup(file, reqDTO);
            console.log('Popup created without user details:', response);
            setModal3(false);
            setEditmode(false);
            setModalCheck(false);
            fetchPopupInfos(page);
            setFile([]);
            setDeleteFileIds([]);
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.error('Error creating Popup:', error);
            setModal3(false);
            setEditmode(false);
        }
    };

    const handleEditClick = async (record) => {
        const popupInfo = await postGetPopup(record.popupId);
        setEditmode(true);
        setFormData(popupInfo);

        const previewImage = await getBannerImage(popupInfo.imageUrl);
        if (previewImage) {
            const blobFile = URL.createObjectURL(previewImage);
            setImagePreview(blobFile);
            setFile(null);
        } else {
            setImagePreview('');
            setFile(null);
        }

        setPopupId(record.popupId);
        setModal3(true);
    };

    const handleDateChange = (value, field) => {
        // 날짜를 한국 시간대로 설정
        const date = new Date(value);
        date.setHours(9, 0, 0, 0); // 한국 시간 09:00 (UTC 00:00)으로 설정
        
        setFormData((prev) => ({
            ...prev,
            [field]: date.toISOString(),
        }));
    };

    const handleResetData = () => {
        setFormData(defaultFormData);
        setFile(null);
        setImagePreview('');
        setDeleteFileIds([]);
    };

    useEffect(() => {
        if (!mountedRef.current) {
            mountedRef.current = true;
            fetchPopupInfos(page);
        } else if (resetfilters) {
            fetchPopupInfos(page);
            setResetfilters(false);
        } else if (page > 0) {
            fetchPopupInfos(page);
        }
    }, [page, resetfilters]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-4 flex flex-wrap gap-4">
                    <button
                        type="button"
                        className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} px-4 py-2 rounded-lg flex items-center gap-2`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                        </svg>
                        {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                    </button>

                    {showFilters && (
                        <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">타이틀</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.title}
                                        onChange={(e) => setFilters({ ...filters, title: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="타이틀 검색어 입력"
                                    />
                                </div>

                                <div className="flex justify-end gap-2 mt-4">
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger"
                                        onClick={resetFilters}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={handleSearch}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                <div className="mb-4 flex items-center justify-end">
                    <button onClick={handleRegisterClick} className="mt-4 flex gap-2 rounded-md border bg-blue-600 px-4 py-2 text-white">
                        <IconPlus />
                        <span>등록</span>
                    </button>
                </div>
                <div className="datatables">
                    <DataTable<PopupInfo>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={popups}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'title',
                                title: '타이틀',
                                width: 300,
                                hidden: hideCols.includes('title'),
                                textAlign: 'center',
                                render: (record: PopupInfo) => (
                                    <div className="break-words whitespace-normal text-left">
                                        {record.title}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'displayOrder',
                                title: '우선순위',
                                width: 100,
                                hidden: hideCols.includes('displayOrder'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'dueDate',
                                title: '표출기간',
                                width: 300,
                                textAlign: 'center',
                                render: (record: PopupInfo) => {
                                    const startDate = new Date(record.startDate).toISOString().split('T')[0];
                                    const endDate = new Date(record.endDate).toISOString().split('T')[0];
                                    return (
                                        <div className="break-words whitespace-normal text-center">
                                            {`${startDate} ~ ${endDate}`}
                                        </div>
                                    );
                                },
                            },
                            {
                                accessor: 'activeFlag',
                                title: '활성화 여부',
                                width: 150,
                                textAlign: 'center',
                                render: (record) => <span className="font-bold">{record.activeFlag as React.ReactNode}</span>,
                            },
                            {
                                accessor: 'createdDate',
                                title: '등록일',
                                width: 200,
                                hidden: hideCols.includes('createdDate'),
                                textAlign: 'center',
                                render: (row) => row.createdDate?.split('T')[0],
                            },
                            {
                                accessor: 'endDate',
                                title: '마지막 수정일',
                                width: 200,
                                hidden: hideCols.includes('endDate'),
                                textAlign: 'center',
                                render: (row) => row.endDate?.split('T')[0],
                            },
                            {
                                accessor: 'edit',
                                title: '수정',
                                width: 150,
                                textAlign: 'center',
                                render: (record) => (
                                    <div className="flex justify-center">
                                        <button onClick={() => handleEditClick(record)} type="button" className="btn btn-success">
                                            수정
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
                            }
                        })}
                    />
                    <Transition appear show={modal3} as={Fragment}>
                        <Dialog as="div" open={modal3} onClose={() => {
                            setModal3(false);
                            handleResetData();
                        }}>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                            <div className="p-5">
                                                <form>
                                                    <div className="mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="displayOrder" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            표출 우선순위
                                                        </label>
                                                        <div className="relative w-full">
                                                            <input
                                                                id="displayOrder"
                                                                type="text"
                                                                placeholder="01"
                                                                className="form-input w-full pr-10"
                                                                value={formData.displayOrder}
                                                                onChange={(e) => setFormData((prev) => ({ ...prev, displayOrder: Number(e.target.value) }))}
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="title" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            타이틀
                                                        </label>
                                                        <div className="relative w-full">
                                                            <input
                                                                id="title"
                                                                type="text"
                                                                placeholder="팝업 타이틀 01"
                                                                className="form-input w-full pr-10"
                                                                value={formData.title}
                                                                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="image" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            이미지
                                                        </label>
                                                        <div className="flex h-72 w-full items-center justify-center border p-4 sm:justify-between sm:pl-4">
                                                            {imagePreview ? (
                                                                <div className="relative h-full w-full">
                                                                    <Image src={imagePreview} alt="Preview" fill className="object-contain" sizes="(max-width: 768px) 100vw, 700px" priority />
                                                                </div>
                                                            ) : (
                                                                <div className="flex h-full w-full items-center justify-center bg-gray-200 text-gray-500 font-bold">
                                                                    이미지 없음
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="attachment" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            첨부파일
                                                        </label>
                                                        <div className="flex w-full">
                                                            <button type="button" className="btn btn-info shrink-0" onClick={handleUploadClick}>
                                                                파일선택
                                                            </button>
                                                            <input ref={fileInputRef} id="fileInput" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                                                            <input
                                                                type="text"
                                                                id="attachment"
                                                                placeholder="선택된 파일이 없습니다."
                                                                value={file ? '이미지 업로드 완료' : imagePreview ? '이미지 업로드 완료' : ''}
                                                                readOnly
                                                                className="form-input w-full"
                                                            />
                                                            {(file || imagePreview) && (
                                                                <button type="button" className="btn btn-danger shrink-0" onClick={handleRemoveFile}>
                                                                    파일삭제
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="displayPeriod" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            표출기간
                                                        </label>
                                                        <div className="flex w-full items-center">
                                                            <div className="relative w-full sm:w-1/2">
                                                                <Flatpickr
                                                                    value={formData.startDate}
                                                                    options={{ 
                                                                        dateFormat: 'Y-m-d',
                                                                        position: isRtl ? 'auto right' : 'auto left',
                                                                        defaultDate: new Date(),
                                                                        locale: Korean,
                                                                        disableMobile: true,
                                                                        enableTime: false, // 시간 선택 비활성화
                                                                        onReady: function(selectedDates, dateStr, instance) {
                                                                            instance.monthElements.forEach(month => {
                                                                                month.style.order = '2';
                                                                            });
                                                                            instance.yearElements.forEach(year => {
                                                                                year.style.order = '1';
                                                                            });
                                                                        },
                                                                    }}
                                                                    onChange={(date) => handleDateChange(date[0], 'startDate')}
                                                                    className="form-input w-full pr-10"
                                                                    placeholder="2024.10.10"
                                                                />
                                                            </div>
                                                            <span className="mx-2 text-gray-500">~</span>
                                                            <div className="relative w-full sm:w-1/2">
                                                                <Flatpickr
                                                                    value={formData.endDate}
                                                                    options={{ 
                                                                        dateFormat: 'Y-m-d',
                                                                        position: isRtl ? 'auto right' : 'auto left',
                                                                        defaultDate: new Date(),
                                                                        locale: Korean,
                                                                        disableMobile: true,
                                                                        enableTime: false, // 시간 선택 비활성화
                                                                        onReady: function(selectedDates, dateStr, instance) {
                                                                            instance.monthElements.forEach(month => {
                                                                                month.style.order = '2';
                                                                            });
                                                                            instance.yearElements.forEach(year => {
                                                                                year.style.order = '1';
                                                                            });
                                                                        },
                                                                    }}
                                                                    onChange={(date) => handleDateChange(date[0], 'endDate')}
                                                                    className="form-input w-full pr-10"
                                                                    placeholder="2024.10.25"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="status" className="w-full shrink-0 text-center sm:w-28 sm:text-left">
                                                            다시보지 않기
                                                        </label>
                                                        <div className="flex gap-4">
                                                            <label className="inline-flex items-center">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="status"
                                                                    defaultValue={formData.notAgainFlag}
                                                                    checked={formData.notAgainFlag === 'Y'}
                                                                    onChange={() => setFormData((prev) => ({ ...prev, notAgainFlag: 'Y' }))}
                                                                />
                                                                <span className="ml-2">사용</span>
                                                            </label>
                                                            <label className="inline-flex items-center">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="status"
                                                                    defaultValue={formData.notAgainFlag}
                                                                    checked={formData.notAgainFlag === 'N'}
                                                                    onChange={() => setFormData((prev) => ({ ...prev, notAgainFlag: 'N' }))}
                                                                />
                                                                <span className="ml-2">미사용</span>
                                                            </label>
                                                        </div>
                                                    </div>

                                                    <div className="mt-8 flex flex-col-reverse items-center justify-end gap-2 sm:flex-row">
                                                        {editmode ? (
                                                            <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModalCheck(true)}>
                                                                수정
                                                            </button>
                                                        ) : (
                                                            <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModalCheck(true)}>
                                                                등록
                                                            </button>
                                                        )}
                                                        <button type="button" className="btn btn-outline-dark" onClick={() => {
                                                            setModal3(false);
                                                            handleResetData();
                                                        }}>
                                                            목록
                                                        </button>
                                                    </div>
                                                </form>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>

                    <Transition appear show={Checkmode} as={Fragment}>
                        <Dialog as="div" open={Checkmode} onClose={() => setModalCheck(false)}>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                            <button
                                                type="button"
                                                onClick={() => setModalCheck(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                            <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                                {editmode ? '수정 요청 확인' : '등록 요청 확인'}
                                            </div>
                                            <div className="p-5">
                                                <p>{editmode ? '수정을 진행하시겠습니까?' : '등록을 진행하시겠습니까?'}</p>
                                                <div className="mt-8 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-primary px-5 py-2" onClick={() => (editmode ? handleEdit(page) : handleCreate(page))}>
                                                        확인
                                                    </button>
                                                    <button type="button" className="btn btn-danger px-5 py-2" onClick={() => setModalCheck(false)}>
                                                        취소
                                                    </button>
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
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
            </>
        </div>
    );
};

export default PopUpsListTable;
