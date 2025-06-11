'use client';
import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { CreatePopupSchema, CreatePopupType, UpdatePopupSchema, UpdatePopupType } from '@/types/apps/popups/schema';
import { DeletePopupRequest, PopupRequestDTO, PopupRequestEditDTO } from '@/types/parameters';
import { PopupGetInfo, PopupInfo } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import LoadingDialog from '@/components/common/form/Loading';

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
    url: '',
};

const defaultFilters = {
    title: '',
};

let fixedFilters = defaultFilters;

const PopUpsListTable = () => {
    // const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [popups, setPopups] = useState<PopupInfo[]>([]);
    const { postGetPopups, postGetPopup, postCreatePopup, postUpdatePopup, postDeletePopup, getBannerImage } = useApiPortals();

    // show/hide
    const { toast } = useToast();
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize] = useState(PAGE_SIZES[0]);

    const [file, setFile] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [totalRecords, setTotalRecords] = useState(0);

    const [modal, setModal] = useState(false);
    const [editmode, setEditmode] = useState(false);
    // const [Checkmode, setModalCheck] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [formData, setFormData] = useState(defaultFormData);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    const mountedRef = useRef(false);
    const [resetfilters, setResetfilters] = useState(false);
    // const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    // 모달 상태 관리
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedPopupId, setSelectedPopupId] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(false);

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

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchPopupInfos(page);
    }, []);

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
        };

        if (page === 1) {
            fetchPopupInfos(page);
        } else {
            setPage(1);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const handleRemoveFile = () => {
        // imageUrl에서 fileId 추출
        const parts = formData.imageUrl.split('/');
        const lastPart = parts[parts.length - 1];
        const match = lastPart ? lastPart.match(/\d+/) : null;
        const extractedNumber = match ? parseInt(match[0], 10) : 1;

        setDeleteFileIds([...deleteFileIds, extractedNumber]);
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
            setImagePreview(null);
        }

        setFile(null);
        setValue('file', null as unknown as File | string); // form validation을 위해 file 값도 null로 설정
    };

    const handleDateChange = (value: Date | string |null, field: string) => {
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

    const handleCreatePopup = async (page: number) => {
        
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const endDate = new Date(formData.endDate);
        endDate.setDate(endDate.getDate() + 1);
        endDate.setSeconds(endDate.getSeconds() - 1);
        const formattedEndDate = endDate.toISOString();

        const reqDTO: PopupRequestDTO = {
            ...formData,
            endDate: formattedEndDate,
        };

        try {
            const response = await postCreatePopup(file, reqDTO);
            console.log('Popup created without user details:', response);
            fetchPopupInfos(page);
        } catch (error) {
            console.log('Error creating Popup:', error);
        }

        handleCloseModal();
        setIsLoading(false);
    };

    const handleUpdatePopup = async (page: number) => {

        setIsUpdateModalOpen(false);
        setIsLoading(true);

        const endDate = new Date(formData.endDate);
        endDate.setDate(endDate.getDate() + 1);
        endDate.setSeconds(endDate.getSeconds() - 1);
        const formattedEndDate = endDate.toISOString();
        
        const reqDTO: PopupRequestEditDTO = {
            ...formData,
            popupId: formData.popupId,
            activeFlag: formData.activeFlag,
            deleteFileIds: deleteFileIds,
            endDate: formattedEndDate,
        };

        try {
            const response = await postUpdatePopup(file, reqDTO);
            console.log('Popup created without user details:', response);
            fetchPopupInfos(page);
        } catch (error) {
            console.log('Error creating Popup:', error);
        }

        handleCloseModal();
        setIsLoading(false);
    };

    const handleDelete = async (popupId: number) => {
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        const requestData: DeletePopupRequest = {
            popupId: popupId,
        };

        try {
            const response = await postDeletePopup(requestData);
            console.log(response);
            toast({
                title: 'Delete Success',
            });
        } catch (error) {
            console.log('Error deleting Popup:', error);
            toast({
                title: 'Delete Failed',
            });
        }

        fetchPopupInfos(page);
        setIsLoading(false);
    };

    const onSubmit = handleSubmit(async (data) => {
        if (editmode) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    }, (errors) => {
        console.log('errors', errors);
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
        
         // Adjust to Korean time
        let startDate = new Date(popupInfo.startDate);
        startDate.setHours(startDate.getHours() + 9, 0, 0, 0);
        let startDateString = startDate.toISOString();
        
        let endDate = new Date(popupInfo.endDate);
        endDate.setDate(endDate.getDate() - 1);
        endDate.setSeconds(endDate.getSeconds() + 1);
        endDate.setHours(endDate.getHours() + 9, 0, 0, 0);
        let endDateString = endDate.toISOString();

        const initialEditData = {
            ...popupInfo,
            startDate: startDateString,
            endDate: endDateString,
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

        setTimeout(() => {
            setEditmode(false);
            resetData();
            setIsLoading(false)
        }, 200);
    };

    const resetData = () => {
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
            accessor: 'displayOrder',
            title: '표출 순서',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: '제목',
            width: 350,
            textAlign: 'center',
            render: (record: PopupInfo) => <div className="whitespace-normal break-keep text-left">{record.title}</div>,
        },
        {
            accessor: 'url',
            title: '링크',
            width: 250,
            textAlign: 'center',
            render: (record: PopupInfo) => <div className="whitespace-normal break-words text-left">{record.url}</div>,
        },
        {
            accessor: 'dueDate',
            title: '표출기간',
            width: 250,
            textAlign: 'center',
            render: (record: PopupInfo) => {
                const startDate = record.startDate?.split('T')[0];
                const endDate = record.endDate?.split('T')[0];
                return <div className="whitespace-normal break-keep text-center">{`${startDate} ~ ${endDate}`}</div>;
            },
        },
        {
            accessor: 'activeFlag',
            title: '표출 여부',
            width: 100,
            textAlign: 'center',
            // render: (record) => <span>{record.activeFlag === 'Y' ? '표출' : '비표출'}</span>,
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 150,
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0],
        },
        {
            accessor: 'updatedDate',
            title: '수정일',
            width: 150,
            textAlign: 'center',
            render: (row) => row.updatedDate?.split('T')[0],
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (record) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton text="삭제" onClick={() => {setSelectedPopupId(record.popupId); setIsDeleteModalOpen(true)}} />
                    <EditButton text="수정" onClick={() => handleOpenModalEdit(record)} />
                </div>
            ),
        },
    ] as DataTableColumn<PopupInfo>[];

    return (
        <div className="panel mt-0">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={handleOpenModalCreate} />}>
                <TextFilter label="제목" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
            </SearchFilter>

            <DataTableWrapper data={popups} columns={columns as any} paginationBool={true} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

            <Transition appear show={modal} as={Fragment}>
                <Dialog
                    as="div"
                    open={modal}
                    onClose={handleCloseModal}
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
                                <Dialog.Panel className="panel w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    
                                    <ModalCloseButton handleCloseModal={handleCloseModal} />
                                    
                                    <ModalTitle title={editmode ? `팝업 수정` : `팝업 등록`}/>
                                    
                                    <form onSubmit={onSubmit}>
                                        <FormField.Input
                                            label="표출 순서"
                                            id="displayOrder"
                                            type="number"
                                            // placeholder="1"
                                            value={formData.displayOrder}
                                            onChange={(e) => {
                                                handleInputChange(e);
                                                setValue('displayOrder', parseInt(e.target.value));
                                            }}
                                            error={errors.displayOrder?.message}
                                            required
                                            // minWidth="min-w-[7.00rem]"
                                        />

                                        <FormField.Input
                                            label="팝업명"
                                            id="title"
                                            value={formData.title}
                                            onChange={(e) => {
                                                handleInputChange(e);
                                                setValue('title', e.target.value);
                                            }}
                                            error={errors.title?.message}
                                            required
                                            maxLength={100}
                                            // minWidth="min-w-[7.00rem]"
                                        />

                                        <FormField.Input
                                            label="링크"
                                            id="url"
                                            value={formData.url}
                                            onChange={(e) => {
                                                handleInputChange(e);
                                                setValue('url', e.target.value);
                                            }}
                                            error={errors.url?.message}
                                            required
                                            maxLength={2000}
                                            // minWidth="min-w-[7.00rem]"
                                        />

                                        <FormField.FileAttachmentFormWithPreview
                                            label="이미지"
                                            files={file}
                                            setFiles={setFile}
                                            error={errors.file?.message}
                                            isActiveDeleteFile={true}
                                            handleSetFileDeleteIds={handleRemoveFile}
                                            required={true}
                                            setValue={setValue}
                                            register={register}
                                            imagePreview={imagePreview}
                                            setImagePreview={setImagePreview}
                                            // minWidth="min-w-[7.00rem]"
                                        />

                                        <FormField.DatePickerPeriod
                                            label="표출기간"
                                            startDate={formData.startDate}
                                            endDate={formData.endDate}
                                            onStartDateChange={(date) => handleDateChange(date, 'startDate')}
                                            onEndDateChange={(date) => handleDateChange(date, 'endDate')}
                                            required
                                            // minWidth="min-w-[7.00rem]"
                                            error={[
                                                errors.startDate?.message ? errors.startDate?.message : '',
                                                errors.startDate?.message ? ' ' : '',
                                                errors.endDate?.message ? errors.endDate?.message : '',
                                            ].filter(Boolean).join(' ')}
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
                                                handleRadioChange(value, 'activeFlag');
                                                setValue('activeFlag', value);
                                            }}
                                            error={errors.activeFlag?.message}
                                            required
                                            // minWidth="min-w-[7.00rem]"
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
                                            // minWidth="min-w-[7.00rem]"
                                        />

                                        <div className="mt-8 flex flex-row items-center justify-end gap-2">
                                            <ListFormButton type="button" onClick={handleCloseModal} />
                                            {editmode ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" />}
                                        </div>
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            {/* 등록 확인 모달 */}
            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={() => handleCreatePopup(page)} type="create" />

            {/* 수정 확인 모달 */}
            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={() => handleUpdatePopup(page)} type="update" />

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

            <LoadingDialog isLoading={isLoading} />

        </div>
    );
};

export default PopUpsListTable;
