'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { ReactNode, useEffect, useState, Fragment } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';
import Image from 'next/image';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetCompsResponse, Pageable, Comps, GetCompLogResponse, CompLog } from '@/types/advisorySystem/types';
import { GetCompsRequestDTO, GetCompLogRequestDTO } from '@/types/advisorySystem/parameters';

interface TableRecord {
    id: number;
    number: string;
    companyName: string;
    businessNumber: string;
    memberInfo: string;
    consultAmount: string;
    registrationDate: string;
    historyManagement: string;
    approvalStatus: string;
    selected: boolean;
}

const rowData2 = [
    {
        turn: '순번',
        consultingTopic: '자문주제',
        expert: '전문가',
        progress: '진행상태',
        consultingDate: '자문일',
        classification: '구분',
    },
    {
        turn: '순번',
        consultingTopic: '자문주제',
        expert: '전문가',
        progress: '진행상태',
        consultingDate: '자문일',
        classification: '구분',
    },
];

const ManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [comps, setComps] = useState<Comps[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    
    const [logPage, setLogPage] = useState(1);
    const LOG_PAGE_SIZES = [10, 20, 30, 50, 100];
    const [logPageSize, setLogPageSize] = useState(LOG_PAGE_SIZES[0]);
    const [compLog, setCompLog] = useState<CompLog[]>([]);
    const [totalRecordsLog, setTotalRecordsLog] = useState(0);

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    // const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [selectedCompany, setSelectedCompany] = useState<TableRecord | null>(null);
    const [showDetails, setShowDetails] = useState(false);
    const [modal, setModal] = useState(false);
    const [modal2, setModal2] = useState(false);
    
    const { postGetComps, postGetCompLog } = useApiAdvisorySystem();
    
    const cols = [
        { accessor: 'compName', title: '기업명' },
        { accessor: 'compNum', title: '사업자등록번호' },
    ];
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [search, setSearch] = useState('');

    const fetchCompsData = async (searchType = searchtype, keyword = search, notApproveFlag:any = null) => {
        let reqDTO: GetCompsRequestDTO = {
            compName: null,
            compNum: null,
            name: null,
            username: null,
            notApproveFlag: notApproveFlag,
        };
        reqDTO[searchType] = keyword;

        if (keyword === null) {
            setSearchType(null);
        }

        try {
            const response = await postGetComps(reqDTO, page-1, pageSize);
            setComps(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchCompLog = async (compId:number) => {
        const reqDTO: GetCompLogRequestDTO = {
            compId: compId
        };

        try {
            const response = await postGetCompLog(reqDTO, logPage-1, logPageSize);
            setCompLog(response.content);
            setTotalRecordsLog(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const handleRowClick = (rowData) => {
        setSelectedCompany(rowData);
        setShowDetails(true);
    };
    
    const handleRowClickLog = (rowData) => {
        setSelectedCompany(rowData);
        fetchCompLog(rowData.compId);
        setModal(true);
    };

    const handleInitCompLog = () => {
        setModal(false);
        setSelectedCompany(null);
        setLogPage(1);
        setLogPageSize(LOG_PAGE_SIZES[0]);
    };

    useEffect(() => {
        fetchCompsData();
    }, [page]);

    useEffect(() => {
        setPage(1);
        setLogPage(1);
    }, [pageSize, logPageSize]);
    
    useEffect(() => {
        if (selectedCompany) {
            fetchCompLog(selectedCompany.compId);
        }
    }, [logPage, logPageSize]);

    // useEffect(() => {
    //     const from = (page - 1) * pageSize;
    //     const to = from + pageSize;
    //     setRecordsData([...initialRecords.slice(from, to)]);
    //     setRecordsData2([...initialRecords2.slice(from, to)]);
    // }, [page, pageSize, initialRecords, initialRecords2]);

    // useEffect(() => {
    //     const data = sortBy(initialRecords, sortStatus.columnAccessor);
    //     setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
    //     const data2 = sortBy(initialRecords2, sortStatus.columnAccessor);
    //     setInitialRecords2(sortStatus.direction === 'desc' ? data2.reverse() : data2);
    //     setPage(1);
    // }, [sortStatus]);

    return (
        <>
            {!showDetails ? (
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
                                        <input type="text" className="form-input ltr:rounded-r-none rtl:rounded-l-none" placeholder="검색어 입력" value={search} onChange={(e) => setSearch(e.target.value)} />

                                        <button 
                                            type="button" 
                                            className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                            onClick={() => {
                                                setSearch(search);
                                                fetchCompsData();
                                            }}
                                        >
                                            검색
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mb-4 flex items-center justify-end gap-2">
                            <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => fetchCompsData(searchtype, search, "Y")}>
                                미승인 기업만 보기
                            </button>
                            <button type="button" className="btn btn-success text-nowrap text-white">
                                다운로드
                            </button>
                        </div>
                        <div className="datatables">
                            <DataTable
                                className="table-hover whitespace-nowrap"
                                records={comps}
                                columns={[
                                    {
                                        accessor: 'compId',
                                        title: '번호',
                                        sortable: true,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'compName',
                                        title: '기업명',
                                        sortable: true,
                                        textAlign: 'center',
                                        render: (row) => (
                                            <div className="cursor-pointer text-blue-600 hover:text-blue-800"
                                                onClick={() => handleRowClick(row)}>
                                                {row.compName as ReactNode}
                                            </div>
                                        )
                                    },
                                    {
                                        accessor: 'compNum',
                                        title: '사업자등록번호',
                                        sortable: true,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'status',
                                        title: '회원사여부',
                                        sortable: true,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'cnsutCnt',
                                        title: '자문받은횟수',
                                        sortable: true,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'createDate',
                                        title: '등록일',
                                        sortable: true,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'historyManagement',
                                        title: '이력관리',
                                        sortable: true,
                                        textAlign: 'center',
                                        render: (row) => (
                                            <div className="cursor-pointer font-bold text-primary hover:text-blue-700" onClick={() => {
                                                handleRowClickLog(row);
                                            }}>
                                                {"이력관리" as ReactNode}
                                            </div>
                                        ),
                                    },
                                    {
                                        accessor: 'statusNm',
                                        title: '승인여부',
                                        sortable: true,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'select',
                                        title: '선택',
                                        textAlign: 'center',
                                        render: () => (
                                            <div className="flex items-center justify-center">
                                                <input type="checkbox" className="h-4 w-4 cursor-pointer" />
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
                            <div className="overflow-x-auto mt-6">
                                <button className='border rounded px-5 py-1 mb-4'>지역별 통계</button>
                                <table className="min-w-full divide-y divide-gray-200 text-nowrap">
                                    <thead>
                                        <tr className="text-center">
                                            <th className="px-4 py-2 border">서울</th>
                                            <th className="px-4 py-2 border">부산</th>
                                            <th className="px-4 py-2 border">대구</th>
                                            <th className="px-4 py-2 border">인천</th>
                                            <th className="px-4 py-2 border">광주</th>
                                            <th className="px-4 py-2 border">대전</th>
                                            <th className="px-4 py-2 border">울산</th>
                                            <th className="px-4 py-2 border">세종</th>
                                            <th className="px-4 py-2 border">경기</th>
                                            <th className="px-4 py-2 border">강원</th>
                                            <th className="px-4 py-2 border">충북</th>
                                            <th className="px-4 py-2 border">충남</th>
                                            <th className="px-4 py-2 border">경북</th>
                                            <th className="px-4 py-2 border">경남</th>
                                            <th className="px-4 py-2 border">전북</th>
                                            <th className="px-4 py-2 border">전남</th>
                                            <th className="px-4 py-2 border">제주</th>
                                            <th className="px-4 py-2 border">합</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="text-center border-l border-r">
                                            <td className="px-4 py-2 border">193</td>
                                            <td className="px-4 py-2 border">12</td>
                                            <td className="px-4 py-2 border">8</td>
                                            <td className="px-4 py-2 border">13</td>
                                            <td className="px-4 py-2 border">8</td>
                                            <td className="px-4 py-2 border">27</td>
                                            <td className="px-4 py-2 border">2</td>
                                            <td className="px-4 py-2 border">6</td>
                                            <td className="px-4 py-2 border">113</td>
                                            <td className="px-4 py-2 border">5</td>
                                            <td className="px-4 py-2 border">6</td>
                                            <td className="px-4 py-2 border">3</td>
                                            <td className="px-4 py-2 border">3</td>
                                            <td className="px-4 py-2 border">5</td>
                                            <td className="px-4 py-2 border">3</td>
                                            <td className="px-4 py-2 border">2</td>
                                            <td className="px-4 py-2 border">4</td>
                                            <td className="px-4 py-2 border">413</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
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
                                                    <h1 className="text-center text-xl font-bold">이력관리</h1>
                                                </div>
                                                {/* <div className="mb-8 flex items-center gap-2">
                                                    <h1 className="text-base">현재 관리자</h1>
                                                    <div className="rounded border bg-gray-200 px-32 py-0.5 text-center text-base font-bold">김표준</div>
                                                </div> */}
                                                {/* <h1 className="mb-4 text-center text-xl font-bold">이관할 관리자 선택</h1> */}
                                                <>
                                                    <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                                                        <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                                                            
                                                        </div>
                                                    </div>
                                                    <div className="datatables">
                                                        <DataTable
                                                            className="table-hover whitespace-nowrap"
                                                            records={compLog}
                                                            columns={[
                                                                {
                                                                    accessor: 'index',
                                                                    title: '순번',
                                                                    sortable: true,
                                                                    textAlign: 'center',
                                                                    render: (_, index) => index + 1 + logPageSize * (logPage - 1),
                                                                },
                                                                {
                                                                    accessor: 'title',
                                                                    title: '자문주제',
                                                                    sortable: true,
                                                                    textAlign: 'center',
                                                                },
                                                                {
                                                                    accessor: 'name',
                                                                    title: '전문가',
                                                                    sortable: true,
                                                                    textAlign: 'center',
                                                                },
                                                                {
                                                                    accessor: 'progressStatusNm',
                                                                    title: '진행상태',
                                                                    sortable: true,
                                                                    textAlign: 'center',
                                                                },
                                                                {
                                                                    accessor: 'cnsutDate',
                                                                    title: '자문일',
                                                                    sortable: true,
                                                                    textAlign: 'center',
                                                                },
                                                                {
                                                                    accessor: 'cateList',
                                                                    title: '구분',
                                                                    sortable: true,
                                                                    textAlign: 'center',
                                                                    render: (row) => row.cateList.map(cate => cate.cateNm).join(', '),
                                                                },
                                                            ]}

                                                            totalRecords={totalRecordsLog}
                                                            recordsPerPage={logPageSize}
                                                            page={logPage}
                                                            onPageChange={(p) => setLogPage(p)}
                                                            onRecordsPerPageChange={setLogPageSize}
                                                            recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                            sortStatus={sortStatus}
                                                            onSortStatusChange={setSortStatus}
                                                            minHeight={200}
                                                            withTableBorder={true}
                                                        />
                                                    </div>
                                                </>
                                                <div className="my-4 flex items-center justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary ltr:ml-3 rtl:mr-3"
                                                        onClick={() => {
                                                            handleInitCompLog();
                                                        }}
                                                    >
                                                        닫기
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
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
                        <div>
                            <div className="border rounded p-4">
                                <h3 className="text-lg font-bold mb-4 text-center">기업 정보</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center">
                                        <label className="w-32">기업명</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={selectedCompany?.companyName || '(주)한국전자'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">사업자등록번호</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={selectedCompany?.businessNumber || '000-00-00000'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">대표자</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'홍길동'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">설립연도</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'1999'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">상시종업원수</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'100'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">주요제품/서비스</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'PLC(Programmable Logic Controller), 센서, 모터 드라이브'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">홈페이지</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'www.HankookES.com'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">우편번호</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'48281'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">주소</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'서울특별시 강남구 공항대로 12번길 3층'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">사업자등록증</label>
                                        <div className="flex-1 flex justify-center p-2">
                                            <Image
                                                src="/assets/images/image-2.png"
                                                alt="사업자등록증"
                                                className="object-cover"
                                                width={129}
                                                height={195}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mb-4 flex items-center justify-end gap-2 mt-4">
                                <button type="button" className="btn btn-primary text-nowrap text-white">
                                    수정
                                </button>
                                <button type="button" className="btn btn-success text-nowrap text-white" onClick={() => setShowDetails(false)}>
                                    목록
                                </button>
                            </div>
                        </div>

                        <div>
                            <div className="border rounded p-4">
                                <h3 className="text-lg text-center font-bold mb-4">담당자 정보</h3>
                                <div className="space-y-3 mb-80">
                                    <div className="flex items-center">
                                        <label className="w-32">ID</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'testid1234'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">이름</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'김표준'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">부서</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'표준화전략팀'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">직위</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'팀장'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">유선전화</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'02-123-4567'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">휴대전화</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'010-0987-6543'}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">이메일 주소</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={'testid1234@gmail.com'}
                                            readOnly
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="mb-4 flex items-center justify-end gap-2 mt-4">
                                <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => setShowDetails(false)}>
                                    승인
                                </button>
                                <button type="button" className="btn btn-success text-nowrap text-white" onClick={() => setModal2(true)}>
                                    반려
                                </button>
                            </div>
                        </div>
                    </div>
                    <Transition appear show={modal2} as={Fragment}>
                        <Dialog as="div" open={modal2} onClose={() => setModal2(false)}>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-4 md:px-10 lg:px-36 text-black dark:text-white-dark">
                                            <div className="p-4 sm:p-6">
                                                <h1 className="text-base sm:text-lg text-center mb-4 sm:mb-6">반려사유 입력</h1>

                                                <div className="border rounded flex flex-col gap-3 sm:gap-4 py-6 sm:py-12 md:py-32 px-3 sm:px-4 text-sm sm:text-base">
                                                    <p>귀하께서 신청하신 기업 회원가입 건과 관련하여 제출하신 사업자등록증을 검토한 결과, 해당 사업자등록증의 유효기간이 만료되었거나 등록증 자체의 유효성을 확인할 수 없는 문제가 발견되었습니다. 유효하지 않은 사업자등록증으로는 회원가입 승인이 어려운 점 양해 부탁드립니다.</p>

                                                    <p>회원가입 승인을 위해 유효한 사업자등록증을 다시 제출해 주시길 요청드립니다. 새롭게 제출된 서류가 확인되는 즉시 신속히 처리하도록 하겠습니다. 추가 문의 사항이 있으시면 언제든 고객센터로 연락 주십시오.</p>

                                                    <p>감사합니다.</p>
                                                </div>

                                                <div className="flex justify-center mt-4 sm:mt-6">
                                                    <button type="button" className="btn btn-success text-white px-6 py-2" onClick={() => setModal2(false)}>
                                                        저장
                                                    </button>
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </>
            )}
        </>
    );
};

export default ManagerListTable;
