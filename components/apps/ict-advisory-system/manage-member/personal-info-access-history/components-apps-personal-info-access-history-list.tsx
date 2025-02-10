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
        { accessor: '정보주체 이름', title: '정보주체 이름' },
        { accessor: '정보주체 ID', title: '정보주체 ID' },
        { accessor: '취급자정보 이름', title: '취급자정보 이름' },
        { accessor: '취급자정보 ID', title: '취급자정보 ID' },
        { accessor: '열람목적', title: '열람목적' },
    ];


    const [searchtypeTaskType, setSearchTypeTaskType] = useState<string>(colsTaskType[0].accessor);
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [search, setSearch] = useState('');

    const fetchUserInfoAuditLogsData = async (searchType = searchtype, keyword = search) => {
        let reqDTO: GetUserInfoAuditLogsRequestDTO = {
            taskType: searchtypeTaskType,
            searchType: searchType,
            keyword: keyword,
        };
        
        if (keyword === null) {
            setSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postGetUserInfoAuditLogs(reqDTO, page-1, 20);
            setUserInfoAuditLogs(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }   


    useEffect(() => {
        fetchUserInfoAuditLogsData();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    return (
        <>
            <div className="panel mt-6">
                <>
                    <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                        <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                            <select
                                className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                value={searchtypeTaskType}
                                onChange={(e) => setSearchTypeTaskType(e.target.value)}
                            >
                                {colsTaskType.map((col, i) => (
                                    <option key={i} value={col.accessor}>
                                        {col.title}
                                    </option>
                                ))}
                            </select>

                            <select
                                className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                value={searchtype}
                                onChange={(e) => setSearchType(e.target.value)}
                            >
                                {cols.map((col, i) => (
                                    <option key={i} value={col.accessor}>
                                        {col.title}
                                    </option>
                                ))}
                            </select>

                            <div className="w-full">
                                <div className="flex">
                                    <input 
                                        type="text" 
                                        className="form-input ltr:rounded-r-none rtl:rounded-l-none" 
                                        placeholder="검색어 입력" 
                                        value={search} 
                                        onChange={(e) => setSearch(e.target.value)} 
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                setPage(1);
                                                setSearch(search);
                                                fetchUserInfoAuditLogsData();
                                            }
                                        }}
                                    />

                                    <button 
                                        type="button" 
                                        className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                        onClick={() => {
                                            setPage(1);
                                            setSearch(search);
                                            fetchUserInfoAuditLogsData();
                                        }}
                                    >
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="datatables">
                        <DataTable<UserInfoAuditLogs>
                            className="table-hover whitespace-nowrap"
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
                                    title: '정보주체',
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
                                    title: '목적',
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
                            highlightOnHover
                            totalRecords={totalRecords}
                            recordsPerPage={pageSize}
                            page={page}
                            onPageChange={(p) => setPage(p)}
                            onRecordsPerPageChange={setPageSize}
                            recordsPerPageOptions={[10, 20, 30, 50, 100]}
                            sortStatus={sortStatus}
                            onSortStatusChange={setSortStatus}
                            withTableBorder={true}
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
