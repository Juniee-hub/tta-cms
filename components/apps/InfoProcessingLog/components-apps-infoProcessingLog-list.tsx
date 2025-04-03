'use client';

import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { AuditLog } from '@/types/portals/types';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { UserInfoAuditLogRequest } from '@/types/parameters';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import SearchFilter from '@/components/common/search/search-form';
import { ButtonFilter } from '@/components/common/search/button-filter';

const cols = [
    { accessor: 'targetUserName', title: '정보주체 이름' },
    { accessor: 'creatorName', title: '취급자 이름' },
];

const taskTypeList = [
    { accessor: '', title: '전체' },
    { accessor: '조회', title: '조회' },
    { accessor: '저장', title: '저장' },
    { accessor: '삭제', title: '삭제' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    taskType: '',
};

let fixedFilters = defaultFilters;

const InfoProcessingLogListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const { postUserInfoAuditLogs } = useApiPortals();
    const [auditShowLogs, setShowAuditLogs] = useState<AuditLog[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [page, setPage] = useState(1);
    const pageSize = 10;

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const fetchUserInfoAuditLogs = async (page: number) => {

        const request: UserInfoAuditLogRequest = {
            siteCodeId: 2,
            taskType: fixedFilters.taskType,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        const response = await postUserInfoAuditLogs(request, page - 1, pageSize);
        
        setShowAuditLogs(response.content);
        setTotalRecords(response.totalElements);
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFilters.taskType = '';
        fetchUserInfoAuditLogs(1);
    }, []);

    const handleSearch = () => {
        fixedFilters = {
            taskType: filters.taskType,
            searchType: filters.searchType,
            keyword: filters.keyword,
        };

        if (page === 1) {
            fetchUserInfoAuditLogs(1);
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
        fetchUserInfoAuditLogs(1);
    };


    const handleTaskTypeClick = async (taskType: string) => {
        const request: UserInfoAuditLogRequest = {
            siteCodeId: 2,
            taskType: taskType,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const response = await postUserInfoAuditLogs(request, page - 1, pageSize);
            setShowAuditLogs(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            setShowAuditLogs([]);
            setTotalRecords(0);
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        fetchUserInfoAuditLogs(page);
    }, [page]);

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
            render: (record: AuditLog) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.rowNum}
                </div>
            ),
        },
        {
            accessor: 'targetUser',
            title: '정보주체 ID',
            width: 150,
            textAlign: 'center',
            render: (record: AuditLog) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.targetUser}
                </div>
            ),
        },
        {
            accessor: 'targetUserName',
            title: '정보주체 이름',
            width: 150,
            textAlign: 'center',
            render: (record: AuditLog) => (
                <div className="whitespace-pre-wrap break-words">
                    {record.targetUserName}
                </div>
            ),
        },
        {
            accessor: 'creator',
            title: '취급자정보 ID',
            width: 150,
            textAlign: 'center',
            render: (record: AuditLog) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.creator}
                </div>
            ),
        },
        {
            accessor: 'creatorName',
            title: '취급자 이름',
            width: 150,
            textAlign: 'center',
            render: (record: AuditLog) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.creatorName}
                </div>
            ),
        },
        {
            accessor: 'taskType',
            title: '수행 업무',
            width: 100,
            textAlign: 'center',
            render: (record: AuditLog) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.taskType}
                </div>
            ),
        },
        {
            accessor: 'purpose',
            title: '열람 목적',
            width: 150,
            textAlign: 'center',
            render: (record: AuditLog) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.purpose}
                </div>
            ),
        },
        {
            accessor: 'taskUserIp',
            title: '접속 IP',
            width: 200,
            textAlign: 'center',
            render: (record: AuditLog) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.taskUserIp}
                </div>
            ),
        },
        {
            accessor: 'createdDate',
            title: '열람 일자',
            width: 150,
            textAlign: 'center',
            render: (record: AuditLog) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.createdDate?.split('T')[0].split(' ')[0]}
                </div>
            ),
        },
    ] as any;

    return (
        <div className="panel mt-0">
            <SearchFilter
                onSearch={handleSearch}
                onReset={resetFilters}
                initialFilters={defaultFilters}
            >
                <ButtonFilter
                    label="수행업무"
                    value={filters.taskType}
                    options={taskTypeList.map((taskType) => ({
                        label: taskType.title,
                        value: taskType.accessor,
                    }))}
                    onChange={(value) => {
                        setFilters({ ...filters, taskType: value });
                        handleTaskTypeClick(value);
                    }}
                />

                <SearchConditionFilter
                    searchType={filters.searchType}
                    keyword={filters.keyword}
                    options={cols}
                    onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                    onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                    onKeyPress={handleKeyPress}
                />
            </SearchFilter>


            <DataTableWrapper
                data={auditShowLogs}
                columns={columns}
                totalRecords={totalRecords}
                page={page}
                pageSize={pageSize}
                onPageChange={setPage}
            />
        </div>
    );
};

export default InfoProcessingLogListTable;
