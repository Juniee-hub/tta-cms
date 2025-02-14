'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { Admins } from '@/types/advisorySystem/types';
import { GetAdminsRequestDTO, CreateAdminTransferRequestDTO } from '@/types/advisorySystem/parameters';

const defaultFilters = {
    adminId: "",
    department: "",
    phoneNumber: "",
}

let fixedFilters = defaultFilters;
let fixedFiltersTarget = defaultFilters;

const ManagerListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [admins, setAdmins] = useState<Admins[]>([]);
    const [selectedAdmin, setSelectedAdmin] = useState<Admins | null>(null);
    const [totalRecords, setTotalRecords] = useState(0);
    
    const [targetPage, setTargetPage] = useState(1);
    const PAGE_SIZES_TARGET = [10, 20, 30, 50, 100];
    const [targetPageSize, setTargetPageSize] = useState(PAGE_SIZES_TARGET[0]);
    const [targetAdmins, setTargetAdmins] = useState<Admins[]>([]);
    const [targetAdmin, setTargetAdmin] = useState<Admins | null>(null);
    const [targetTotalRecords, setTargetTotalRecords] = useState(0);

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [targetSortStatus, setTargetSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [modal, setModal] = useState(false);


    
    const { postGetAdmins, postCreateAdminTransfer } = useApiAdvisorySystem();
    
    const cols = [
        { accessor: 'adminId', title: '아이디' },
        { accessor: 'department', title: '부서명' },
        { accessor: 'phoneNumber', title: '연락처' },
    ];

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [targetSearchType, setTargetSearchType] = useState<any>(cols[0].accessor);
    const [search, setSearch] = useState('');
    const [targetSearch, setTargetSearch] = useState('');


    const fetchAdminsData = async () => {
        let reqDTO: GetAdminsRequestDTO = {
            adminId: fixedFilters.adminId || null,
            department: fixedFilters.department || null,
            phoneNumber: fixedFilters.phoneNumber || null,
        };
        
        try {
            const response = await postGetAdmins(reqDTO, page-1, pageSize);
            setAdmins(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }   

    const fetchAdminsDataTarget = async (searchType = targetSearchType, keyword = targetSearch) => {
        let reqDTO: GetAdminsRequestDTO = {
            adminId: fixedFiltersTarget.adminId || null,
            department: fixedFiltersTarget.department || null,
            phoneNumber: fixedFiltersTarget.phoneNumber || null,
        };
        
        if (keyword === null) {
            setTargetSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postGetAdmins(reqDTO, targetPage-1, targetPageSize);
            setTargetAdmins(response.content);
            setTargetTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }   

    const updateCreateAdminTransfer = async () => {
        let reqDTO: CreateAdminTransferRequestDTO = {
            originAdminId: selectedAdmin?.adminId || "",
            targetAdminId: targetAdmin?.adminId || "",
        };
        
        try {
            const response = await postCreateAdminTransfer(reqDTO);
            console.log(response);
        } catch (error) {
            console.error('Error:', error);
        }
    }   

    const handleCreateAdminTransfer = async () => {
        await updateCreateAdminTransfer();
        setModal(false);
        setSelectedAdmin(null);
        setTargetAdmin(null);
        // fetchAdminsData();
    }
    
    const handleCancelCreateAdminTransfer = () => {
        setModal(false);
        setTargetSearch("");
        setTargetPage(1);
        setTargetAdmin(null);
    }

    // 메인 검색 필터
    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const handleSearch = () => {
        fixedFilters = {
            adminId: filters.adminId,
            department: filters.department,
            phoneNumber: filters.phoneNumber,
        };

        setPage(1);
        setSelectedAdmin(null);
        fetchAdminsData();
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
    
    // // 필터나 페이지 변경 시 API 호출
    // useEffect(() => {
    //     fetchAdminsData();
    // }, []);

    useEffect(() => {
        fetchAdminsData();
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [page, resetfilters]);


    // 이관할 관리자 검색 필터
    const [resetfiltersTarget, setResetfiltersTarget] = useState(false);
    const [showFiltersTarget, setShowFiltersTarget] = useState(true);
    const [filtersTarget, setFiltersTarget] = useState(defaultFilters);

    const handleSearchTarget = () => {
        fixedFiltersTarget = {
            adminId: filtersTarget.adminId,
            department: filtersTarget.department,
            phoneNumber: filtersTarget.phoneNumber,
        };

        setTargetPage(1);
        setTargetSearch(targetSearch);
        setTargetAdmin(null);
        fetchAdminsDataTarget();
    };

    const handleKeyPressTarget = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && modal) {
            handleSearchTarget();
        }
    };
    
    // 필터 초기화
    const resetFiltersTarget = () => {
        setFiltersTarget(defaultFilters);
        setResetfiltersTarget(true);
        setTargetPage(1);
    };
    
    // 필터나 페이지 변경 시 API 호출
    useEffect(() => {
        fetchAdminsDataTarget();
    }, []);

    useEffect(() => {
        fetchAdminsDataTarget();
        setResetfiltersTarget(false);
    }, [targetPage, resetfiltersTarget]);


    useEffect(() => {
        fetchAdminsData();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        fetchAdminsDataTarget();
    }, [targetPage]);

    useEffect(() => {
        setTargetPage(1);
    }, [targetPageSize]);

    return (
        <div className="panel mt-6">
            <>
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
                                    <label className="w-32 text-sm font-medium">아이디</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.adminId || ""}
                                        onChange={(e) => setFilters({ ...filters, adminId: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="아이디 검색어 입력"
                                    />
                                </div>

                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">부서명</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.department || ""}
                                        onChange={(e) => setFilters({ ...filters, department: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="부서명 검색어 입력"
                                    />
                                </div>

                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">연락처</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.phoneNumber || ""}
                                        onChange={(e) => setFilters({ ...filters, phoneNumber: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="연락처 검색어 입력"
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

                <div className="datatables">
                    <DataTable<Admins>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={admins}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '번호',
                                width: 50,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'name',
                                title: '성명',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'adminId',
                                title: '아이디',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'department',
                                title: '부서명',
                                width: 100,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'mobile',
                                title: '연락처',
                                width: 100,
                                textAlign: 'center',
                                render: (row) => {
                                    return `${row.mobileHead}-${row.mobileMid}-${row.mobileTail}`;
                                },
                            },
                            {
                                accessor: 'select',
                                title: '선택',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="flex items-center justify-center">
                                        <input 
                                            type="checkbox" 
                                            className="h-4 w-4 cursor-pointer" 
                                            checked={selectedAdmin === row}
                                            onChange={() => {
                                                if (selectedAdmin === row) {
                                                    setSelectedAdmin(null);
                                                } else {
                                                    setSelectedAdmin(row);
                                                }
                                            }} 
                                        />
                                    </div>
                                ),
                            },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={setPage}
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
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button 
                        type="button" 
                        className="btn btn-primary text-nowrap text-white" 
                        onClick={() => setModal(true)} 
                        disabled={!selectedAdmin}
                    >
                        담당관리자 이관
                    </button>
                </div>
                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={() => setModal(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                        <div className="flex items-center justify-center py-5 dark:bg-[#121c2c]">
                                            <h1 className="text-center text-3xl font-bold">관리자 이관</h1>
                                        </div>
                                        <div className="mb-8 flex items-center gap-2">
                                            <h1 className="text-base">현재 관리자 : </h1>
                                            {/* <div className="rounded border bg-gray-200 px-32 py-0.5 text-center text-base font-bold">{selectedAdmin?.name}</div> */}
                                            <div className="px-5 py-0.5 text-center text-base font-bold">{selectedAdmin?.name}</div>
                                        </div>
                                        <h1 className="mb-4 text-center text-xl font-bold">이관할 관리자 선택</h1>
                                        <>
                                            <div className="mb-4 flex flex-wrap gap-4">
                                                <button
                                                    type="button"
                                                    className={`btn ${showFiltersTarget ? 'btn-outline-primary' : 'btn-primary'} px-4 py-2 rounded-lg flex items-center gap-2`}
                                                    onClick={() => setShowFiltersTarget(!showFiltersTarget)}
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                                                    </svg>
                                                    {showFiltersTarget ? '검색 필터 숨기기' : '검색 필터 표시'}
                                                </button>

                                                {showFiltersTarget && (
                                                    <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                                                        <div className="flex flex-col gap-4">
                                                            <div className="flex items-center">
                                                                <label className="w-32 text-sm font-medium">아이디</label>
                                                                <input
                                                                    type="text"
                                                                    className="form-input flex-1"
                                                                    value={filtersTarget.adminId}
                                                                    onChange={(e) => setFiltersTarget({ ...filtersTarget, adminId: e.target.value })}
                                                                    onKeyPress={handleKeyPressTarget}
                                                                    placeholder="아이디 검색어 입력"
                                                                />
                                                            </div>

                                                            <div className="flex items-center">
                                                                <label className="w-32 text-sm font-medium">부서명</label>
                                                                <input
                                                                    type="text"
                                                                    className="form-input flex-1"
                                                                    value={filtersTarget.department}
                                                                    onChange={(e) => setFiltersTarget({ ...filtersTarget, department: e.target.value })}
                                                                    onKeyPress={handleKeyPressTarget}
                                                                    placeholder="부서명 검색어 입력"
                                                                />
                                                            </div>

                                                            <div className="flex items-center">
                                                                <label className="w-32 text-sm font-medium">연락처</label>
                                                                <input
                                                                    type="text"
                                                                    className="form-input flex-1"
                                                                    value={filtersTarget.phoneNumber}
                                                                    onChange={(e) => setFiltersTarget({ ...filtersTarget, phoneNumber: e.target.value })}
                                                                    onKeyPress={handleKeyPressTarget}
                                                                    placeholder="연락처 검색어 입력"
                                                                />
                                                            </div>

                                                            <div className="flex justify-end gap-2 mt-4">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-outline-danger"
                                                                    onClick={resetFiltersTarget}
                                                                >
                                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                                                    </svg>
                                                                    초기화
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-primary"
                                                                    onClick={handleSearchTarget}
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


                                            <div className="datatables">
                                                <DataTable<Admins>
                                                    className="table-hover whitespace-nowrap"
                                                    withTableBorder={true}
                                                    withColumnBorders
                                                    striped
                                                    highlightOnHover
                                                    records={targetAdmins}
                                                    noRecordsText="등록된 데이터가 없습니다."
                                                    columns={[
                                                        {
                                                            accessor: 'rowNum',
                                                            title: '번호',
                                                            width: 50,
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'name',
                                                            title: '성명',
                                                            width: 75,
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'adminId',
                                                            title: '아이디',
                                                            width: 75,
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'department',
                                                            title: '부서명',
                                                            width: 75,
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'mobile',
                                                            title: '연락처',
                                                            width: 125,
                                                            textAlign: 'center',
                                                            render: (row) => {
                                                                return `${row.mobileHead}-${row.mobileMid}-${row.mobileTail}`;
                                                            },
                                                        },
                                                        {
                                                            accessor: 'select',
                                                            title: '선택',
                                                            width: 50,
                                                            textAlign: 'center',
                                                            render: (row) => (
                                                                <div className="flex items-center justify-center">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        className="h-4 w-4 cursor-pointer" 
                                                                        checked={targetAdmin === row}
                                                                        onChange={() => {
                                                                            if (targetAdmin === row) {
                                                                                setTargetAdmin(null);
                                                                            } else {
                                                                                setTargetAdmin(row);
                                                                            }
                                                                        }} 
                                                                    />
                                                                </div>
                                                            ),
                                                        },
                                                    ]}
                                                    totalRecords={targetTotalRecords}
                                                    recordsPerPage={targetPageSize}
                                                    page={targetPage}
                                                    onPageChange={setTargetPage}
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
                                        </>
                                        <div className="my-4 flex items-center justify-center gap-2">
                                            <button type="button" className="btn btn-outline-dark gap-2" onClick={() => {
                                                handleCancelCreateAdminTransfer();
                                            }}>
                                                목록
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-primary ltr:ml-3 rtl:mr-3"
                                                onClick={() => {
                                                    handleCreateAdminTransfer();
                                                }}
                                            >
                                                저장
                                            </button>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </>
        </div>
    );
};

export default ManagerListTable;
