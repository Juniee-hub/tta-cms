'use client';

import { DataTableColumn } from 'mantine-datatable';
import { useEffect, useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { Admins } from '@/types/advisorySystem/types';
import { GetAdminsRequestDTO, CreateAdminTransferRequestDTO } from '@/types/advisorySystem/parameters';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { ListFormButton, CreateFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';
import { EditButton } from '@/components/common/datatable/button';
import { FormField } from '@/components/common/form/FormField';
import LoadingDialog from '@/components/common/form/Loading';

const defaultFilters = {
    adminId: '',
    department: '',
    phoneNumber: '',
};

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

    const [modal, setModal] = useState(false);

    const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const { postGetAdmins, postCreateAdminTransfer } = useApiAdvisorySystem();


    const cols = [
        { accessor: 'adminId', title: '아이디' },
        { accessor: 'department', title: '부서명' },
        { accessor: 'phoneNumber', title: '연락처' },
    ];

    const [targetSearchType, setTargetSearchType] = useState<any>(cols[0].accessor);
    const [targetSearch, setTargetSearch] = useState('');

    const columns = [
        // {
        //     accessor: 'select',
        //     title: '선택',
        //     width: 75,
        //     textAlign: 'center',
        //     render: (row) => (
        //         <div className="flex items-center justify-center">
        //             <label className="tta-checkbox -mt-5 ml-2">
        //                 <input
        //                     type="checkbox"
        //                     className="h-4 w-4 cursor-pointer"
        //                     checked={selectedAdmin === row}
        //                     onChange={() => {
        //                         if (selectedAdmin === row) {
        //                             setSelectedAdmin(null);
        //                         } else {
        //                             setSelectedAdmin(row);
        //                         }
        //                     }}
        //                 />
        //                 <span className="tta-checkbox--checkmark"></span>
        //             </label>
        //         </div>
        //     ),
        // },
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'name',
            title: '성명',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'adminId',
            title: '아이디',
            width: 300,
            textAlign: 'center',
        },
        {
            accessor: 'department',
            title: '부서명',
            width: 200,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.department}</div>,
        },
        {
            accessor: 'mobile',
            title: '연락처',
            width: 250,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{`${row.mobileHead}-${row.mobileMid}-${row.mobileTail}`}</div>,
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 100,
            textAlign: 'center',
            render: (row) => {
                return (
                    <div className="flex items-center justify-center">
                        <EditButton
                            text="수정"
                            onClick={() => {
                                setSelectedAdmin(row);
                                setModal(true);
                            }}
                        />
                    </div>
                );
            },
        },
    ] as DataTableColumn<Admins>[];

    const columns2 = [
        {
            accessor: 'select',
            title: '선택',
            width: 75,
            textAlign: 'center',
            render: (row) => (
                <div className="flex items-center justify-center">
                    <label className="tta-checkbox -mt-5 ml-2">
                        <input
                            type="checkbox"
                            className="h-4 w-4 cursor-pointer disabled:cursor-not-allowed"
                            checked={targetAdmin === row}
                            onChange={() => {
                                if (targetAdmin === row) {
                                    setTargetAdmin(null);
                                } else {
                                    setTargetAdmin(row);
                                }
                            }}
                            disabled={selectedAdmin?.adminId === row.adminId}
                        />
                        <span className="tta-checkbox--checkmark"></span>
                    </label>
                </div>
            ),
        },
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'name',
            title: '성명',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'adminId',
            title: '아이디',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'department',
            title: '부서명',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'mobile',
            title: '연락처',
            width: 200,
            textAlign: 'center',
            render: (row) => {
                return `${row.mobileHead}-${row.mobileMid}-${row.mobileTail}`;
            },
        },
    ] as DataTableColumn<Admins>[];

    const fetchAdminsData = async () => {
        let reqDTO: GetAdminsRequestDTO = {
            adminId: fixedFilters.adminId || null,
            department: fixedFilters.department || null,
            phoneNumber: fixedFilters.phoneNumber || null,
        };

        try {
            const response = await postGetAdmins(reqDTO, page - 1, pageSize);
            setAdmins(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const fetchAdminsDataTarget = async () => {
        let reqDTO: GetAdminsRequestDTO = {
            adminId: fixedFiltersTarget.adminId || null,
            department: fixedFiltersTarget.department || null,
            phoneNumber: fixedFiltersTarget.phoneNumber || null,
        };

        // if (keyword === null) {
        //     setTargetSearchType(null);
        // } else {
        //     reqDTO[searchType] = keyword;
        // }

        try {
            const response = await postGetAdmins(reqDTO, targetPage - 1, targetPageSize);
            setTargetAdmins(response.content);
            setTargetTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const updateCreateAdminTransfer = async () => {
        let reqDTO: CreateAdminTransferRequestDTO = {
            originAdminId: selectedAdmin?.adminId || '',
            targetAdminId: targetAdmin?.adminId || '',
        };

        try {
            const response = await postCreateAdminTransfer(reqDTO);
            console.log(response);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const handleCreateAdminTransfer = async () => {
        setIsApproveModalOpen(false);
        setIsLoading(true);

        await updateCreateAdminTransfer();
        setModal(false);
        setSelectedAdmin(null);
        setTargetAdmin(null);
        // fetchAdminsData();

        setIsLoading(false);
    };

    const handleCancelCreateAdminTransfer = () => {
        setModal(false);
        setTimeout(() => {
            setTargetSearch('');
            setTargetPage(1);
            setTargetAdmin(null);
            resetFiltersTarget();
        }, 200);
    };

    // 메인 검색 필터
    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const handleSearch = () => {
        fixedFilters = {
            adminId: filters.adminId,
            department: filters.department,
            phoneNumber: filters.phoneNumber,
        };

        if (page === 1) {
            fetchAdminsData();
        } else {
            setPage(1);
        }

        setSelectedAdmin(null);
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

        if (targetPage === 1) {
            fetchAdminsDataTarget();
        } else {
            setTargetPage(1);
        }

        setTargetSearch(targetSearch);
        setTargetAdmin(null);
    };

    const handleKeyPressTarget = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && modal) {
            handleSearchTarget();
        }
    };

    // 필터 초기화
    const resetFiltersTarget = () => {
        setFiltersTarget(defaultFilters);
        fixedFiltersTarget = defaultFilters;
        setResetfiltersTarget(true);
        setTargetPage(1);
    };

    // 필터나 페이지 변경 시 API 호출
    // useEffect(() => {
    //     fetchAdminsDataTarget();
    // }, []);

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

    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFiltersTarget = defaultFilters;
        fetchAdminsData();
        fetchAdminsDataTarget();
    }, []);

    return (
        <div className="panel mt-0">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <TextFilter label="아이디" value={filters.adminId} onChange={(value) => setFilters({ ...filters, adminId: value })} placeholder="아이디 검색어 입력" onKeyPress={handleKeyPress} />

                    <TextFilter
                        label="부서명"
                        value={filters.department}
                        onChange={(value) => setFilters({ ...filters, department: value })}
                        placeholder="부서명 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />

                    <TextFilter
                        label="연락처"
                        value={filters.phoneNumber}
                        onChange={(value) => setFilters({ ...filters, phoneNumber: value })}
                        placeholder="연락처 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                {/* <div className="flex items-center justify-end gap-2">
                    <CreateFormButton text="담당관리자 이관" onClick={() => setModal(true)} disabled={!selectedAdmin} />
                </div> */}

                <DataTableWrapper columns={columns} data={admins} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={setPage} />

                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={handleCancelCreateAdminTransfer}>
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
                            <div className="flex min-h-screen items-center justify-center md:px-4">
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={handleCancelCreateAdminTransfer} />
                                        <ModalTitle title="관리자 이관" />

                                        <FormField.Input
                                            label="현재 관리자"
                                            value={selectedAdmin?.name}
                                            disabled
                                            readOnly
                                            count={false}
                                        />

                                        <hr className="my-4 w-full border-t border-gray-300 mb-4 mt-4" />

                                        <ModalTitle title="이관할 관리자 선택" />
                                        <>
                                            <SearchFilter onSearch={handleSearchTarget} onReset={resetFiltersTarget} initialFilters={defaultFilters}>
                                                <TextFilter
                                                    label="아이디"
                                                    value={filtersTarget.adminId}
                                                    onChange={(value) => setFiltersTarget({ ...filtersTarget, adminId: value })}
                                                    placeholder="아이디 검색어 입력"
                                                    onKeyPress={handleKeyPressTarget}
                                                />

                                                <TextFilter
                                                    label="부서명"
                                                    value={filtersTarget.department}
                                                    onChange={(value) => setFiltersTarget({ ...filtersTarget, department: value })}
                                                    placeholder="부서명 검색어 입력"
                                                    onKeyPress={handleKeyPressTarget}
                                                />

                                                <TextFilter
                                                    label="연락처"
                                                    value={filtersTarget.phoneNumber}
                                                    onChange={(value) => setFiltersTarget({ ...filtersTarget, phoneNumber: value })}
                                                    placeholder="연락처 검색어 입력"
                                                    onKeyPress={handleKeyPressTarget}
                                                />
                                            </SearchFilter>

                                            <DataTableWrapper
                                                columns={columns2}
                                                data={targetAdmins}
                                                totalRecords={targetTotalRecords}
                                                pageSize={targetPageSize}
                                                page={targetPage}
                                                onPageChange={setTargetPage}
                                            />
                                        </>
                                        <div className="mt-4 flex items-center justify-end gap-2">
                                            <ListFormButton
                                                text="목록"
                                                onClick={() => {
                                                    handleCancelCreateAdminTransfer();
                                                }}
                                            />

                                            <CreateFormButton
                                                text="저장"
                                                onClick={() => {
                                                    setIsApproveModalOpen(true);
                                                }}
                                                disabled={!targetAdmin || selectedAdmin?.adminId === targetAdmin?.adminId}
                                            />
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                {/* 이관 확인 모달 */}
                <CheckModal
                    isOpen={isApproveModalOpen}
                    onClose={() => setIsApproveModalOpen(false)}
                    onConfirm={handleCreateAdminTransfer}
                    type="update"
                    title="관리자 이관 확인"
                    message="관리자 이관 작업을 진행하시겠습니까?"
                    buttonText2="확인"
                />

                <LoadingDialog isLoading={isLoading} />
            </>
        </div>
    );
};

export default ManagerListTable;
