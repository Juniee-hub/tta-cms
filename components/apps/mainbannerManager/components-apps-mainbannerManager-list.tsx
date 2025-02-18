'use client';
import IconPlus from '@/components/icon/icon-plus';
import IconX from '@/components/icon/icon-x';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { BannerRequestDTO, BannerRequestUpdateDTO } from '@/types/parameters';
import { Banner } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTable, DataTableColumn } from 'mantine-datatable';
import Image from 'next/image';
import { ChangeEvent, Fragment, useEffect, useRef, useState } from 'react';
import 'tippy.js/dist/tippy.css';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MainBannerFormSchema, MainBannerFormType, MainBannerUpdateFormSchema, MainBannerUpdateFormType } from '@/types/apps/mainbannerManager/schema';
import { FormField } from '@/components/common/form/FormField';
import SearchFilter from '@/components/common/search/search-form';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { ButtonFilter } from '@/components/common/search/button-filter';
import { TextFilter } from '@/components/common/search/text-filter';
import { EditButton, DeleteButton } from '@/components/common/datatable/button';
import { CreateFormButton, UpdateFormButton, DeleteFormButton, ListFormButton } from '@/components/common/button/form';
import { FileAttachmentButton, FileChangeButton, FileDeleteButton } from '@/components/common/button/file';
import CheckModal from '@/components/common/modal/check-modal';

const cols = [
    { accessor: 'title', title: '배너명' },
];

const defaultData = {
    bannerId: 0,
    siteCodeId: 2,
    type: '',
    activeFlag: 'N',
    title: '',
    url: '',
    displayOrder: 1,
    contents: ['', '', ''],
    deleteContentIds: [],
    imageUrl: '',
    file: '',
};

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    type: '',
}

let fixedFilters = defaultFilters;

const MainBannerListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);

    const [modal, setModal] = useState(false);
    const [editmode, setEditmode] = useState(false);
    const [file, setFile] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const { postBanners, postBanner, postCreateBanner, postUpdateBanner, getBannerImage, postDeleteBanner } = useApiPortals();
    const [deleteIds, setDeleteIds] = useState<any>([]);

    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<Banner[]>([]);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const { toast } = useToast();
    const [formData, setFormData] = useState<BannerRequestUpdateDTO>(defaultData);

    // 확인 모달 상태 추가
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedBannerId, setSelectedBannerId] = useState<number | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset
    } = useForm<MainBannerFormType | MainBannerUpdateFormType>({
        resolver: zodResolver(editmode ? MainBannerUpdateFormSchema : MainBannerFormSchema),
        defaultValues: defaultData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit'
    });

    const fetchBanners = async () => {

        const request = {
            siteCodeId: 2,
            type: fixedFilters.type,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        }

        try {
            const response = await postBanners(request);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
            setDeleteIds([]);
        } catch (err: any) {
            console.log({ err });
        }
    };

    const useBase64Image = (imageUrl: string): string | null => {
        const [base64Image, setBase64Image] = useState<string | null>(null);

        const fetchBase64Image = async (url: string) => {
            try {
                const response = await getBannerImage(url);
                const blobUrlData = URL.createObjectURL(response);
                setBase64Image(blobUrlData);
            } catch (error) {
                console.error('Error converting image to Base64:', error);
            }
        };

        useEffect(() => {
            if (imageUrl) {
                fetchBase64Image(imageUrl);
            }
        }, [imageUrl]);

        return base64Image;
    };

    const isInitialMount = useRef(true);
    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            fetchBanners();
        }
    }, []);

    const addTextField = () => {
        setFormData((prev) => ({ ...prev, contents: [...prev.contents, ''] }));
    };

    const removeTextField = (index: number) => {

        const updatedContents = formData.contents.filter((_, i) => i === index);
        setDeleteIds(prevIds => [...prevIds, updatedContents[0].contentId]);
        setFormData((prev) => ({
            ...prev,
            contents: prev.contents.filter((_, i) => i !== index),
        }));
    };


    const handleRegisterClick = () => {
        setFormData(defaultData);
        setFile(null);
        setModal(true);
        setEditmode(false);
    };

    const handleCreate = async () => {
        setImagePreview(null);
        setFile(null);
        const reqDTO: BannerRequestDTO = {
            siteCodeId: 2,
            type: formData.type,
            activeFlag: formData.activeFlag,
            title: formData.title,
            url: formData.url,
            displayOrder: formData.displayOrder,
            contents: formData.contents,
        };

        try {
            await postCreateBanner(file, reqDTO);
            setModal(false);
            setFormData(defaultData);
            setFile(null);
            setImagePreview(null);
            fetchBanners();
            toast({
                title: 'Create Success',
            });
        } catch (error) {
            console.error('Error creating banner:', error);
            setModal(false);
        }
        setIsCreateModalOpen(false);
        handleCloseModal();
    };

    const processContents = () => {
        const updatedContents = formData.contents.map((content, index) => {
            if (typeof content === 'string') {
                const cont = {
                    contentId: null,
                    contentName: content,
                    contentOrder: index
                }
                return cont;  // 문자열인 경우 빈 객체로 변환
            } else if (typeof content === 'object' && content !== null) {
                const cont = {
                    contentId: content.contentId || null,
                    contentName: content.contentName || "",
                    contentOrder: index
                }
                return cont;  // 객체인 경우 그대로 유지
            }
        });

        return updatedContents;
    };

    const handleEditBanner = async () => {
        const updatedContents = processContents();

        setFormData(prev => ({
            ...prev,
            contents: updatedContents,
            deleteContentIds: deleteIds
        }));
        
        const reqDTO: BannerRequestUpdateDTO = {
            ...formData,
            contents: updatedContents,
            deleteContentIds: deleteIds,
        };
    
        try {
            await postUpdateBanner(file, reqDTO);
            setModal(false);
            setFormData(defaultData);
            setFile(null);
            fetchBanners();
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.error('Error updating banner:', error);
            setModal(false);
        }
        setIsUpdateModalOpen(false);
        handleCloseModal();
    };

    const handleEditClick = async (record: Banner) => {
        setEditmode(true);
        setModal(true);
        
        const initialEditData = {
            bannerId: record.bannerId,
            siteCodeId: record.siteCodeId,
            type: record.type === '배너' ? 'banner' : 'carousel',
            activeFlag: record.activeFlag,
            title: record.title,
            url: record.url,
            displayOrder: record.displayOrder,
            contents: record.bannerContents?.map(content => ({
                contentId: content.contentId,
                contentName: content.contentName,
                contentOrder: content.contentOrder
            })) || [],
            deleteContentIds: [],
            file: record.imageUrl
        };

        setFormData(initialEditData);
        reset(initialEditData);

        if (record.imageUrl) {
            const response = await getBannerImage(record.imageUrl);
            const blobFile = URL.createObjectURL(response);
    
            // setImagePreview(process.env.NEXT_PUBLIC_BASE_URL + record.imageUrl);
            setImagePreview(blobFile);
            setFile(record.imageUrl);
        }
    };

    const handleDeleteBanner = async (bannerId: number) => {
        try {
            await postDeleteBanner({ bannerId: bannerId });
            fetchBanners();
            setImagePreview(null);
            toast({
                title: 'Delete Success',
            });
        } catch (error) {
            console.error('Failed to delete banner:', error);
        }
    };

    const handleResetData = () => {
        setFormData(defaultData);
        setFile(null);
        setDeleteIds([]);
        setImagePreview(null);
    };

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleRemoveFile = () => {
        setFile(null);
        setImagePreview(null);
        setValue('file', null); // form validation을 위해 file 값도 null로 설정
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const uploadedFile = e.target.files[0];
            setFile(uploadedFile);
            setImagePreview(URL.createObjectURL(uploadedFile));
            setValue('file', uploadedFile);
        }
    };

    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            activeFlag: value,
        }));
    };

    const handleUploadClick = (e: React.MouseEvent) => {
        e.preventDefault();  // 추가: 이벤트 전파 방지
        e.stopPropagation(); // 추가: 이벤트 버블링 방지
        fileInputRef.current?.click();
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
        const newTextValues = [...formData.contents];
        if (typeof newTextValues[index] === 'string') {
            newTextValues[index] = e.target.value;
        } else {
            newTextValues[index] = {
                ...newTextValues[index],
                contentName: e.target.value
            };
        }
        setFormData((prev) => ({
            ...prev,
            contents: newTextValues,
        }));
    };

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            type: filters.type,
        };
        fetchBanners();
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        fetchBanners();
    };

    useEffect(() => {
        if (resetfilters) {
            fetchBanners();
            setResetfilters(false);
        }
    }, [resetfilters]);

    const onSubmit = handleSubmit(async (data) => {
        if (editmode) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    });

    const handleCloseModal = () => {
        setModal(false);
        setFormData(defaultData);
        setFile(null);
        setImagePreview(null);
        setDeleteIds([]);
        reset(defaultData); // form 상태 초기화
        setValue('file', ''); // 파일 필드 초기화
    };

    const columns = [
        {
            accessor: 'displayOrder',
            title: '순번',
            width: 75,
            textAlign: 'center',
        },
        {
            accessor: 'type',
            title: '그룹',
            width: 75,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: '제목',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'url',
            title: '링크',
            width: 150,
            textAlign: 'center',
            render: (record) => (
                <a href={record.url as string} target="_blank" rel="noopener noreferrer">
                    {record.url as string}
                </a>
            ),
        },
        {
            accessor: 'bannerContents',
            title: '텍스트',
            textAlign: 'center',
            width: 350,
            render: (row) => {
                const sortedContents = row.bannerContents.sort((a, b) => a.contentOrder - b.contentOrder).map((content) => content.contentName);

                return (
                    <div className="whitespace-normal break-words">
                        {sortedContents.map((name, index) => (
                            <div key={index}>{name}</div>
                        ))}
                    </div>
                );
            },
        },
        {
            accessor: 'updatedDate',
            title: '등록일',
            width: 100,
            textAlign: 'center',
            render: (row) => row.updatedDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'imageUrl',
            width: 200,
            title: '이미지',
            textAlign: 'center',
            render: ({ imageUrl, title }: Banner) => {
                const base64Image = useBase64Image(imageUrl);

                return (
                    <div className="relative mx-auto h-32 w-52">
                        {base64Image ? (
                            <Image src={base64Image} alt={title} fill className="object-cover" />
                        ) : (
                            <p>Loading...</p>
                        )}
                    </div>
                );
            },
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 200,
            textAlign: 'center',
            render: (record: Banner) => (
                <div className="flex justify-center gap-4">
                    <EditButton text="수정" onClick={() => handleEditClick(record)} />
                    <DeleteButton text="삭제" onClick={() => {
                        setSelectedBannerId(record.bannerId);
                        setIsDeleteModalOpen(true);
                    }} />
                </div>
            ),
        },
    ] as DataTableColumn<Banner>[];

    return (
        <div className="panel mt-6">
            <SearchFilter
                onSearch={handleSearch}
                onReset={resetFilters}
                initialFilters={defaultFilters}
            >
                <ButtonFilter
                    label="배너그룹"
                    value={filters.type}
                    options={[
                        { label: '전체', value: '' },
                        { label: '캐러셀', value: 'carousel' },
                        { label: '배너', value: 'banner' }
                    ]}
                    onChange={(value) => {
                        setFilters({ ...filters, type: value });
                        fixedFilters.type = value;
                    }}
                    onChangeComplete={fetchBanners}
                />

                <TextFilter
                    label="제목"
                    value={filters.keyword}
                    onChange={(value) => setFilters({ ...filters, keyword: value })}
                    placeholder="제목 검색어 입력"
                    onKeyPress={handleKeyPress}
                />
            </SearchFilter>

            <RegisterButton onClick={handleRegisterClick} />

            <DataTableWrapper
                data={recordsData}
                columns={columns}
                totalRecords={totalRecords}
                page={page}
                pageSize={pageSize}
                onPageChange={setPage}
            />

            <Transition appear show={modal} as={Fragment}>
                <Dialog
                    as="div"
                    open={modal}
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={handleCloseModal}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>

                                    <div className="p-5">
                                        <form onSubmit={onSubmit}>
                                            <FormField.Select
                                                label="배너그룹"
                                                name="type"
                                                options={[
                                                    { label: '캐러셀', value: 'carousel' },
                                                    { label: '배너', value: 'banner' }
                                                ]}
                                                value={formData.type}
                                                onChange={(value) => {
                                                    setFormData(prev => ({ ...prev, type: value }));
                                                    setValue('type', value);
                                                }}
                                                error={errors.type?.message}
                                                required
                                                placeholder="배너그룹 선택"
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
                                                maxLength={500}
                                            />

                                            <FormField.Input
                                                label="순서"
                                                id="displayOrder"
                                                type="number"
                                                value={formData.displayOrder}
                                                onChange={(e) => {
                                                    handleInputChange(e);
                                                    setValue('displayOrder', parseInt(e.target.value));
                                                }}
                                                error={errors.displayOrder?.message}
                                                required
                                            />

                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="additionalText" className="w-24 shrink-0">
                                                    텍스트
                                                </label>
                                                <div className="flex-1 space-y-2">
                                                    {formData.contents.map((value, index) => (
                                                        <div className="flex gap-2" key={`form-content-${index}`}>
                                                            <input 
                                                                type="text" 
                                                                placeholder="추가 텍스트 입력" 
                                                                className="form-input pr-10 w-full" 
                                                                value={typeof value === 'string' ? value : value.contentName || ''} 
                                                                onChange={(e) => handleChange(e, index)} 
                                                            />
                                                            {index >= 3 ? (
                                                                <button
                                                                    type="button"
                                                                    className="shrink-0 rounded border btn-danger px-1.5 text-white hover:bg-red-600"
                                                                    onClick={() => removeTextField(index)}
                                                                >
                                                                    삭제
                                                                </button>
                                                            ) : null}
                                                        </div>
                                                    ))}
                                                </div>
                                                <div
                                                    className="mb-4 cursor-pointer items-center justify-between gap-5 rounded-md btn-primary p-2 sm:flex md:gap-10"
                                                    onClick={addTextField}
                                                >
                                                    <h1 className="flex w-full btn-primary items-center justify-center text-center">텍스트 추가 +</h1>
                                                </div>
                                            </div>


                                            <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-start sm:gap-5 md:gap-10">
                                                <label htmlFor="image" className="w-full shrink-0 text-center sm:w-24 sm:text-left pt-2">
                                                    이미지
                                                    <span className="text-red-500 ml-1">*</span>
                                                </label>
                                                <div className="flex grow flex-col gap-2">
                                                    {/* 이미지 미리보기 */}
                                                    <div className="flex h-72 w-full items-center justify-center border p-4">
                                                        {imagePreview ? (
                                                            <div className="relative h-full w-full">
                                                                <Image 
                                                                    src={imagePreview} 
                                                                    alt="Preview" 
                                                                    fill 
                                                                    className="object-contain" 
                                                                    sizes="(max-width: 768px) 100vw, 700px" 
                                                                    priority 
                                                                />
                                                            </div>
                                                        ) : (
                                                            <div className="flex h-full w-full items-center justify-center bg-gray-200 text-gray-500 font-bold">
                                                                이미지 없음
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* 파일 선택 영역 */}
                                                    <div className="flex gap">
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
                                                                className={`form-input rounded-md ${errors.file ? 'border-red-500' : ''}`}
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
                                                    {errors.file && (
                                                        <span className="text-red-500 text-sm">{errors.file.message}</span>
                                                    )}
                                                </div>
                                            </div>

                                            <FormField.Radio
                                                label="표출여부"
                                                name="activeFlag"
                                                options={[
                                                    { label: '노출', value: 'Y' },
                                                    { label: '일시정지', value: 'N' }
                                                ]}
                                                value={formData.activeFlag as 'Y' | 'N'}
                                                onChange={(value) => {
                                                    handleRadioChange(value);
                                                    setValue('activeFlag', value);
                                                }}
                                                error={errors.activeFlag?.message}
                                                required
                                            />

                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                {editmode ? (
                                                    <UpdateFormButton 
                                                        type="submit"
                                                    />
                                                ) : (
                                                    <CreateFormButton 
                                                        type="submit"
                                                    />
                                                )}
                                                <ListFormButton 
                                                    type="button" 
                                                    onClick={handleCloseModal}
                                                />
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
                onConfirm={handleCreate}
                type="create"
            />

            {/* 수정 확인 모달 */}
            <CheckModal 
                isOpen={isUpdateModalOpen}
                onClose={() => setIsUpdateModalOpen(false)}
                onConfirm={handleEditBanner}
                type="update"
            />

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
        </div>
    );
};

export default MainBannerListTable;
