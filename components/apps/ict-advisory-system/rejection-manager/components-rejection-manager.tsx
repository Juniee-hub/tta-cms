'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment, ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetUnsubscribeMembersResponse, UnsubscribeMembers } from '@/types/advisorySystem/types';
import { GetUnsubscribeMembersRequestDTO, UpdateUnsubscribeRequestDTO } from '@/types/advisorySystem/parameters';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { FormField } from '@/components/common/form/FormField';

const defaultFilters = {
    name: '',
    memberId: '',
    email: '',
    memberType: '',
};

let fixedFilters = defaultFilters;

const RejectionManagerListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [membersList, setMembersList] = useState<GetUnsubscribeMembersResponse>([]);
    const [checkedMembers, setCheckedMembers] = useState<string[]>([]);

    // show/hide
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'select',
        direction: 'asc',
    });

    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const { postGetUnsubscribeMembers, postDownloadUnsubscribeMembersExcel, postUpdateUnsubscribe, postUpdateSubscribe } = useApiAdvisorySystem();

    const cols = [
        { accessor: 'name', title: '성명' },
        { accessor: 'memberId', title: '아이디' },
        { accessor: 'email', title: '이메일' },
    ];

    const colsIsComp = [
        { accessor: '', title: '전체' },
        { accessor: 'Y', title: '기업' },
        { accessor: 'N', title: '전문가' },
    ];

    const fetchUnsubscribeMembers = async () => {
        let reqDTO: GetUnsubscribeMembersRequestDTO = {
            name: fixedFilters.name,
            memberId: fixedFilters.memberId,
            email: fixedFilters.email,
            // // memberType: fixedFilters.memberType,
        };

        try {
            const response = await postGetUnsubscribeMembers(reqDTO, page - 1, pageSize);
            setMembersList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchUnsubscribeMembersDownloadExcelData = async () => {
        let reqDTO: GetUnsubscribeMembersRequestDTO = {
            name: fixedFilters.name,
            memberId: fixedFilters.memberId,
            email: fixedFilters.email,
            // // memberType: fixedFilters.memberType,
        };

        try {
            const response = await postDownloadUnsubscribeMembersExcel(reqDTO);
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '수신거부 목록.xlsx';
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateUnsubscribeMembers = async () => {
        let reqDTO: UpdateUnsubscribeRequestDTO = {
            userInfoList: checkedMembers.map((memberId) => ({ memberId: memberId })),
        };
        await postUpdateUnsubscribe(reqDTO);
    };

    const updateSubscribeMembers = async () => {
        let reqDTO: UpdateUnsubscribeRequestDTO = {
            userInfoList: checkedMembers.map((memberId) => ({ memberId: memberId })),
        };
        await postUpdateSubscribe(reqDTO);
    };

    const handleUpdateUnsubscribe = async () => {
        await updateUnsubscribeMembers();
        await fetchUnsubscribeMembers();
        setCheckedMembers([]);
    };

    const handleUpdateSubscribe = async () => {
        await updateSubscribeMembers();
        await fetchUnsubscribeMembers();
        setCheckedMembers([]);
    };

    const handleMembersSearch = () => {
        fixedFilters = filters;
        setPage(1);
        fetchUnsubscribeMembers();
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleMembersSearch();
        }
    };

    useEffect(() => {
        fetchUnsubscribeMembers();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setPage(1);
        fetchUnsubscribeMembers();
    };

    const handleSearch = () => {
        fixedFilters = {
            memberType: filters.memberType,
            memberId: filters.memberId,
            name: filters.name,
            email: filters.email,
        };

        if (page === 1) {
            fetchUnsubscribeMembers();
        } else {
            setPage(1);
        }
    };

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <FormField.Select
                        label="담당관리자"
                        name="type"
                        options={cols.map((col) => ({
                            label: col.title,
                            value: col.accessor,
                        }))}
                        value={filters.memberType}
                        onChange={(e) => setFilters({ ...filters, memberType: e.target.value })}
                        className="!mb-0"
                    />
                    <TextFilter label="아이디" value={filters.memberId} onChange={(value) => setFilters({ ...filters, memberId: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                    <TextFilter label="이름" value={filters.name} onChange={(value) => setFilters({ ...filters, name: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                    <TextFilter label="이메일" value={filters.email} onChange={(value) => setFilters({ ...filters, email: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>

                <div className="mb-4 flex items-center justify-end gap-2">
                    <button
                        type="button"
                        className="tta-btn tta-btn--md tta-btn-secondary"
                        onClick={() => {
                            fetchUnsubscribeMembersDownloadExcelData();
                        }}
                    >
                        엑셀 다운로드
                    </button>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={membersList}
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
                                accessor: 'memberId',
                                title: '아이디',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'memberType',
                                title: '회원구분',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'email',
                                title: '이메일',
                                width: 125,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'unsubscribeDate',
                                title: '수신거부일',
                                width: 75,
                                textAlign: 'center',
                            },
                            // {
                            //     accessor: 'select',
                            //     title: '선택',
                            //     width: 50,
                            //     textAlign: 'center',
                            //     render: (row) => (
                            //         <div className="flex items-center justify-center">
                            //             <input
                            //                 type="checkbox"
                            //                 className="h-4 w-4 cursor-pointer"
                            //                 checked={checkedMembers.some(member => member === row.memberId)}
                            //                 onChange={() => {
                            //                     if (checkedMembers.some(member => member === row.memberId)) {
                            //                         setCheckedMembers(checkedMembers.filter(member => member !== row.memberId));
                            //                     } else {
                            //                         setCheckedMembers([...checkedMembers, row.memberId]);
                            //                     }
                            //                 }}
                            //             />
                            //         </div>
                            //     ),
                            // },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={setPage}
                        minHeight={250}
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
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={handleUpdateUnsubscribe}>
                            등록
                        </button>
                        <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={handleUpdateSubscribe}>
                            해제
                        </button>
                    </div>
                </div>
            </>
        </div>
    );
};

export default RejectionManagerListTable;
