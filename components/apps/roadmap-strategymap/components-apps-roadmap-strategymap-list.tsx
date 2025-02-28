'use client';
import { FileAttachmentButton, FileDeleteButton } from '@/components/common/button/file';
import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import { ButtonFilter } from '@/components/common/search/button-filter';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { TextFilter } from '@/components/common/search/text-filter';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { CreateCmsRoadmapSchema, CreateCmsRoadmapType, UpdateCmsRoadmapSchema, UpdateCmsRoadmapType } from '@/types/apps/roadmap-strategymap/schema';
import { CodeIdResponse, Roadmap, Roadmaps } from '@/types/icts/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from 'flatpickr/dist/l10n/ko.js';
import { DataTable, DataTableColumn } from 'mantine-datatable';
import { EditButton } from '@/components/common/datatable/button';
import Image from 'next/image';
import { ChangeEvent, Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import DataTableWrapper from '@/components/common/datatable/data-table';
import DatePicker from '@/components/common/datepicker/date-picker';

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
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [search, setSearch] = useState('');

    const [file, setFile] = useState<any>(null);

    const { postRoadmaps, postRoadmap, getRoadmapImage, getRoadmapCodedId, postUpdateRoadmaps, postCreateRoadmaps, postDeleteRoadmaps } = useApiPortals();

    const [roadmaps, setRoadmaps] = useState<Roadmaps[]>([]);
    const [showDialog, setShowDialog] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [isEdit, setIsEdit] = useState(false);
    const [totalpage, setTotalpage] = useState<number>(0);

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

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

    const fetchRoadmaps = async (page: number, searchType = searchtype, keyword = search) => {
        setFormData(defaultData);

        setRoadmaps([]);
        if (keyword === null) {
            setSearchType(null);
        }

        const requestData = {
            masterCategory: 23, // Default category
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const data = await postRoadmaps(requestData, page - 1, pageSize);
            setRoadmaps(data.content);
            setTotalRecords(data.totalElements);
            setTotalpage(data.totalPages);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        }
    };

    const fetchMainCodeList = async () => {
        const requestData = {
            upCodeId: 155,
        };

        try {
            const data = await getRoadmapCodedId(requestData);
            setMainCodeList(data);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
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
            console.error('Error fetching roadmap:', error);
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
                console.error('Error converting image to Base64:', error);
            }
        };

        useEffect(() => {
            if (fileApi) {
                fetchBase64Image(fileApi); // imageUrl to Base64
            }
        }, [fileApi]);

        return base64Image;
    };

    useEffect(() => {
        fetchRoadmaps(page);
        fetchMainCodeList();
    }, [page, pageSize]);

    // const handleEditClick = async (masterId: number, roadmapData?: Roadmap) => {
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
            setFile({ name: data.imageName } as File); // Fake File object để hiển thị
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
        try {
            const updateDTO = {
                ...formData,
                masterId: formData.masterId || 0,
                fileDeleteFlag: formData.fileDeleteFlag || 'N',
            };
            if (file) {
                const response = await postUpdateRoadmaps(file, updateDTO);
            } else {
                console.error('File is not defined');
            }
            setIsEdit(false);
            fetchRoadmaps(page);
            setShowDialog(false);
            setIsUpdateModalOpen(false);
        } catch (error) {
            console.error('Error updating banner:', error);
            setShowDialog(false);
        }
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
        const { masterId, fileDeleteFlag, ...createDTO } = formData; // Omit update-specific fields
        try {
            if (file) {
                const response = await postCreateRoadmaps(file, createDTO);
            } else {
                console.error('File is not defined');
            }
            setShowDialog(false);
            setIsCreateModalOpen(false);
            await fetchRoadmaps(page);
        } catch (error) {
            console.error('Error creating banner:', error);
            setShowDialog(false);
        }
    };

    const handleDeleteRoadmaps = async () => {
        if (!masterIdDel) return;
        try {
            const response = await postDeleteRoadmaps({ masterId: masterIdDel });
            setShowDialog(false);
            setIsDeleteModalOpen(false);
            await fetchRoadmaps(page);
            return response;
        } catch (error) {
            console.error('Error deleting roadmap:', error);
        }
    };

    const handleRowClick = (row: Roadmaps) => {
        window.location.href = `/apps/roadmap-strategymap/${row.masterId}-${row.version}`;
    };

    const closeModal = () => {
        setShowDialog(false);
        resetFormData();
    };

    const resetFormData = () => {
        setFile(null);
        setIsEdit(false);
        setFormData(defaultData);
    };

    useEffect(() => {
        fetchRoadmaps(page);
    }, [page]);

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };

        if (page === 1) {
            fetchRoadmaps(page);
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
        fetchRoadmaps(page);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchRoadmaps(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    useEffect(() => {
        if (formData.mainCodeId) {
            setValue('mainCodeId', formData.mainCodeId);
        }
    }, [formData.mainCodeId, setValue]);

    const columns = [
        {
            accessor: 'fileApi',
            title: '이미지',
            width: 120,
            textAlign: 'center',
            render: ({ fileApi, title }: Roadmaps) => {
                const base64Image = useBase64Image(fileApi); // custom hook?

                return (
                    <div className="relative mx-auto h-32 w-24">
                        {base64Image ? (
                            <Image src={base64Image} alt={title} fill className="object-cover transition-transform duration-300 hover:scale-105" sizes="90px" priority />
                        ) : (
                            <p>Loading...</p> // 로딩 중 표시
                        )}
                    </div>
                );
            },
        },
        {
            accessor: 'version',
            title: '버전',
            width: 120,
            textAlign: 'center',
            render: ({ version }) => `${version}`,
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            width: 400,
            textAlign: 'left',
            render: (row) => (
                <div className="cursor-pointer whitespace-normal break-words font-bold text-primary hover:text-blue-700" onClick={() => handleRowClick(row)}>
                    {row.title}
                </div>
            ),
        },
        {
            accessor: 'publishedDate',
            title: '발행일',
            width: 120,
            textAlign: 'center',
            render: ({ publishedDate }) => new Date(publishedDate).toISOString().split('T')[0], // 'YYYY-MM-DD' 형식으로 변환
        },
        {
            accessor: 'activeFlag',
            title: '발행여부',
            width: 120,
            textAlign: 'center',
            render: (row: Roadmaps) => <div className="text-center">{row.activeFlag === 'Y' ? '발행' : '미발행'}</div>,
        },
        {
            accessor: 'edit',
            title: '수정',
            width: 120,
            textAlign: 'center',
            render: (record: Roadmaps) => (
                // <button
                //     type="button"
                //     className="btn btn-success mx-auto"
                //     onClick={async () => {
                //         const roadmapData = await HandleRoadmap(record.masterId);
                //         handleEditClick(record.masterId, roadmapData);
                //         setMasterIdDel(record.masterId);
                //     }}
                // >
                //     수정
                // </button>
                <EditButton text="수정" onClick={() => {
                    handleEditClick(record.masterId);
                    setMasterIdDel(record.masterId);
                }} />
            ),
        },
    ] as DataTableColumn<Roadmaps>[];

    return (
        <>
            <div className="panel mt-6">
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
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
                <RegisterButton onClick={handleRegisterClick} />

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
                                        <div className="flex justify-end">
                                            <button type="button" onClick={closeModal} className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4">
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="mb-6 text-heading-md font-bold">{isEdit ? '로드맵/전략맵 상위 수정' : '활용맵 상위 등록'}</div>
                                        <div className="">
                                            <form onSubmit={onSubmit}>
                                                <FormField.Input 
                                                    label="버전" 
                                                    id="version" 
                                                    value={formData.version} 
                                                    required 
                                                    readOnly 
                                                    minWidth="min-w-[7.00rem]"
                                                />

                                                <div className="mb-4 flex flex-col items-center gap-4 sm:flex-row">
                                                    <label htmlFor="date" className="shrink-0 sm:min-w-[7.00rem]">
                                                        발행일
                                                    </label>
                                                    <DatePicker
                                                        value={formData.publishedDate ? new Date(formData.publishedDate) : new Date()}
                                                        onChange={(date) => {
                                                            setFormData((prev) => ({
                                                                ...prev,
                                                                publishedDate: date.toISOString(),
                                                            }));
                                                        }}
                                                    />
                                                </div>

                                                <div className="mb-4 flex flex-col items-start gap-4 sm:flex-row sm:items-start">
                                                    <label htmlFor="image" className="shrink-0 pt-2 text-center sm:w-24 sm:text-left sm:min-w-[7.00rem]">
                                                        대표이미지
                                                        <span className="ml-1 text-red-500">*</span>
                                                    </label>
                                                    <div className="flex grow flex-col gap-2">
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
                                                                    value={file ? file.name : formData?.imageName || '선택된 파일이 없습니다.'}
                                                                    readOnly
                                                                    className={`form-input rounded-none ${errors.file ? 'border-red-500' : ''}`}
                                                                />
                                                            </div>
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
                                                    placeholder="배너그룹 선택"
                                                    required
                                                    minWidth="min-w-[7.00rem]"
                                                />

                                                <FormField.Radio
                                                    label="발행여부"
                                                    name="activeFlag"
                                                    options={[
                                                        { label: '발행', value: 'Y' },
                                                        { label: '미발행', value: 'N' },
                                                    ]}
                                                    value={formData.activeFlag as 'Y' | 'N'}
                                                    onChange={(value) => {
                                                        handleRadioChange(value);
                                                        setValue('activeFlag', value);
                                                    }}
                                                    error={errors.activeFlag?.message}
                                                    required
                                                    minWidth="min-w-[7.00rem]"
                                                />

                                                <div className="mt-4 flex justify-end gap-2">
                                                    {isEdit ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" />}
                                                    <ListFormButton type="button" onClick={() => setShowDialog(false)} />
                                                    {isEdit && formData.version && formData.version > new Date().getFullYear() && <DeleteFormButton onClick={() => setIsDeleteModalOpen(true)} />}
                                                </div>
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreate} type="create" />
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleEditRoadmaps} type="update" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteRoadmaps} type="delete" />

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
    );
};

export default RoadmapStrategyMapList;
