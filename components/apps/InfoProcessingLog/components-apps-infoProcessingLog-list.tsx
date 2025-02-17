'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { AuditLog } from '@/types/portals/types';
import { DataTable } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { UserInfoAuditLogRequest } from '@/types/parameters';

const cols = [
    { accessor: 'targetUserName', title: '정보주체 이름' },
    { accessor: 'creatorName', title: '취급자 이름' },
    // { accessor: 'taskType', title: '수행업무' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    taskType: '',
};

let fixedFilters = defaultFilters;

const InfoProcessingLogListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [search, setSearch] = useState('');

    const [selectedTaskType, setSelectedTaskType] = useState<string>('');

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const { postUserInfoAuditLogs } = useApiPortals();
    const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
    const [auditShowLogs, setShowAuditLogs] = useState<AuditLog[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 20; // Number of rows per page

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const fetchUserInfoAuditLogs = async (currentPage: number, searchType = searchtype, keyword = search) => {

        const request: UserInfoAuditLogRequest = {
            siteCodeId: 2,
            taskType: fixedFilters.taskType,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        const response = await postUserInfoAuditLogs(request, currentPage - 1, pageSize);
        const sortedResponse = response.content.map((data, index) => ({
            ...data,
            order: response.totalElements - (currentPage - 1) * pageSize - index, // 역순으로 매기기
        }));

        setAuditLogs(response.content);
        setShowAuditLogs(sortedResponse);
        setTotalRecords(response.totalElements);
    };
    const handleSearch = () => {
        fixedFilters = {
            taskType: filters.taskType,
            searchType: filters.searchType,
            keyword: filters.keyword,
        };

        setCurrentPage(1);
        fetchUserInfoAuditLogs(1, searchtype, search);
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
        setCurrentPage(1);
        setSearch('');
        setSearchType(cols[0].accessor);
        setSelectedTaskType('');
        fetchUserInfoAuditLogs(1, cols[0].accessor, '');
    };

    useEffect(() => {
        fetchUserInfoAuditLogs(currentPage, searchtype, search);
    }, [currentPage]);

    const handleTaskTypeClick = (taskType: string) => {
        if (selectedTaskType === taskType) {
            setSelectedTaskType('');
            const request: UserInfoAuditLogRequest = {
                siteCodeId: 2,
                taskType: '',
                searchType: fixedFilters.searchType,
                keyword: fixedFilters.keyword,
            };
            postUserInfoAuditLogs(request, currentPage - 1, pageSize);
        } else {
            setSelectedTaskType(taskType);
            const request: UserInfoAuditLogRequest = {
                siteCodeId: 2,
                taskType: taskType,
                searchType: fixedFilters.searchType,
                keyword: fixedFilters.keyword,
            };
            postUserInfoAuditLogs(request, currentPage - 1, pageSize);
        }
    };

    return (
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
                            <div className="flex items-center gap-4">
                                {/* 수행업무 버튼 그룹 */}
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">수행업무</label>
                                    <div className="flex gap-2">
                                        {['조회', '저장', '삭제'].map((taskType) => (
                                            <button
                                                key={taskType}
                                                type="button"
                                                className={`btn ${
                                                    selectedTaskType === taskType 
                                                    ? 'btn-primary' 
                                                    : 'btn-outline-primary'
                                                }`}
                                                onClick={() => {
                                                    setFilters({ ...filters, taskType: taskType });
                                                    handleTaskTypeClick(taskType);
                                                }}
                                            >
                                                {taskType}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* 검색 조건 선택 */}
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
                                    onClick={() => {
                                        resetFilters();
                                        setSelectedTaskType('');
                                    }}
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
                <DataTable
                    className="table-hover whitespace-nowrap"
                    withTableBorder={true}
                    withColumnBorders
                    striped
                    highlightOnHover
                    records={auditShowLogs}
                    noRecordsText="등록된 데이터가 없습니다."
                    columns={[
                        {
                            accessor: 'rowNum',
                            title: '순번',
                            width: 50,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'targetUser',
                            title: '정보주체 ID',
                            width: 150,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'targetUserName',
                            title: '정보주체 이름',
                            width: 100,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'creator',
                            title: '취급자정보 ID',
                            width: 150,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'creatorName',
                            title: '취급자정보 이름',
                            width: 150,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'taskType',
                            title: '수행업무',
                            width: 100,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'purpose',
                            title: '목적',
                            width: 150,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'taskUserIp',
                            title: '접속지',
                            width: 150,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'createdDate',
                            title: '접속일자',
                            width: 100,
                            textAlign: 'center',
                            render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
                        },
                    ]}
                    totalRecords={totalRecords}
                    recordsPerPage={pageSize}
                    page={currentPage}
                    onPageChange={setCurrentPage}
                    minHeight={250}
                    paginationWithEdges
                    paginationActiveBackgroundColor="blue"
                    getPaginationControlProps={(control) => ({
                        onClick: () => {
                            if (control === 'first') setCurrentPage(1);
                            else if (control === 'last') setCurrentPage(Math.ceil(totalRecords / pageSize));
                            else if (control === 'previous') setCurrentPage(currentPage - 1);
                            else if (control === 'next') setCurrentPage(currentPage + 1);
                        }
                    })}
                />
            </div>
        </div>
    );
};

export default InfoProcessingLogListTable;
