'use client';

import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import Link from 'next/link';
import IconPlus from '@/components/icon/icon-plus';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';

const rowData = [
    {
        number: '450',
        infoProviderId: 'vywnsral1234',
        infoProviderName: '김표준',
        handlerId: 'wjdrltwns1234',
        handlerName: '김00',
        task: '수정',
        subject: '회원정보 변경조회',
        ipAddress: '73.227.130.85',
        accessDate: '2024.10.07',
    },
    {
        number: '449',
        infoProviderId: 'vywnsral1234',
        infoProviderName: '김표준',
        handlerId: 'wjdrltwns1234',
        handlerName: '김00',
        task: '수정',
        subject: '회원정보 변경조회',
        ipAddress: '73.227.130.85',
        accessDate: '2024.10.07',
    },
    {
        number: '448',
        infoProviderId: 'vywnsral1234',
        infoProviderName: '김표준',
        handlerId: 'wjdrltwns1234',
        handlerName: '김00',
        task: '삭제',
        subject: '회원정보 삭제',
        ipAddress: '73.227.130.85',
        accessDate: '2024.10.07',
    },
    {
        number: '447',
        infoProviderId: 'vywnsral1234',
        infoProviderName: '김표준',
        handlerId: 'wjdrltwns1234',
        handlerName: '김00',
        task: '수정',
        subject: '회원정보 변경조회',
        ipAddress: '73.227.130.85',
        accessDate: '2024.10.07',
    },
    {
        number: '446',
        infoProviderId: 'vywnsral1234',
        infoProviderName: '김표준',
        handlerId: 'wjdrltwns1234',
        handlerName: '김00',
        task: '수정',
        subject: '회원정보 변경조회',
        ipAddress: '73.227.130.85',
        accessDate: '2024.10.07',
    },
    {
        number: '445',
        infoProviderId: 'vywnsral1234',
        infoProviderName: '김표준',
        handlerId: 'wjdrltwns1234',
        handlerName: '김00',
        task: '수정',
        subject: '회원정보 변경조회',
        ipAddress: '73.227.130.85',
        accessDate: '2024.10.07',
    },
    {
        number: '444',
        infoProviderId: 'vywnsral1234',
        infoProviderName: '김표준',
        handlerId: 'wjdrltwns1234',
        handlerName: '김00',
        task: '수정',
        subject: '회원정보 변경조회',
        ipAddress: '73.227.130.85',
        accessDate: '2024.10.07',
    },
    {
        number: '443',
        infoProviderId: 'vywnsral1234',
        infoProviderName: '김표준',
        handlerId: 'wjdrltwns1234',
        handlerName: '김00',
        task: '수정',
        subject: '회원정보 변경조회',
        ipAddress: '73.227.130.85',
        accessDate: '2024.10.07',
    },
    {
        number: '442',
        infoProviderId: 'vywnsral1234',
        infoProviderName: '김표준',
        handlerId: 'wjdrltwns1234',
        handlerName: '김00',
        task: '수정',
        subject: '회원정보 변경조회',
        ipAddress: '73.227.130.85',
        accessDate: '2024.10.07',
    },
    {
        number: '441',
        infoProviderId: 'vywnsral1234',
        infoProviderName: '김표준',
        handlerId: 'wjdrltwns1234',
        handlerName: '김00',
        task: '수정',
        subject: '회원정보 변경조회',
        ipAddress: '73.227.130.85',
        accessDate: '2024.10.07',
    },
];

const InfoProcessingLogListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);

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

    const cols = [
        { accessor: 'number', title: '순번' },
        { accessor: 'infoProviderId', title: '정보주체 ID' },
        { accessor: 'infoProviderName', title: '정보주체 이름' },
        { accessor: 'handlerId', title: '처리자 정보 ID' },
        { accessor: 'handlerName', title: '처리자명 이름' },
        { accessor: 'task', title: '수행업무' },
        { accessor: 'subject', title: '목적' },
        { accessor: 'ipAddress', title: '접속지' },
        { accessor: 'accessDate', title: '접속일자' },
    ];

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    useEffect(() => {
        setInitialRecords(() => {
            return rowData.filter((item) => {
                return (
                    item.infoProviderId.toLowerCase().includes(search.toLowerCase()) ||
                    item.infoProviderName.toLowerCase().includes(search.toLowerCase()) ||
                    item.handlerId.toLowerCase().includes(search.toLowerCase()) ||
                    item.handlerName.toLowerCase().includes(search.toLowerCase()) ||
                    item.task.toLowerCase().includes(search.toLowerCase()) ||
                    item.subject.toLowerCase().includes(search.toLowerCase()) ||
                    item.ipAddress.toLowerCase().includes(search.toLowerCase()) ||
                    item.accessDate.toLowerCase().includes(search.toLowerCase())
                );
            });
        });
    }, [search]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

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
                    records={recordsData}
                    columns={[
                        {
                            accessor: 'number',
                            title: '순번',
                            sortable: true,
                            hidden: hideCols.includes('number'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'infoProviderId',
                            title: '정보주체 ID',
                            sortable: true,
                            hidden: hideCols.includes('infoProviderId'),
                            textAlign: 'center',
                        },

                        {
                            accessor: 'infoProviderName',
                            title: '정보주체 이름',
                            sortable: true,
                            hidden: hideCols.includes('infoProviderName'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'handlerId',
                            title: '처리자 정보 ID',
                            sortable: true,
                            hidden: hideCols.includes('handlerId'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'handlerName',
                            title: '처리자명 이름',
                            sortable: true,
                            hidden: hideCols.includes('handlerName'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'task',
                            title: '수행업무',
                            sortable: true,
                            hidden: hideCols.includes('task'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'subject',
                            title: '목적',
                            sortable: true,
                            hidden: hideCols.includes('subject'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'ipAddress',
                            title: '접속지',
                            sortable: true,
                            hidden: hideCols.includes('ipAddress'),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'accessDate',
                            title: '접속일자',
                            sortable: true,
                            hidden: hideCols.includes('accessDate'),
                            textAlign: 'center',
                        },
                    ]}
                    highlightOnHover
                    totalRecords={initialRecords.length}
                    recordsPerPage={pageSize}
                    page={page}
                    onPageChange={(p) => setPage(p)}
                    onRecordsPerPageChange={setPageSize}
                    recordsPerPageOptions={[10, 20, 30, 50, 100]}
                    sortStatus={sortStatus}
                    onSortStatusChange={setSortStatus}
                    minHeight={200}
                    withTableBorder={true}
                />
            </div>
        </div>
    );
};

export default InfoProcessingLogListTable;
