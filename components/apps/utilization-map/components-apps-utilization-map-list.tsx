'use client';
import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { CreateCmsUtilizationmapSchema, CreateCmsUtilizationmapType, UpdateCmsUtilizationmapSchema, UpdateCmsUtilizationmapType } from '@/types/apps/utilization-map/schema';
import { CodeIdResponse, UtilizationmapResponse, Utilizationmaps } from '@/types/icts/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { useRouter } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';

import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';
import { EditButton, DeleteButton, UnderlineButton, SecondaryButton } from '@/components/common/datatable/button';
import LoadingDialog from '@/components/common/form/Loading';

interface UtilizationmapsRequestDTO {
    title: string;
    version?: number;
    masterCategory: number;
    masterId: number;
    publishedDate: string;
    mainCodeId: number;
    activeFlag: string; // "Y" or "N"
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

const UtilizationMap = () => {
    const router = useRouter();
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [search, setSearch] = useState('');
    const [showDialog, setShowDialog] = useState(false);

    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    //new state
    const { postUtilizationmaps, postUtilizationmap, postUpdateUtilizationmaps, postDeleteUtilizationmaps, postCreateUtilizationmaps, getUtilizationmapCodedId } = useApiPortals();

    const [utilizationmaps, setUtilizationmaps] = useState<Utilizationmaps[]>([]);
    const [isEdit, setIsEdit] = useState(false);

    const defaultData = {
        masterId: 0,
        masterCategory: 24,
        publishedDate: new Date().toISOString(),
        mainCodeId: 0,
        activeFlag: 'N',
        title: '',
        version: new Date().getFullYear() + 1,
    };

    const defaultIndiData = {
        masterId: 0,
        version: new Date().getFullYear() + 1,
        publishedDate: new Date().toISOString(),
        title: '',
        mainCodeId: 0,
        mainCodeNameKr: '',
        activeFlag: '',
    };

    const [formData, setFormData] = useState<UtilizationmapsRequestDTO & UtilizationmapResponse>({
        ...defaultIndiData,
        ...defaultData,
    });

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [mainCodeList, setMainCodeList] = useState<CodeIdResponse>([]);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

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
    } = useForm<CreateCmsUtilizationmapType | UpdateCmsUtilizationmapType>({
        resolver: zodResolver(isEdit ? (UpdateCmsUtilizationmapSchema as any) : (CreateCmsUtilizationmapSchema as any)),
        defaultValues: defaultData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit((data) => {
        console.log(data);

        if (isDeleteModalOpen) {
            setIsDeleteModalOpen(true);
        } else if (isEdit) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    });

    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            activeFlag: value,
        }));
    };

    const fetchUtilizationmaps = async (page: number, searchType = searchtype, keyword = search) => {
        if (keyword === null) {
            setSearchType(null);
        }

        const requestData = {
            masterCategory: 24,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const response = await postUtilizationmaps(requestData, page - 1, pageSize);
            setUtilizationmaps(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error fetching roadmaps:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchUtilizationmaps(page);
    }, []);

    const fetchMainCodeList = async () => {
        const requestData = {
            upCodeId: 238,
        };

        try {
            const data = await getUtilizationmapCodedId(requestData);
            setMainCodeList(data);
        } catch (error) {
            console.log('Error fetching roadmaps:', error);
        }
    };

    useEffect(() => {
        fetchUtilizationmaps(page);
        fetchMainCodeList();
    }, [page]);

    const fetchUtilizationmap = async (masterId: number) => {
        try {
            const data = await postUtilizationmap({
                masterId: masterId,
            });
            setFormData((prev) => ({
                ...prev,
                ...data,
            }));
        } catch (error) {
            console.log('Error fetching roadmaps:', error);
        }
    };

    const handleEditClick = async (masterId: number) => {
        setValue('masterId', masterId);
        try {
            await fetchUtilizationmap(masterId);
            setFormData((prev) => ({
                ...prev,
                masterId: masterId,
            }));

            setSelectedDate(new Date(formData.publishedDate));
            setIsEdit(true);
            setShowDialog(true);
        } catch (error) {
            console.log('Error handling edit click:', error);
        }
    };

    const handleEditUtilizationmaps = async () => {

        setIsUpdateModalOpen(false);
        setIsLoading(true);

        const request = {
            masterId: formData.masterId,
            mainCodeId: formData.mainCodeId,
            title: formData.title,
            publishedDate: formData.publishedDate,
            activeFlag: formData.activeFlag,
        };

        try {
            await postUpdateUtilizationmaps(request);
            await fetchUtilizationmaps(page);
        } catch (error) {
            console.log('Error creating banner:', error);
        }
        
        handleCloseModal();
        setIsLoading(false);
    };

    const handleCreate = async () => {

        setIsCreateModalOpen(false);
        setIsLoading(true);

        const request = {
            masterCategory: 24,
            mainCodeId: formData.mainCodeId,
            title: formData.title,
            publishedDate: formData.publishedDate,
            activeFlag: formData.activeFlag,
            version: formData.version,
        };

        try {
            await postCreateUtilizationmaps(request);
            await fetchUtilizationmaps(page);
        } catch (error) {
            console.log('Error creating banner:', error);
        }

        handleCloseModal();
        setIsLoading(false);
    };

    const handleDeleteUtilizationmaps = async () => {
        
        setIsDeleteModalOpen(false);
        if (!masterIdDel) return;
        setIsLoading(true);

        const request = {
            masterId: masterIdDel,
        };

        try {
            await postDeleteUtilizationmaps(request);
            await fetchUtilizationmaps(page);
        } catch (error) {
            console.log('Error deleting roadmap:', error);
        }

        handleCloseModal();
        setIsLoading(false);
    };

    useEffect(() => {
        if (isEdit && !selectedDate) {
            setSelectedDate(new Date());
        }
    }, [isEdit]);

    useEffect(() => {
        setPage(1);
    }, [pageSize, search]);

    // Add handleInputChange function
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleRegisterClick = () => {
        setSelectedDate(undefined);
        setIsEdit(false);
        setShowDialog(true);

        reset(defaultData);

        setFormData({
            ...defaultData,
            mainCodeNameKr: '',
        });
    };

    const handleTitleClick = async (row: Utilizationmaps) => {
        setFormData((prev) => ({
            ...prev,
            masterId: row.masterId,
        }));

        router.push(`/apps/utilization-map/${row.masterId}-${row.version}`); // 새로운 페이지로 이동
    };

    const handleCloseModal = () => {
        setShowDialog(false);
        setTimeout(() => {
            handleResetForm();
        }, 200);
    };

    const handleResetForm = () => {
        setIsEdit(false);
        setFormData({ ...defaultData, ...defaultIndiData });
    };

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };

        if (page === 1) {
            fetchUtilizationmaps(page);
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
        fetchUtilizationmaps(page);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchUtilizationmaps(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    useEffect(() => {
        if (isEdit) {
            reset(formData);
        }
    }, [formData]);

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'version',
            title: '버전',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            width: 350,
            render: (row) => (
                <UnderlineButton 
                    className="whitespace-normal break-keep text-left"
                    onClick={() => handleTitleClick(row)}
                    text={row.title}
                />
            ),
            textAlign: 'left',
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
            // render: (row: Utilizationmaps) => <div className="text-center">{row.activeFlag === 'Y' ? '발행' : '미발행'}</div>,
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (record: Utilizationmaps) => (
                <div className="flex justify-center gap-2">
                    {/* <DeleteButton text="삭제" onClick={() => {
                        setMasterIdDel(record.masterId);
                        setIsDeleteModalOpen(true);
                    }} /> */}
                     <SecondaryButton text="하위 수정"                 
                        onClick={() => handleTitleClick(record)}
                    />
                    <EditButton text="수정" onClick={() => {
                            handleEditClick(record.masterId);
                        }}
                    />
                </div>
            ),
        },
    ] as DataTableColumn<Utilizationmaps>[];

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

                <DataTableWrapper data={utilizationmaps} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />
                
                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog
                        as="div"
                        open={showDialog}
                        onClose={handleCloseModal}
                        className="relative z-50"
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
                                        
                                        <ModalCloseButton handleCloseModal={handleCloseModal} />

                                        <ModalTitle title={isEdit ? '활용맵 상위 수정' : '활용맵 상위 등록'} />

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
                                                onChange={(value) => {
                                                    setFormData((prev) => ({
                                                        ...prev,
                                                        publishedDate: value,
                                                    }));
                                                    setValue('publishedDate', value);
                                            }} />
                                            
                                            <FormField.Input
                                                label="제목"
                                                id="title"
                                                value={formData.title}
                                                onChange={(e) => {
                                                    handleInputChange(e);
                                                    setValue('title', e.target.value);
                                                }}
                                                error={errors.title?.message}
                                                required
                                                maxLength={200}
                                                // placeholder="제목을 입력하세요"
                                            />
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
                                                    <ListFormButton type="button" onClick={handleCloseModal} text={isEdit ? '목록' : '취소'} />       
                                                    {isEdit && 
                                                    (<DeleteFormButton  text="삭제" onClick={() => {
                                                        setMasterIdDel(formData.masterId);
                                                        setIsDeleteModalOpen(true);
                                                    }} />)}                                             
                                                    {isEdit ? <UpdateFormButton type="submit"/> : <CreateFormButton type="submit"/>}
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
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleEditUtilizationmaps} type="update" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteUtilizationmaps} type="delete" />

                <LoadingDialog isLoading={isLoading} />
            </div>
        </>
    );
};

export default UtilizationMap;
