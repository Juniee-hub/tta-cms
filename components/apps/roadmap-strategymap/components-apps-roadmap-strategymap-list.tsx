'use client';
import { FileAttachmentButton, FileDeleteButton } from '@/components/common/button/file';
import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { useApiPortals } from '@/services/icts';
import { CreateCmsRoadmapSchema, CreateCmsRoadmapType, UpdateCmsRoadmapSchema, UpdateCmsRoadmapType } from '@/types/apps/roadmap-strategymap/schema';
import { CodeIdResponse, Roadmap, Roadmaps } from '@/types/icts/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { EditButton, DeleteButton, UnderlineButton, SecondaryButton } from '@/components/common/datatable/button';
import Image from 'next/image';
import { ChangeEvent, Fragment, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';
import { useRouter } from 'next/navigation';
import LoadingDialog from '@/components/common/form/Loading';
import { BeatLoader } from 'react-spinners';

interface RoadmapRequestDTO {
    masterId?: number; // Optional for create, required for update
    masterCategory: number;
    publishedDate: string;
    mainCodeId: number;
    activeFlag: string;
    fileDeleteFlag?: string; // Optional for create, required for update
}

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'version', title: '버전' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    category: '',
};

let fixedFilters = defaultFilters;

const RoadmapStrategyMapList = () => {
    const router = useRouter();

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);

    const [file, setFile] = useState<any>(null);

    const { postRoadmaps, postRoadmap, getRoadmapImage, getRoadmapCodedId, postUpdateRoadmaps, postCreateRoadmaps, postDeleteRoadmaps } = useApiPortals();

    const [roadmaps, setRoadmaps] = useState<Roadmaps[]>([]);
    const [showDialog, setShowDialog] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [isEdit, setIsEdit] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const defaultData: RoadmapRequestDTO & Partial<Roadmap> = {
        masterCategory: 23,
        publishedDate: '',
        mainCodeId: 0,
        activeFlag: 'N',
        fileDeleteFlag: 'N',
        version: new Date().getFullYear() + 1,
        imageName: null,
    };

    const [formData, setFormData] = useState<RoadmapRequestDTO & Partial<Roadmap>>(defaultData);
    const [mainCodeList, setMainCodeList] = useState<CodeIdResponse>([]);
    const [masterIdDel, setMasterIdDel] = useState<number>();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
        register,
    } = useForm<UpdateCmsRoadmapType | CreateCmsRoadmapType>({
        resolver: zodResolver(isEdit ? (UpdateCmsRoadmapSchema as any) : (CreateCmsRoadmapSchema as any)),
        defaultValues: defaultData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const uploadedFile = e.target.files[0];
            setFile(uploadedFile);
            setValue('file', uploadedFile);
        }
    };

    const onSubmit = handleSubmit((data) => {
        if (isDeleteModalOpen) {
            setIsDeleteModalOpen(true);
        } else if (isEdit) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    });

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleRemoveFile = () => {
        setFile(null);
        setFormData((prev) => ({
            ...prev,
            imageName: null,
        }));
        setValue('file', null as unknown as File | string);
    };

    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            activeFlag: value,
        }));
    };

    const fetchRoadmaps = async () => {
        setFormData(defaultData);

        const requestData = {
            masterCategory: 23,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const response = await postRoadmaps(requestData, page - 1, pageSize);
            setRoadmaps(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error fetching roadmaps:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchRoadmaps();
        console.log('page1', page);
    }, []);
    
    const fetchMainCodeList = async () => {
        const requestData = {
            upCodeId: 155,
        };
        
        try {
            const data = await getRoadmapCodedId(requestData);
            setMainCodeList(data);
        } catch (error) {
            console.log('Error fetching roadmaps:', error);
        }
    };

    const HandleRoadmap = async (masterId: number) => {
        const requestData = { masterId };
        try {
            const data = await postRoadmap(requestData);
            setFormData({
                ...data,
                masterCategory: 23,
                publishedDate: data.publishedDate,
                mainCodeId: data.mainCodeId,
                activeFlag: data.activeFlag,
                fileDeleteFlag: 'N',
            });

            return data;
        } catch (error) {
            console.log('Error fetching roadmap:', error);
        }
    };

    const useBase64Image = (fileApi: string): string | null => {
        const [base64Image, setBase64Image] = useState<string | null>(null);

        const convertBlobToBase64 = (blob: Blob): Promise<string> => {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result as string);
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });
        };

        const fetchBase64Image = async (url: string) => {
            try {
                const response = await getRoadmapImage(url); // Call API (url) and return Blob (binary)
                const base64Data = await convertBlobToBase64(response); // Blob to Base64
                setBase64Image(base64Data);
            } catch (error) {
                console.log('Error converting image to Base64:', error);
            }
        };

        useEffect(() => {
            if (fileApi) {
                fetchBase64Image(fileApi); // imageUrl to Base64
            }
        }, [fileApi]);

        return base64Image;
    };

    const handleEditClick = async (masterId: number) => {
        const roadmapData = await HandleRoadmap(masterId);
        setIsEdit(true);
        setShowDialog(true);

        const data = roadmapData || (await postRoadmap({ masterId }));

        setFormData({
            ...data,
            masterCategory: 23,
            publishedDate: data.publishedDate,
            mainCodeId: data.mainCodeId,
            activeFlag: data.activeFlag,
            fileDeleteFlag: 'N',
        });

        if (data.imageName) {
            setFile({ name: data.imageName } as File);
        }

        reset({
            masterId: data.masterId,
            publishedDate: data.publishedDate,
            mainCodeId: data.mainCodeId,
            activeFlag: data.activeFlag,
            fileDeleteFlag: 'N',
            file: undefined,
        });

        setValue('mainCodeId', data.mainCodeId);
    };

    const handleEditRoadmaps = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        const updateDTO = {
            ...formData,
            masterId: formData.masterId || 0,
            fileDeleteFlag: formData.fileDeleteFlag || 'N',
        };
        try {
            if (file) {
                await postUpdateRoadmaps(file, updateDTO);
                await fetchRoadmaps();
            } else {
                console.log('File is not defined');
            }
        } catch (error) {
            console.log('Error updating banner:', error);
        }

        closeModal();
        setIsLoading(false);
    };
    
    const handleRegisterClick = () => {
        setFile(null);
        const defaultPublishedDate = new Date().toISOString();

        reset({
            ...defaultData,
            publishedDate: defaultPublishedDate,
        });

        setFormData({
            ...defaultData,
            masterCategory: 23,
            publishedDate: defaultPublishedDate,
            imageName: null,
        });

        setValue('publishedDate', defaultPublishedDate);
        setValue('file', null as unknown as File | string);
        setShowDialog(true);
    };

    const handleCreate = async () => {

        setIsCreateModalOpen(false);
        setIsLoading(true);

        const { masterId, fileDeleteFlag, ...createDTO } = formData; // Omit update-specific fields

        try {
            if (file) {
                await postCreateRoadmaps(file, createDTO);
                await fetchRoadmaps();
            } else {
                console.log('File is not defined');
            }
        } catch (error) {
            console.log('Error creating banner:', error);
        }

        closeModal();
        setIsLoading(false);
    };

    const handleDeleteRoadmaps = async () => {
        setIsDeleteModalOpen(false);
        if (!masterIdDel) return;
        setIsLoading(true);

        try {
            await postDeleteRoadmaps({ masterId: masterIdDel });
            await fetchRoadmaps();
        } catch (error) {
            console.log('Error deleting roadmap:', error);
        }

        closeModal();
        setIsLoading(false);
    };

    const handleRowClick = (row: Roadmaps) => {
        router.push(`/apps/roadmap-strategymap/${row.masterId}-${row.version}`)
    };

    const closeModal = () => {
        setShowDialog(false);
        setTimeout(() => {
            resetFormData();
        }, 200);
    };

    const resetFormData = () => {
        setFile(null);
        setIsEdit(false);
        setFormData(defaultData);
    };

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };

        if (page === 1) {
            fetchRoadmaps();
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
        setResetfilters(true);
        fetchRoadmaps();
        console.log('resetFilters');
    };
    
    useEffect(() => {
        console.log('page2', page);
        fetchRoadmaps();
        fetchMainCodeList();
    }, [page]);

    useEffect(() => {
        if (resetfilters) {
            fetchRoadmaps();
            setResetfilters(false);
        }
    }, [resetfilters]);

    useEffect(() => {
        if (formData.mainCodeId) {
            setValue('mainCodeId', formData.mainCodeId);
        }
    }, [formData.mainCodeId]);

    const columns = [
        {
            accessor: 'fileApi',
            title: '이미지',
            width: 150,
            textAlign: 'center',
            render: ({ fileApi, title }: Roadmaps) => {
                const base64Image = useBase64Image(fileApi); // custom hook?

                return (
                    <div className="relative mx-auto h-32 w-24">
                        {base64Image ? (
                            <Image src={base64Image} alt={title} fill className="object-cover transition-transform duration-300 hover:scale-105" sizes="90px" priority />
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
            accessor: 'version',
            title: '버전',
            width: 100,
            textAlign: 'center',
            render: ({ version }) => `${version}`,
        },
        {
            accessor: 'title',
            title: '제목',
            width: 350,
            textAlign: 'center',
            render: (row) => (
                <UnderlineButton
                    className="whitespace-normal break-keep text-left"
                    onClick={() => handleRowClick(row)}
                    text={row.title}
                />
            ),
        },
        {
            accessor: 'publishedDate',
            title: '발행일',
            width: 150,
            textAlign: 'center',
            render: ({ publishedDate }) => publishedDate.split('T')[0], // 'YYYY-MM-DD' 형식으로 변환
        },
        {
            accessor: 'activeFlag',
            title: '표출 여부',
            width: 150,
            textAlign: 'center',
            // render: (row: Roadmaps) => <div className="text-center">{row.activeFlag === 'Y' ? '발행' : '미발행'}</div>,
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (record: Roadmaps) => (
                <div className="flex justify-center gap-2">
                    {/* <DeleteButton text="삭제" onClick={() => {
                        setMasterIdDel(record.masterId);
                        setIsDeleteModalOpen(true);
                    }} /> */}
                    <SecondaryButton text="하위 수정"                 
                        onClick={() => handleRowClick(record)}
                    />
                    <EditButton text="수정" onClick={() => {
                        handleEditClick(record.masterId);
                    }} />
                </div>
            ),
        },
    ] as DataTableColumn<Roadmaps>[];

    return (
        <>
            <div className="panel mt-0">
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={handleRegisterClick} />}>
                    <SearchConditionFilter
                        label="검색 조건"
                        searchType={filters.searchType}
                        keyword={filters.keyword}
                        options={cols}
                        onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                        onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <DataTableWrapper data={roadmaps} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog as="div" open={showDialog} onClose={closeModal} className="relative z-50">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <div className="fixed inset-0 bg-[black]/60" />
                        </Transition.Child>

                        <div className="fixed inset-0 overflow-y-auto">
                            <div className="flex min-h-full items-center justify-center px-4 py-8">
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
                                        <ModalCloseButton handleCloseModal={closeModal} />
                                        
                                        <ModalTitle title={isEdit ? '로드맵/전략맵 상위 수정' : '로드맵/전략맵 상위 등록'} />
                                        
                                        <form onSubmit={onSubmit}>
                                            <FormField.YearPicker 
                                                label="버전" 
                                                value={formData.version ? formData.version.toString() : ''} 
                                                required 
                                                onChange={(value) => {
                                                    setFormData((prev) => ({
                                                        ...prev,
                                                        version: Number(value),
                                                    }));
                                                    setValue('version', Number(value));
                                                }}
                                                maxYear={new Date().getFullYear() + 5}
                                                minYear={1988}
                                                readOnly={isEdit}
                                            />

                                            <FormField.DatePicker
                                                label="발행일"
                                                value={formData.publishedDate ? formData.publishedDate.split('T')[0] : ''}
                                                required 
                                                // readOnly={isEdit}
                                                onChange={(date) => {
                                                    setFormData((prev) => ({
                                                        ...prev,
                                                        publishedDate: date,
                                                    }));
                                                    setValue('publishedDate', date);
                                                }}
                                            />

                                            <div className="mb-4 items-start justify-between gap-4 sm:flex">
                                                <label htmlFor="image" className="min-w-[6.25rem] shrink-0 md:pt-2 font-medium">
                                                    대표 이미지
                                                    <span className="ml-1 text-red-500">*</span>
                                                </label>
                                                <div className='flex-col grow'>
                                                    <div className="flex grow gap-2">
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
                                                            value={file ? file.name : formData?.imageName || '선택된 파일이 없습니다.'}
                                                            readOnly
                                                            className={`form-input rounded-md ${errors.file ? 'border-red-500' : ''}`}
                                                        />
                                                        {file && (
                                                                <FileDeleteButton
                                                                    text="삭제"
                                                                    onClick={() => {
                                                                        handleRemoveFile();
                                                                    }}
                                                                />
                                                            )}
                                                    </div>
                                                    {errors.file && <span className="text-sm text-red-500">{errors.file.message}</span>}
                                                </div>
                                            </div>

                                            <FormField.Select
                                                label="정책"
                                                name="mainCodeId"
                                                options={mainCodeList.map((code) => ({
                                                    label: code.codeKrName,
                                                    value: code.codeId,
                                                }))}
                                                value={formData.mainCodeId}
                                                onChange={(value) => {
                                                    setFormData((prev) => ({
                                                        ...prev,
                                                        mainCodeId: Number(value),
                                                    }));
                                                    setValue('mainCodeId', Number(value));
                                                }}
                                                error={errors.mainCodeId?.message}
                                                // placeholder="배너그룹 선택"
                                                required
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

                                            <div className="mt-4 flex justify-between">
                                                <div className='h-full'>
                                                    
                                                </div>
                                                <div className="flex justify-end gap-2">
                                                    <ListFormButton type="button" onClick={closeModal} text={isEdit ? '목록' : '취소'} />
                                                    {isEdit && 
                                                    (<DeleteFormButton  text="삭제" onClick={() => {
                                                        setMasterIdDel(formData.masterId);
                                                        setIsDeleteModalOpen(true);
                                                    }} />)}
                                                    {isEdit ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" />}
                                                </div>

                                            </div>
                                            
                                        </form>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreate} type="create" />
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleEditRoadmaps} type="update" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteRoadmaps} type="delete" />

                <LoadingDialog isLoading={isLoading} /> 
            </div>
        </>
    );
};

export default RoadmapStrategyMapList;
