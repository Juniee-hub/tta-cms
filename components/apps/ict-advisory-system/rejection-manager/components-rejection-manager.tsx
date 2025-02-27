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
import { 
    GetUnsubscribeMembersResponse,
    UnsubscribeMembers,
} from '@/types/advisorySystem/types';
import { 
    GetUnsubscribeMembersRequestDTO,
    UpdateUnsubscribeRequestDTO
} from '@/types/advisorySystem/parameters';


const defaultFilters = {
    name: '',
    memberId: '',
    email: '',
    // memberType: '',
}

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

    const { 
        postGetUnsubscribeMembers,
        postDownloadUnsubscribeMembersExcel,
        postUpdateUnsubscribe,
        postUpdateSubscribe,
    } = useApiAdvisorySystem();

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
            const response = await postGetUnsubscribeMembers(reqDTO, page-1, pageSize);
            setMembersList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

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
    }

    const updateUnsubscribeMembers = async () => {
        let reqDTO: UpdateUnsubscribeRequestDTO = {
            userInfoList: checkedMembers.map(memberId => ({ memberId: memberId })),
        };
        await postUpdateUnsubscribe(reqDTO);
    }

    const updateSubscribeMembers = async () => {
        let reqDTO: UpdateUnsubscribeRequestDTO = {
            userInfoList: checkedMembers.map(memberId => ({ memberId: memberId })),
        };
        await postUpdateSubscribe(reqDTO);
    }

    const handleUpdateUnsubscribe = async () => {
        await updateUnsubscribeMembers();
        await fetchUnsubscribeMembers();
        setCheckedMembers([]);
    }

    const handleUpdateSubscribe = async () => {
        await updateSubscribeMembers();
        await fetchUnsubscribeMembers();
        setCheckedMembers([]);
    }

    const handleMembersSearch = () => {
        fixedFilters = filters;
        setPage(1);
        fetchUnsubscribeMembers();
    }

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
                        <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-md">
                            <div className="p-6 space-y-6">
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center">
                                        <label className="w-32 text-sm font-medium">회원구분</label>
                                        <select
                                            className="form-select flex-1"
                                            value={filters.memberType}
                                            onChange={(e) => setFilters({ ...filters, memberType: e.target.value })}
                                            onKeyPress={handleKeyPress}
                                        >
                                            {colsIsComp.map((col, i) => (
                                                <option key={i} value={col.accessor}>{col.title}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32 text-sm font-medium">아이디</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={filters.memberId}
                                            onChange={(e) => setFilters({ ...filters, memberId: e.target.value })}
                                            placeholder="아이디 입력"
                                            onKeyPress={handleKeyPress}
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32 text-sm font-medium">이름</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={filters.name}
                                            onChange={(e) => setFilters({ ...filters, name: e.target.value })}
                                            placeholder="이름 입력"
                                            onKeyPress={handleKeyPress}
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32 text-sm font-medium">이메일</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={filters.email}
                                            onChange={(e) => setFilters({ ...filters, email: e.target.value })}
                                            placeholder="이메일 입력"
                                            onKeyPress={handleKeyPress}
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3 pt-4">
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger px-6 py-2 rounded-lg flex items-center gap-2"
                                        onClick={() => {
                                            setFilters(defaultFilters);
                                            fixedFilters = defaultFilters;
                                            fetchUnsubscribeMembers();
                                        }}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-primary px-6 py-2 rounded-lg flex items-center gap-2"
                                        onClick={handleMembersSearch}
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
                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => {
                        fetchUnsubscribeMembersDownloadExcelData();
                    }}>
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
                            }
                        })}
                    />
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleUpdateUnsubscribe}>
                            등록
                        </button>
                        <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleUpdateSubscribe}>
                            해제
                        </button>
                    </div>
                </div>
            </>
        </div>
    );
};

export default RejectionManagerListTable;
