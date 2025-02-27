'use client';

import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';

import { ButtonFilter } from '@/components/common/search/button-filter';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetUserInfoAuditLogsRequestDTO } from '@/types/advisorySystem/parameters';
import { UserInfoAuditLogs } from '@/types/advisorySystem/types';

const cols = [
    { accessor: '정보주체 이름', title: '정보주체 이름' },
    { accessor: '정보주체 ID', title: '정보주체 ID' },
    { accessor: '취급자정보 이름', title: '취급자정보 이름' },
    { accessor: '취급자정보 ID', title: '취급자정보 ID' },
    { accessor: '열람목적', title: '열람목적' },
];

const defaultFilters = {
    taskType: '',
    searchType: cols[0].accessor,
    keyword: '',
};

let fixedFilters = defaultFilters;

const PersonalInfoAccessHistoryTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [userInfoAuditLogs, setUserInfoAuditLogs] = useState<UserInfoAuditLogs[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);

    const { postGetUserInfoAuditLogs } = useApiAdvisorySystem();

    const fetchUserInfoAuditLogsData = async () => {
        let reqDTO: GetUserInfoAuditLogsRequestDTO = {
            taskType: fixedFilters.taskType,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const response = await postGetUserInfoAuditLogs(reqDTO, page - 1, 20);
            setUserInfoAuditLogs(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    // 메인 검색 필터
    const [resetfilters, setResetfilters] = useState(false);
    // const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const handleSearch = () => {
        fixedFilters = {
            taskType: filters.taskType,
            searchType: filters.searchType,
            keyword: filters.keyword,
        };

        if (page === 1) {
            fetchUserInfoAuditLogsData();
        } else {
            setPage(1);
        }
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
                    <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                        <ButtonFilter
                            label="배너그룹"
                            value={filters.searchType}
                            options={cols.map((col) => ({
                                label: col.title,
                                value: col.accessor,
                            }))}
                            onChange={(value) => {
                                setFilters({ ...filters, searchType: value });
                                fixedFilters.searchType = value;
                            }}
                            onChangeComplete={() => {
                                fetchUserInfoAuditLogsData();
                            }}
                        />
                        <TextFilter
                            label="검색 조건"
                            value={filters.keyword}
                            onChange={(value) => setFilters({ ...filters, keyword: value })}
                            placeholder="제목 검색어 입력"
                            onKeyPress={handleKeyPress}
                        />
                    </SearchFilter>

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
                                },
                            })}
                        />
                    </div>
                </>
            </div>
        </>
    );
};

export default PersonalInfoAccessHistoryTable;
