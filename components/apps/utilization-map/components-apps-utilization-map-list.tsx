'use client';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { CodeIdResponse, Utilizationmaps, UtilizationmapsDetails } from '@/types/icts/types';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { UtilizationmapResponse } from '@/types/icts/types';
import { useRouter } from 'next/navigation';
import { Korean } from "flatpickr/dist/l10n/ko.js";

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
}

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
    const { 
        postUtilizationmaps, 
        postUtilizationmap, 
        postUpdateUtilizationmaps, 
        postDeleteUtilizationmaps, 
        postCreateUtilizationmaps,
        getUtilizationmapCodedId,
    } = useApiPortals();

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
        activeFlag: ''
    };

    const [formData, setFormData] = useState<UtilizationmapsRequestDTO & UtilizationmapResponse>({
        ...defaultIndiData,
        ...defaultData,
    });
    
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [checkmodal, setModalCheck] = useState(false);
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);
    const [mainCodeList, setMainCodeList] = useState<CodeIdResponse>([]);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);


    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            activeFlag: value,
        }));
    };

    const fetchUtilizationmaps = async (page: number, searchType = searchtype, keyword = search) => {
        setDeleteMode(false);
        setCreateMode(false);

        if (keyword=== null) {
            setSearchType(null);
        }

        const requestData = {
            masterCategory: 24,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const response = await postUtilizationmaps(requestData, page - 1, pageSize);
            const sortedResponse = response.content
                .map((data, index) => ({
                    ...data,
                    order: response.totalElements - ((page - 1) * pageSize) - index // 역순으로 매기기
                }));

            setUtilizationmaps(sortedResponse);
            setTotalRecords(response.totalElements)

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
            setFormData(prev => ({
                ...prev,
                ...data
            }));
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        }
    };
    
    const handleEditClick = async (masterId: number) => {
        try {
            await fetchUtilizationmap(masterId);
            setFormData(prev => ({
                ...prev,
                masterId: masterId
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
        } catch (error) {
            console.error('Error creating banner:', error);
            setShowDialog(false);
        }
    };

    const handleDeleteUtilizationmaps = async (id: number) => {
        try {
            const response = await postDeleteUtilizationmaps({ masterId: id });
            await fetchUtilizationmaps(page);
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

    const openAddDialog = () => {
        // setSelectedRow(null);
        setSelectedDate(undefined);
        setIsEdit(false);
        setShowDialog(true);
    };

    const handleTitleClick = async (row: Utilizationmaps) => {
        setFormData(prev => ({
            ...prev,
            masterId: row.masterId
        }));

        router.push(`/apps/utilization-map/${row.masterId}-${row.version}`); // 새로운 페이지로 이동

    };

    const handleResetForm = () => {
        setIsEdit(false);
        setCreateMode(false);
        setDeleteMode(false);
        setFormData({...defaultData, ...defaultIndiData});
    }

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

    return (
        <>
            <div className="panel mt-6">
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
                                    <label className="w-32 text-sm font-medium">검색 조건</label>
                                    <select
                                        className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                        value={filters.searchType}
                                        onChange={(e) => setFilters({ ...filters, searchType: e.target.value })}
                                    >
                                        {cols.map((col, i) => (
                                            <option key={i} value={col.accessor}>
                                                {col.title}
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        type="text"
                                        className="form-input flex-1 ml-2 h-10"
                                        value={filters.keyword}
                                        onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="검색어 입력"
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

                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={openAddDialog}>
                        등록
                    </button>
                </div>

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
                                    <div className="cursor-pointer font-bold text-primary hover:text-blue-700 break-words whitespace-normal" onClick={() => handleTitleClick(row)}>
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
                                render: ({ publishedDate }) =>
                                    new Date(publishedDate).toISOString().split('T')[0], // 'YYYY-MM-DD' 형식으로 변환
                            },
                            {
                                accessor: 'activeFlag',
                                title: '발행여부',
                                width: 120,
                                textAlign: 'center',
                                render: (row: Utilizationmaps) => 
                                    <div className="text-center">
                                        {row.activeFlag === 'Y' ? '발행' : '미발행'}
                                    </div>,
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
                                        onClick={() =>
                                            handleEditClick(record.masterId)
                                        }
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
                            }
                        })}            
                    />
                </div>
                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog as="div" open={showDialog} onClose={() => {setShowDialog(false); handleResetForm();}} className="relative z-50">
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
                                            <form>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0" htmlFor="version">
                                                        Ver.
                                                    </label>
                                                    <input id="version" type="text" className="form-input" value={formData.version} disabled />
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="date" className="w-24 shrink-0">
                                                        발행일
                                                    </label>
                                                    <Flatpickr
                                                        value={formData.publishedDate}
                                                        options={{ 
                                                            dateFormat: 'Y-m-d', 
                                                            position: isRtl ? 'auto right' : 'auto left',
                                                            defaultDate: new Date(),
                                                            locale: Korean,
                                                            disableMobile: true,
                                                            onReady: function(selectedDates, dateStr, instance) {
                                                                instance.monthElements.forEach(month => {
                                                                    month.style.order = '2';
                                                                });
                                                                instance.yearElements.forEach(year => {
                                                                    year.style.order = '1';
                                                                });
                                                            },
                                                        }}
                                                        className="form-input"
                                                        onChange={(dates) => {
                                                            if (dates[0]) {
                                                                setFormData(prev => ({
                                                                    ...prev,
                                                                    publishedDate: dates[0].toISOString()
                                                                }));
                                                            }
                                                        }}
                                                        placeholder={new Date().toISOString().split('T')[0]}
                                                    />
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0" htmlFor="title">
                                                        제목
                                                    </label>
                                                    <input id="title" type="text" placeholder="제목을 입력해주세요." className="form-input" value={formData.title} onChange={(e) => handleInputChange(e)} />
                                                </div>
                                                
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="activate" className="w-24 shrink-0">
                                                        정책
                                                    </label>
                                                    <select 
                                                        className="form-select"
                                                        value={formData.mainCodeId}
                                                        onChange={(e) => setFormData(prev => ({
                                                            ...prev,
                                                            mainCodeId: Number(e.target.value)
                                                        }))}
                                                    >
                                                        <option value="" hidden={true}>정책 선택</option>
                                                        {mainCodeList.map((code) => (
                                                            <option key={code.codeId} value={code.codeId}>
                                                                {code.codeKrName}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="activate" className="w-24 shrink-0">
                                                        발행여부
                                                    </label>
                                                    <div className="flex gap-4">
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input
                                                                type="radio"
                                                                className="form-radio"
                                                                name="status"
                                                                defaultValue={isEdit ? formData.activeFlag : 'N'}
                                                                value="발행"
                                                                checked={formData.activeFlag === 'Y'}
                                                                onChange={() => handleRadioChange('Y')}
                                                            />
                                                            <span className="ltr:pl-2 rtl:pr-2">발행</span>
                                                        </label>
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input
                                                                type="radio"
                                                                className="form-radio"
                                                                name="status"
                                                                value="미발행"
                                                                checked={formData.activeFlag === 'N'}
                                                                onChange={() => handleRadioChange('N')}
                                                            />
                                                            <span className="ltr:pl-2 rtl:pr-2">미발행</span>
                                                        </label>
                                                    </div>
                                                </div>

                                                <div className={`mt-8 flex items-center   ${isEdit ? 'justify-center' : 'justify-end'}`}>
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => { setModalCheck(true); }}>
                                                        {isEdit ? '수정' : '등록'}
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark ltr:ml-3 rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                        {isEdit ? '목록' : '취소'}
                                                    </button>
                                                    {isEdit && (
                                                        <button type="button" className="btn btn-outline-danger ltr:ml-3 rtl:mr-3" onClick={() => {setDeleteMode(true); setModalCheck(true)}}>
                                                            삭제
                                                        </button>
                                                    )}
                                                </div>
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={checkmodal} as={Fragment}>
                    <Dialog as="div" open={checkmodal} onClose={() => { setModalCheck(false); }}>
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
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5 text-center mt-2">
                                            {deletemode ? '삭제 요청 확인' : isEdit ? '수정 요청 확인' : '등록 요청 확인'}
                                        </div>
                                        <div className="p-5">
                                            <p className="text-center">{deletemode ? '삭제를 진행하시겠습니까?' : isEdit ? '수정을 진행하시겠습니까?' : '등록을 진행하시겠습니까?'}</p>
                                            <div className="mt-8 flex items-center justify-center">
                                                <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => {
                                                    if (deletemode) {
                                                        handleDeleteUtilizationmaps(formData.masterId || 0);
                                                        setModalCheck(false);
                                                    } else if (!isEdit) {
                                                        handleCreate();
                                                        setModalCheck(false);
                                                    } else {
                                                        handleEditUtilizationmaps();
                                                        setModalCheck(false);
                                                    }
                                                }}>
                                                    확인
                                                </button>
                                                <button type="button" className="btn btn-outline-danger ltr:ml-2 rtl:mr-2" onClick={() => setModalCheck(false)}>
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
