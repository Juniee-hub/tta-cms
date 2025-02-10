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

const InfoProcessingLogListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [search, setSearch] = useState('');

    const [checkboxes, setCheckboxes] = useState({
        수행업무: false,
        '정보주체 이름': false,
        취급자정보: false,
    });

    const cols = [
        { accessor: 'targetUserName', title: '정보주체 이름' },
        { accessor: 'creatorName', title: '취급자 이름' },
        { accessor: 'taskType', title: '수행업무' },
    ];

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const handleCheckboxChange = (option) => {
        setCheckboxes((prev) => ({
            ...prev,
            [option]: !prev[option],
        }));
        const selectedTasks = Object.keys(checkboxes).filter((key) => checkboxes[key]);
        const filteredLogs = selectedTasks.length > 0 ? auditLogs.filter((log) => selectedTasks.includes(log.taskType)) : auditLogs;
        setShowAuditLogs(filteredLogs);
    };

    const { postUserInfoAuditLogs } = useApiPortals();
    const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
    const [auditShowLogs, setShowAuditLogs] = useState<AuditLog[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 20; // Number of rows per page

    const fetchUserInfoAuditLogs = async (currentPage: number, searchType = searchtype, keyword = search) => {
        if (keyword === null) {
            setSearchType(null);
        }

        const request: UserInfoAuditLogRequest = {
            siteCodeId: 2,
            taskType: '',
            searchType: searchType,
            keyword: keyword,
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

    useEffect(() => {
        setCurrentPage(1);
        fetchUserInfoAuditLogs(1, searchtype, search);
    }, [searchtype, search]);

    useEffect(() => {
        fetchUserInfoAuditLogs(currentPage, searchtype, search);
    }, [currentPage]);

    useEffect(() => {
        const selectedTasks = Object.keys(checkboxes).filter((key) => checkboxes[key]);
        const filteredLogs = selectedTasks.length > 0 ? auditLogs.filter((log) => selectedTasks.includes(log.taskType)) : auditLogs;
        setShowAuditLogs(filteredLogs);
    }, [checkboxes]);

    return (
        <div className="panel mt-6">
            <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                <div className="flex w-full flex-col items-center gap-2 sm:flex-row sm:gap-4 ltr:ml-auto rtl:mr-auto">
                    {/* Dropdown 1 */}
                    <div className="dropdown w-full sm:w-auto">
                        <Dropdown
                            placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                            btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                            button={
                                <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                    <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">수행업무</span>
                                    <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                </div>
                            }
                        >
                            <ul className="!min-w-[140px]">
                                {['조회', '저장', '삭제'].map((option, index) => (
                                    <li key={index} className="flex flex-col" onClick={(e) => e.stopPropagation()}>
                                        <div className="flex items-center px-4 py-1">
                                            <label className="mb-0 cursor-pointer">
                                                <input type="checkbox" checked={checkboxes[option]} onChange={() => handleCheckboxChange(option)} className="form-checkbox" defaultValue={option} />
                                                <span>{option}</span>
                                            </label>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </Dropdown>
                    </div>

                    {/* Dropdown 2 */}
                    <div className="dropdown w-full sm:w-auto">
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
                    </div>

                    {/* Search Input and Button */}
                    <div className="flex w-full items-center">
                        <input
                            type="text"
                            className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                            placeholder="검색어 입력"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    setCurrentPage(1);
                                    fetchUserInfoAuditLogs(currentPage, searchtype, search);
                                }
                            }}
                        />
                        <button
                            type="button"
                            className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                            onClick={() => {
                                setCurrentPage(1);
                                fetchUserInfoAuditLogs(currentPage, searchtype, search);
                            }}
                        >
                            검색
                        </button>
                    </div>
                </div>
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
                             // sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'targetUser',
                            title: '정보주체 ID',
                             // sortable: true,
                            textAlign: 'center',
                        },

                        {
                            accessor: 'targetUserName',
                            title: '정보주체 이름',
                             // sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'creator',
                            title: '취급자정보 ID',
                             // sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'creatorName',
                            title: '취급자정보 이름',
                             // sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'taskType',
                            title: '수행업무',
                             // sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'purpose',
                            title: '목적',
                             // sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'taskUserIp',
                            title: '접속지',
                             // sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'createdDate',
                            title: '접속일자',
                             // sortable: true,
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
