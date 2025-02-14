'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { UserInfoAuditLogs } from '@/types/advisorySystem/types';
import { GetUserInfoAuditLogsRequestDTO } from '@/types/advisorySystem/parameters';

const defaultFilters = {
    taskType: '',
    searchType: '',
    keyword: '',
}

let fixedFilters = defaultFilters;

const PersonalInfoAccessHistoryTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [userInfoAuditLogs, setUserInfoAuditLogs] = useState<UserInfoAuditLogs[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const { postGetUserInfoAuditLogs } = useApiAdvisorySystem();

    const colsTaskType = [
        { accessor: '', title: '전체' },
        { accessor: '수행업무', title: '수행업무' },
        { accessor: '등록', title: '등록' },
        { accessor: '수정', title: '수정' },
        { accessor: '삭제', title: '삭제' },
        { accessor: '열람', title: '열람' },
        { accessor: '로그인', title: '로그인' },
        { accessor: '이동', title: '이동' },
        { accessor: '복사', title: '복사' },
        { accessor: '영구삭제', title: '영구삭제' },
        { accessor: '복원', title: '복원' },
    ];

    const cols = [
        { accessor: '', title: '검색 조건 설정' },
        { accessor: '정보주체 이름', title: '정보주체 이름' },
        { accessor: '정보주체 ID', title: '정보주체 ID' },
        { accessor: '취급자정보 이름', title: '취급자정보 이름' },
        { accessor: '취급자정보 ID', title: '취급자정보 ID' },
        { accessor: '열람목적', title: '열람목적' },
    ];


    const [searchtypeTaskType, setSearchTypeTaskType] = useState<string>(colsTaskType[0].accessor);
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [search, setSearch] = useState('');

    const fetchUserInfoAuditLogsData = async () => {
        let reqDTO: GetUserInfoAuditLogsRequestDTO = {
            taskType: fixedFilters.taskType,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };
        
        try {
            const response = await postGetUserInfoAuditLogs(reqDTO, page-1, 20);
            setUserInfoAuditLogs(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }   

    // 메인 검색 필터
    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const handleSearch = () => {
        fixedFilters = {
            taskType: filters.taskType,
            searchType: filters.searchType,
            keyword: filters.keyword,
        };

        setPage(1);
        setSearch('');
        setSearchType('');
        fetchUserInfoAuditLogsData();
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
    
    // 필터나 페이지 변경 시 API 호출
    useEffect(() => {
        fetchUserInfoAuditLogsData();
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [page, resetfilters]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    return (
        <>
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
                                        <label className="w-32 text-sm font-medium">수행 업무</label>
                                        <select
                                            className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                            value={filters.taskType}
                                            onChange={(e) => setFilters({ ...filters, taskType: e.target.value })}
                                        >
                                            {colsTaskType.map((col, i) => (
                                                <option key={i} value={col.accessor}>
                                                    {col.title}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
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
                                            className="form-input flex-1 h-10"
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

                    <div className="datatables">
                        <DataTable<UserInfoAuditLogs>
                            className="table-hover whitespace-nowrap"
                            withTableBorder={true}
                            withColumnBorders
                            striped
                            highlightOnHover
                            records={userInfoAuditLogs}
                            noRecordsText="등록된 데이터가 없습니다."
                            columns={[
                                {
                                    accessor: 'rowNum',
                                    title: '번호',
                                    width: 50,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'targetUserId',
                                    title: '정보주체 ID',
                                    width: 100,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'targetUserName',
                                    title: '정보주체 이름',
                                    width: 75,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'creatorId',
                                    title: '취급자 ID',
                                    width: 100,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'creatorName',
                                    title: '취급자 이름',
                                    width: 75,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'taskType',
                                    title: '수행업무',
                                    width: 150,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'purpose',
                                    title: '열람 목적',
                                    width: 75,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'taskUserIp',
                                    title: '접속지',
                                    width: 75,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'createdDate',
                                    title: '접속일시',
                                    width: 150,
                                    textAlign: 'center',
                                    render: (row) => {
                                        const date = row.createdDate.split(' ')[0];
                                        const time = row.createdDate.split(' ')[1].split('.')[0];
                                        return `${date} ${time}`;
                                    },
                                },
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

                    </div>
                </>
            </div>

        </>
    );
};

export default PersonalInfoAccessHistoryTable;
