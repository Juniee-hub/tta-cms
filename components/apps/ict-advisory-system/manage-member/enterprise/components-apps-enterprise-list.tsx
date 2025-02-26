'use client';

import { Dialog, Transition } from '@headlessui/react';
import { DataTable } from 'mantine-datatable';
import Image from 'next/image';
import { Fragment, ReactNode, useEffect, useState } from 'react';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { DownloadExcelRequestDTO, GetCompIdRequestDTO, GetCompsRequestDTO, UpdateCompStatusRequestDTO } from '@/types/advisorySystem/parameters';
import { CompLog, Comps, GetCompAppResponse } from '@/types/advisorySystem/types';
import { DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';
import { z } from 'zod';
import { UpdateCmsCompRejectReasonSchema } from '@/types/apps/ict-advisory-system/manage-member/enterprise/schema';
import ErrorMessage from '@/components/common/form/ErrorMessage';

const defaultStats = {
    seoul: 0,
    busan: 0,
    daegu: 0,
    incheon: 0,
    gwangju: 0,
    daejeon: 0,
    ulsan: 0,
    sejong: 0,
    gyeonggi: 0,
    gangwon: 0,
    chungbuk: 0,
    chungnam: 0,
    jeonbuk: 0,
    jeonnam: 0,
    gyeongbuk: 0,
    gyeongnam: 0,
    jeju: 0,
    total: 0,
};

const StatsRegionName = {
    seoul: '서울',
    busan: '부산',
    daegu: '대구',
    incheon: '인천',
    gwangju: '광주',
    daejeon: '대전',
    ulsan: '울산',
    sejong: '세종',
    gyeonggi: '경기',
    gangwon: '강원',
    chungbuk: '충북',
    chungnam: '충남',
    jeonbuk: '전북',
    jeonnam: '전남',
    gyeongbuk: '경북',
    gyeongnam: '경남',
    jeju: '제주',
    total: '총계',
};

const defaultFilters = {
    compName: '',
    name: '',
    username: '',
    compNum: '',
    notApproveFlag: '',
};

// 필터에 검색어 입력만하고, 페이지 변경 시 문제가 생김 --> 고정 필터 추가
let fixedFilters = defaultFilters;

const EnterpriseListTable = () => {
    const [page, setPage] = useState(1);
    const [notApproveFlag, setNotApproveFlag] = useState<string | null>(null);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize] = useState(PAGE_SIZES[0]);
    const [comps, setComps] = useState<Comps[]>([]);
    const [checkedComps, setCheckedComps] = useState<number[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);

    const [logPage, setLogPage] = useState(1);
    const LOG_PAGE_SIZES = [10, 20, 30, 50, 100];
    const [logPageSize, setLogPageSize] = useState(LOG_PAGE_SIZES[0]);
    const [compLog, setCompLog] = useState<CompLog[]>([]);
    const [totalRecordsLog, setTotalRecordsLog] = useState(0);

    const [compApp, setCompApp] = useState<GetCompAppResponse>();

    const [selectedCompany, setSelectedCompany] = useState<Comps | null>(null);
    const [showDetails, setShowDetails] = useState(false);
    const [modal, setModal] = useState(false);
    const [modal2, setModal2] = useState(false);

    const { postGetComps, postGetCompLog, postGetCompApp, postUpdateCompStatus, postCompDownloadExcel, postGetRegionStatistics } = useApiAdvisorySystem();
    const [search, setSearch] = useState('');
    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const [rejectReason, setRejectReason] = useState<string>('');
    const [regionStatistics, setRegionStatistics] = useState<any>(defaultStats);

    const [numberStatus, setNumberStatus] = useState<295 | 296>(295);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const validateForm = (schema, data) => {
        try {
            schema.parse(data);
            setErrors({});
            return true;
        } catch (err) {
            if (err instanceof z.ZodError) {
                const formattedErrors = err.errors.reduce((acc, e) => {
                    acc[e.path[0]] = e.message;
                    return acc;
                }, {});
                setErrors(formattedErrors);
            }
            return false;
        }
    };

    const fetchCompsData = async () => {
        let reqDTO: GetCompsRequestDTO = {
            compName: fixedFilters.compName || null,
            compNum: fixedFilters.compNum || null,
            name: fixedFilters.name || null,
            username: fixedFilters.username || null,
            notApproveFlag: notApproveFlag || null,
        };

        try {
            const response = await postGetComps(reqDTO, page - 1, pageSize);
            setComps(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchRegionStatistics = async () => {
        try {
            const response = await postGetRegionStatistics();
            setRegionStatistics(response);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCompLog = async (compId: number) => {
        const reqDTO: GetCompIdRequestDTO = {
            compId: compId,
        };

        try {
            const response = await postGetCompLog(reqDTO, logPage - 1, logPageSize);
            // cateList가 1개 이상일 경우 cateNm만 포함하여 새로운 response.content 생성
            const newContent = response.content.flatMap((item) => (item.cateList.length > 0 ? item.cateList.map((cate) => ({ ...item, cateNm: cate.cateNm })) : [item]));

            setCompLog(newContent);
            setTotalRecordsLog(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCompApp = async (compId: number) => {
        const reqDTO: GetCompIdRequestDTO = {
            compId: compId,
        };

        try {
            const response: GetCompAppResponse = await postGetCompApp(reqDTO);

            setCompApp(response[0]);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCompDownloadExcelData = async () => {
        let reqDTO: DownloadExcelRequestDTO = {
            compName: fixedFilters.compName || null,
            name: fixedFilters.name || null,
            username: fixedFilters.username || null,
            compNum: fixedFilters.compNum || null,
            notApproveFlag: fixedFilters.notApproveFlag || null,
            compList: checkedComps,
        };

        try {
            const response = await postCompDownloadExcel(reqDTO);
            const blob = new Blob([response], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '기업 목록.xlsx'; // 다운로드할 파일 이름
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateCompAppStatus = async (compId: number, status: number, rejectReason?: string | null) => {
        const reqDTO: UpdateCompStatusRequestDTO = {
            compId: compId,
            status: status,
            rejectReason: rejectReason || null,
        };

        try {
            await postUpdateCompStatus(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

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

    const handleConfirmReject = () => {
        if (!selectedCompany) return;
        const params = {
            compId: selectedCompany.compId,
            status: numberStatus,
            rejectReason: rejectReason,
        };
        const isValid = validateForm(UpdateCmsCompRejectReasonSchema, params);
        if (!isValid) return;
        setIsDeleteModalOpen(true);
    };

    const handleConfirmAction = (status: 295 | 296, message: string) => {
        setNumberStatus(status);
        setRejectReason(message);
    };

    const handleUpdateCompAppStatus = async () => {
        if (selectedCompany) {
            await updateCompAppStatus(selectedCompany.compId, numberStatus, rejectReason);
        }
        setIsUpdateModalOpen(false);
        setIsDeleteModalOpen(false);
        setModal2(false);
        setRejectReason('');
        fetchCompsData();
        setShowDetails(false);
        setSelectedCompany(null);
    };

    const handleDownload = async () => {
        await fetchCompDownloadExcelData();
    };

    const handleSearch = () => {
        fixedFilters = {
            compName: filters.compName,
            compNum: filters.compNum,
            name: filters.name,
            username: filters.username,
            notApproveFlag: filters.notApproveFlag,
        };

        setPage(1);
        setSearch(search);
        setCheckedComps([]);
        fetchCompsData();
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        setPage(1);
    };

    // 필터나 페이지 변경 시 API 호출
    useEffect(() => {
        fetchRegionStatistics();
    }, []);

    useEffect(() => {
        fetchCompsData();
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [page, resetfilters]);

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
                        <div className="mb-4 flex flex-wrap gap-4">
                            <button
                                type="button"
                                className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} flex items-center gap-2 rounded-lg px-4 py-2`}
                                onClick={() => setShowFilters(!showFilters)}
                            >
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                                    />
                                </svg>
                                {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                            </button>

                            {showFilters && (
                                <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                                    <div className="flex flex-col gap-4">
                                        <div className="flex items-center">
                                            <label className="w-32 text-sm font-medium">기업명</label>
                                            <input
                                                type="text"
                                                className="form-input flex-1"
                                                value={filters.compName}
                                                onChange={(e) => setFilters({ ...filters, compName: e.target.value })}
                                                onKeyPress={handleKeyPress}
                                                placeholder="기업명 검색어 입력"
                                            />
                                        </div>

                                        <div className="flex items-center">
                                            <label className="w-32 text-sm font-medium">사업자등록번호</label>
                                            <input
                                                type="text"
                                                className="form-input flex-1"
                                                value={filters.compNum}
                                                onChange={(e) => setFilters({ ...filters, compNum: e.target.value })}
                                                onKeyPress={handleKeyPress}
                                                placeholder="사업자등록번호 검색어 입력"
                                            />
                                        </div>

                                        <div className="mt-4 flex justify-end gap-2">
                                            <button type="button" className="btn btn-outline-danger" onClick={resetFilters}>
                                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                                초기화
                                            </button>
                                            <button type="button" className="btn btn-primary" onClick={handleSearch}>
                                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                            <button
                                type="button"
                                className={`btn text-nowrap text-white ${notApproveFlag ? 'btn-primary' : 'bg-gray-400'}`}
                                onClick={() => {
                                    setNotApproveFlag(notApproveFlag === null ? 'Y' : null);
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
                                        render: (row) =>
                                            notApproveFlag === null ? (
                                                <div>{row.compName as ReactNode}</div>
                                            ) : (
                                                <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                                    {row.compName as ReactNode}
                                                </div>
                                            ),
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
                                            <div
                                                className="cursor-pointer font-bold text-primary hover:text-blue-700"
                                                onClick={() => {
                                                    handleRowClickLog(row);
                                                }}
                                            >
                                                {'이력관리' as ReactNode}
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
                                                            setCheckedComps(checkedComps.filter((compId) => compId !== row.compId));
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
                                    },
                                })}
                            />
                        </div>
                        <div className="mt-6 overflow-x-auto">
                            <h1 className="px-0 py-8 text-lg font-bold">지역별 통계</h1>
                            <table className="min-w-full divide-y divide-gray-200 text-nowrap">
                                <thead>
                                    <tr className="text-center">
                                        {Object.keys(regionStatistics).map((region, index) => (
                                            <th key={index} className="border px-4 py-2">
                                                {StatsRegionName[region as keyof typeof StatsRegionName]}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-l border-r text-center">
                                        {Object.values(regionStatistics).map((value, index) => (
                                            <td key={index} className="border px-4 py-2">
                                                {Number(value) || 0}
                                            </td>
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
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
                                            <Dialog.Panel as="div" className="panel my-5 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-0 px-10 text-black dark:text-white-dark">
                                                <div className="flex items-center justify-center py-5 dark:bg-[#121c2c]">
                                                    <h1 className="text-center text-xl font-bold">이력관리</h1>
                                                </div>
                                                <>
                                                    <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                                                        <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto"></div>
                                                    </div>
                                                    <div className="datatables">
                                                        <DataTable<CompLog>
                                                            className="table-hover whitespace-nowrap"
                                                            withTableBorder={true}
                                                            withColumnBorders
                                                            striped
                                                            highlightOnHover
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
                                                            onPageChange={setLogPage}
                                                            onRecordsPerPageChange={setLogPageSize}
                                                            recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                            minHeight={250}
                                                            paginationWithEdges
                                                            paginationActiveBackgroundColor="blue"
                                                            getPaginationControlProps={(control) => ({
                                                                onClick: () => {
                                                                    if (control === 'first') setPage(1);
                                                                    else if (control === 'last') setPage(Math.ceil(totalRecords / pageSize));
                                                                    else if (control === 'previous') setPage(page - 1);
                                                                    else if (control === 'next') setPage(page + 1);
                                                                },
                                                            })}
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
                    <div className="grid grid-cols-1 gap-6 p-4 md:grid-cols-2">
                        <div>
                            <div className="rounded border p-4">
                                <h3 className="mb-4 text-center text-lg font-bold">기업 정보</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center">
                                        <label className="w-32">기업명</label>
                                        <input type="text" className="form-input flex-1" value={compApp?.compName || ''} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">사업자등록번호</label>
                                        <input type="text" className="form-input flex-1" value={compApp?.compNum || ''} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">대표자</label>
                                        <input type="text" className="form-input flex-1" value={compApp?.ceoName || ''} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">설립연도</label>
                                        <input type="text" className="form-input flex-1" value={compApp?.estbYear || ''} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">상시종업원수</label>
                                        <input type="text" className="form-input flex-1" value={compApp?.employeeStatusNm || ''} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">주요제품/서비스</label>
                                        <input type="text" className="form-input flex-1" value={compApp?.service || ''} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">홈페이지</label>
                                        <input type="text" className="form-input flex-1" value={compApp?.url || ''} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">우편번호</label>
                                        <input type="text" className="form-input flex-1" value={compApp?.zipCode || ''} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">주소</label>
                                        <input type="text" className="form-input flex-1" value={compApp?.addr || ''} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">사업자등록증</label>
                                        {/* <input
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
                                        )} */}
                                        <div className="flex flex-1 justify-center bg-[#F0F0F0] p-2">
                                            <Image src="/assets/images/image2.png" alt="사업자등록증" className="object-cover" width={129} height={195} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mb-4 mt-4 flex items-center justify-end gap-2">
                                <ListFormButton
                                    type="button"
                                    text="목록"
                                    onClick={() => {
                                        setShowDetails(false);
                                        setSelectedCompany(null);
                                    }}
                                />
                            </div>
                        </div>

                        <div>
                            <div className="rounded border p-4">
                                <h3 className="mb-4 text-center text-lg font-bold">담당자 정보</h3>
                                <div className="mb-80 space-y-3">
                                    <div className="flex items-center">
                                        <label className="w-32">ID</label>
                                        <input type="memberId" className="form-input flex-1" value={compApp?.memberId || ''} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">이름</label>
                                        <input type="text" className="form-input flex-1" value={compApp?.name || ''} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">부서</label>
                                        <input type="text" className="form-input flex-1" value={compApp?.department || ''} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">직위</label>
                                        <input type="text" className="form-input flex-1" value={compApp?.position || ''} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">유선전화</label>
                                        <input type="text" className="form-input flex-1" value={`${compApp?.phoneHead || ''}-${compApp?.phoneMid || ''}-${compApp?.phoneTail || ''}`} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">휴대전화</label>
                                        <input type="text" className="form-input flex-1" value={`${compApp?.mobileHead || ''}-${compApp?.mobileMid || ''}-${compApp?.mobileTail || ''}`} readOnly />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32">이메일 주소</label>
                                        <input type="text" className="form-input flex-1" value={compApp?.email || ''} readOnly />
                                    </div>
                                </div>
                            </div>
                            <div className="mb-4 mt-4 flex items-center justify-end gap-2">
                                <UpdateFormButton
                                    type="button"
                                    text="승인"
                                    onClick={() => {
                                        handleConfirmAction(296, '');
                                        setIsUpdateModalOpen(true);
                                    }}
                                />
                                <DeleteFormButton type="button" text="반려" onClick={() => setModal2(true)} />
                            </div>
                        </div>
                    </div>

                    <Transition appear show={modal2} as={Fragment}>
                        <Dialog
                            as="div"
                            open={modal2}
                            onClose={() => {
                                setModal2(false);
                                setErrors({});
                            }}
                        >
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
                                            className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-0 px-4 text-black dark:text-white-dark md:px-10 lg:px-36"
                                        >
                                            <div className="p-4 sm:p-6">
                                                <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">반려사유 입력</h1>
                                                <textarea
                                                    className="form-input flex flex-col gap-3 rounded border px-3 py-6 text-sm sm:gap-4 sm:px-4 sm:py-12 sm:text-base md:py-32"
                                                    placeholder="반려사유를 입력하세요."
                                                    value={rejectReason || ''}
                                                    onChange={(e) => setRejectReason(e.target.value)}
                                                />
                                                {errors && <ErrorMessage message={errors.rejectReason} />}
                                                <div className="mt-4 flex justify-center sm:mt-6">
                                                    <UpdateFormButton
                                                        type="button"
                                                        text="저장"
                                                        onClick={() => {
                                                            setNumberStatus(295);
                                                            handleConfirmReject();
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>

                    {/* 수정 확인 모달 */}
                    <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateCompAppStatus} type="update" />
                    {/* 삭제 확인 모달 */}
                    <CheckModal
                        isOpen={isDeleteModalOpen}
                        onClose={() => setIsDeleteModalOpen(false)}
                        onConfirm={handleUpdateCompAppStatus}
                        title="요청 확인"
                        message="거부하시겠습니까?"
                        type="update"
                    />
                </>
            )}
        </>
    );
};

export default EnterpriseListTable;
