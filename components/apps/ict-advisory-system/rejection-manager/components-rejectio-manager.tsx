'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment, ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { 
    GetUnsubscribeMembersResponse,
    UnsubscribeMembers,
} from '@/types/advisorySystem/types';
import { 
    GetUnsubscribeMembersRequestDTO,
    UpdateUnsubscribeRequestDTO
} from '@/types/advisorySystem/parameters';


interface TableRecord {
    select: string; // 선택
    name: string;   // 성명 
    id: string;     // 아이디
    userGroup: string; // 회원구분
    email: string;  // 이메일
    regDate: string; // 수신거부일
}

interface TableRecord {
    select: string; // 선택
    name: string;   // 성명 
    id: string;     // 아이디
    userGroup: string; // 회원구분
    email: string;  // 이메일
    regDate: string; // 수신거부일
}

const rowData = [
    {
        select: "선택",
        name: "성명",
        id: "아이디",
        userGroup: "회원구분",
        email: "이메일",
        regDate: "수신거부일"
    },
];

const RejectionManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [membersList, setMembersList] = useState<GetUnsubscribeMembersResponse>([]);
    const [checkedMembers, setCheckedMembers] = useState<string[]>([]);

    // show/hide
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'select'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'select',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal, setModal] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState<TableRecord | null>(null);
    const [isReadOnly, setIsReadOnly] = useState(true);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const { 
        postGetUnsubscribeMembers,
        postDownloadUnsubscribeMembersExcel,
        postUpdateUnsubscribe,
        postUpdateSubscribe,
    } = useApiAdvisorySystem();

    const cols = [
        { accessor: 'name', title: '성명' },
        { accessor: 'memberId', title: '아이디' },
        { accessor: 'email', title: '이메일' },
    ];

    const [search, setSearch] = useState<string>('');
    const [searchType, setSearchType] = useState<string>(cols[0].accessor);
    


    const fetchUnsubscribeMembers = async (searchtype:string = searchType, keyword:string = search) => {
        let reqDTO: GetUnsubscribeMembersRequestDTO = {
            name: "",
            memberId: "",
            email: "",
        };

        if (keyword === null) {
            setSearchType(null);
        } else {
            reqDTO[searchtype] = keyword;
        }

        try {
            const response = await postGetUnsubscribeMembers(reqDTO, page-1, pageSize);
            setMembersList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchUnsubscribeMembersDownloadExcelData = async (searchType = searchType, keyword = search) => {
        let reqDTO: GetUnsubscribeMembersRequestDTO = {
            name: null,
            memberId: null,
            email: null,
        };

        if (keyword === null) {
            setSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postDownloadUnsubscribeMembersExcel(reqDTO);
            // 수정필요. excel 다운로드 처리
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const updateUnsubscribeMembers = async () => {
        let reqDTO: UpdateUnsubscribeRequestDTO = {
            userInfoList: checkedMembers.map(memberId => ({ memberId: memberId })),
        };
        await postUpdateUnsubscribe(reqDTO);
    }

    const updateSubscribeMembers = async () => {
        let reqDTO: UpdateUnsubscribeRequestDTO = {
            userInfoList: checkedMembers.map(memberId => ({ memberId: memberId })),
        };
        await postUpdateSubscribe(reqDTO);
    }

    const handleUpdateUnsubscribe = async () => {
        await updateUnsubscribeMembers();
        await fetchUnsubscribeMembers();
        setCheckedMembers([]);
    }

    const handleUpdateSubscribe = async () => {
        await updateSubscribeMembers();
        await fetchUnsubscribeMembers();
        setCheckedMembers([]);
    }

    const handleMembersSearch = () => {
        setPage(1);
        setSearch(search);
        fetchUnsubscribeMembers();
        setCheckedMembers([]);
    }

    useEffect(() => {
        fetchUnsubscribeMembers();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    // useEffect(() => {
    //     const from = (page - 1) * pageSize;
    //     const to = from + pageSize;
    //     setRecordsData([...initialRecords.slice(from, to)]);
    // }, [page, pageSize, initialRecords]);

    // useEffect(() => {
    //     const data = sortBy(initialRecords, sortStatus.columnAccessor);
    //     setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
    //     setPage(1);
    // }, [sortStatus]);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        <select
                            className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                            value={searchType}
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
                                            handleMembersSearch();
                                        }
                                    }}
                                />

                                <button 
                                    type="button" 
                                    className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                    onClick={() => {
                                        handleMembersSearch();
                                    }}
                                >
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => {
                        fetchUnsubscribeMembersDownloadExcelData();
                    }}>
                        엑셀 다운로드
                    </button>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={membersList}
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '번호',
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'name',
                                title: '성명',
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'memberId',
                                title: '아이디',
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'memberType',
                                title: '회원구분',
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'email',
                                title: '이메일',
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'unsubscribeDate',
                                title: '수신거부일',
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'select',
                                title: '선택',
                                sortable: false,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="flex items-center justify-center">
                                        <input 
                                            type="checkbox" 
                                            className="h-4 w-4 cursor-pointer" 
                                            checked={checkedMembers.some(member => member === row.memberId)}
                                            onChange={() => {
                                                if (checkedMembers.some(member => member === row.memberId)) {
                                                    setCheckedMembers(checkedMembers.filter(member => member !== row.memberId));
                                                } else {
                                                    setCheckedMembers([...checkedMembers, row.memberId]);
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
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleUpdateUnsubscribe}>
                            등록
                        </button>
                        <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleUpdateSubscribe}>
                            해제
                        </button>
                    </div>
                </div>
            </>
        </div>
    );
};

export default RejectionManagerListTable;
