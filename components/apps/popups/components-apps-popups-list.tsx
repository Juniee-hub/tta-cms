'use client';
import { FileAttachmentButton, FileDeleteButton } from '@/components/common/button/file';
import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import DatePicker from '@/components/common/datepicker/date-picker';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { CreatePopupSchema, CreatePopupType, UpdatePopupSchema, UpdatePopupType } from '@/types/apps/popups/schema';
import { PopupRequestDTO, PopupRequestEditDTO } from '@/types/parameters';
import { PopupGetInfo, PopupInfo } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import Image from 'next/image';
import { ChangeEvent, Fragment, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

const defaultFormData: PopupGetInfo = {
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
    imageUrl: '',
};

const defaultFilters = {
    title: '',
};

// 필터에 검색어 입력만하고, 페이지 변경 시 문제가 생김 --> 고정 필터 추가
let fixedFilters = defaultFilters;

const PopUpsListTable = () => {
    // const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [popups, setPopups] = useState<PopupInfo[]>([]);
    const { postGetPopups, postGetPopup, postCreatePopup, postUpdatePopup, getBannerImage } = useApiPortals();

    // show/hide
    const { toast } = useToast();
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize] = useState(PAGE_SIZES[0]);

    const [file, setFile] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [search, setSearch] = useState('');
    const [totalRecords, setTotalRecords] = useState(0);

    const [modal, setModal] = useState(false);
    const [editmode, setEditmode] = useState(false);
    // const [Checkmode, setModalCheck] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [formData, setFormData] = useState(defaultFormData);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    const mountedRef = useRef(false);
    const [resetfilters, setResetfilters] = useState(false);
    // const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    // 모달 상태 관리
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedPopupId, setSelectedPopupId] = useState<number | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreatePopupType | UpdatePopupType>({
        resolver: zodResolver(editmode ? (UpdatePopupSchema as any) : (CreatePopupSchema as any)),
        defaultValues: defaultFormData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    // for debugs
    // console.log(errors);

    // get data all popups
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
        setValue('file', null as unknown as File | string); // form validation을 위해 file 값도 null로 설정
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const uploadedFile = e.target.files[0];
            setFile(uploadedFile);
            setImagePreview(URL.createObjectURL(uploadedFile));
            setValue('file', uploadedFile);
        }
    };

    const handleDateChange = (value: Date | null, field: string) => {
        if (!value) return;

        const parsedDate = new Date(value);
        if (isNaN(parsedDate.getTime())) return;

        const formattedDate = parsedDate.toISOString();

        if (field === 'startDate' && new Date(formattedDate) > new Date(formData.endDate)) {
            setFormData((prev) => ({
                ...prev,
                startDate: formattedDate,
                endDate: '',
            }));
            setValue('endDate', '');
        } else if (field === 'endDate' && new Date(formattedDate) < new Date(formData.startDate)) {
            setFormData((prev) => ({
                ...prev,
                endDate: formattedDate,
                startDate: '',
            }));
            setValue('startDate', '');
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

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleRadioChange = (value: string, field: string) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        setPage(1);
    };

    const handleCreate = async (page: number) => {
        const reqDTO: PopupRequestDTO = formData;

        try {
            const response = await postCreatePopup(file, reqDTO);
            console.log('Popup created without user details:', response);
            setModal(false);
            setEditmode(false);
            // setModalCheck(false);
            fetchPopupInfos(page);
            toast({
                title: 'Create Success',
            });
        } catch (error) {
            console.error('Error creating Popup:', error);
            setModal(false);
            setEditmode(false);
        }
        setIsCreateModalOpen(false);
    };

    const handleEdit = async (page: number) => {
        const reqDTO: PopupRequestEditDTO = {
            ...formData,
            popupId: formData.popupId,
            activeFlag: formData.activeFlag,
            deleteFileIds: deleteFileIds,
        };

        try {
            const response = await postUpdatePopup(file, reqDTO);
            console.log('Popup created without user details:', response);
            setModal(false);
            setEditmode(false);
            // setModalCheck(false);
            fetchPopupInfos(page);
            setFile([]);
            setDeleteFileIds([]);
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.error('Error creating Popup:', error);
            setModal(false);
            setEditmode(false);
        }
        setIsUpdateModalOpen(false);
    };

    const handleDelete = async (popupId: number) => {
        setIsDeleteModalOpen(true);
        console.log(popupId);
        setSelectedPopupId(popupId);
    };

    const onSubmit = handleSubmit(async (data) => {
        if (editmode) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    });

    const handleOpenModalCreate = () => {
        setModal(true);
        setEditmode(false);
        setFormData(defaultFormData);
        reset(defaultFormData);
        setFile(null);
        setImagePreview('');
        setDeleteFileIds([]);
    };

    const handleOpenModalEdit = async (record) => {
        const popupInfo = await postGetPopup(record.popupId);
        setEditmode(true);
        setModal(true);

        const initialEditData = {
            ...popupInfo,
            startDate: new Date(popupInfo.startDate).toISOString(),
            endDate: new Date(popupInfo.endDate).toISOString(),
        };

        setFormData(initialEditData);
        reset(initialEditData);

        const previewImage = await getBannerImage(popupInfo.imageUrl);
        if (previewImage) {
            const blobFile = URL.createObjectURL(previewImage);
            setImagePreview(blobFile);
            setFile(null);
        } else {
            setImagePreview('');
            setFile(null);
        }
    };

    const handleCloseModal = () => {
        setModal(false);
        setFormData(defaultFormData);
        setFile(null);
        setImagePreview('');
        setDeleteFileIds([]);
        setValue('file', ''); // 파일 필드 초기화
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
            // hidden: hideCols.includes('title'),
            textAlign: 'center',
            render: (record: PopupInfo) => <div className="whitespace-normal break-words text-left">{record.title}</div>,
        },
        {
            accessor: 'displayOrder',
            title: '우선순위',
            width: 100,
            // hidden: hideCols.includes('displayOrder'),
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
                return <div className="whitespace-normal break-words text-center">{`${startDate} ~ ${endDate}`}</div>;
            },
        },
        {
            accessor: 'activeFlag',
            title: '활성화 여부',
            width: 150,
            textAlign: 'center',
            render: (record) => <span>{record.activeFlag === 'Y' ? '활성화' : '비활성화'}</span>,
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 150,
            // hidden: hideCols.includes('createdDate'),
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0],
        },
        {
            accessor: 'endDate',
            title: '수정일',
            width: 150,
            // hidden: hideCols.includes('endDate'),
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
                    <EditButton text="수정" onClick={() => handleOpenModalEdit(record)} />
                    <DeleteButton text="삭제 API 필요" onClick={() => handleDelete(record.popupId)} />
                </div>
            ),
        },
    ] as DataTableColumn<PopupInfo>[];

    return (
        <div className="panel mt-6">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                <TextFilter label="타이틀" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} placeholder="타이틀 검색어 입력" onKeyPress={handleKeyPress} />
            </SearchFilter>

            <RegisterButton onClick={handleOpenModalCreate} />

            <DataTableWrapper data={popups} columns={columns as any} paginationBool={true} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

            <Transition appear show={modal} as={Fragment}>
                <Dialog
                    as="div"
                    open={modal}
                    onClose={() => {
                        return;
                    }}
                >
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                    <div className="p-6">
                                        <form onSubmit={onSubmit}>
                                            <FormField.Input
                                                label="표출 우선순위"
                                                id="displayOrder"
                                                type="number"
                                                placeholder="01"
                                                value={formData.displayOrder}
                                                onChange={(e) => {
                                                    handleInputChange(e);
                                                    setValue('displayOrder', parseInt(e.target.value));
                                                }}
                                                error={errors.displayOrder?.message}
                                                required
                                                minWidth="min-w-[7.00rem]"
                                            />

                                            <FormField.Input
                                                label="배너명"
                                                id="title"
                                                value={formData.title}
                                                onChange={(e) => {
                                                    handleInputChange(e);
                                                    setValue('title', e.target.value);
                                                }}
                                                error={errors.title?.message}
                                                required
                                                maxLength={100}
                                                minWidth="min-w-[7.00rem]"
                                            />

                                            <div className="mb-4 flex flex-col items-start gap-4 sm:flex-row sm:items-start">
                                                <label htmlFor="image" className="shrink-0 pt-2 text-left sm:min-w-[7.00rem]">
                                                    이미지
                                                    <span className="ml-1 text-red-500">*</span>
                                                </label>
                                                <div className="flex grow flex-col gap-2">
                                                    {/* 이미지 미리보기 */}
                                                    <div className="flex h-72 w-full items-center justify-center rounded-md border border-tta-color/border-input-fill p-4">
                                                        {imagePreview ? (
                                                            <div className="relative h-full w-full">
                                                                <Image src={imagePreview} alt="Preview" fill className="object-contain" sizes="(max-width: 768px) 100vw, 700px" priority />
                                                            </div>
                                                        ) : (
                                                            <div className="flex h-full w-full items-center justify-center bg-gray-200 font-bold text-gray-500">이미지 없음</div>
                                                        )}
                                                    </div>

                                                    {/* 파일 선택 영역 */}
                                                    <div className="gap flex">
                                                        <div className="flex grow">
                                                            <FileAttachmentButton text="파일선택" onClick={handleUploadClick} />
                                                            <input
                                                                {...register('file')}
                                                                ref={(e) => {
                                                                    register('file').ref(e);
                                                                    fileInputRef.current = e;
                                                                }}
                                                                type="file"
                                                                className="hidden"
                                                                onChange={handleFileChange}
                                                                accept="image/*"
                                                            />
                                                            <input
                                                                type="text"
                                                                placeholder="현재 등록된 파일이 없습니다."
                                                                value={file?.name ? '이미지 업로드 완료' : imagePreview ? '이미지 업로드 완료' : ''}
                                                                readOnly
                                                                className={`form-input rounded-none ${imagePreview ? 'rounded-none' : 'rounded-r-md'} ${errors.file ? 'border-red-500' : ''}`}
                                                            />
                                                        </div>
                                                        {(file || imagePreview) && (
                                                            <FileDeleteButton
                                                                text="삭제"
                                                                onClick={() => {
                                                                    handleRemoveFile();
                                                                }}
                                                            />
                                                        )}
                                                    </div>
                                                    {errors.file && <ErrorMessage message={errors.file.message} />}
                                                </div>
                                            </div>

                                            <div className="mb-4 flex flex-col items-start gap-4 sm:flex-row">
                                                <label htmlFor="displayPeriod" className="shrink-0 text-left sm:min-w-[7.00rem]">
                                                    표출기간
                                                    <span className="ml-1 text-red-500">*</span>
                                                </label>
                                                <div className="w-full">
                                                    <div className="flex w-full items-center">
                                                        <div className="relative w-full sm:w-1/2">
                                                            <DatePicker value={formData.startDate} onChange={(date) => handleDateChange(date, 'startDate')} placeholder="" />
                                                            {errors.startDate && <ErrorMessage message={errors.startDate.message} />}
                                                        </div>
                                                        <span className="mx-2 text-gray-500">~</span>
                                                        <div className="relative w-full sm:w-1/2">
                                                            <DatePicker
                                                                value={formData.endDate}
                                                                onChange={(date) => handleDateChange(date, 'endDate')}
                                                                placeholder=""
                                                                // minDate={new Date(formData.startDate)}
                                                            />
                                                            {errors.endDate && <ErrorMessage message={errors.endDate.message} />}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <FormField.Radio
                                                label="표출 여부"
                                                name="activeFlag"
                                                options={[
                                                    { label: '표출', value: 'Y' },
                                                    { label: '미표출', value: 'N' },
                                                ]}
                                                value={formData.activeFlag as 'Y' | 'N'}
                                                onChange={(value) => {
                                                    handleRadioChange(value, 'activeFlag');
                                                    setValue('activeFlag', value);
                                                }}
                                                error={errors.activeFlag?.message}
                                                required
                                                minWidth="min-w-[7.00rem]"
                                            />

                                            <FormField.Radio
                                                label="다시보지 않기"
                                                name="notAgainFlag"
                                                options={[
                                                    { label: '사용', value: 'Y' },
                                                    { label: '미사용', value: 'N' },
                                                ]}
                                                value={formData.notAgainFlag as 'Y' | 'N'}
                                                onChange={(value) => {
                                                    handleRadioChange(value, 'notAgainFlag');
                                                    setValue('notAgainFlag', value);
                                                }}
                                                error={errors.notAgainFlag?.message}
                                                required
                                                minWidth="min-w-[7.00rem]"
                                            />

                                            <div className="mt-8 flex flex-row items-center justify-end gap-2">
                                                {editmode ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" />}
                                                <ListFormButton type="button" onClick={handleCloseModal} />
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
            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={() => handleCreate(page)} type="create" />

            {/* 수정 확인 모달 */}
            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={() => handleEdit(page)} type="update" />

            {/* 삭제 확인 모달 */}
            <CheckModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={() => {
                    if (selectedPopupId) {
                        handleDelete(selectedPopupId);
                        setSelectedPopupId(null);
                        setIsDeleteModalOpen(false);
                    }
                }}
                type="delete"
            />
        </div>
    );
};

export default PopUpsListTable;
