'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { AuditLog } from '@/types/portals/types';
import { DataTable } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const InfoProcessingLogListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [search, setSearch] = useState('');

    const [checkboxes, setCheckboxes] = useState({
        수행업무: false,
        '정보주체 이름': false,
        취급자정보: false,
    });
    const handleCheckboxChange = (option) => {
        setCheckboxes((prev) => ({
            ...prev,
            [option]: !prev[option],
        }));
    };

    const { postUserInfoAuditLogs } = useApiPortals();
    const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 20; // Number of rows per page

    const fetchUserInfoAuditLogs = async () => {
        const response = await postUserInfoAuditLogs({
            siteCodeId: 2,
            taskType: '',
            searchType: '',
            keyword: '',
        });
        setAuditLogs(response.content);
        setTotalRecords(response.totalElements);
    };

    useEffect(() => {
        fetchUserInfoAuditLogs();
    }, []);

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
                        <Dropdown
                            placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                            btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                            button={
                                <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                    <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">검색필터</span>
                                    <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                </div>
                            }
                        >
                            <ul className="!min-w-[140px] text-nowrap">
                                {['정보주체 이름', '취급자정보', '수행업무'].map((option, index) => (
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

                    {/* Search Bar */}
                    <div className="w-full">
                        <div className="flex">
                            <input
                                type="text"
                                className="form-input w-full ltr:rounded-r-none rtl:rounded-l-none"
                                placeholder="검색어 입력"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                검색
                            </button>
                        </div>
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
                    records={auditLogs.map((log, i) => ({ ...log, number: i + 1 }))}
                    columns={[
                        {
                            accessor: 'number',
                            title: '순번',
                            sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'auditLogId',
                            title: '정보주체 ID',
                            sortable: true,
                            textAlign: 'center',
                        },

                        {
                            accessor: 'targetUser',
                            title: '정보주체 이름',
                            sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'siteCodeId',
                            title: '처리자 정보 ID',
                            sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'siteCodeNameKr',
                            title: '처리자명 이름',
                            sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'taskType',
                            title: '수행업무',
                            sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'purpose',
                            title: '목적',
                            sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'taskUserIp',
                            title: '접속지',
                            sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'createdDate',
                            title: '접속일자',
                            sortable: true,
                            textAlign: 'center',
                        },
                    ]}
                    totalRecords={totalRecords}
                    recordsPerPage={pageSize}
                    page={currentPage}
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    );
};

export default InfoProcessingLogListTable;
