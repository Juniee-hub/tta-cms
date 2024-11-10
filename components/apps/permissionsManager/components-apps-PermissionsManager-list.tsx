'use client';

import IconPlus from '@/components/icon/icon-plus';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const rowData = [
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
    {
        permissionName: '권한 명 00',
        registrationDate: '2024.10.28',
        modificationDate: '2024.10.28',
    },
];

const PermissionsManagerListTable = () => {
    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [showTable, setShowTable] = useState(true);
    const [openSections, setOpenSections] = useState({
        system: false,
        user: false,
        user1: false,
        user2: false,
        user3: false,
        user4: false,
        user5: false,
        user6: false,
        user7: false,
        permission: false,
        forum: false,
    });

    const toggleDropdown = (section) => {
        setOpenSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    return (
        <div className="panel mt-6">

            {showTable ? (
                <>
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <button className="btn btn-primary gap-2" onClick={() => setShowTable(false)}>
                            <IconPlus />
                            권한 생성
                        </button>
                    </div>
                    <div className="datatables">
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            records={recordsData}
                            columns={[
                                {
                                    accessor: 'permissionName',
                                    title: '권한 명',
                                    sortable: true,
                                },
                                {
                                    accessor: 'registrationDate',
                                    title: '등록일',
                                    sortable: true,
                                },
                                {
                                    accessor: 'modificationDate',
                                    title: '수정일',
                                    sortable: true,
                                },
                                {
                                    accessor: 'delete',
                                    title: '삭제',
                                    sortable: true,
                                    render: () => (
                                        <div className="flex h-8 w-12 items-center justify-center rounded-md bg-red-500 shadow-md transition-colors duration-200 hover:bg-red-600">
                                            <Link href="/">
                                                <button className="font-semibold text-white">삭제</button>
                                            </Link>
                                        </div>
                                    ),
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
                </>
            ) : (
                <>


                    <div className="flex items-center justify-center">
                        <label className="w-24 font-bold text-gray-800">권한 명</label>
                        <input
                            type="text"
                            placeholder="권한 명 입력"
                            className="flex-1 border max-w-[40rem] border-gray-300 rounded-sm p-1 focus:outline-none focus:border-blue-500"
                        />
                    </div>
                    <div className="flex justify-center space-x-4 p-6">

                        <div className="w-1/3 border border-gray-300">
                            <div className="bg-gray-200 text-center text-lg font-bold py-2 border-b border-gray-300">권한 선택</div>
                            <div className="text-red-500 text-sm p-2">
                                *권한항목을 클릭하면 선택된 권한으로 이동합니다.
                            </div>
                            <div className="p-4 bg-gray-50 text-sm">
                                <ul className="list-none">
                                    <li className="mb-2">- 관리자메뉴</li>
                                    <li className="pl-4 mb-2 cursor-pointer" onClick={() => toggleDropdown('system')}>
                                        <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                            {openSections.system ? '-' : '+'}
                                        </span>
                                        시스템 관리
                                        {openSections.system && (
                                            <ul className="pl-4 mt-1 ml-2 border-l border-gray-400 border-dotted">
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 1
                                                </li>
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 2
                                                </li>
                                            </ul>
                                        )}
                                    </li>
                                    <li className="pl-4 mb-2 cursor-pointer" onClick={() => toggleDropdown('user')}>
                                        <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                            {openSections.user ? '-' : '+'}
                                        </span>
                                        사용자 관리
                                        {openSections.user && (
                                            <ul className="pl-4 mt-1 ml-2 border-l border-gray-400 border-dotted">
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 1
                                                </li>
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 2
                                                </li>
                                            </ul>
                                        )}
                                    </li>
                                    <li className="pl-4 mb-2 cursor-pointer" onClick={() => toggleDropdown('user1')}>
                                        <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                            {openSections.user1 ? '-' : '+'}
                                        </span>
                                        권한 관리
                                        {openSections.user1 && (
                                            <ul className="pl-4 mt-1 ml-2 border-l border-gray-400 border-dotted">
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 1
                                                </li>
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 2
                                                </li>
                                            </ul>
                                        )}
                                    </li>
                                    <li className="pl-4 mb-2 cursor-pointer" onClick={() => toggleDropdown('user2')}>
                                        <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                            {openSections.user2 ? '-' : '+'}
                                        </span>
                                        발간물 관리
                                        {openSections.user2 && (
                                            <ul className="pl-4 mt-1 ml-2 border-l border-gray-400 border-dotted">
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 1
                                                </li>
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 2
                                                </li>
                                            </ul>
                                        )}
                                    </li>
                                    <li className="pl-4 mb-2 cursor-pointer" onClick={() => toggleDropdown('user3')}>
                                        <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                            {openSections.user3 ? '-' : '+'}
                                        </span>
                                        게시판 관리
                                        {openSections.user3 && (
                                            <ul className="pl-4 mt-1 ml-2 border-l border-gray-400 border-dotted">
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 1
                                                </li>
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 2
                                                </li>
                                            </ul>
                                        )}
                                    </li>
                                    <li className="pl-4 mb-2 cursor-pointer" onClick={() => toggleDropdown('user4')}>
                                        <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                            {openSections.user4 ? '-' : '+'}
                                        </span>
                                        ICT표준화전략
                                        {openSections.user4 && (
                                            <ul className="pl-4 mt-1 ml-2 border-l border-gray-400 border-dotted">
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 1
                                                </li>
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 2
                                                </li>
                                            </ul>
                                        )}
                                    </li>
                                    <li className="pl-4 mb-2 cursor-pointer" onClick={() => toggleDropdown('user5')}>
                                        <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                            {openSections.user5 ? '-' : '+'}
                                        </span>
                                        표준화위원회
                                        {openSections.user5 && (
                                            <ul className="pl-4 mt-1 ml-2 border-l border-gray-400 border-dotted">
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 1
                                                </li>
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 2
                                                </li>
                                            </ul>
                                        )}
                                    </li>
                                    <li className="pl-4 mb-2 cursor-pointer" onClick={() => toggleDropdown('user6')}>
                                        <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                            {openSections.user6 ? '-' : '+'}
                                        </span>
                                        사업참가자
                                        {openSections.user6 && (
                                            <ul className="pl-4 mt-1 ml-2 border-l border-gray-400 border-dotted">
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 1
                                                </li>
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 2
                                                </li>
                                            </ul>
                                        )}
                                    </li>
                                    <li className="pl-4 mb-2 cursor-pointer" onClick={() => toggleDropdown('user7')}>
                                        <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                            {openSections.user7 ? '-' : '+'}
                                        </span>
                                        ICT 표준화 포럼
                                        {openSections.user7 && (
                                            <ul className="pl-4 mt-1 ml-2 border-l border-gray-400 border-dotted">
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 1
                                                </li>
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    Option 2
                                                </li>
                                            </ul>
                                        )}
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <button className="text-gray-500 text-2xl">↔</button>
                        </div>
                        <div className="w-1/3 border border-gray-300">
                            <div className="bg-gray-200 text-center text-lg font-bold py-2 border-b border-gray-300">선택된 권한</div>
                            <div className="text-red-500 text-sm p-2">
                                *권한항목을 클릭하면 선택된 권한에서 삭제됩니다.
                            </div>
                            <div className="p-4 bg-gray-50 text-sm">
                                <ul className="list-none">
                                    <li className="mb-2">- 관리자메뉴</li>
                                    <li className="pl-4 mb-2 cursor-pointer" onClick={() => toggleDropdown('forum')}>
                                        <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                            {openSections.forum ? '-' : '+'}
                                        </span>
                                        ICT 표준화 포럼
                                        {openSections.forum && (
                                            <ul className="pl-4 mt-1 ml-2 border-l border-gray-400 border-dotted">
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    포럼소식
                                                </li>
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    포럼 관리
                                                </li>
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    게시판 관리
                                                </li>
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    회의일정 (국내)
                                                </li>
                                                <li className="relative mb-1 pl-0 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                    기술분야 관리
                                                </li>
                                            </ul>
                                        )}
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end items-center my-4 gap-2">
                        <button type="button" className="border rounded-md px-5 py-1.5">
                            목록
                        </button>
                        <button type="button" className="border rounded-md px-5 py-1.5 bg-green-500 hover:bg-green-600 text-white">
                            저장
                        </button>
                    </div>
                </>
            )}

        </div>
    );
};

export default PermissionsManagerListTable;
