'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetAdminsResponse, Pageable, Admins } from '@/types/advisorySystem/types';
import { GetAdminsRequestDTO, CreateAdminTransferRequestDTO } from '@/types/advisorySystem/parameters';


interface TableRecord {
    number: number;
    name: string;
    id: string;
    department_name: string;
    contact: string;
    selected: boolean;
}

const rowData = [
    { number: 1, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
];

const rowData2 = [
    { number: 1, name: `성명`, id: `아이디`, department_name: `부서명`, contact: `010-0000-0000`, selected: true },
];

const EnterpriseListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [admins, setAdmins] = useState<Admins[]>([]);
    const [selectedAdmin, setSelectedAdmin] = useState<string | null>(null);
    const [totalRecords, setTotalRecords] = useState(0);
    
    const [targetPage, setTargetPage] = useState(1);
    const PAGE_SIZES_TARGET = [10, 20, 30, 50, 100];
    const [targetPageSize, setTargetPageSize] = useState(PAGE_SIZES_TARGET[0]);
    const [targetAdmins, setTargetAdmins] = useState<Admins[]>([]);
    const [targetAdmin, setTargetAdmin] = useState<string | null>(null);
    const [targetTotalRecords, setTargetTotalRecords] = useState(0);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [selectedRow, setSelectedRow] = useState<TableRecord | null>(null);
    const [records, setRecords] = useState<TableRecord[]>(recordsData);
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [targetSortStatus, setTargetSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal, setModal] = useState(false);

    
    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };
    
    const { postGetAdmins, postCreateAdminTransfer } = useApiAdvisorySystem();
    
    const cols = [
        { accessor: 'adminId', title: '아이디' },
        { accessor: 'department', title: '부서명' },
        { accessor: 'phoneNumber', title: '연락처' },
    ];

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [targetSearchType, setTargetSearchType] = useState<any>(cols[0].accessor);
    const [search, setSearch] = useState('');
    const [targetSearch, setTargetSearch] = useState('');


    const fetchAdminsData = async (searchType = searchtype, keyword = search) => {
        let reqDTO: GetAdminsRequestDTO = {
            adminId: null,
            department: null,
            phoneNumber: null,
        };
        
        if (keyword === null) {
            setSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postGetAdmins(reqDTO, page-1, pageSize);
            setAdmins(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }   

    const fetchAdminsDataTarget = async (searchType = targetSearchType, keyword = targetSearch) => {
        let reqDTO: GetAdminsRequestDTO = {
            adminId: null,
            department: null,
            phoneNumber: null,
        };
        
        if (keyword === null) {
            setTargetSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postGetAdmins(reqDTO, targetPage-1, targetPageSize);
            setTargetAdmins(response.content);
            setTargetTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }   

    const updateCreateAdminTransfer = async () => {
        let reqDTO: CreateAdminTransferRequestDTO = {
            originAdminId: selectedAdmin,
            targetAdminId: targetAdmin,
        };
        
        try {
            const response = await postCreateAdminTransfer(reqDTO);
            console.log(response);
        } catch (error) {
            console.error('Error:', error);
        }
    }   

    const handleCreateAdminTransfer = async () => {
        await updateCreateAdminTransfer();
        setModal(false);
        setSelectedAdmin(null);
        setTargetAdmin(null);
        // fetchAdminsData();
    }
    
    const handleCancelCreateAdminTransfer = () => {
        setModal(false);
        setTargetSearch("");
        setTargetPage(1);
        setTargetAdmin(null);
    }

    useEffect(() => {
        fetchAdminsData();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        fetchAdminsDataTarget();
    }, [targetPage]);

    useEffect(() => {
        setTargetPage(1);
    }, [targetPageSize]);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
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
                                            fetchAdminsData();
                                            setSelectedAdmin(null);
                                        }
                                    }}
                                />

                                <button 
                                    type="button" 
                                    className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                    onClick={() => {
                                        setPage(1);
                                        setSearch(search);
                                        fetchAdminsData();
                                        setSelectedAdmin(null);
                                    }}
                                >
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={admins}
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '번호',
                                sortable: true,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'name',
                                title: '성명',
                                sortable: true,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'adminId',
                                title: '아이디',
                                sortable: true,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'department',
                                title: '부서명',
                                sortable: true,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'mobile',
                                title: '연락처',
                                sortable: true,
                                textAlign: 'center',
                                render: (row) => {
                                    return `${row.mobileHead}-${row.mobileMid}-${row.mobileTail}`;
                                },
                            },
                            {
                                accessor: 'select',
                                title: '선택',
                                render: (row) => (
                                    <div className="flex items-center justify-center">
                                        <input 
                                            type="checkbox" 
                                            className="h-4 w-4 cursor-pointer" 
                                            checked={selectedAdmin === row.adminId}
                                            onChange={() => {
                                                if (selectedAdmin === row.adminId) {
                                                    setSelectedAdmin(null);
                                                } else {
                                                    setSelectedAdmin(row.adminId);
                                                }
                                            }} 
                                        />
                                    </div>
                                ),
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
                        minHeight={200}
                        withTableBorder={true}
                    />
                </div>
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button 
                        type="button" 
                        className="btn btn-primary text-nowrap text-white" 
                        onClick={() => setModal(true)} 
                        disabled={!selectedAdmin}
                    >
                        담당관리자 이관
                    </button>
                </div>
                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={() => setModal(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                        <div className="flex items-center justify-center py-5 dark:bg-[#121c2c]">
                                            <h1 className="text-center text-xl font-bold">관리자문 내역 이관</h1>
                                        </div>
                                        <div className="mb-8 flex items-center gap-2">
                                            <h1 className="text-base">현재 관리자</h1>
                                            <div className="rounded border bg-gray-200 px-32 py-0.5 text-center text-base font-bold">{selectedAdmin?.name}</div>
                                        </div>
                                        <h1 className="mb-4 text-center text-xl font-bold">이관할 관리자 선택</h1>
                                        <>
                                            <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                                                <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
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
                                                            value={targetSearch} 
                                                            onChange={(e) => setTargetSearch(e.target.value)} 
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter') {
                                                                    setTargetPage(1);
                                                                    setTargetSearch(search);
                                                                    fetchAdminsDataTarget();
                                                                    setTargetAdmin(null);
                                                                }
                                                            }}
                                                        />

                                                        <button 
                                                            type="button" 
                                                            className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                                            onClick={() => {
                                                                setTargetPage(1);
                                                                setTargetSearch(search);
                                                                fetchAdminsDataTarget();
                                                                setTargetAdmin(null);
                                                            }}
                                                        >
                                                            검색
                                                        </button>
                                                    </div>
                                                </div>
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    className="table-hover whitespace-nowrap"
                                                    records={targetAdmins}
                                                    columns={[
                                                        {
                                                            accessor: 'rowNum',
                                                            title: '번호',
                                                            sortable: true,
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'name',
                                                            title: '성명',
                                                            sortable: true,
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'adminId',
                                                            title: '아이디',
                                                            sortable: true,
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'department',
                                                            title: '부서명',
                                                            sortable: true,
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'mobile',
                                                            title: '연락처',
                                                            sortable: true,
                                                            textAlign: 'center',
                                                            render: (row) => {
                                                                return `${row.mobileHead}-${row.mobileMid}-${row.mobileTail}`;
                                                            },
                                                        },
                                                        {
                                                            accessor: 'select',
                                                            title: '선택',
                                                            render: (row) => (
                                                                <div className="flex items-center justify-center">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        className="h-4 w-4 cursor-pointer" 
                                                                        checked={targetAdmin === row.adminId}
                                                                        onChange={() => {
                                                                            if (targetAdmin === row.adminId) {
                                                                                setTargetAdmin(null);
                                                                            } else {
                                                                                setTargetAdmin(row.adminId);
                                                                            }
                                                                        }} 
                                                                    />
                                                                </div>
                                                            ),
                                                        },
                                                    ]}
                                                    highlightOnHover
                                                    totalRecords={targetTotalRecords}
                                                    recordsPerPage={targetPageSize}
                                                    page={targetPage}
                                                    onPageChange={(p) => setTargetPage(p)}
                                                    onRecordsPerPageChange={setTargetPageSize}
                                                    recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                    sortStatus={targetSortStatus}
                                                    onSortStatusChange={setTargetSortStatus}
                                                    minHeight={200}
                                                    withTableBorder={true}
                                                />
                                            </div>
                                        </>
                                        <div className="my-4 flex items-center justify-center gap-2">
                                            <button type="button" className="btn btn-outline-dark gap-2" onClick={() => {
                                                handleCancelCreateAdminTransfer();
                                            }}>
                                                목록
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-primary ltr:ml-3 rtl:mr-3"
                                                onClick={() => {
                                                    handleCreateAdminTransfer();
                                                }}
                                            >
                                                저장
                                            </button>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </>
        </div>
    );
};

export default EnterpriseListTable;
