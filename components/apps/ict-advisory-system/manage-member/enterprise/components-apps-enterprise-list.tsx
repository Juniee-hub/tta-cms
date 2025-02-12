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
import { GetCompsResponse, Pageable, Comps, GetCompLogResponse, CompLog, GetCompAppResponse } from '@/types/advisorySystem/types';
import { GetCompsRequestDTO, DownloadExcelRequestDTO, GetCompIdRequestDTO, UpdateCompStatusRequestDTO } from '@/types/advisorySystem/parameters';


const EnterpriseListTable = () => {
    const [page, setPage] = useState(1);
    const [notApproveFlag, setNotApproveFlag] = useState<string | null>(null);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [comps, setComps] = useState<Comps[]>([]);
    const [checkedComps, setCheckedComps] = useState<[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    
    const [logPage, setLogPage] = useState(1);
    const LOG_PAGE_SIZES = [10, 20, 30, 50, 100];
    const [logPageSize, setLogPageSize] = useState(LOG_PAGE_SIZES[0]);
    const [compLog, setCompLog] = useState<CompLog[]>([]);
    const [totalRecordsLog, setTotalRecordsLog] = useState(0);
    
    const [compApp, setCompApp] = useState<GetCompAppResponse[]>([]);

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [selectedCompany, setSelectedCompany] = useState<Comps | null>(null);
    const [showDetails, setShowDetails] = useState(false);
    const [modal, setModal] = useState(false);
    const [modal2, setModal2] = useState(false);
    
    const { postGetComps, postGetCompLog, postGetCompApp, postUpdateCompStatus, postCompDownloadExcel } = useApiAdvisorySystem();
    
    const cols = [
        { accessor: 'compName', title: '기업명' },
        { accessor: 'compNum', title: '사업자등록번호' },
    ];
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [search, setSearch] = useState('');

    const [rejectReason, setRejectReason] = useState('');

    const fetchCompsData = async (searchType = searchtype, keyword = search) => {
        let reqDTO: GetCompsRequestDTO = {
            compName: null,
            compNum: null,
            name: null,
            username: null,
            notApproveFlag: notApproveFlag,
        };
        
        if (keyword === null) {
            setSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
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
        const reqDTO: GetCompIdRequestDTO = {
            compId: compId
        };

        try {
            const response = await postGetCompLog(reqDTO, logPage-1, logPageSize);
            // cateList가 1개 이상일 경우 cateNm만 포함하여 새로운 response.content 생성
            const newContent = response.content.flatMap(item => 
                item.cateList.length > 0 ? 
                item.cateList.map(cate => ({ ...item, cateNm: cate.cateNm })) : 
                [item]
            );
            
            setCompLog(newContent);
            setTotalRecordsLog(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    
    const fetchCompApp = async (compId:number) => {
        const reqDTO: GetCompIdRequestDTO = {
            compId: compId
        };
        
        try {
            const response: GetCompAppResponse = await postGetCompApp(reqDTO);
            
            setCompApp(response[0]);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const updateCompAppStatus = async (compId:number, status:number, rejectReason?:string) => {
        const reqDTO: UpdateCompStatusRequestDTO = {
            compId: compId,
            status: status,
            rejectReason: rejectReason || null
        };
        
        try {
            const response = await postUpdateCompStatus(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchCompDownloadExcelData = async (searchType = searchtype, keyword = search) => {
        let reqDTO: DownloadExcelRequestDTO = {
            name: null,
            userId: null,
            cnsutAreas: null,
            currentWorkplace: null,
            notApproveFlag: notApproveFlag,
            compList: checkedComps,
        };

        if (keyword === null) {
            setSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postCompDownloadExcel(reqDTO);
            const blob = new Blob([response], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '기업.xlsx'; // 다운로드할 파일 이름
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const handleRowClick = (row) => {
        setSelectedCompany(row);
        fetchCompApp(row.compId);
        setShowDetails(true);
    };
    
    const handleRowClickLog = (row) => {
        setSelectedCompany(row);
        fetchCompLog(row.compId);
        setModal(true);
    };

    const handleInitCompLog = () => {
        setModal(false);
        setSelectedCompany(null);
        setLogPage(1);
        setLogPageSize(LOG_PAGE_SIZES[0]);
    };

    const handleUpdateCompAppStatus = async (status:number, rejectReason:any=null) => {
        await updateCompAppStatus(selectedCompany?.compId, status, rejectReason);
        setRejectReason("");
        fetchCompsData();
        setShowDetails(false);
        setSelectedCompany(null);
    };

    const handleDownload = async () => {
        await fetchCompDownloadExcelData();
    }

    useEffect(() => {
        fetchCompsData();
    }, [page]);

    useEffect(() => {
        fetchCompsData();
        setCheckedComps([]);
    }, [notApproveFlag]);

    useEffect(() => {
        setPage(1);
        setLogPage(1);
    }, [pageSize, logPageSize, notApproveFlag]);
    
    useEffect(() => {
        if (selectedCompany) {
            fetchCompLog(selectedCompany.compId);
        }
    }, [logPage, logPageSize]);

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
                                                    fetchCompsData();
                                                    setCheckedComps([]);
                                                }
                                            }}
                                        />

                                        <button 
                                            type="button" 
                                            className="btn btn-outline-primary text-nowrap bg-blue-500 text-white rounded-md"
                                            onClick={() => {
                                                setPage(1);
                                                setSearch(search);
                                                fetchCompsData();
                                                setCheckedComps([]);
                                            }}
                                        >
                                            검색
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mb-4 flex items-center justify-end gap-2">
                            <button 
                                type="button" 
                                className={`btn text-nowrap text-white ${notApproveFlag ? 'btn-primary' : 'bg-gray-400'}`} 
                                onClick={() => {
                                    setNotApproveFlag(notApproveFlag === null ? "Y" : null);
                                    setPage(1);
                                }}
                            >
                                {notApproveFlag === null ? '미승인 기업만 보기' : '미승인 기업만 보기 해제'}
                            </button>
                            <button type="button" className="btn btn-success text-nowrap text-white" onClick={handleDownload}>
                                다운로드
                            </button>
                        </div>
                        <div className="datatables">
                            <DataTable<Comps>
                                className="table-hover whitespace-nowrap"
                                withTableBorder={true}
                                withColumnBorders
                                striped
                                highlightOnHover
                                records={comps}
                                noRecordsText="등록된 데이터가 없습니다."
                                columns={[
                                    {
                                        accessor: 'rowNum',
                                        title: '번호',
                                        width: 50,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'compName',
                                        title: '기업명',
                                        width: 150,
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
                                        width: 100,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'cnsutCnt',
                                        title: '자문받은횟수',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'createDate',
                                        title: '등록일',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'historyManagement',
                                        title: '이력관리',
                                        width: 75,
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
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'select',
                                        title: '선택',
                                        width: 50,
                                        textAlign: 'center',
                                        render: (row) => (
                                            <div className="flex items-center justify-center">
                                                <input 
                                                    type="checkbox" 
                                                    className="h-4 w-4 cursor-pointer" 
                                                    checked={checkedComps.includes(row.compId)}
                                                    onChange={() => {
                                                        if (checkedComps.includes(row.compId)) {
                                                            setCheckedComps(checkedComps.filter(compId => compId !== row.compId));
                                                        } else {
                                                            setCheckedComps([...checkedComps, row.compId]);
                                                        }
                                                    }} 
                                                />
                                            </div>
                                        ),
                                    },
                                ]}
                                totalRecords={totalRecords}
                                recordsPerPage={pageSize}
                                page={page}
                                onPageChange={setPage}
                                minHeight={250}
                                paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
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
                                            <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                                <div className="flex items-center justify-center py-5 dark:bg-[#121c2c]">
                                                    <h1 className="text-center text-xl font-bold">이력관리</h1>
                                                </div>
                                                <>
                                                    <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                                                        <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                                                            
                                                        </div>
                                                    </div>
                                                    <div className="datatables">
                                                        <DataTable
                                                            className="table-hover whitespace-nowrap"
                                                            records={compLog}
                                                            noRecordsText="등록된 데이터가 없습니다."
                                                            columns={[
                                                                {
                                                                    accessor: 'rowNum',
                                                                    title: '번호',
                                                                    sortable: false,
                                                                    textAlign: 'center',
                                                                },
                                                                {
                                                                    accessor: 'title',
                                                                    title: '자문주제',
                                                                    sortable: false,
                                                                    textAlign: 'center',
                                                                },
                                                                {
                                                                    accessor: 'name',
                                                                    title: '전문가',
                                                                    sortable: false,
                                                                    textAlign: 'center',
                                                                },
                                                                {
                                                                    accessor: 'progressStatusNm',
                                                                    title: '진행상태',
                                                                    sortable: false,
                                                                    textAlign: 'center',
                                                                },
                                                                {
                                                                    accessor: 'cnsutDate',
                                                                    title: '자문일',
                                                                    sortable: false,
                                                                    textAlign: 'center',
                                                                },
                                                                {
                                                                    accessor: 'cateNm',
                                                                    title: '구분',
                                                                    sortable: false,
                                                                    textAlign: 'center',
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
                                            value={compApp?.compName || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">사업자등록번호</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={compApp?.compNum || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">대표자</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={compApp?.ceoName || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">설립연도</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={compApp?.estbYear || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">상시종업원수</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={compApp?.employeeStatusNm || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">주요제품/서비스</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={compApp?.service || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">홈페이지</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={compApp?.url || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">우편번호</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={compApp?.zipCode || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">주소</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={compApp?.addr || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">사업자등록증</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={compApp?.fileName || ''}
                                            readOnly
                                        />
                                        {compApp?.fileName ? (
                                            <a
                                                href="#"
                                                className="btn btn-primary ml-2"
                                            >
                                                다운로드
                                            </a>
                                        ) : (
                                            <button className="btn btn-primary ml-2" disabled>
                                                다운로드
                                            </button>
                                        )}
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
                                <button type="button" className="btn btn-success text-nowrap text-white"
                                    onClick={() => {
                                        setShowDetails(false);
                                        setSelectedCompany(null);
                                    }}
                                >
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
                                            type="memberId"
                                            className="form-input flex-1"
                                            value={compApp?.memberId || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">이름</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={compApp?.name || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">부서</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={compApp?.department || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">직위</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={compApp?.position || ''}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">유선전화</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={`${compApp?.phoneHead || ''}-${compApp?.phoneMid || ''}-${compApp?.phoneTail || ''}`}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">휴대전화</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={`${compApp?.mobileHead || ''}-${compApp?.mobileMid || ''}-${compApp?.mobileTail || ''}`}
                                            readOnly
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">이메일 주소</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={compApp?.email || ''}
                                            readOnly
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="mb-4 flex items-center justify-end gap-2 mt-4">
                                <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => {
                                    handleUpdateCompAppStatus(296, null);
                                }}>
                                    승인
                                </button>
                                <button type="button" className="btn btn-success text-nowrap text-white" onClick={() =>
                                    setModal2(true)
                                }>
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
                                                <textarea
                                                    className="border rounded flex flex-col gap-3 sm:gap-4 py-6 sm:py-12 md:py-32 px-3 sm:px-4 text-sm sm:text-base form-input"
                                                    placeholder="반려사유를 입력하세요."
                                                    value={rejectReason}
                                                    onChange={(e) => setRejectReason(e.target.value)}
                                                />
                                                <div className="flex justify-center mt-4 sm:mt-6">
                                                    <button type="button" className="btn btn-success text-white px-6 py-2" onClick={() => {
                                                        handleUpdateCompAppStatus(295, rejectReason);
                                                        setModal2(false);
                                                    }}>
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

export default EnterpriseListTable;
