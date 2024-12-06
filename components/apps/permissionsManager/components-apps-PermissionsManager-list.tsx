'use client';

import IconPlus from '@/components/icon/icon-plus';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Link from 'next/link';
import { useEffect, useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';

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
    const [modal3, setModal3] = useState(false);
    const [modaldel, setModalDel] = useState(false);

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
        user8: false,
        permission: false,
        forum: false,
    });

    const [openSubSections, setOpenSubSections] = useState({
        option1: false,
        option2: false,
    });

    const toggleSubDropdown = (section: string) => {
        setOpenSubSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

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
            <>
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button className="btn btn-primary gap-2" onClick={() => setModal3(true)}>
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
                                textAlign: 'center',
                            },
                            {
                                accessor: 'registrationDate',
                                title: '등록일',
                                sortable: true,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'modificationDate',
                                title: '수정일',
                                textAlign: 'center',
                                sortable: true,
                            },
                            {
                                accessor: 'delete',
                                title: '삭제',
                                sortable: true,
                                textAlign: 'center',
                                render: () => (
                                    <div className="flex h-8 w-12 items-center justify-center rounded-md shadow-md transition-colors duration-200">
                                        <button type="button" className="btn btn-danger text-nowrap" onClick={() => setModalDel(true)}>
                                            삭제
                                        </button>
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
                    <Transition appear show={modaldel} as={Fragment}>
                        <Dialog as="div" open={modaldel} onClose={() => setModalDel(false)}>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                            <button
                                                type="button"
                                                onClick={() => setModalDel(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                            <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">Confirm Delete</div>
                                            <div className="p-5">
                                                <p>Do you want delete item?</p>
                                                <div className="mt-8 flex items-center justify-end">
                                                    <button type="button" className="btn btn-outline-danger" onClick={() => setModalDel(false)}>
                                                        Cancel
                                                    </button>
                                                    <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => setModalDel(false)}>
                                                        OK
                                                    </button>
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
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
                                            <>
                                                <div className="flex items-center justify-center">
                                                    <label className="w-24 font-bold text-gray-800">권한 명</label>
                                                    <input
                                                        type="text"
                                                        placeholder="권한 명 입력"
                                                        className="max-w-[40rem] flex-1 rounded-sm border border-gray-300 p-1 focus:border-blue-500 focus:outline-none"
                                                    />
                                                </div>
                                                <div className="flex justify-center space-x-4 p-6">
                                                    <div className="w-2/3 border border-gray-300">
                                                        <div className="border-b border-gray-300 bg-gray-200 py-2 text-center text-lg font-bold">권한 선택</div>
                                                        <div className="p-2 text-sm text-red-500">*권한항목을 클릭하면 선택된 권한으로 이동합니다.</div>
                                                        <div className="bg-gray-50 p-4 text-sm">
                                                            <ul className="list-none">
                                                                <li className="mb-2">- 관리자메뉴</li>
                                                                <li className="mb-2 cursor-pointer pl-4" onClick={() => toggleDropdown('system')}>
                                                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                        {openSections.system ? '-' : '+'}
                                                                    </span>
                                                                    시스템 관리
                                                                    {openSections.system && (
                                                                        <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                메인배너 관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                팝업 관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                주요행사 관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                사이트 관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                메뉴 관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                약관 관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                코드 관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                IP 차단 관리
                                                                            </li>
                                                                        </ul>
                                                                    )}
                                                                </li>
                                                                <li className="mb-2 cursor-pointer pl-4" onClick={() => toggleDropdown('user')}>
                                                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                        {openSections.user ? '-' : '+'}
                                                                    </span>
                                                                    사용자 관리
                                                                    {openSections.user && (
                                                                        <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                회원관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                TTA직원관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                개인정보처리이력
                                                                            </li>
                                                                        </ul>
                                                                    )}
                                                                </li>
                                                                <li className="mb-2 cursor-pointer pl-4" onClick={() => toggleDropdown('user1')}>
                                                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                        {openSections.user1 ? '-' : '+'}
                                                                    </span>
                                                                    권한관리
                                                                    {openSections.user1 && (
                                                                        <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                최고관리자 관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                권한 관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                직원권한 관리
                                                                            </li>
                                                                        </ul>
                                                                    )}
                                                                </li>
                                                                <li className="mb-2 cursor-pointer pl-4" onClick={() => toggleDropdown('user3')}>
                                                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                        {openSections.user3 ? '-' : '+'}
                                                                    </span>
                                                                    발간물 관리
                                                                    {openSections.user3 && (
                                                                        <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                                                                            <li
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation();
                                                                                    toggleSubDropdown('option1');
                                                                                }}
                                                                                className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400"
                                                                            >
                                                                                <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                                    {openSubSections.option1 ? '-' : '+'}
                                                                                </span>
                                                                                Option 1
                                                                                {openSubSections.option1 && (
                                                                                    <ul className="ml-6 mt-1">
                                                                                        <li className="mb-1">TTA 저널</li>
                                                                                        <li className="mb-1">ICT Standard Weekly</li>
                                                                                        <li className="mb-1">해외 ICT표준화 동향정보</li>
                                                                                    </ul>
                                                                                )}
                                                                            </li>
                                                                            <li
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation();
                                                                                    toggleSubDropdown('option2');
                                                                                }}
                                                                                className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400"
                                                                            >
                                                                                <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                                    {openSubSections.option2 ? '-' : '+'}
                                                                                </span>
                                                                                Option 2
                                                                                {openSubSections.option2 && (
                                                                                    <ul className="ml-6 mt-1">
                                                                                        <li className="mb-1">표준해설서/자문사례집</li>
                                                                                        <li className="mb-1">ICT 표준화 추진체계 분석서</li>
                                                                                        <li className="mb-1">이슈리포트</li>
                                                                                        <li className="mb-1">ICT 융합 표준 프레임워크</li>
                                                                                        <li className="mb-1">ICT 우수표준/핫이슈</li>
                                                                                        <li className="mb-1">표준동영상 관리</li>
                                                                                    </ul>
                                                                                )}
                                                                            </li>
                                                                        </ul>
                                                                    )}
                                                                </li>
                                                                <li className="mb-2 cursor-pointer pl-4" onClick={() => toggleDropdown('user8')}>
                                                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                        {openSections.user8 ? '-' : '+'}
                                                                    </span>
                                                                    게시판 관리
                                                                    {openSections.user8 && (
                                                                        <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                로드맵/전략맵
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                활용맵
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                표준구조모델
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                설문조사 관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                코드 관리
                                                                            </li>
                                                                        </ul>
                                                                    )}
                                                                </li>
                                                                <li className="mb-2 cursor-pointer pl-4" onClick={() => toggleDropdown('user4')}>
                                                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                        {openSections.user4 ? '-' : '+'}
                                                                    </span>
                                                                    ICT표준화전략
                                                                </li>
                                                                <li className="mb-2 cursor-pointer pl-4" onClick={() => toggleDropdown('user5')}>
                                                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                        {openSections.user5 ? '-' : '+'}
                                                                    </span>
                                                                    표준화위원회
                                                                </li>
                                                                <li className="mb-2 cursor-pointer pl-4" onClick={() => toggleDropdown('user6')}>
                                                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                        {openSections.user6 ? '-' : '+'}
                                                                    </span>
                                                                    사업참가자
                                                                </li>
                                                                <li className="mb-2 cursor-pointer pl-4" onClick={() => toggleDropdown('user7')}>
                                                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                        {openSections.user7 ? '-' : '+'}
                                                                    </span>
                                                                    ICT 표준화 포럼
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <button className="text-2xl text-gray-500">↔</button>
                                                    </div>
                                                    <div className="w-2/3 border border-gray-300">
                                                        <div className="border-b border-gray-300 bg-gray-200 py-2 text-center text-lg font-bold">선택된 권한</div>
                                                        <div className="p-2 text-sm text-red-500">*권한항목을 클릭하면 선택된 권한에서 삭제됩니다.</div>
                                                        <div className="bg-gray-50 p-4 text-sm">
                                                            <ul className="list-none">
                                                                <li className="mb-2">- 관리자메뉴</li>
                                                                <li className="mb-2 cursor-pointer pl-4" onClick={() => toggleDropdown('forum')}>
                                                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                                        {openSections.forum ? '-' : '+'}
                                                                    </span>
                                                                    ICT 표준화 포럼
                                                                    {openSections.forum && (
                                                                        <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                포럼소식
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                포럼 관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                게시판 관리
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                회의일정 (국내)
                                                                            </li>
                                                                            <li className="relative mb-1 pl-0 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                                                기술분야 관리
                                                                            </li>
                                                                        </ul>
                                                                    )}
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                        목록
                                                    </button>
                                                    <button type="button" className="btn btn-primary gap-2" onClick={() => setModal3(false)}>
                                                        생성
                                                    </button>
                                                </div>
                                            </>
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

export default PermissionsManagerListTable;
