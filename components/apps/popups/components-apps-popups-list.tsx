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
import { DataTable, DataTableColumn, DataTableSortStatus } from 'mantine-datatable';
import Image from 'next/image';
import { Fragment, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useToast } from '@/hooks/use-toast';
import { commonToolbarStyles } from 'mantine-react-table';
import SearchFilter from '@/components/common/search/search-form';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { TextFilter } from '@/components/common/search/text-filter';
import { EditButton, DeleteButton } from '@/components/common/datatable/button';
import { CreateFormButton, UpdateFormButton, DeleteFormButton, ListFormButton } from '@/components/common/button/form';
import { FileAttachmentButton, FileDeleteButton } from '@/components/common/button/file';
import DatePicker from '@/components/common/datepicker/date-picker';
import CheckModal from '@/components/common/modal/check-modal';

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

    // 모달 상태 관리
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedPopupId, setSelectedPopupId] = useState<number | null>(null);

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
        setIsCreateModalOpen(false);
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
        setIsUpdateModalOpen(false);
    };

    const handleDeleteBanner = async (popupId: number) => {
        setIsDeleteModalOpen(true);
        console.log(popupId);
        setSelectedPopupId(popupId);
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

    const handleDateChange = (value: Date, field: string) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value.toISOString(),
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

    const columns = [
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
            width: 250,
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
            render: (record) => 
                <span>
                    {record.activeFlag === 'Y' ? '활성화' : '비활성화'}
                </span>,
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 150,
            hidden: hideCols.includes('createdDate'),
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0],
        },
        {
            accessor: 'endDate',
            title: '수정일',
            width: 150,
            hidden: hideCols.includes('endDate'),
            textAlign: 'center',
            render: (row) => row.endDate?.split('T')[0],
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 250,
            textAlign: 'center',
            render: (record) => (
                <div className="flex justify-center gap-2">
                    <EditButton text="수정" onClick={() => handleEditClick(record)} />
                    <DeleteButton text="삭제 API 필요" onClick={() => handleDeleteBanner(record.popupId)} />
                </div>
            ),
        },
    ] as DataTableColumn<PopupInfo>[];

    return (
        <div className="panel mt-6">
            <SearchFilter
                onSearch={handleSearch}
                onReset={resetFilters}
                initialFilters={defaultFilters}
            >
                <TextFilter
                    label="타이틀"
                    value={filters.title}
                    onChange={(value) => setFilters({ ...filters, title: value })}
                    placeholder="타이틀 검색어 입력"
                    onKeyPress={handleKeyPress}
                />
            </SearchFilter>

            <RegisterButton onClick={handleRegisterClick} />

            <DataTableWrapper
                data={popups}
                columns={columns as any}
                paginationBool={true}
                totalRecords={totalRecords}
                page={page}
                pageSize={pageSize}
                onPageChange={setPage}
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
                                                    <FileAttachmentButton text="파일선택" onClick={handleUploadClick} />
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
                                                        <FileDeleteButton 
                                                            text="삭제" 
                                                            onClick={() => {
                                                                handleRemoveFile();
                                                            }}
                                                        />
                                                    )}
                                                </div>
                                            </div>

                                            <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                <label htmlFor="displayPeriod" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                    표출기간
                                                </label>
                                                <div className="flex w-full items-center">
                                                    <div className="relative w-full sm:w-1/2">
                                                        <DatePicker
                                                            value={formData.startDate}
                                                            onChange={(date) => handleDateChange(date, 'startDate')}
                                                            placeholder="2024.10.10"
                                                        />
                                                    </div>
                                                    <span className="mx-2 text-gray-500">~</span>
                                                    <div className="relative w-full sm:w-1/2">
                                                        <DatePicker
                                                            value={formData.endDate}
                                                            onChange={(date) => handleDateChange(date, 'endDate')}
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
                                                    <UpdateFormButton type="button" onClick={() => setModalCheck(true)} />
                                                ) : (
                                                    <CreateFormButton type="button" onClick={() => setModalCheck(true)} />
                                                )}
                                                <ListFormButton type="button" onClick={() => {
                                                    setModal3(false);
                                                    handleResetData();
                                                }} />
                                            </div>
                                        </form>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            {/* 등록 확인 모달 */}
            <CheckModal 
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onConfirm={() => handleCreate(page)}
                type="create"
            />

            {/* 수정 확인 모달 */}
            <CheckModal 
                isOpen={isUpdateModalOpen}
                onClose={() => setIsUpdateModalOpen(false)}
                onConfirm={() => handleEdit(page)}
                type="update"
            />

            {/* 삭제 확인 모달 */}
            <CheckModal 
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={() => {
                    if (selectedPopupId) {
                        handleDeleteBanner(selectedPopupId);
                        setSelectedPopupId(null);
                    }
                }}  
                type="delete"
            />
        </div>
    );
};

export default PopUpsListTable;
