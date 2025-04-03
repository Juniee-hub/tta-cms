'use client';

import { useEffect, useState } from 'react';

import { ButtonFilter } from '@/components/common/search/button-filter';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetUserInfoAuditLogsRequestDTO } from '@/types/advisorySystem/parameters';
import { UserInfoAuditLogs } from '@/types/advisorySystem/types';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { DataTableColumn } from 'mantine-datatable';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';

const cols = [
    { accessor: '정보주체 이름', title: '정보주체 이름' },
    { accessor: '정보주체 ID', title: '정보주체 ID' },
    // { accessor: '취급자정보 이름', title: '취급자정보 이름' },
    // { accessor: '취급자정보 ID', title: '취급자정보 ID' },
    { accessor: '취급자정보 이름', title: '취급자 이름' },
    { accessor: '취급자정보 ID', title: '취급자 ID' },
    { accessor: '열람목적', title: '열람 목적' },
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
    const [pageSize, setPageSize] = useState(PAGE_SIZES[1]);
    const [userInfoAuditLogs, setUserInfoAuditLogs] = useState<UserInfoAuditLogs[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);

    const { postGetUserInfoAuditLogs } = useApiAdvisorySystem();

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
            render: (record: UserInfoAuditLogs) => (
                <div className="whitespace-pre-wrap break-keep">{record.rowNum}</div>
            )
        },
        {
            accessor: 'targetUserId',
            title: '정보주체 ID',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfoAuditLogs) => (
                <div className="whitespace-pre-wrap break-keep">{record.targetUserId}</div>
            )
        },
        {
            accessor: 'targetUserName',
            title: '정보주체 이름',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfoAuditLogs) => (
                <div className="whitespace-pre-wrap break-words">{record.targetUserName}</div>
            )
        },
        {
            accessor: 'creatorId',
            title: '취급자 ID',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfoAuditLogs) => (
                <div className="whitespace-pre-wrap break-keep">{record.creatorId}</div>
            )
        },
        {
            accessor: 'creatorName',
            title: '취급자 이름',
            width: 100,
            textAlign: 'center',
            render: (record: UserInfoAuditLogs) => (
                <div className="whitespace-pre-wrap break-keep">{record.creatorName}</div>
            )
        },
        {
            accessor: 'taskType',
            title: '수행업무',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfoAuditLogs) => (
                <div className="whitespace-pre-wrap break-keep">{record.taskType}</div>
            )
        },
        {
            accessor: 'purpose',
            title: '열람 목적',
            width: 100,
            textAlign: 'center',
            render: (record: UserInfoAuditLogs) => (
                <div className="whitespace-pre-wrap break-keep">{record.purpose}</div>
            )
        },
        {
            accessor: 'taskUserIp',
            title: '접속 IP',
            width: 150,
            textAlign: 'center',
            render: (record: UserInfoAuditLogs) => (
                <div className="whitespace-pre-wrap break-keep">{record.taskUserIp}</div>
            )
        },
        {
            accessor: 'createdDate',
            title: '열람 일자',
            width: 200,
            textAlign: 'center',
            render: (record: UserInfoAuditLogs) => {
                const date = record.createdDate.split(' ')[0];
                const time = record.createdDate.split(' ')[1].split('.')[0];
                return <div className="whitespace-pre-wrap break-keep">{`${date} ${time}`}</div>;
            },
        },
    ] as DataTableColumn<UserInfoAuditLogs>[];

    const fetchUserInfoAuditLogsData = async () => {
        let reqDTO: GetUserInfoAuditLogsRequestDTO = {
            taskType: fixedFilters.taskType,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const response = await postGetUserInfoAuditLogs(reqDTO, page - 1, pageSize);
            setUserInfoAuditLogs(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchUserInfoAuditLogsData();
    }, []);

    // 메인 검색 필터
    const [resetfilters, setResetfilters] = useState(false);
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

    return (
        <>
            <div className="panel mt-0">
                <>
                    <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>

                        <SearchConditionFilter
                            label="검색 조건"
                            searchType={filters.searchType}
                            keyword={filters.keyword}
                            options={cols}
                            onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                            onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                            onKeyPress={handleKeyPress}
                        />

                    </SearchFilter>
                    <DataTableWrapper columns={columns} data={userInfoAuditLogs} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />
                </>
            </div>
        </>
    );
};

export default PersonalInfoAccessHistoryTable;
