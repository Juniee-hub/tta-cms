'use client';

import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { CompManagerMemberId, DownloadExcelCompManagerRequestDTO, GetCompManagerRequestDTO, GetCompManagersRequestDTO, UpdateCompManagerStatusRequestDTO } from '@/types/advisorySystem/parameters';
import { CompManagers, GetChangeManagerResponse, GetCompManagerResponse } from '@/types/advisorySystem/types';
import { z } from 'zod';
import CheckModal from '@/components/common/modal/check-modal';
import { DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { UpdateCmsManagerStatusSchema } from '@/types/apps/ict-advisory-system/manage-member/corporate-manager/schema';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import IconX from '@/components/icon/icon-x';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';

const defaultFilters = {
    name: '',
    department: '',
};

let fixedFilters = defaultFilters;

const ComponentsCorporateManager = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [compManagers, setCompManagers] = useState<CompManagers[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [compManager, setCompManager] = useState<(GetCompManagerResponse & GetChangeManagerResponse) | null>(null);
    const [checkedManagers, setCheckedManagers] = useState<CompManagerMemberId[]>([]);

    const [selectedCompManager, setSelectedCompManager] = useState<any | null>(null);
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);

    const { postGetCompManagers, postGetCompManager, postUpdateCompManagerStatus, postGetChangeManager, postUpdateChangeManagerStatus, postCompManagerDownloadExcel } = useApiAdvisorySystem();

    const [search, setSearch] = useState('');
    const [rejectReason, setRejectReason] = useState('');
    const [numberStatus, setNumberStatus] = useState<296 | 297 | 358 | 359>(296);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

    const validateForm = (schema, data) => {
        try {
            schema.parse(data);
            setErrors({});
            return true;
        } catch (err) {
            if (err instanceof z.ZodError) {
                const formattedErrors = err.errors.reduce((acc, e) => {
                    acc[e.path[0]] = e.message;
                    return acc;
                }, {});
                setErrors(formattedErrors);
            }
            return false;
        }
    };

    const fetchCompManagersData = async () => {
        let reqDTO: GetCompManagersRequestDTO = {
            name: fixedFilters.name || null,
            department: fixedFilters.department || null,
        };

        try {
            const response = await postGetCompManagers(reqDTO, page - 1, pageSize);
            setCompManagers(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCompManagerData = async (memberId: string) => {
        let reqDTO: GetCompManagerRequestDTO = {
            memberId: memberId,
        };

        try {
            const response = await postGetCompManager(reqDTO);
            setCompManager(response as GetCompManagerResponse & GetChangeManagerResponse);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchChangeManagerData = async (memberId: string) => {
        let reqDTO: GetCompManagerRequestDTO = {
            memberId: memberId,
        };

        try {
            const response = await postGetChangeManager(reqDTO);
            setCompManager(response as GetCompManagerResponse & GetChangeManagerResponse);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCompManagerDownloadExcelData = async () => {
        let reqDTO: DownloadExcelCompManagerRequestDTO = {
            name: fixedFilters.name || null,
            department: fixedFilters.department || null,
            memberIds: checkedManagers,
        };

        try {
            const response = await postCompManagerDownloadExcel(reqDTO);
            const blob = new Blob([response], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '기업담당자.xlsx'; // 다운로드할 파일 이름
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateCompManagerStatus = async (memberId: string, status: number, notes?: string) => {
        const reqDTO: UpdateCompManagerStatusRequestDTO = {
            memberId: memberId,
            status: status,
            notes: notes || null,
        };

        try {
            await postUpdateCompManagerStatus(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateChangeManagerStatus = async (memberId: string, status: number, notes?: string) => {
        const reqDTO: UpdateCompManagerStatusRequestDTO = {
            memberId: memberId,
            status: status,
            notes: notes || null,
        };

        try {
            await postUpdateChangeManagerStatus(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleRowClick = async (row) => {
        setModal2(true);
        await setSelectedCompManager(row);
        await fetchCompManagerData(row.memberId);
        // setActivePage1(true);
    };

    const handleRowClickChangeManager = async (row) => {
        await setSelectedCompManager(row);
        await fetchChangeManagerData(row.memberId);
        setModal2(true);
    };

    const handleInitCompManager = () => {
        setModal2(false);
    };

    const handleConfirmReject = () => {
        if (!selectedCompManager) return;
        const params = {
            memberId: selectedCompManager.memberId,
            status: numberStatus,
            notes: rejectReason,
        };
        const isValid = validateForm(UpdateCmsManagerStatusSchema, params);
        if (!isValid) return;
        setIsDeleteModalOpen(true);
    };

    const handleConfirmAction = (status: 296 | 297 | 358 | 359, message: string) => {
        setNumberStatus(status);
        setRejectReason(message);
    };

    const handleUpdateCompManagerStatus = async () => {
        await updateCompManagerStatus(selectedCompManager?.memberId, numberStatus, rejectReason);
        await fetchCompManagerData(selectedCompManager?.memberId);
        fetchCompManagersData();
        setSelectedCompManager(null);
        setIsUpdateModalOpen(false);
        setIsDeleteModalOpen(false);
        setModal1(false);
    };

    const handleUpdateChangeManagerStatus = async () => {
        await updateChangeManagerStatus(selectedCompManager?.memberId, numberStatus, rejectReason);
        await fetchChangeManagerData(selectedCompManager?.memberId);
        fetchCompManagersData();
        setSelectedCompManager(null);
        setIsUpdateModalOpen(false);
        setIsDeleteModalOpen(false);
        setModal1(false);
    };

    const handleDownload = async () => {
        await fetchCompManagerDownloadExcelData();
    };

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const handleSearch = () => {
        fixedFilters = {
            name: filters.name,
            department: filters.department,
        };

        if (page === 1) {
            fetchCompManagersData();
        } else {
            setPage(1);
        }

        setSearch(search);
        setCheckedManagers([]);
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
        fetchCompManagersData();
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [page, resetfilters]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <TextFilter label="담당자명" value={filters.name} onChange={(value) => setFilters({ ...filters, name: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                    <TextFilter
                        label="소속부서"
                        value={filters.department}
                        onChange={(value) => setFilters({ ...filters, department: value })}
                        placeholder="제목 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={handleDownload}>
                        다운로드
                    </button>
                </div>

                <div className="datatables">
                    <DataTable<CompManagers>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={compManagers}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '번호',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'name',
                                title: '담당자 성명',
                                width: 150,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className={`${row.statusNm === '담당자변경신청' ? '' : 'cursor-pointer text-blue-600 hover:text-blue-800'}`} onClick={() => handleRowClick(row)}>
                                        {row.name as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'department',
                                title: '소속부서',
                                width: 150,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'statusNm',
                                title: '활동상태',
                                width: 100,
                                textAlign: 'center',
                                render: (row) => (
                                    <div
                                        className={`${row.statusNm === '담당자변경신청' ? 'cursor-pointer text-blue-600 hover:text-blue-800' : ''}`}
                                        onClick={() => row.statusNm === '담당자변경신청' && handleRowClickChangeManager(row)}
                                    >
                                        {row.statusNm}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'updatedDate',
                                title: '수정일',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => <div>{row.updatedDate.split('T')[0]}</div>,
                            },
                            {
                                accessor: 'activate',
                                title: '선택',
                                width: 50,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="flex items-center justify-center">
                                        <input
                                            type="checkbox"
                                            className="h-4 w-4 cursor-pointer"
                                            checked={checkedManagers.some((manager) => manager.memberId === row.memberId)}
                                            onChange={() => {
                                                if (checkedManagers.some((manager) => manager.memberId === row.memberId)) {
                                                    setCheckedManagers(checkedManagers.filter((manager) => manager.memberId !== row.memberId));
                                                } else {
                                                    setCheckedManagers([...checkedManagers, { memberId: row.memberId }]);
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
                            },
                        })}
                    />
                </div>
            </>
            <>
                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={() => setModal1(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setModal1(false);
                                            }}
                                        />
                                        <ModalTitle title={compManager?.activeStatusNm === '담당자변경신청' ? '반려 사유' : '활동중지 사유'} />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setModal1(false);
                                                }}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        {compManager?.activeStatusNm === '담당자변경신청' ? (
                                            <div className="px-4 pt-4">
                                                {/* <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">반려 사유</h1> */}

                                                <textarea
                                                    className="form-input flex flex-col gap-3 rounded border px-3 py-6 text-sm sm:gap-4 sm:px-4 sm:py-12 sm:text-base md:py-32"
                                                    placeholder="반려 사유를 입력하세요."
                                                    value={rejectReason}
                                                    onChange={(e) => setRejectReason(e.target.value)}
                                                />
                                                {errors && <ErrorMessage message={errors.notes} />}
                                                <div className="mt-4 flex justify-center sm:mt-6">
                                                    <UpdateFormButton
                                                        type="button"
                                                        text="저장"
                                                        onClick={() => {
                                                            setNumberStatus(297);
                                                            handleConfirmReject();
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="px-4 pt-4">
                                                {/* <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">활동중지 사유</h1> */}

                                                <textarea
                                                    className="form-input flex flex-col gap-3 rounded border px-3 py-6 text-sm sm:gap-4 sm:px-4 sm:py-12 sm:text-base md:py-32"
                                                    placeholder="활동중지 사유를 입력하세요."
                                                    value={rejectReason}
                                                    onChange={(e) => setRejectReason(e.target.value)}
                                                />
                                                {errors && <ErrorMessage message={errors.notes} />}
                                                <div className="mt-4 flex justify-center sm:mt-6">
                                                    <UpdateFormButton
                                                        type="button"
                                                        text="저장"
                                                        onClick={() => {
                                                            setNumberStatus(359);
                                                            handleConfirmReject();
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <Transition appear show={modal2} as={Fragment}>
                    <Dialog as="div" open={modal2} onClose={() => setModal2(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <>
                                            <div className="mx-auto px-4 sm:px-6">
                                                <ModalCloseButton handleCloseModal={handleInitCompManager} />
                                                <ModalTitle title={compManager?.activeStatusNm === '담당자변경신청' ? '담당자변경신청' : '기업 담당자 상세'} />
                                                {/* <h2 className="mb-5 text-center text-lg font-bold">이력상세</h2> */}
                                                <div className="border-grey-200 mb-6 border-t">
                                                    <div className="border-grey-200 grid grid-cols-1 border-b sm:grid-cols-2">
                                                        <div className="flex items-stretch border-b border-r">
                                                            <div className="w-36 min-w-[144px] bg-gray-300 px-4 py-2 sm:px-6">기관명</div>
                                                            <div className="flex-1 px-4 py-2 sm:px-6">{compManager?.compName}</div>
                                                        </div>
                                                        <div className="flex items-stretch border-r ">
                                                            <div className="w-36 min-w-[144px] bg-gray-300 px-4 py-2 sm:px-6">사업자등록번호</div>
                                                            <div className="flex-1 px-4 py-2 sm:px-6">{compManager?.compNum}</div>
                                                        </div>
                                                    </div>
                                                    <div className="border-grey-200 grid grid-cols-1 border-b sm:grid-cols-2">
                                                        <div className="flex items-center border-b border-r">
                                                            <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">대표자</div>
                                                            <div className="text-nowrap px-4 py-2 sm:px-6">{compManager?.ceoName}</div>
                                                        </div>
                                                        <div className="flex items-center border-r">
                                                            <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">설립년도</div>
                                                            <div className="text-nowrap px-4 py-2 sm:px-6">{compManager?.estbYear}</div>
                                                        </div>
                                                    </div>
                                                    <div className="border-grey-200 grid grid-cols-1 border-b sm:grid-cols-2">
                                                        <div className="flex items-center border-b border-r">
                                                            <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">담당자 성명</div>
                                                            <div className="flex-1 text-nowrap px-4 py-2 sm:px-6">{compManager?.name}</div>
                                                        </div>
                                                        <div className="flex items-center border-r">
                                                            <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">담당자 부서</div>
                                                            <div className="flex-1 text-nowrap px-4 py-2 sm:px-6">{compManager?.department}</div>
                                                        </div>
                                                    </div>
                                                    <div className="border-grey-200 grid border-b">
                                                        <div className="flex items-stretch border-r">
                                                            <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">담당자 연락처</div>
                                                            <div className="flex-1 overflow-x-auto px-4 py-2 sm:px-6">
                                                                {compManager?.phoneHead}-{compManager?.phoneMid}-{compManager?.phoneTail}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="border-grey-200 grid border-b">
                                                        <div className="flex items-stretch border-r">
                                                            <div className="w-36 min-w-[144px] bg-gray-300 px-4 py-2 sm:px-6">담당자 이메일</div>
                                                            <div className="flex-1 break-all px-4 py-2 sm:px-6">
                                                                {compManager?.emailHead}@{compManager?.emailTail}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="border-grey-200 grid border-b">
                                                        <div className="flex items-center border-r">
                                                            <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">활동상태</div>
                                                            {compManager?.activeStatusNm === '담당자변경신청' ? (
                                                                <div className="flex-1 text-nowrap px-4 py-2 sm:px-6">{compManager?.activeStatusNm}</div>
                                                            ) : (
                                                                <div className="flex-1 text-nowrap px-4 py-2 sm:px-6">{compManager?.statusNm}</div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                {compManager?.activeStatusNm === '담당자변경신청' ? (
                                                    <div className="flex flex-col justify-end gap-2 sm:flex-row sm:gap-4">
                                                        <UpdateFormButton
                                                            type="button"
                                                            text="승인"
                                                            onClick={() => {
                                                                handleConfirmAction(296, '');
                                                                setIsUpdateModalOpen(true);
                                                            }}
                                                        />
                                                        <DeleteFormButton text="반려" type="button" onClick={() => setModal1(true)} />
                                                        <ListFormButton type="button" onClick={handleInitCompManager} />
                                                    </div>
                                                ) : compManager?.statusNm === '활동정지' ? (
                                                    <div className="flex flex-col justify-end gap-2 sm:flex-row sm:gap-4">
                                                        <UpdateFormButton
                                                            type="button"
                                                            text="활동재개"
                                                            onClick={() => {
                                                                handleConfirmAction(358, '');
                                                                setIsUpdateModalOpen(true);
                                                            }}
                                                        />
                                                        <ListFormButton type="button" onClick={handleInitCompManager} />
                                                    </div>
                                                ) : (
                                                    <div className="flex flex-col justify-end gap-2 sm:flex-row sm:gap-4">
                                                        <DeleteFormButton
                                                            type="button"
                                                            text="활동중지"
                                                            onClick={() => {
                                                                if (compManager?.statusNm === '활동중') {
                                                                    setModal1(true);
                                                                } else if (compManager?.statusNm === '활동중지신청') {
                                                                    handleConfirmAction(359, '');
                                                                    handleUpdateCompManagerStatus();
                                                                } else {
                                                                    setModal2(false);
                                                                }
                                                            }}
                                                        />
                                                        <ListFormButton type="button" onClick={handleInitCompManager} />
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                {compManager?.activeStatusNm === '담당자변경신청' ? (
                    <>
                        {/* 수정 확인 모달 */}
                        <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateChangeManagerStatus} type="update" />
                        {/* 삭제 확인 모달 */}
                        <CheckModal
                            isOpen={isDeleteModalOpen}
                            onClose={() => setIsDeleteModalOpen(false)}
                            onConfirm={handleUpdateChangeManagerStatus}
                            title="요청 확인"
                            message="거부하시겠습니까?"
                            type="update"
                        />
                    </>
                ) : (
                    <>
                        {/* 수정 확인 모달 */}
                        <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateCompManagerStatus} type="update" />
                        {/* 삭제 확인 모달 */}
                        <CheckModal
                            isOpen={isDeleteModalOpen}
                            onClose={() => setIsDeleteModalOpen(false)}
                            onConfirm={handleUpdateCompManagerStatus}
                            title="요청 확인"
                            message="거부하시겠습니까?"
                            type="update"
                        />
                    </>
                )}
            </>
        </div>
    );
};

export default ComponentsCorporateManager;
