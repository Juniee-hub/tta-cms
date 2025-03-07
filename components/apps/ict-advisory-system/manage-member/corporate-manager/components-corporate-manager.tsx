'use client';

import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { Fragment, ReactNode, useEffect, useState } from 'react';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { CompManagerMemberId, DownloadExcelCompManagerRequestDTO, GetCompManagerRequestDTO, GetCompManagersRequestDTO, UpdateCompManagerStatusRequestDTO } from '@/types/advisorySystem/parameters';
import { CompManagers, GetChangeManagerResponse, GetCompManagerResponse } from '@/types/advisorySystem/types';
import { z } from 'zod';
import CheckModal from '@/components/common/modal/check-modal';
import { DeleteFormButton, ListFormButton, SecondaryFormButton, UpdateFormButton } from '@/components/common/button/form';
import { UpdateCmsManagerStatusSchema } from '@/types/apps/ict-advisory-system/manage-member/corporate-manager/schema';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { FormField } from '@/components/common/form/FormField';
import { UnderlineButton } from '@/components/common/datatable/button';
import { DataTableColumn } from 'mantine-datatable';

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
    const [registerReasonModal, setRegisterReasonModal] = useState(false);
    const [managerInfoModal, setManagerInfoModal] = useState(false);

    const { postGetCompManagers, postGetCompManager, postUpdateCompManagerStatus, postGetChangeManager, postUpdateChangeManagerStatus, postCompManagerDownloadExcel } = useApiAdvisorySystem();

    const [search, setSearch] = useState('');
    const [rejectReason, setRejectReason] = useState('');
    const [numberStatus, setNumberStatus] = useState<296 | 297 | 358 | 359>(296);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const [isStatusField, setIsStatusField] = useState(false);

    const [isChangeManagerModalOpen, setIsChangeManagerModalOpen] = useState(false);
    const [isResumeManagerModalOpen, setIsResumeManagerModalOpen] = useState(false);
    const [isRejectChangeManagerModalOpen, setIsRejectChangeManagerModalOpen] = useState(false);
    const [isSuspendedManagerModalOpen, setIsSuspendedManagerModalOpen] = useState(false);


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
        await setSelectedCompManager(row);
        await fetchCompManagerData(row.memberId);
        setManagerInfoModal(true);
        // setActivePage1(true);
    };

    const handleRowClickSuspendedManager = async (row) => {
        setIsStatusField(true);
        await setSelectedCompManager(row);
        await fetchCompManagerData(row.memberId);
        setManagerInfoModal(true);
    };

    const handleRowClickChangeManager = async (row) => {
        await setSelectedCompManager(row);
        await fetchChangeManagerData(row.memberId);
        setManagerInfoModal(true);
    };

    const handleCloseManagerInfoModal = () => {
        setManagerInfoModal(false);
        setTimeout(() => {
            setSelectedCompManager(null);
            setCompManager(null);
            setSelectedCompManager(null)
            setIsStatusField(false);
        }, 200);
    };

    const handleCloseRegisterReasonModal = () => {
        setIsRejectChangeManagerModalOpen(false);
        setIsSuspendedManagerModalOpen(false);

        setRegisterReasonModal(false);

        setTimeout(() => {
            setRejectReason('');
        }, 200);
    };

    // const handleInitCompManager = () => {
    //     setManagerInfoModal(false);
    //     setTimeout(() => {
    //         setSelectedCompManager(null);
    //         setCompManager(null);
    //     }, 100);
    // };

    const handleConfirmReject = () => {
        if (!selectedCompManager) return;
        const params = {
            memberId: selectedCompManager.memberId,
            status: numberStatus,
            notes: rejectReason,
        };
        const isValid = validateForm(UpdateCmsManagerStatusSchema, params);
        if (!isValid) return;

        if (numberStatus === 297) {
            setIsRejectChangeManagerModalOpen(true);
        } else if (numberStatus === 359) {
            setIsSuspendedManagerModalOpen(true);
        }
    };

    const handleConfirmAction = (status: 296 | 297 | 358 | 359, message: string) => {
        setNumberStatus(status);
        setRejectReason(message);
    };

    const handleUpdateCompManagerStatus = async (status: 296 | 297 | 358 | 359, message: string) => {
        setIsChangeManagerModalOpen(false);
        setIsResumeManagerModalOpen(false);
        setIsSuspendedManagerModalOpen(false);

        handleConfirmAction(status, message);

        await updateCompManagerStatus(selectedCompManager?.memberId, status, message);
        await fetchCompManagerData(selectedCompManager?.memberId);
        fetchCompManagersData();

        // setSelectedCompManager(null);
        setRegisterReasonModal(false);
    };

    const handleUpdateChangeManagerStatus = async (status: 296 | 297 | 358 | 359, message: string) => {
        setIsChangeManagerModalOpen(false);
        setIsResumeManagerModalOpen(false);

        handleConfirmAction(status, message);
        await updateChangeManagerStatus(selectedCompManager?.memberId, status, message);
        await fetchChangeManagerData(selectedCompManager?.memberId);
        fetchCompManagersData();

        // setSelectedCompManager(null);
        setRegisterReasonModal(false);
    };

    const handleDownload = async () => {
        await fetchCompManagerDownloadExcelData();
    };

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const columns = [
        {
            accessor: 'activate',
            title: '선택',
            width: 75,
            textAlign: 'center',
            render: (row) => (
                <div className="flex items-center justify-center">
                    <label className="tta-checkbox -mt-5 ml-2">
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
            title: '담당자 성명',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <UnderlineButton
                    onClick={() => handleRowClick(row)}
                    text={row.name}
                />
            ),
        },
        {
            accessor: 'department',
            title: '소속부서',
            // width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'statusNm',
            title: '활동상태',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <>
                    {row.statusNm === '담당자변경신청' ? (
                        <UnderlineButton
                            onClick={() => handleRowClickChangeManager(row)}
                            text={row.statusNm}
                        />
                    ) : row.statusNm === '활동중지신청' ? (
                        <UnderlineButton
                            onClick={() => handleRowClickSuspendedManager(row)}
                            text={row.statusNm}
                        />
                    ) : (
                        row.statusNm
                    )}
                </>
            ),
        },
        {
            accessor: 'updatedDate',
            title: '수정일',
            width: 200,
            textAlign: 'center',
            render: (row) => <div>{row.updatedDate.split('T')[0]}</div>,
        },
    ] as DataTableColumn<CompManagers>[];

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
                    <SecondaryFormButton type="button" text="다운로드" onClick={handleDownload} />
                </div>
                <DataTableWrapper columns={columns} data={compManagers} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />
            </>

            <>
                <Transition appear show={managerInfoModal} as={Fragment}>
                    <Dialog as="div" open={managerInfoModal} onClose={handleCloseManagerInfoModal}>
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
                                    <Dialog.Panel className="panel w-full max-w-[50rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        
                                        <ModalCloseButton handleCloseModal={handleCloseManagerInfoModal} />

                                        <ModalTitle 
                                            title={
                                                compManager?.activeStatusNm === '담당자변경신청' ? '담당자변경신청' : 
                                                compManager?.statusNm === '활동중지신청' ? `${isStatusField ? '활동중지신청' : '기업 담당자 상세'}`
                                                : '기업 담당자 상세'
                                            }
                                        />

                                        <div className="w-full overflow-x-auto">
                                            <table className="w-full table-fixed border">
                                                <colgroup>
                                                    <col style={{ width: 120, minWidth: 120 }} />
                                                    <col style={{ width: 140, minWidth: 140 }} />
                                                    <col style={{ width: 'auto', minWidth: 200 }} />
                                                </colgroup>
                                                <tbody>
                                                    <tr>
                                                        <th rowSpan={4} className="border-r bg-gray-100 px-4 text-center">
                                                            기업 정보
                                                        </th>
                                                        <th className="border-r bg-gray-100 px-4 text-left">기관명</th>
                                                        <td>{compManager?.compName}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">사업자등록번호</th>
                                                        <td>{compManager?.compNum || '-'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">대표자</th>
                                                        <td>{compManager?.ceoName || '-'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">설립연도</th>
                                                        <td>{compManager?.estbYear || '-'}</td>
                                                    </tr>

                                                    <tr>
                                                        <th rowSpan={7} className="border-r bg-gray-100 px-4 text-center">
                                                            담당자 정보
                                                        </th>
                                                        <th className="border-r bg-gray-100 px-4 text-left">담당자 성명</th>
                                                        <td>{compManager?.name || '-'}</td>
                                                    </tr>

                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">담당자 부서</th>
                                                        <td>{compManager?.department || '-'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">담당자 연락처</th>
                                                        <td>{`${compManager?.phoneHead}-${compManager?.phoneMid}-${compManager?.phoneTail}`}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">담당자 이메일</th>
                                                        <td>{`${compManager?.emailHead}@${compManager?.emailTail}`}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">활동상태</th>
                                                        <td>{compManager?.activeStatusNm || '-'}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>

                                        {compManager?.activeStatusNm === '담당자변경신청' ? (
                                            <div className="mt-4 flex justify-end gap-2">
                                                <ListFormButton type="button" onClick={handleCloseManagerInfoModal} />
                                                <DeleteFormButton text="반려" type="button" onClick={() => setRegisterReasonModal(true)} />
                                                <UpdateFormButton
                                                    type="button"
                                                    text="승인"
                                                    onClick={() => {
                                                        setIsChangeManagerModalOpen(true);
                                                    }}
                                                />
                                            </div>
                                        ) : compManager?.statusNm === '활동정지' ? (
                                            <div className="mt-4 flex justify-end gap-2">
                                                <ListFormButton type="button" onClick={handleCloseManagerInfoModal} />
                                                <UpdateFormButton
                                                    type="button"
                                                    text="활동재개"
                                                    onClick={() => {
                                                        setIsResumeManagerModalOpen(true);
                                                    }}
                                                />
                                            </div>
                                        ) : compManager?.statusNm === '활동중지신청' ? (
                                            <div className="mt-4 flex justify-end gap-2">
                                                <ListFormButton type="button" onClick={handleCloseManagerInfoModal} />
                                                <DeleteFormButton
                                                    type="button"
                                                    text="활동중지"
                                                    onClick={() => {
                                                        handleUpdateCompManagerStatus(359, '');
                                                    }}
                                                />
                                            </div>
                                        ) : compManager?.statusNm === '활동중' ? (
                                            <div className="mt-4 flex justify-end gap-2">
                                                <ListFormButton type="button" onClick={handleCloseManagerInfoModal} />
                                                <DeleteFormButton
                                                    type="button"
                                                    text="활동중지"
                                                    onClick={() => {
                                                        setRegisterReasonModal(true);
                                                    }}
                                                />
                                            </div>
                                        ) : (
                                            <div className="mt-4 flex justify-end gap-2">
                                                <ListFormButton type="button" onClick={handleCloseManagerInfoModal} />
                                                <DeleteFormButton
                                                    type="button"
                                                    text="활동중지"
                                                    onClick={() => {
                                                        handleCloseManagerInfoModal();
                                                    }}
                                                />
                                            </div>
                                        )}
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={registerReasonModal} as={Fragment}>
                    <Dialog as="div" open={registerReasonModal} onClose={handleCloseRegisterReasonModal}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[40rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={handleCloseRegisterReasonModal}
                                        />
                                        <ModalTitle title={compManager?.activeStatusNm === '담당자변경신청' ? '반려 사유' : '활동중지 사유'} />

                                        {compManager?.activeStatusNm === '담당자변경신청' ? (
                                            <div className="">
                                                <textarea
                                                    className="form-input flex h-32 flex-col gap-3 rounded border"
                                                    placeholder="반려 사유를 입력하세요."
                                                    value={rejectReason}
                                                    onChange={(e) => setRejectReason(e.target.value)}
                                                />
                                                {errors && <ErrorMessage message={errors.notes} />}
                                                <div className="mt-4 flex justify-end gap-2">
                                                    <ListFormButton
                                                        type="button"
                                                        text="취소"
                                                        onClick={handleCloseRegisterReasonModal}
                                                    />
                                                    <DeleteFormButton
                                                        type="button"
                                                        text="반려"
                                                        onClick={() => {
                                                            setNumberStatus(297);
                                                            handleConfirmReject();
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="">
                                                <textarea
                                                    className="form-input flex h-32 flex-col gap-3 rounded border"
                                                    placeholder="활동중지 사유를 입력하세요."
                                                    value={rejectReason}
                                                    onChange={(e) => setRejectReason(e.target.value)}
                                                />
                                                {errors && <ErrorMessage message={errors.notes} />}
                                                <div className="mt-4 flex justify-end gap-2">
                                                    <ListFormButton
                                                        type="button"
                                                        text="취소"
                                                        onClick={handleCloseRegisterReasonModal}
                                                    />
                                                    <DeleteFormButton
                                                        type="button"
                                                        text="활동중지"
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

                
                {/* 담당자 변경 승인 확인 모달 */}
                <CheckModal
                    isOpen={isChangeManagerModalOpen}
                    onClose={() => setIsChangeManagerModalOpen(false)}
                    onConfirm={() => handleUpdateChangeManagerStatus(296, '')}
                    type="update"
                    title="담당자 변경 승인 확인"
                    message="담당자 변경 신청을 승인하시겠습니까?"
                />
                
                {/* 활동재개 확인 모달 */}
                <CheckModal
                    isOpen={isResumeManagerModalOpen}
                    onClose={() => setIsResumeManagerModalOpen(false)}
                    onConfirm={() => handleUpdateCompManagerStatus(358, '')}
                    type="update"
                    title="활동재개 확인"
                    message="활동재개 작업을 진행하시겠습니까?"
                />
                
                {/* 담당자 변경 반려 확인 모달 */}
                <CheckModal
                    isOpen={isRejectChangeManagerModalOpen}
                    onClose={() => setIsRejectChangeManagerModalOpen(false)}
                    onConfirm={() => handleUpdateChangeManagerStatus(numberStatus, rejectReason)}
                    type="delete"
                    title="담당자 변경 반려 확인"
                    message="담당자 변경을 반려하시겠습니까?"
                    buttonText2="확인"
                />

                {/* 활동 중지 확인 모달 */}
                <CheckModal
                    isOpen={isSuspendedManagerModalOpen}
                    onClose={() => setIsSuspendedManagerModalOpen(false)}
                    onConfirm={() => handleUpdateCompManagerStatus(numberStatus, rejectReason)}
                    type="delete"
                    title="활동 중지 확인"
                    message="활동 중지 작업을 진행하시겠습니까?"
                    buttonText2="확인"

                />

            </>
        </div>
    );
};

export default ComponentsCorporateManager;
