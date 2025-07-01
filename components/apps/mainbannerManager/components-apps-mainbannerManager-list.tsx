'use client';

import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { BannerRequestDTO, BannerRequestUpdateDTO } from '@/types/parameters';
import { Banner } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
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
import { CreateFormButton, UpdateFormButton, ListFormButton, DeleteFormButton, SecondaryFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import LoadingDialog from '@/components/common/form/Loading';
import { BeatLoader } from 'react-spinners';

const cols = [{ accessor: 'title', title: '배너명' }];

const defaultData = {
    bannerId: 0,
    siteCodeId: 2,
    // type: '',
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
    // type: '',
};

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
    const [deleteFileIds, setDeleteIds] = useState<any>([]);

    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<Banner[]>([]);

    const [filters, setFilters] = useState(defaultFilters);

    const { toast } = useToast();
    const [formData, setFormData] = useState<any>(defaultData);

    // 확인 모달 상태 추가
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedBannerId, setSelectedBannerId] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<MainBannerFormType | MainBannerUpdateFormType>({
        resolver: zodResolver(editmode ? MainBannerUpdateFormSchema : MainBannerFormSchema),
        defaultValues: defaultData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const fetchBanners = async () => {
        const request = {
            siteCodeId: 2,
            // type: fixedFilters.type,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const response = await postBanners(request);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
            setDeleteIds([]);
        } catch (err: any) {
            console.log({ err });
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        // fixedFilters.type = '';
        fetchBanners();
    }, []);
    
    const fetchBanner = async (bannerId: number) => {

        const request = {
            bannerId: bannerId,
        };

        try {
            const response = await postBanner(request);
            const refine_response = {
                ...response,
                contents: response.bannerContents.map((content) => ({
                    contentId: content.contentId,
                    contentName: content.contentName,
                    contentOrder: content.contentOrder
                    })),
                deleteContentIds: []
                }
            setFormData(refine_response);
            reset(refine_response)
            if (refine_response.imageUrl) {
                const response = await getBannerImage(refine_response.imageUrl);
                const blobFile = URL.createObjectURL(response);
                setImagePreview(blobFile);
                setFile(refine_response.imageUrl);
                const file = new File([response], refine_response.imageUrl, { type: response.type });
                setValue('file', file);
            }
    
        } catch (error) {
            console.log('Error fetching banner:', error);
            setFormData(defaultData);
            reset(defaultData);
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
                console.log('Error converting image to Base64:', error);
            }
        };

        useEffect(() => {
            if (imageUrl) {
                fetchBase64Image(imageUrl);
            }
        }, [imageUrl]);

        return base64Image;
    };

    // const isInitialMount = useRef(true);
    // useEffect(() => {
    //     if (isInitialMount.current) {
    //         isInitialMount.current = false;
    //         fetchBanners();
    //     }
    // }, []);

    const addTextField = () => {
        setFormData((prev) => ({ ...prev, contents: [...prev.contents, ''] }));
    };

    const removeTextField = (index: number) => {
        const updatedContents = formData.contents.filter((_, i) => i === index);
        setDeleteIds((prevIds) => [...prevIds, updatedContents[0].contentId]);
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
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const reqDTO: BannerRequestDTO = {
            siteCodeId: 2,
            // type: formData.type,
            activeFlag: formData.activeFlag,
            title: formData.title,
            url: formData.url,
            displayOrder: formData.displayOrder,
            contents: formData.contents,
        };

        try {
            await postCreateBanner(file, reqDTO);
            fetchBanners();
            toast({
                title: 'Create Success',
            });
        } catch (error) {
            console.log('Error creating banner:', error);
        }

        handleCloseModal();
        setIsLoading(false);
    };

    const processContents = () => {
        const updatedContents = formData.contents.map((content, index) => {
            if (typeof content === 'string') {
                const cont = {
                    contentId: null,
                    contentName: content,
                    contentOrder: index,
                };
                return cont; // 문자열인 경우 빈 객체로 변환
            } else if (typeof content === 'object' && content !== null) {
                const cont = {
                    contentId: content.contentId || null,
                    contentName: content.contentName || '',
                    contentOrder: index,
                };
                return cont; // 객체인 경우 그대로 유지
            }
        });

        return updatedContents;
    };

    const handleEditBanner = async () => {
        
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        const updatedContents = processContents();

        setFormData((prev) => ({
            ...prev,
            contents: updatedContents,
            deleteContentIds: deleteFileIds,
        }));

        const reqDTO: BannerRequestUpdateDTO = {
            ...formData,
            contents: updatedContents,
            deleteContentIds: deleteFileIds,
        };

        try {
            await postUpdateBanner(file, reqDTO);
            fetchBanners();
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.log('Error updating banner:', error);
        }

        handleCloseModal();
        setIsLoading(false);
    };

    const handleEditClick = async (record: Banner) => {
        setEditmode(true);
        setModal(true);
        
        await fetchBanner(record.bannerId);
        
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
            console.log('Failed to delete banner:', error);
        }
    };

    // const handleResetData = () => {
    //     setFormData(defaultData);
    //     setFile(null);
    //     setDeleteIds([]);
    //     setImagePreview(null);
    // };

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleRemoveFile = () => {
        setFile(null);
        setImagePreview(null);
        setValue('file', ''); // form validation을 위해 file 값도 null로 설정
    };

    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            activeFlag: value,
        }));
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
        const newTextValues = [...formData.contents];
        if (typeof newTextValues[index] === 'string') {
            newTextValues[index] = e.target.value;
        } else {
            newTextValues[index] = {
                ...newTextValues[index],
                contentName: e.target.value,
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
            // type: filters.type,
        };

        if (page === 1) {
            fetchBanners();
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
        // fixedFilters.type = '';
        setPage(1);
        fetchBanners();
    };

    useEffect(() => {
        fetchBanners();
    // }, [page, fixedFilters.type]);
    }, [page]);

    const onSubmit = handleSubmit(
        async (data) => {
            if (editmode) {
                setIsUpdateModalOpen(true);
            } else {
                setIsCreateModalOpen(true);
            }
        },
        (errors) => {
            console.log('Validation 에러 발생:', errors);
        }
    );

    const handleCloseModal = () => {
        setModal(false);

        setTimeout(() => {
            resetData();
        }, 200);
    };

    const resetData = () => {
        setFormData(defaultData);
        setFile(null);
        setImagePreview(null);
        setDeleteIds([]);
        setValue('file', ''); // 파일 필드 초기화
        setEditmode(false);
        reset(defaultData);
    };

    const columns = [
        {
            accessor: 'displayOrder',
            title: '표출 순서',
            width: 150,
            textAlign: 'center',
        },
        // {
        //     accessor: 'type',
        //     title: '그룹',
        //     width: 150,
        //     textAlign: 'center',
        // },
        {
            accessor: 'title',
            title: '제목',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'url',
            title: '링크',
            width: 200,
            textAlign: 'center',
            render: (record) => (
                <div className="whitespace-pre-wrap break-words">
                    {record.url as string}
                </div>
            ),
        },
        {
            accessor: 'bannerContents',
            title: <div className="text-center">텍스트</div>,
            textAlign: 'left',
            width: 350,
            render: (row) => {
                const sortedContents = row.bannerContents.sort((a, b) => a.contentOrder - b.contentOrder).map((content) => content.contentName);
                const notnullContents = sortedContents.filter((content) => content !== null);

                return (
                    <div className="whitespace-pre-wrap break-keep">
                        {notnullContents.map((name, index) => (
                            <div key={index} className="mb-[10px] last:mb-0">
                                <li className="list-inside list-disc ml-4 text-left">{name}</li>
                            </div>
                        ))}
                    </div>
                );
            },
        },
        {
            accessor: 'updatedDate',
            title: '수정일',
            width: 150,
            textAlign: 'center',
            render: (row) => row.updatedDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'activeFlag',
            title: '표출 여부',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'imageUrl',
            width: 200,
            title: '이미지',
            textAlign: 'center',
            render: ({ imageUrl, title }: Banner) => {
                const base64Image = useBase64Image(imageUrl);

                return (
                    <div className="relative mx-auto flex h-32 w-full max-w-[13rem] overflow-hidden items-center justify-center">
                        {base64Image ? (
                            <div className="w-full h-full relative">
                                <Image 
                                    src={base64Image} 
                                    alt={title || '배너 이미지'} 
                                    fill 
                                    className="object-contain" 
                                    sizes="(max-width: 200px) 100vw, 200px"
                                    priority
                                />
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-full w-full">
                                <BeatLoader color='#6edeac' size={8} />
                            </div>
                        )}
                    </div>
                );
            },
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (record: Banner) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        text="삭제"
                        onClick={() => {
                            setSelectedBannerId(record.bannerId);
                            setIsDeleteModalOpen(true);
                        }}
                    />
                    <EditButton text="수정" onClick={() => handleEditClick(record)} />
                </div>
            ),
        },
    ] as DataTableColumn<Banner>[];

    return (
        <div className="panel mt-0">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={handleRegisterClick} />}>
                {/* <ButtonFilter
                    label="배너그룹"
                    value={filters.type}
                    options={[
                        { label: '전체', value: '' },
                        { label: '캐러셀', value: 'carousel' },
                        { label: '배너', value: 'banner' },
                    ]}
                    onChange={(value) => {
                        setPage(1);
                        setFilters({ ...filters, type: value });
                        fixedFilters.type = value;
                    }}
                    // onChangeComplete={fetchBanners}
                /> */}

                <TextFilter label="제목" value={filters.keyword} onChange={(value) => setFilters({ ...filters, keyword: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
            </SearchFilter>

            <DataTableWrapper data={recordsData} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={handleCloseModal}>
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

                                    <ModalTitle title={editmode ? `메인배너 수정` : `메인배너 등록`} />

                                    <form onSubmit={onSubmit}>
                                        {/* <FormField.Select
                                            label="배너그룹"
                                            name="type"
                                            options={[
                                                { label: '캐러셀', value: 'carousel' },
                                                { label: '배너', value: 'banner' },
                                            ]}
                                            value={formData.type}
                                            onChange={(value) => {
                                                setFormData((prev) => ({ ...prev, type: value }));
                                                setValue('type', value);
                                            }}
                                            error={errors.type?.message}
                                            required
                                            // placeholder="배너그룹 선택"
                                        /> */}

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
                                            label="표출 순서"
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

                                        <div className="mb-4 items-start justify-between gap-4 sm:flex">
                                            <label htmlFor="additionalText" className="min-w-[6.25rem] shrink-0 pt-2 font-medium">
                                                텍스트
                                            </label>
                                            <div className="flex-1 space-y-2">
                                                {formData.contents.map((value, index) => (
                                                    <div className="flex gap-2" key={`form-content-${index}`}>
                                                        <input
                                                            type="text"
                                                            placeholder="텍스트 입력"
                                                            className="form-input w-full pr-10"
                                                            value={typeof value === 'string' ? value : value.contentName || ''}
                                                            onChange={(e) => handleChange(e, index)}
                                                        />
                                                        {index >= 3 ? (
                                                            <DeleteFormButton type="button" onClick={() => removeTextField(index)} />
                                                        ) : null}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <FormField.FileAttachmentFormWithPreview
                                            label="이미지"
                                            files={file}
                                            setFiles={setFile}
                                            error={errors.file?.message}
                                            isActiveDeleteFile={false}
                                            handleSetFileDeleteIds={handleRemoveFile}
                                            required={true}
                                            setValue={setValue}
                                            register={register}
                                            imagePreview={imagePreview}
                                            setImagePreview={setImagePreview}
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
                                                handleRadioChange(value);
                                                setValue('activeFlag', value);
                                            }}
                                            error={errors.activeFlag?.message}
                                            required
                                        />

                                        <div className={`mt-8 flex items-center justify-end gap-2`}>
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
            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreate} type="create" />

            {/* 수정 확인 모달 */}
            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleEditBanner} type="update" />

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

            <LoadingDialog isLoading={isLoading} />
            
        </div>
    );
};

export default MainBannerListTable;
