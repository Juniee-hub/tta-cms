'use client';
import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import { ButtonFilter } from '@/components/common/search/button-filter';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { CreateCmsUtilizationmapSchema, CreateCmsUtilizationmapType, UpdateCmsUtilizationmapSchema, UpdateCmsUtilizationmapType } from '@/types/apps/utilization-map/schema';
import { CodeIdResponse, UtilizationmapResponse, Utilizationmaps } from '@/types/icts/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from 'flatpickr/dist/l10n/ko.js';
import { DataTable } from 'mantine-datatable';
import { useRouter } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';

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
            const sortedResponse = response.content.map((data, index) => ({
                ...data,
                order: response.totalElements - (page - 1) * pageSize - index, // 역순으로 매기기
            }));

            setUtilizationmaps(sortedResponse);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        }
    };

    const fetchMainCodeList = async () => {
        const requestData = {
            upCodeId: 238,
        };

        try {
            const data = await getUtilizationmapCodedId(requestData);
            setMainCodeList(data);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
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
            console.error('Error fetching roadmaps:', error);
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
            console.error('Error handling edit click:', error);
        }
    };

    const handleEditUtilizationmaps = async () => {
        try {
            const response = await postUpdateUtilizationmaps({
                masterId: formData.masterId,
                mainCodeId: formData.mainCodeId,
                title: formData.title,
                publishedDate: formData.publishedDate,
                activeFlag: formData.activeFlag,
            });
            console.log('Utilizationmaps created without user details:', response);
            setIsEdit(false);
            handleResetForm();
            setShowDialog(false);
            setIsUpdateModalOpen(false);
            fetchUtilizationmaps(page);
        } catch (error) {
            console.error('Error creating banner:', error);
            setShowDialog(false);
        }
    };

    const handleCreate = async () => {
        try {
            const response = await postCreateUtilizationmaps({
                masterCategory: 24,
                mainCodeId: formData.mainCodeId,
                title: formData.title,
                publishedDate: formData.publishedDate,
                activeFlag: formData.activeFlag,
            });
            console.log('Banner created without user details:', response);
            setShowDialog(false);
            handleResetForm();
            fetchUtilizationmaps(page);
            setIsDeleteModalOpen(false);
        } catch (error) {
            console.error('Error creating banner:', error);
            setShowDialog(false);
        }
    };

    const handleDeleteUtilizationmaps = async () => {
        if (!masterIdDel) return;
        try {
            const response = await postDeleteUtilizationmaps({ masterId: masterIdDel });
            await fetchUtilizationmaps(page);
            setIsDeleteModalOpen(false);
            setShowDialog(false);
            handleResetForm();
            return response;
        } catch (error) {
            console.error('Error deleting roadmap:', error);
        }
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

    const handleResetForm = () => {
        setIsEdit(false);
        setFormData({ ...defaultData, ...defaultIndiData });
    };

    useEffect(() => {
        fetchUtilizationmaps(page);
    }, [page]);

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };
        fetchUtilizationmaps(page);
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
        console.log('Validation Errors:', errors);
    }, [errors]);

    useEffect(() => {
        if (isEdit) {
            reset(formData);
        }
    }, [formData]);

    return (
        <>
            <div className="panel mt-6">
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <ButtonFilter
                        label="검색 조건"
                        value={filters.searchType}
                        options={[
                            { label: '제목', value: 'title' },
                            { label: '버전', value: 'version' },
                        ]}
                        onChange={(value) => {
                            setFilters({ ...filters, searchType: value });
                            fixedFilters.searchType = value;
                        }}
                        onChangeComplete={() => fetchUtilizationmaps(page)}
                    />

                    <TextFilter label="제목" value={filters.keyword} onChange={(value) => setFilters({ ...filters, keyword: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>
                <RegisterButton onClick={handleRegisterClick} />

                <div className="datatables">
                    <DataTable<Utilizationmaps>
                        className="table-hover whitespace-nowrap"
                        records={utilizationmaps}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '순번',
                                width: 120,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'version',
                                title: '버전',
                                width: 120,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: <div style={{ textAlign: 'center' }}>제목</div>,
                                width: 400,
                                render: (row) => (
                                    <div className="cursor-pointer whitespace-normal break-words font-bold text-primary hover:text-blue-700" onClick={() => handleTitleClick(row)}>
                                        {row.title}
                                    </div>
                                ),
                                textAlign: 'left',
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
                                render: (row: Utilizationmaps) => <div className="text-center">{row.activeFlag === 'Y' ? '발행' : '미발행'}</div>,
                            },
                            {
                                accessor: 'edit',
                                title: '수정',
                                width: 120,
                                textAlign: 'center',
                                render: (record: Utilizationmaps) => (
                                    <button
                                        type="button"
                                        className="btn btn-success mx-auto"
                                        onClick={() => {
                                            handleEditClick(record.masterId);
                                            setMasterIdDel(record.masterId);
                                        }}
                                    >
                                        수정
                                    </button>
                                ),
                            },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={(p) => setPage(p)}
                        minHeight={250}
                        paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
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
                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog
                        as="div"
                        open={showDialog}
                        onClose={() => {
                            setShowDialog(false);
                            handleResetForm();
                        }}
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
                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setShowDialog(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                            {isEdit ? '활용맵 상위 수정' : '활용맵 상위 등록'}
                                        </div>
                                        <div className="p-5">
                                            <form onSubmit={onSubmit}>
                                                <FormField.Input label="버전" id="version" value={formData.version} required readOnly />

                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="date" className="w-24 shrink-0">
                                                        발행일
                                                    </label>
                                                    <Flatpickr
                                                        value={isEdit ? formData.publishedDate : new Date()}
                                                        options={{
                                                            dateFormat: 'Y-m-d',
                                                            position: isRtl ? 'auto right' : 'auto left',
                                                            defaultDate: new Date(),
                                                            locale: Korean,
                                                            disableMobile: true,
                                                            enableTime: false,
                                                            onReady: function (selectedDates, dateStr, instance) {
                                                                instance.monthElements.forEach((month) => {
                                                                    month.style.order = '2';
                                                                });
                                                                instance.yearElements.forEach((year) => {
                                                                    year.style.order = '1';
                                                                });
                                                            },
                                                        }}
                                                        className="form-input"
                                                        onChange={(date) => {
                                                            if (date[0]) {
                                                                const selectedDate = new Date(date[0].getTime() + 9 * 60 * 60 * 1000); // Add 9 hours for KST
                                                                if (isEdit) {
                                                                    setFormData((prev) => ({
                                                                        ...prev,
                                                                        publishedDate: selectedDate.toISOString(),
                                                                    }));
                                                                } else {
                                                                    setFormData((prev) => ({
                                                                        ...prev,
                                                                        publishedDate: selectedDate.toISOString(),
                                                                    }));
                                                                }
                                                            }
                                                        }}
                                                    />
                                                </div>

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
                                                    maxLength={500}
                                                    placeholder="제목을 입력하세요"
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
                                                    placeholder="배너그룹 선택"
                                                    required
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
                                                />

                                                <div className="mt-4 flex justify-end gap-2">
                                                    {isEdit ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" />}
                                                    <ListFormButton type="button" onClick={() => setShowDialog(false)} />
                                                    <DeleteFormButton type="button" onClick={() => setIsDeleteModalOpen(true)} />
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
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleEditUtilizationmaps} type="update" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteUtilizationmaps} type="delete" />
            </div>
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
        </>
    );
};

export default UtilizationMap;
