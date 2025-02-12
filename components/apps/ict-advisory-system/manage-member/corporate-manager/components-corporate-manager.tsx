'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Link from 'next/link';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetCompManagersResponse, CompManagers, GetCompManagerResponse, GetChangeManagerResponse } from '@/types/advisorySystem/types';
import { GetCompManagersRequestDTO, GetCompManagerRequestDTO, UpdateCompManagerStatusRequestDTO, DownloadExcelCompManagerRequestDTO } from '@/types/advisorySystem/parameters';


const ComponentsCorporateManager = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [compManagers, setCompManagers] = useState<CompManagers[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [compManager, setCompManager] = useState<GetCompManagerResponse | null>(null);
    const [checkedManagers, setCheckedManagers] = useState<[]>([]);

    const [activePage1, setActivePage1] = useState(false);
    const [activePage2, setActivePage2] = useState(false);
    const [activePage3, setActivePage3] = useState(false);
    
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [selectedCompManager, setSelectedCompManager] = useState<any | null>(null);
    const [modal1, setModal1] = useState(false);

    const { postGetCompManagers, postGetCompManager, postUpdateCompManagerStatus, postGetChangeManager, postUpdateChangeManagerStatus, postCompManagerDownloadExcel } = useApiAdvisorySystem();
    
    const cols = [
        { accessor: 'name', title: '담당자명' },
        { accessor: 'department', title: '소속부서' },
    ];
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [search, setSearch] = useState('');
    const [rejectReason, setRejectReason] = useState('');

    const fetchCompManagersData = async (searchType = searchtype, keyword = search) => {
        let reqDTO: GetCompManagersRequestDTO = {
            name: null,
            department: null,
        };
        
        if (keyword === null) {
            setSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postGetCompManagers(reqDTO, page-1, pageSize);
            setCompManagers(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchCompManagerData = async (memberId: string) => {
        let reqDTO: GetCompManagerRequestDTO = {
            memberId: memberId,
        };
        
        try {
            const response = await postGetCompManager(reqDTO);
            setCompManager(response);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchChangeManagerData = async (memberId: string) => {
        let reqDTO: GetCompManagerRequestDTO = {
            memberId: memberId,
        };
        
        try {
            const response = await postGetChangeManager(reqDTO);
            setCompManager(response);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchCompManagerDownloadExcelData = async (searchType = searchtype, keyword = search) => {
        let reqDTO: DownloadExcelCompManagerRequestDTO = {
            name: null,
            department: null,
            memberIds: checkedManagers,
        };

        if (keyword === null) {
            setSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postCompManagerDownloadExcel(reqDTO);
            const blob = new Blob([response], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '기업담당자.xlsx'; // 다운로드할 파일 이름
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const updateCompManagerStatus = async (memberId:string, status:number, notes?:string) => {
        const reqDTO: UpdateCompManagerStatusRequestDTO = {
            memberId: memberId,
            status: status,
            notes: notes || null
        };
        
        try {
            const response = await postUpdateCompManagerStatus(reqDTO);
            console.log('/api/v1/cnsut/cms/companies/update-manager-status response', response)
            
            // Blob 생성 (엑셀 파일 형식으로 변경)
            const blob = new Blob([response], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            
            // 다운로드 링크 생성
            const link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.download = 'corporate_manager.xlsx'; // 파일 이름을 엑셀 파일에 맞게 수정

            // 링크 클릭
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const updateChangeManagerStatus = async (memberId:string, status:number, notes?:string) => {
        const reqDTO: UpdateCompManagerStatusRequestDTO = {
            memberId: memberId,
            status: status,
            notes: notes || null
        };
        
        try {
            const response = await postUpdateChangeManagerStatus(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const handleRowClick = async (row) => {
        await setSelectedCompManager(row);
        await fetchCompManagerData(row.memberId);
        setActivePage1(true);
    };

    const handleRowClickChangeManager = async (row) => {
        await setSelectedCompManager(row);
        await fetchChangeManagerData(row.memberId);
        setActivePage1(true);
    };

    const handleInitCompManager = () => {
        setActivePage1(false);
        setSelectedCompManager(null);
    }

    const handleUpdateCompManagerStatus = async (status:number, notes:any=null) => {
        await updateCompManagerStatus(selectedCompManager?.memberId, status, notes);
        await fetchCompManagerData(selectedCompManager?.memberId);
        fetchCompManagersData();
        setSelectedCompManager(null);
        setActivePage1(false);
        setModal1(false);
    };
    
    const handleUpdateChangeManagerStatus = async (status:number, notes:any=null) => {
        await updateChangeManagerStatus(selectedCompManager?.memberId, status, notes);
        await fetchChangeManagerData(selectedCompManager?.memberId);
        fetchCompManagersData();
        setSelectedCompManager(null);
        setActivePage1(false);
        setModal1(false);
    };

    const handleDownload = async () => {
        await fetchCompManagerDownloadExcelData();
    }

    useEffect(() => {
        fetchCompManagersData();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    return (
        <div className="panel mt-6">
            {!activePage1 && !activePage2 && !activePage3 ? (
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
                                        className="form-input rounded-md" 
                                        placeholder="검색어 입력" 
                                        value={search} 
                                        onChange={(e) => setSearch(e.target.value)} 
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                setPage(1);
                                                setSearch(search);
                                                fetchCompManagersData();
                                                setCheckedManagers([]);
                                            }
                                        }}
                                    />

                                    <button 
                                        type="button" 
                                        className="btn btn-outline-primary text-nowrap bg-blue-500 text-white rounded-md"
                                        onClick={() => {
                                            setPage(1);
                                            setSearch(search);
                                            fetchCompManagersData();
                                            setCheckedManagers([]);
                                        }}
                                    >
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <button type="button" className="btn btn-success text-nowrap text-white" onClick={handleDownload}>
                            다운로드
                        </button>
                    </div>

                    <div className="datatables">
                        <DataTable<CompManagers>
                            className="table-hover whitespace-nowrap"
                            records={compManagers}
                            noRecordsText="등록된 데이터가 없습니다."
                            columns={[
                                {
                                    accessor: 'rowNum',
                                    title: '번호',
                                    width: 75,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'name',
                                    title: '담당자 성명',
                                    width: 150,
                                    textAlign: 'center',
                                    render: (row) => (
                                        <div className={`${row.statusNm === '담당자변경신청' ? '' : 'cursor-pointer text-blue-600 hover:text-blue-800'}`}
                                            onClick={() => row.statusNm !== '담당자변경신청' && handleRowClick(row)}>
                                            {row.name as ReactNode}
                                        </div>
                                    )
                                },
                                {
                                    accessor: 'department',
                                    title: '소속부서',
                                    width: 150,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'statusNm',
                                    title: '활동상태',
                                    width: 100,
                                    textAlign: 'center',
                                    render: (row) => (
                                        <div className={`${row.statusNm === '담당자변경신청' ? 'cursor-pointer text-blue-600 hover:text-blue-800' : ''}`}
                                            onClick={() => row.statusNm === '담당자변경신청' && handleRowClickChangeManager(row)}>
                                            {row.statusNm}
                                        </div>
                                    )
                                    // hidden: hideCols.includes('activate'),
                                },
                                {
                                    accessor: 'updatedDate',
                                    title: '수정일',
                                    width: 75,
                                    textAlign: 'center',
                                    render: (row) => (
                                        <div>
                                            {row.updatedDate.split("T")[0]}
                                        </div>
                                    ),
                                    // hidden: hideCols.includes('activate'),
                                },
                                {
                                    accessor: 'activate',
                                    title: '선택',
                                    width: 75,
                                    textAlign: 'center',
                                    // hidden: hideCols.includes('activate'),
                                    render: (row) => (
                                        <div className="flex items-center justify-center">
                                            <input 
                                                type="checkbox" 
                                                className="h-4 w-4 cursor-pointer" 
                                                checked={checkedManagers.some(manager => manager.memberId === row.memberId)}
                                                onChange={() => {
                                                    if (checkedManagers.some(manager => manager.memberId === row.memberId)) {
                                                        setCheckedManagers(checkedManagers.filter(manager => manager.memberId !== row.memberId));
                                                    } else {
                                                        setCheckedManagers([...checkedManagers, {memberId: row.memberId}]);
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
                </>
            ) : (
                <>
                    {activePage1 && (
                        <div className="mx-auto max-w-[684px] px-4 sm:px-6">
                            <h2 className="mb-5 text-center text-lg font-bold">이력상세</h2>
                            <div className="border-grey-200 mb-6 border-t">
                                <div className="border-grey-200 grid grid-cols-1 border-b sm:grid-cols-2">
                                    <div className="flex items-stretch border-b border-r">
                                        <div className="w-36 min-w-[144px] bg-gray-300 px-4 py-2 sm:px-6">기관명</div>
                                        <div className="flex-1 px-4 py-2 sm:px-6">{compManager?.compName}</div>
                                    </div>
                                    <div className="flex items-stretch border-r ">
                                        <div className="w-36 min-w-[144px] bg-gray-300 px-4 py-2 sm:px-6">사업자등록번호</div>
                                        <div className="flex-1 px-4 py-2 sm:px-6">{compManager?.compNum}</div>
                                    </div>
                                </div>
                                <div className="border-grey-200 grid grid-cols-1 border-b sm:grid-cols-2">
                                    <div className="flex items-center border-b border-r">
                                        <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">대표자</div>
                                        <div className="text-nowrap px-4 py-2 sm:px-6">{compManager?.ceoName}</div>
                                    </div>
                                    <div className="flex items-center border-r">
                                        <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">설립년도</div>
                                        <div className="text-nowrap px-4 py-2 sm:px-6">{compManager?.estbYear}</div>
                                    </div>
                                </div>
                                <div className="border-grey-200 grid grid-cols-1 border-b sm:grid-cols-2">
                                    <div className="flex items-center border-b border-r">
                                        <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">담당자 성명</div>
                                        <div className="flex-1 text-nowrap px-4 py-2 sm:px-6">{compManager?.name}</div>
                                    </div>
                                    <div className="flex items-center border-r">
                                        <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">담당자 부서</div>
                                        <div className="flex-1 text-nowrap px-4 py-2 sm:px-6">{compManager?.department}</div>
                                    </div>
                                </div>
                                <div className="border-grey-200 grid border-b">
                                    <div className="flex items-stretch border-r">
                                        <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">담당자 연락처</div>
                                        <div className="flex-1 overflow-x-auto px-4 py-2 sm:px-6">{compManager?.phoneHead}-{compManager?.phoneMid}-{compManager?.phoneTail}</div>
                                    </div>
                                </div>
                                <div className="border-grey-200 grid border-b">
                                    <div className="flex items-stretch border-r">
                                        <div className="w-36 min-w-[144px] bg-gray-300 px-4 py-2 sm:px-6">담당자 이메일</div>
                                        <div className="flex-1 break-all px-4 py-2 sm:px-6">{compManager?.emailHead}@{compManager?.emailTail}</div>
                                    </div>
                                </div>
                                <div className="border-grey-200 grid border-b">
                                    <div className="flex items-center border-r">
                                        <div className="w-36 min-w-[144px] text-nowrap bg-gray-300 px-4 py-2 sm:px-6">활동상태</div>
                                        {compManager?.activeStatusNm === '담당자변경신청' ? (
                                            <div className="flex-1 text-nowrap px-4 py-2 sm:px-6">{compManager?.activeStatusNm}</div>
                                        ) : (
                                            <div className="flex-1 text-nowrap px-4 py-2 sm:px-6">{compManager?.statusNm}</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            {compManager?.activeStatusNm === '담당자변경신청' ? (
                                <div className="flex flex-col justify-end gap-2 sm:flex-row sm:gap-4">
                                    <button className="btn btn-primary w-full text-nowrap sm:w-auto" onClick={() => handleUpdateChangeManagerStatus(296)}>
                                        승인
                                    </button>
                                    <button className="btn btn-primary w-full text-nowrap sm:w-auto" onClick={() => setModal1(true)}>
                                        반려
                                    </button>
                                    <button className="btn btn-dark w-full text-nowrap sm:w-auto" onClick={handleInitCompManager}>목록</button>
                                </div>
                            ) : compManager?.statusNm === '활동정지' ? (
                                <div className="flex flex-col justify-end gap-2 sm:flex-row sm:gap-4">
                                    <button className="btn btn-primary w-full text-nowrap sm:w-auto" onClick={() => {
                                        handleUpdateCompManagerStatus(358);
                                        setActivePage1(false);
                                    }}>
                                        활동재개
                                    </button>
                                    <button className="btn btn-dark w-full text-nowrap sm:w-auto" onClick={handleInitCompManager}>
                                        목록
                                    </button>
                                </div>
                            ) : (
                                <div className="flex flex-col justify-end gap-2 sm:flex-row sm:gap-4">
                                    <button className="btn btn-primary w-full text-nowrap sm:w-auto" onClick={() => (compManager?.statusNm === '활동중' ? setModal1(true) : setActivePage1(false))}>
                                        활동중지
                                    </button>
                                    <button className="btn btn-dark w-full text-nowrap sm:w-auto" onClick={handleInitCompManager}>
                                        목록
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                    {activePage2 && (
                        <div>
                            <div>hihi</div>
                            <div className="mt-4 flex justify-end gap-4">
                                <button className="btn btn-dark" onClick={() => setActivePage2(false)}>
                                    목록
                                </button>
                            </div>
                        </div>
                    )}
                    {activePage3 && (
                        <div>
                            <div>haha</div>
                            <div className="mt-4 flex justify-end gap-4">
                                <button className="btn btn-dark" onClick={() => setActivePage3(false)}>
                                    목록
                                </button>
                            </div>
                        </div>
                    )}
                    <Transition appear show={modal1} as={Fragment}>
                        <Dialog as="div" open={modal1} onClose={() => setModal1(false)}>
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
                                        <Dialog.Panel
                                            as="div"
                                            className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-4 text-black dark:text-white-dark md:px-10 lg:px-36"
                                        >
                                            {compManager?.activeStatusNm === '담당자변경신청' ? (
                                                <div className="p-4 sm:p-6">
                                                    <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">반려 사유</h1>

                                                    <textarea
                                                        className="border rounded flex flex-col gap-3 sm:gap-4 py-6 sm:py-12 md:py-32 px-3 sm:px-4 text-sm sm:text-base form-input"
                                                        placeholder="반려 사유를 입력하세요."
                                                        value={rejectReason}
                                                        onChange={(e) => setRejectReason(e.target.value)}
                                                    />
                                                    <div className="mt-4 flex justify-center sm:mt-6">
                                                        <button type="button" className="btn btn-success px-6 py-2 text-white" onClick={() => {
                                                            handleUpdateChangeManagerStatus(297, rejectReason);
                                                        }}>
                                                            저장
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="p-4 sm:p-6">
                                                    <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">활동중지 사유</h1>

                                                    <textarea
                                                        className="border rounded flex flex-col gap-3 sm:gap-4 py-6 sm:py-12 md:py-32 px-3 sm:px-4 text-sm sm:text-base form-input"
                                                        placeholder="활동중지 사유를 입력하세요."
                                                        value={rejectReason}
                                                        onChange={(e) => setRejectReason(e.target.value)}
                                                    />
                                                    <div className="mt-4 flex justify-center sm:mt-6">
                                                        <button type="button" className="btn btn-success px-6 py-2 text-white" onClick={() => {
                                                            handleUpdateCompManagerStatus(359, rejectReason);
                                                        }}>
                                                            저장
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </>
            )}
        </div>
    );
};

export default ComponentsCorporateManager;
