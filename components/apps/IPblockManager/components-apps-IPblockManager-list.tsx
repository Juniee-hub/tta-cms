'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPlus from '@/components/icon/icon-plus';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { GetIpsItem } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { GetIpsResponse } from '@/types/portals/types';

type RowData = {
    ipId: number;
    turn: number;
    name: string;
    ip: string;
    status: boolean;
};

const cols = [
    { accessor: 'name', title: '관리용 이름' },
    { accessor: 'ip_addr', title: 'IP주소' },
];

const defaultFilters = {
    permitFlag: '',
    searchType: cols[0].accessor,
    keyword: '',
}

let fixedFilters = defaultFilters;

const IPblockManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<GetIpsItem[]>([]);
    const [selectedRow, setSelectedRow] = useState<RowData | null>(null);
    const [isEdit, setIsEdit] = useState(false);
    const [isAllowed, setIsAllowed] = useState<boolean | null>(null);

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal3, setModal3] = useState(false);
    const [permitFlag, setPermitFlag] = useState<null | 'Y' | 'N'>(null);
    const [idIPs, setIdIPs] = useState<number>(0);

    const { postGetIps, postGetIp, postUpdateIpInfo, postCreateIpInfo } = useApiPortals();

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const fetchIpData = async (permitFlag: string | null) => {

        const request = {
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            permitFlag: permitFlag,
        }

        try {
            const response = await postGetIps(request, page-1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleApplyClick = (isAllowed: boolean | null) => {
        setIsAllowed(isAllowed);
        setPermitFlag(isAllowed === null ? null : isAllowed ? 'Y' : 'N');
        fetchIpData(isAllowed === null ? null : isAllowed ? 'Y' : 'N');
    };

    const [formData, setFormData] = useState({
        ip: '',
        name: '',
        status: '',
    });

    const handleRowClick = async (ipId: number) => {
        try {
            const response = await postGetIp({
                ipId: ipId,
            });

            setFormData({
                ip: response.ipAddr,
                name: response.name,
                status: response.permitFlag,
            });

            setModal3(true);
            setIsEdit(true);
            setIdIPs(ipId);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleUpdateClick = async () => {
        try {
            const response = await postUpdateIpInfo({
                ipId: idIPs,
                name: formData.name,
                ipAddr: formData.ip,
                permitFlag: formData.status,
            });

            if (response) {
                fetchIpData(permitFlag);
                setModal3(false);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleOpen = () => {
        setModal3(true);
        setIsEdit(false);
        setFormData({
            ip: '',
            name: '',
            status: 'Y',
        });
    };

    const handleCreateClick = async () => {
        try {
            const response = await postCreateIpInfo({
                name: formData.name,
                ipAddr: formData.ip,
                permitFlag: formData.status,
            });

            if (response) {
                fetchIpData(permitFlag);
                setModal3(false);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleSearch = () => {
        fixedFilters = {
            permitFlag: filters.permitFlag,
            searchType: filters.searchType,
            keyword: filters.keyword,
        };

        setPage(1);
        fetchIpData(permitFlag);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setPermitFlag(null);
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        setPage(1);
        fetchIpData(permitFlag);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchIpData(permitFlag);
            setResetfilters(false);
        } else {
            fetchIpData(permitFlag);
        }
    }, [page, resetfilters]);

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
                        <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center mb-4">
                                    <label className="w-32 text-sm font-medium">허용/차단 여부</label>
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => {
                                                setFilters({ ...filters, permitFlag: '' });
                                                handleApplyClick(null);
                                            }} 
                                            className={`btn btn-outline shadow-none ${isAllowed === null ? 'bg-blue-500 text-white' : ''}`}
                                        >
                                            전체
                                        </button>
                                        <button 
                                            onClick={() => {
                                                setFilters({ ...filters, permitFlag: 'Y' });
                                                handleApplyClick(true);
                                            }} 
                                            className={`btn btn-outline shadow-none ${isAllowed === true ? 'bg-blue-500 text-white' : ''}`}
                                        >
                                            허용
                                        </button>
                                        <button 
                                            onClick={() => {
                                                setFilters({ ...filters, permitFlag: 'N' });
                                                handleApplyClick(false);
                                            }} 
                                            className={`btn btn-outline shadow-none ${isAllowed === false ? 'bg-blue-500 text-white' : ''}`}
                                        >
                                            차단
                                        </button>
                                    </div>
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

                <div className="mb-4 flex items-center justify-end gap-2">
                    <button className="btn btn-primary gap-2" onClick={handleOpen}>
                        <IconPlus />
                        등록
                    </button>
                </div>

                <div className="datatables">
                    <DataTable<GetIpsResponse>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={recordsData as any[]}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '순번',
                                width: 100,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'name',
                                title: '관리용 이름',
                                width: 150,
                                hidden: hideCols.includes('name'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'ipAddr',
                                title: 'IP주소',
                                width: 150,
                                hidden: hideCols.includes('modificipationDate'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'permitFlag',
                                title: '허용/차단 여부',
                                width: 100,
                                hidden: hideCols.includes('permitFlag'),
                                textAlign: 'center',
                                render: ({ permitFlag }: any) => (permitFlag === 'Y' ? '허용' : permitFlag === 'N' ? '차단' : ''),
                            },
                            {
                                accessor: 'edit',
                                title: '수정',
                                width: 100,
                                textAlign: 'center',
                                render: ({ ipId }: any) => (
                                    <div className="flex justify-center">
                                        <button
                                            onClick={() => {
                                                handleRowClick(ipId);
                                            }}
                                            type="button"
                                            className="btn btn-success"
                                        >
                                            수정
                                        </button>
                                    </div>
                                ),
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
                    <Transition appear show={modal3} as={Fragment}>
                        <Dialog as="div" open={modal3} onClose={() => setModal3(false)}>
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0"
                                enterTo="opacity-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100"
                                leaveTo="opacity-0"
                            >
                                <div className="fixed inset-0" />
                            </Transition.Child>
                            <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                                <div className="flex min-h-screen items-center justify-center px-4">
                                    <Transition.Child
                                        as={Fragment}
                                        enter="ease-out duration-300"
                                        enterFrom="opacity-0 scale-95"
                                        enterTo="opacity-100 scale-100"
                                        leave="ease-in duration-200"
                                        leaveFrom="opacity-100 scale-100"
                                        leaveTo="opacity-0 scale-95"
                                    >
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                            <div>
                                                <div className="grid grid-cols-5 gap-px bg-gray-200">
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">관리용 이름</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="name"
                                                            value={formData.name}
                                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                            placeholder="기존 관리용 이름"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">IP주소</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="ip"
                                                            value={formData.ip}
                                                            onChange={(e) => setFormData({ ...formData, ip: e.target.value })}
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                            placeholder="IP 주소"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">허용/차단 여부</div>
                                                    <div className="col-span-4 flex items-center border-b border-r bg-white p-2">
                                                        <label className="ml-2 mr-4">
                                                            <input type="radio" name="status" value="Y" checked={formData.status === 'Y'} onChange={() => setFormData({ ...formData, status: 'Y' })} />
                                                            허용
                                                        </label>
                                                        <label>
                                                            <input type="radio" name="status" value="N" checked={formData.status === 'N'} onChange={() => setFormData({ ...formData, status: 'N' })} />
                                                            차단
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={isEdit ? handleUpdateClick : handleCreateClick}>
                                                        {isEdit ? '수정' : '등록'}
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                        목록
                                                    </button>
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </div>
            </>
        </div>
    );
};

export default IPblockManagerListTable;
