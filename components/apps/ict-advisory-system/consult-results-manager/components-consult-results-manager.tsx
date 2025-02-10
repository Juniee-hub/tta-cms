'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Tab, TabGroup, TabList, TabPanel, TabPanels, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import {
    GetCnsutResultRequestDTOResponse,
    GetCnsutApplicationForm,
    CnsutResult,
    CnsutSchedules,
    CnsutExpertsResultResponse,
    GetAdminManagersResponse,
    GetCnsutChangeManagerResponse,
    GetCnsutsAppStatisticsResponse,
    GetRegionStatisticsResponse,
} from '@/types/advisorySystem/types';
import {
    GetCnsutResultRequestDTO,
    CnsutIdRequestDTO,
    CnsutRsltRequestDTO,
    ExpertRsltIdRequestDTO,
    CorpRsltIdRequestDTO,
    AdminOpinionRequestDTO,
    GetCnsutAppRequestDTO,
} from '@/types/advisorySystem/parameters';
import { useReactToPrint } from 'react-to-print';

const menuTabs = [
    {
        label: '자문신청서',
    },
    {
        label: '전문가 자문결과',
    },
    {
        label: '기업 자문결과',
    },
    {
        label: '관리자 의견',
    },
];

const AppConsultResultManagerListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [cnsutResultList, setCnsutResultList] = useState<CnsutResult[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [checkedCnsutResult, setCheckedCnsutResult] = useState<number[]>([]);
    const [selectedCnsutResult, setSelectedCnsutResult] = useState<CnsutResult | null>(null);
    const [cnsutApplicationForm, setCnsutApplicationForm] = useState<GetCnsutApplicationForm | null>(null);

    const [cnsutSchedulesPage, setCnsutSchedulesPage] = useState(1);
    const CNSUT_SCHEDULES_PAGE_SIZES = [10, 20, 30, 50, 100];
    const [cnsutSchedulesPageSize, setCnsutSchedulesPageSize] = useState(CNSUT_SCHEDULES_PAGE_SIZES[0]);
    const [cnsutSchedules, setCnsutSchedules] = useState<CnsutSchedules[]>([]);
    const [cnsutSchedulesTotalRecords, setCnsutSchedulesTotalRecords] = useState(0);
    const [cnsutExpertsRslt, setCnsutExpertsRslt] = useState<CnsutExpertsResultResponse | null>(null);
    const [cnsutCompRslt, setCnsutCompRslt] = useState<CnsutExpertsResultResponse | null>(null);
    const [cnsutSurvey, setCnsutSurvey] = useState<any | null>(null);
    const [cnsutResponse, setCnsutResponse] = useState<any | null>(null);

    const [cnsutChangeManagerPage, setCnsutChangeManagerPage] = useState(1);
    const CNSUT_CHANGE_MANAGER_PAGE_SIZES = [10, 20, 30, 50, 100];
    const [cnsutChangeManagerPageSize, setCnsutChangeManagerPageSize] = useState(CNSUT_CHANGE_MANAGER_PAGE_SIZES[0]);
    const [cnsutChangeManager, setCnsutChangeManager] = useState<GetCnsutChangeManagerResponse | null>(null);
    const [cnsutChangeManagerTotalRecords, setCnsutChangeManagerTotalRecords] = useState(0);

    const [adminManagers, setAdminManagers] = useState<GetAdminManagersResponse[]>([]);
    const [adminOpinion, setAdminOpinion] = useState<any | null>(null);
    const [adminOpinionRequest, setAdminOpinionRequest] = useState<AdminOpinionRequestDTO>({
        adminId: '',
        specialNotes: '',
        reference: '',
        cnsutId: 0,
        scheduleId: 0,
    });

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [modal, setModal] = useState(false); // 자문결과 상세
    const [modal2, setModal2] = useState(false); // 자문결과 작성
    const [modal3, setModal3] = useState(false); // 설문조사

    const [cnsutsAppStatistics, setCnsutsAppStatistics] = useState<GetCnsutsAppStatisticsResponse | null>(null);
    const [regionStatistics, setRegionStatistics] = useState<GetRegionStatisticsResponse | null>(null);

    const contentRef = useRef<HTMLDivElement>(null);
    const reactToPrintFn = useReactToPrint({ contentRef });

    const {
        postGetCnsutResult,
        postDownloadCnsutResultExcel,
        postGetCnsutApplicationForm,
        postGetCnsutScedules,
        postGetCnsutExpertsRslt,
        getDownloadCnsutExpertsRsltFile,
        postDownloadCnsutExpertsCertification,
        postUpdateExpertsCnsutStatus,
        postDownloadExpertsResultExcel,
        postDownloadCompRsltExcel,
        postGetCnsutCompRslt,
        postUpdateCompCnsutStatus,
        postGetCnsutSurvey,
        postGetAdminManagers,
        postGetAdminOpinion,
        postUpdateAdminOpinion,
        postGetCnsutChangeManager,
        postGetCnsutsAppStatistics,
        postGetRegionStatistics,
    } = useApiAdvisorySystem();

    const yearCols = [];
    yearCols.push({ accessor: '', title: '전체년도' });
    for (let i = 0; i < 20; i++) {
        yearCols.push({ accessor: 'cnsutYear', title: `${new Date().getFullYear() - i}` });
    }

    const cols = [
        { accessor: 'compName', title: '업체명' },
        { accessor: 'title', title: '주제' },
        { accessor: 'expertsNm', title: '전문가' },
        { accessor: 'adminNm', title: '담당관리자' },
    ];

    const [cnsutResultSearch, setCnsutResultSearch] = useState<string>('');
    const [cnsutResultSearchType, setCnsutResultSearchType] = useState<string | null>(cols[0].accessor);
    const [cnsutResultYear, setCnsutResultYear] = useState<string>('');

    const fetchCnsutResultData = async (searchType = cnsutResultSearchType, keyword = cnsutResultSearch, year = cnsutResultYear) => {
        let reqDTO: GetCnsutResultRequestDTO = {
            compName: '',
            title: '',
            expertsNm: '',
            adminNm: '',
            cnsutYear: year,
        };

        if (keyword === null) {
            setCnsutResultSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postGetCnsutResult(reqDTO, page - 1, pageSize);
            setCnsutResultList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCnsutApplicationForm = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postGetCnsutApplicationForm(reqDTO);
            if (response.length > 0) {
                setCnsutApplicationForm(response[0]);
            } else {
                setCnsutApplicationForm(null);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCnsutSchedules = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postGetCnsutScedules(reqDTO, page - 1, pageSize);
            setCnsutSchedules(response.content);
            setCnsutSchedulesTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCnsutExpertsRslt = async (cnsutId: number, scheduleId: number) => {
        let reqDTO: CnsutRsltRequestDTO = {
            cnsutId: cnsutId,
            scheduleId: scheduleId,
        };

        try {
            const response = await postGetCnsutExpertsRslt(reqDTO);
            if (response.length > 0) {
                setCnsutExpertsRslt(response[0]);
            } else {
                setCnsutExpertsRslt(null);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCnsutCompRslt = async (cnsutId: number, scheduleId: number) => {
        let reqDTO: CnsutRsltRequestDTO = {
            cnsutId: cnsutId,
            scheduleId: scheduleId,
        };

        try {
            const response = await postGetCnsutCompRslt(reqDTO);
            if (response.length > 0) {
                setCnsutCompRslt(response[0]);
            } else {
                setCnsutCompRslt(null);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCnsutSurvey = async (scheduleId: number) => {
        let reqDTO: CnsutRsltRequestDTO = {
            cnsutId: selectedCnsutResult?.cnsutId,
            scheduleId: scheduleId,
        };

        try {
            const response = await postGetCnsutSurvey(reqDTO);
            setCnsutSurvey(response.survey);
            setCnsutResponse(response.response);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchAdminManagers = async () => {
        try {
            const response = await postGetAdminManagers();
            setAdminManagers(response);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchAdminOpinion = async (cnsutId: number, scheduleId: number) => {
        let reqDTO: CnsutRsltRequestDTO = {
            cnsutId: cnsutId,
            scheduleId: scheduleId,
        };

        try {
            const response = await postGetAdminOpinion(reqDTO);
            setAdminOpinion(response);
            setAdminOpinionRequest({ ...adminOpinionRequest, adminId: response.adminId, specialNotes: response.specialNotes, reference: response.reference });
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCnsutChangeManager = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postGetCnsutChangeManager(reqDTO);
            setCnsutChangeManager(response.content);
            setCnsutChangeManagerTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCnsutsAppStatistics = async () => {
        let reqDTO: GetCnsutAppRequestDTO = {
            cnsutId: null,
            compName: '',
            applicationTilte: '',
            adminName: '',
            cnsutDate: cnsutResultYear ? cnsutResultYear : yearCols[1].title,
        };

        try {
            const response = await postGetCnsutsAppStatistics(reqDTO);
            setCnsutsAppStatistics(response);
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

    const updateCnsutExpertsRsltStatus = async (expertRsltId: number) => {
        let reqDTO: ExpertRsltIdRequestDTO = {
            expertRsltId: expertRsltId,
        };

        try {
            const response = await postUpdateExpertsCnsutStatus(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateCnsutCompRsltStatus = async (corpRsltId: number) => {
        let reqDTO: CorpRsltIdRequestDTO = {
            corpRsltId: corpRsltId,
        };

        try {
            const response = await postUpdateCompCnsutStatus(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateAdminOpinion = async (cnsutId: number, scheduleId: number) => {
        let reqDTO: AdminOpinionRequestDTO = {
            adminId: adminOpinionRequest.adminId,
            specialNotes: adminOpinionRequest.specialNotes,
            reference: adminOpinionRequest.reference,
            cnsutId: cnsutId,
            scheduleId: scheduleId,
        };

        try {
            const response = await postUpdateAdminOpinion(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const downloadCnsutResultExcel = async (searchType = cnsutResultSearchType, keyword = cnsutResultSearch, year = cnsutResultYear) => {
        let reqDTO: GetCnsutResultRequestDTO = {
            compName: '',
            title: '',
            expertsNm: '',
            adminNm: '',
            cnsutYear: year,
        };

        if (keyword === null) {
            setCnsutResultSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postDownloadCnsutResultExcel(reqDTO);
            // 수정필요. excel 다운로드 처리
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const downloadCnsutExpertsRsltFile = async (fileId: number) => {
        try {
            const response = await getDownloadCnsutExpertsRsltFile(fileId);
            // 수정필요. excel 다운로드 처리
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const downloadCnsutExpertsRsltExcel = async (scheduleId: number) => {
        let reqDTO: CnsutRsltRequestDTO = {
            cnsutId: selectedCnsutResult?.cnsutId,
            scheduleId: scheduleId,
        };

        try {
            const response = await postDownloadExpertsResultExcel(reqDTO);
            // 수정필요. excel 다운로드 처리
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const downloadCnsutCompRsltExcel = async (scheduleId: number) => {
        let reqDTO: CnsutRsltRequestDTO = {
            cnsutId: selectedCnsutResult?.cnsutId,
            scheduleId: scheduleId,
        };

        try {
            const response = await postDownloadCompRsltExcel(reqDTO);
            // 수정필요. excel 다운로드 처리
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const downloadCnsutExpertsCertification = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postDownloadCnsutExpertsCertification(reqDTO);
            // 수정필요. excel 다운로드 처리
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleCnsutResultSearch = () => {
        setPage(1);
        setCnsutResultSearch(cnsutResultSearch);
        fetchCnsutResultData();
        setCheckedCnsutResult([]);
    };

    const handleClickAppDetail = (cnsutResult: CnsutResult) => {
        setSelectedCnsutResult(cnsutResult);
        fetchCnsutApplicationForm(cnsutResult.cnsutId);
        fetchAdminManagers();
        fetchCnsutExpertsRslt(cnsutResult.cnsutId, cnsutResult.scheduleId);
        fetchCnsutCompRslt(cnsutResult.cnsutId, cnsutResult.scheduleId);
        fetchAdminOpinion(cnsutResult.cnsutId, cnsutResult.scheduleId);
        fetchCnsutChangeManager(cnsutResult.cnsutId);
        setModal(true);
    };

    const handleCloseAppDetail = () => {
        setModal(false);
        setSelectedCnsutResult(null);
        setCnsutApplicationForm(null);
        setCnsutSchedules([]);
        setCnsutSchedulesPage(1);
        setCnsutExpertsRslt(null);
        setCnsutCompRslt(null);
        setCnsutChangeManager(null);
        handleInitAdminOpinionRequest();
    };

    const handleUpdateCnsutExpertsRsltStatus = async (expertRsltId: number) => {
        await updateCnsutExpertsRsltStatus(expertRsltId);
        handleCloseAppDetail();
    };

    const handleUpdateCnsutCompRsltStatus = async (corpRsltId: number) => {
        await updateCnsutCompRsltStatus(corpRsltId);
        handleCloseAppDetail();
    };

    const handleClickSurvey = async (scheduleId: number) => {
        await fetchCnsutSurvey(scheduleId);
        setModal3(true);
    };

    const handleCloseSurvey = () => {
        setModal3(false);
        setCnsutSurvey(null);
        setCnsutResponse(null);
    };

    const handleInitAdminOpinionRequest = (cnsutId: number = 0, scheduleId: number = 0) => {
        setAdminOpinionRequest({
            adminId: '',
            specialNotes: '',
            reference: '',
            cnsutId: cnsutId,
            scheduleId: scheduleId,
        });
    };

    useEffect(() => {
        fetchCnsutResultData();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        if (selectedCnsutResult) {
            fetchCnsutSchedules(selectedCnsutResult.cnsutId);
        }
    }, [cnsutSchedulesPage]);

    useEffect(() => {
        setCnsutSchedulesPage(1);
    }, [cnsutSchedulesPageSize]);

    useEffect(() => {
        if (!regionStatistics) {
            fetchRegionStatistics();
        }
        fetchCnsutsAppStatistics();
    }, [cnsutResultYear]);

    return (
        <>
            <div className="panel mt-6">
                <>
                    <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                        <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                            <select
                                className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                value={cnsutResultYear}
                                onChange={(e) => {
                                    const selectedValue = e.target.value;
                                    setCnsutResultYear(selectedValue === '전체년도' ? '' : selectedValue);
                                }}
                            >
                                {yearCols.map((col, i) => (
                                    <option key={i} value={col.title}>
                                        {col.title}
                                    </option>
                                ))}
                            </select>

                            <select
                                className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                value={cnsutResultSearchType}
                                onChange={(e) => setCnsutResultSearchType(e.target.value)}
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
                                        value={cnsutResultSearch}
                                        onChange={(e) => setCnsutResultSearch(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                handleCnsutResultSearch();
                                            }
                                        }}
                                    />

                                    <button
                                        type="button"
                                        className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                        onClick={() => {
                                            handleCnsutResultSearch();
                                        }}
                                    >
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-2 ml-auto flex max-w-[200px] justify-end lg:min-w-[17rem]">
                        <table className="table-auto border-collapse border border-gray-400 bg-white ">
                            <div className="flex items-center justify-end py-2 text-base font-semibold">{cnsutResultYear ? cnsutResultYear : yearCols[1].title} 자문 통계</div>

                            <tbody>
                                <tr>
                                    <td className="border border-gray-400 px-4">총계</td>
                                    <td className="border border-gray-400 px-4">{cnsutsAppStatistics?.totals}</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4">집중자문</td>
                                    <td className="border border-gray-400 px-4">{cnsutsAppStatistics?.intensive}</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4">표준특허자문</td>
                                    <td className="border border-gray-400 px-4">{cnsutsAppStatistics?.standard}</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4">단기자문</td>
                                    <td className="border border-gray-400 px-4">{cnsutsAppStatistics?.shortTerm}</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4">기타</td>
                                    <td className="border border-gray-400 px-4">{cnsutsAppStatistics?.etc}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="mb-4 flex items-center justify-end">
                        <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => downloadCnsutResultExcel()}>
                            다운로드
                        </button>
                    </div>
                    <div className="datatables">
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            records={cnsutResultList}
                            noRecordsText="등록된 데이터가 없습니다."
                            columns={[
                                {
                                    accessor: 'rowNum',
                                    title: '순번',
                                    sortable: false,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'compName',
                                    title: '업체명',
                                    sortable: false,
                                    textAlign: 'center',
                                    render: (row) => (
                                        <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleClickAppDetail(row)}>
                                            {row.compName as ReactNode}
                                        </div>
                                    ),
                                },
                                {
                                    accessor: 'title',
                                    title: <div style={{ textAlign: 'center' }}>자문주제</div>,
                                    sortable: false,
                                    textAlign: 'left',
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
                                    accessor: 'startDate',
                                    title: '자문일',
                                    sortable: false,
                                    textAlign: 'center',
                                    render: (row) => <div className="text-center">{new Date(row.startDate).toISOString().split('T')[0]}</div>,
                                },
                                {
                                    accessor: 'cateNm',
                                    title: '자문구분',
                                    sortable: false,
                                    textAlign: 'center',
                                    render: (row) => <div className="text-center">{row.cateList.length > 0 ? row.cateList.map((cate) => cate.cateNm).join(', ') : ''}</div>,
                                },
                                {
                                    accessor: 'corpStatusNm',
                                    title: '결과작성 (기업)',
                                    sortable: false,
                                    textAlign: 'center',
                                    render: (row) => <div className="text-center">{row.corpStatusList.length > 0 ? row.corpStatusList[0].corpStatusNm : ''}</div>,
                                },
                                {
                                    accessor: 'expertStatusNm',
                                    title: '결과작성 (전문가)',
                                    sortable: false,
                                    textAlign: 'center',
                                    render: (row) => <div className="text-center">{row.expertStatusList.length > 0 ? row.expertStatusList[0].expertStatusNm : ''}</div>,
                                },
                                {
                                    accessor: 'activate',
                                    title: '선택',
                                    sortable: false,
                                    textAlign: 'center',
                                    render: (row) => (
                                        <div className="flex items-center justify-center">
                                            <input
                                                type="checkbox"
                                                className="h-4 w-4 cursor-pointer"
                                                checked={checkedCnsutResult.includes(row.scheduleId)}
                                                onChange={() => {
                                                    if (checkedCnsutResult.includes(row.scheduleId)) {
                                                        setCheckedCnsutResult(checkedCnsutResult.filter((cnsutId) => cnsutId !== row.scheduleId));
                                                    } else {
                                                        setCheckedCnsutResult([...checkedCnsutResult, row.scheduleId]);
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

                        <div className="mt-4 overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 text-nowrap">
                                <thead>
                                    <tr className="border-l border-r text-center">
                                        <th className="border px-4 py-2">지역</th>
                                        <th className="border px-4 py-2">서울</th>
                                        <th className="border px-4 py-2">부산</th>
                                        <th className="border px-4 py-2">대구</th>
                                        <th className="border px-4 py-2">인천</th>
                                        <th className="border px-4 py-2">광주</th>
                                        <th className="border px-4 py-2">대전</th>
                                        <th className="border px-4 py-2">울산</th>
                                        <th className="border px-4 py-2">세종</th>
                                        <th className="border px-4 py-2">경기</th>
                                        <th className="border px-4 py-2">강원</th>
                                        <th className="border px-4 py-2">충북</th>
                                        <th className="border px-4 py-2">충남</th>
                                        <th className="border px-4 py-2">경북</th>
                                        <th className="border px-4 py-2">경남</th>
                                        <th className="border px-4 py-2">전북</th>
                                        <th className="border px-4 py-2">전남</th>
                                        <th className="border px-4 py-2">제주</th>
                                        <th className="border px-4 py-2">합</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-l border-r text-center">
                                        <td className="border px-4 py-2">회원</td>
                                        <td className="border px-4 py-2">{regionStatistics?.seoul}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.busan}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.daegu}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.incheon}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.gwangju}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.daejeon}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.ulsan}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.sejong}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.gyeonggi}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.gangwon}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.chungbuk}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.chungnam}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.jeonbuk}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.jeonnam}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.gyeongbuk}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.gyeongnam}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.jeju}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.total}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            </div>
            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={() => handleCloseAppDetail()}>
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-2xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => handleCloseAppDetail()}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <TabGroup className="panel mt-10">
                                        <div className="overflow-x-auto">
                                            <TabList className="mt-3 flex flex-nowrap border-b border-white-light dark:border-[#191e3a]">
                                                {menuTabs.map((item, i) => (
                                                    <Tab as={Fragment} key={`tab-ict-${i}`}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`${
                                                                    selected ? '!border-white-light !border-b-white text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                                                } 
                                                                -mb-[1px] block whitespace-nowrap border border-transparent p-2 text-sm hover:text-primary dark:hover:border-b-black sm:p-3 sm:text-base`}
                                                            >
                                                                {item.label}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                ))}
                                            </TabList>
                                        </div>
                                        <TabPanels>
                                            <TabPanel>
                                                <>
                                                    <div className="p-6">
                                                        <div className="rounded border" ref={contentRef}>
                                                            <div className="grid grid-cols-1 divide-y">
                                                                <div className="flex">
                                                                    <div className="flex w-48 items-center border-r bg-gray-100 p-2">신청사항</div>
                                                                    <div className="flex-1">
                                                                        <div className="grid grid-cols-1 divide-x divide-y">
                                                                            {[
                                                                                { label: '문서번호', value: cnsutApplicationForm?.cnsutDocumentNumber || '' },
                                                                                { label: '신청주제', value: cnsutApplicationForm?.applicationTitle || '' },
                                                                                { label: '자문내용 구분', value: cnsutApplicationForm?.cateList?.map((cate) => cate.cateNm).join(', ') || '' },
                                                                                {
                                                                                    label: '기술구분',
                                                                                    value: cnsutApplicationForm?.cnsutTechMainCateReqDTOList?.map((mainCate) => mainCate.mainCateNm).join(', ') || '',
                                                                                },
                                                                                {
                                                                                    label: '세부기술 구분',
                                                                                    value:
                                                                                        cnsutApplicationForm?.cnsutTechMainCateReqDTOList
                                                                                            ?.flatMap((mainCate) => mainCate.cnsutTechSubCateReqDTOS)
                                                                                            ?.map((subCate) => subCate.subCateNm)
                                                                                            .join(', ') || '',
                                                                                },
                                                                            ].map(({ label, value }, index) => (
                                                                                <div key={index} className="flex">
                                                                                    <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                    <div className="flex-1 p-2">{value}</div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="flex">
                                                                    <div className="flex w-48 items-center border-r bg-gray-100 p-2">기업정보</div>
                                                                    <div className="flex-1">
                                                                        <div className="grid grid-cols-1 divide-x divide-y">
                                                                            {[
                                                                                // { label: '자문희망일', value: `${new Date(cnsutApplicationForm?.desiredDateFirst).toISOString().split('T')[0] || ''}, ${new Date(cnsutApplicationForm?.desiredDateSecond).toISOString().split('T')[0] || ''}` },
                                                                                {
                                                                                    label: '자문희망일',
                                                                                    value: `${cnsutApplicationForm?.desiredDateFirst.split('T')[0] || ''}, ${
                                                                                        cnsutApplicationForm?.desiredDateSecond.split('T')[0] || ''
                                                                                    }`,
                                                                                },
                                                                                { label: '참석 예정인원', value: `${cnsutApplicationForm?.expectedParticipantsCnt || ''}명` },
                                                                                { label: '자문 신청배경 및 목적', value: cnsutApplicationForm?.applicationBackground || '' },
                                                                                { label: '자문요청사항', value: cnsutApplicationForm?.requestDetails || '' },
                                                                                {
                                                                                    label: '자문으로 기획 또는 구현하고자 하는 기술/제품/서비스 및 관련 표준',
                                                                                    value: cnsutApplicationForm?.targetTechStd,
                                                                                },
                                                                                { label: '관련하여 추진중인 정부사업', value: cnsutApplicationForm?.ongoingGovProjects || '' },
                                                                            ].map(({ label, value }, index) => (
                                                                                <div key={index} className="flex">
                                                                                    <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                    <div className="flex-1 p-2">{value}</div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="flex">
                                                                    <div className="flex w-48 items-center border-r bg-gray-100 p-2">자문전문가</div>
                                                                    <div className="flex-1">
                                                                        <div className="grid grid-cols-1 divide-x divide-y">
                                                                            {[{ label: '자문전문가', value: cnsutApplicationForm?.expertNm || '' }].map(({ label, value }, index) => (
                                                                                <div key={index} className="flex">
                                                                                    <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                    <div className="flex-1 p-2">{value}</div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="flex">
                                                                    <div className="flex w-48 items-center border-r bg-gray-100 p-2">기업정보</div>
                                                                    <div className="flex-1">
                                                                        <div className="grid grid-cols-1 divide-x divide-y">
                                                                            {[
                                                                                { label: '업체명', value: cnsutApplicationForm?.compName || '' },
                                                                                { label: '설립년도', value: `${cnsutApplicationForm?.estbYear || ''}년` },
                                                                                { label: '전년도매출액', value: cnsutApplicationForm?.salesAmountNm || '' },
                                                                                { label: '상시종업원수', value: cnsutApplicationForm?.employeeStatusNm || '' },
                                                                                { label: '홈페이지', value: cnsutApplicationForm?.url || '' },
                                                                                { label: '주요제품/서비스', value: cnsutApplicationForm?.service || '' },
                                                                                { label: '주소', value: `${cnsutApplicationForm?.addr || ''} ${cnsutApplicationForm?.addrDetail || ''}` },
                                                                            ].map(({ label, value }, index) => (
                                                                                <div key={index} className="flex">
                                                                                    <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                    <div className="flex-1 p-2">{value}</div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="flex">
                                                                    <div className="flex w-48 items-center border-r bg-gray-100 p-2">
                                                                        대표담당자 <br /> 인적사항
                                                                    </div>
                                                                    <div className="flex-1">
                                                                        <div className="grid grid-cols-1 divide-x divide-y">
                                                                            {[
                                                                                { label: '성명', value: cnsutApplicationForm?.name || '' },
                                                                                { label: '부서', value: cnsutApplicationForm?.department || '' },
                                                                                { label: '직위', value: cnsutApplicationForm?.position || '' },
                                                                                {
                                                                                    label: '휴대폰',
                                                                                    value: `${cnsutApplicationForm?.mobileHead || ''}-${cnsutApplicationForm?.mobileMid || ''}-${
                                                                                        cnsutApplicationForm?.mobileTail || ''
                                                                                    }`,
                                                                                },
                                                                                {
                                                                                    label: '유선전화',
                                                                                    value: `${cnsutApplicationForm?.phoneHead || ''}-${cnsutApplicationForm?.phoneMid || ''}-${
                                                                                        cnsutApplicationForm?.phoneTail || ''
                                                                                    }`,
                                                                                },
                                                                                { label: 'E-mail', value: `${cnsutApplicationForm?.emailHead || ''}@${cnsutApplicationForm?.emailTail || ''}` },
                                                                                { label: '제품/서비스 설명자료', value: '설명자료' }, // 수정필요. 다운로드가 필요할 듯함
                                                                                {
                                                                                    label: '사업자등록증',
                                                                                    value: (
                                                                                        <div className="flex gap-2">
                                                                                            <button
                                                                                                type="button"
                                                                                                className="btn btn-outline-primary"
                                                                                                onClick={() => downloadCnsutExpertsCertification(cnsutApplicationForm?.cnsutId)}
                                                                                            >
                                                                                                다운로드
                                                                                            </button>
                                                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => reactToPrintFn()}>
                                                                                                인쇄
                                                                                            </button>
                                                                                        </div>
                                                                                    ),
                                                                                }, // 수정필요. 다운로드가 필요할 듯함
                                                                            ].map(({ label, value }, index) => (
                                                                                <div key={index} className="flex">
                                                                                    <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                    <div className="flex-1 p-2">{value}</div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className={`mt-8 flex items-center justify-end`}>
                                                            <button type="button" className="btn btn-outline-dark w-full text-nowrap sm:w-auto" onClick={() => handleCloseAppDetail()}>
                                                                목록
                                                            </button>
                                                        </div>
                                                    </div>
                                                </>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="p-6">
                                                    <div className="rounded border" ref={contentRef}>
                                                        <div className="grid grid-cols-1 divide-y">
                                                            <div className="flex">
                                                                <div className="flex w-48 items-center border-r bg-gray-100 p-2">전문가정보</div>
                                                                <div className="flex-1">
                                                                    <div className="grid grid-cols-1 divide-x divide-y">
                                                                        {[
                                                                            { label: '소속', value: cnsutExpertsRslt?.currentWorkplace || '' },
                                                                            { label: '직위', value: cnsutExpertsRslt?.position || '' },
                                                                            { label: '성명', value: cnsutExpertsRslt?.name || '' },
                                                                            { label: '주민등록번호', value: '000000 - 0000000' },
                                                                            { label: '주소', value: `${cnsutExpertsRslt?.address || ''} ${cnsutExpertsRslt?.addressDetail || ''}` },
                                                                            {
                                                                                label: '휴대폰',
                                                                                value: `${cnsutExpertsRslt?.mobileHead || ''}-${cnsutExpertsRslt?.mobileMid || ''}-${
                                                                                    cnsutExpertsRslt?.mobileTail || ''
                                                                                }`,
                                                                            },
                                                                            {
                                                                                label: '유선전화',
                                                                                value: `${cnsutExpertsRslt?.phoneHead || ''}-${cnsutExpertsRslt?.phoneMid || ''}-${cnsutExpertsRslt?.phoneTail || ''}`,
                                                                            },
                                                                            { label: 'E-mail', value: `${cnsutExpertsRslt?.emailHead || ''}@${cnsutExpertsRslt?.emailTail || ''}` },
                                                                        ].map(({ label, value }, index) => (
                                                                            <div key={index} className="flex">
                                                                                <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                <div className="flex-1 p-2">{value}</div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="flex">
                                                                <div className="flex w-48 items-center border-r bg-gray-100 p-2">자문활동 개요</div>
                                                                <div className="flex-1">
                                                                    <div className="grid grid-cols-1 divide-x divide-y">
                                                                        {[
                                                                            { label: '자문제목', value: cnsutExpertsRslt?.title || '' },
                                                                            { label: '자문내용 구분', value: cnsutExpertsRslt?.cateList?.map((cate) => cate.cateNm).join(', ') || '' },
                                                                            {
                                                                                label: '자문방식',
                                                                                value: (
                                                                                    <div className="flex items-center gap-4">
                                                                                        <label className="font-normal">
                                                                                            <input
                                                                                                type="radio"
                                                                                                name="consultation_method cursor-default"
                                                                                                value="대면자문"
                                                                                                className="mr-2"
                                                                                                checked={cnsutExpertsRslt?.consultationMethod === '대면자문'}
                                                                                            />
                                                                                            대면자문
                                                                                        </label>
                                                                                        <label className="font-normal">
                                                                                            <input
                                                                                                type="radio"
                                                                                                name="consultation_method cursor-default"
                                                                                                value="비대면자문"
                                                                                                className="mr-2"
                                                                                                checked={cnsutExpertsRslt?.consultationMethod === '비대면자문'}
                                                                                            />
                                                                                            비대면자문
                                                                                        </label>
                                                                                    </div>
                                                                                ),
                                                                            },
                                                                            {
                                                                                label: '기술구분',
                                                                                value: cnsutExpertsRslt?.cnsutTechMainCateReqDTOList?.map((mainCate) => mainCate.mainCateNm).join(', ') || '',
                                                                            },
                                                                            {
                                                                                label: '세부기술구분',
                                                                                value:
                                                                                    cnsutExpertsRslt?.cnsutTechMainCateReqDTOList
                                                                                        ?.flatMap((mainCate) => mainCate.cnsutTechSubCateReqDTOS)
                                                                                        ?.map((subCate) => subCate.subCateNm)
                                                                                        .join(', ') || '',
                                                                            },
                                                                            {
                                                                                label: '자문일시',
                                                                                value: `${
                                                                                    cnsutExpertsRslt?.scheduleInfoList?.length > 0
                                                                                        ? cnsutExpertsRslt.scheduleInfoList[0].startDate.split('T').join(' ')
                                                                                        : ''
                                                                                } ~ ${
                                                                                    cnsutExpertsRslt?.scheduleInfoList?.length > 0
                                                                                        ? cnsutExpertsRslt.scheduleInfoList[0].endDate.split('T').join(' ')
                                                                                        : ''
                                                                                }`,
                                                                            },
                                                                            { label: '자문대상', value: cnsutExpertsRslt?.compName || '' },
                                                                            {
                                                                                label: '자문장소',
                                                                                value: cnsutExpertsRslt?.scheduleInfoList?.length > 0 ? cnsutExpertsRslt.scheduleInfoList[0].place : '',
                                                                            },
                                                                            { label: '주요이슈', value: cnsutExpertsRslt?.mainIssue || '' },
                                                                            { label: '자문내용', value: cnsutExpertsRslt?.content || '' },
                                                                            {
                                                                                label: '자문자료 첨부',
                                                                                value: (
                                                                                    <>
                                                                                        {cnsutExpertsRslt?.expertFileList?.map((file) => (
                                                                                            <div
                                                                                                key={`file-${file.expertRsltFileId}`}
                                                                                                className="cursor-pointer text-blue-600 hover:text-blue-800"
                                                                                                onClick={() => downloadCnsutExpertsRsltFile(file.expertRsltFileId)}
                                                                                            >
                                                                                                {file.fileName as ReactNode}
                                                                                            </div>
                                                                                        )) || ''}
                                                                                    </>
                                                                                ),
                                                                            },
                                                                            { label: '자문성과', value: cnsutExpertsRslt?.etcRslt || '' },
                                                                        ].map(({ label, value }, index) => (
                                                                            <div key={index} className="flex">
                                                                                <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                <div className="flex-1 p-2">{value}</div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="flex">
                                                                <div className="flex w-48 items-center border-r bg-gray-100 p-2">
                                                                    자문료 지급 <br />
                                                                    신청서
                                                                </div>
                                                                <div className="flex-1">
                                                                    <div className="grid grid-cols-1 divide-x divide-y">
                                                                        {[
                                                                            { label: '자문비용', value: `${cnsutExpertsRslt?.cnsutFee || ''}원` },
                                                                            {
                                                                                label: '자문료 지급 신청서 파일업로드',
                                                                                value: (
                                                                                    <div className="flex items-center gap-4">
                                                                                        <div className="bg-black p-1 text-white">자문료 지급 신청서 파일업로드 버튼</div>
                                                                                        <div>자문료 지급 신청서 파일.확장자</div>
                                                                                    </div>
                                                                                ),
                                                                            },
                                                                        ].map(({ label, value }, index) => (
                                                                            <div key={index} className="flex">
                                                                                <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                <div className="flex-1 p-2">{value}</div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className={`mt-8 flex items-center justify-end`}>
                                                        <button
                                                            type="button"
                                                            className="btn btn-primary ltr:ml-3 rtl:mr-3"
                                                            onClick={() => downloadCnsutExpertsRsltExcel(cnsutExpertsRslt?.scheduleId)}
                                                            disabled={!cnsutExpertsRslt}
                                                        >
                                                            다운로드
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-outline-dark text-nowrap ltr:ml-3 rtl:mr-3"
                                                            onClick={() => reactToPrintFn()}
                                                            disabled={!cnsutExpertsRslt}
                                                        >
                                                            인쇄
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-primary ltr:ml-3 rtl:mr-3"
                                                            onClick={() => handleUpdateCnsutExpertsRsltStatus(cnsutExpertsRslt?.expertRsltId)}
                                                            disabled={!cnsutExpertsRslt}
                                                        >
                                                            승인
                                                        </button>
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => handleCloseAppDetail()}>
                                                            목록
                                                        </button>
                                                    </div>
                                                </div>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="p-5">
                                                    <div className="rounded border" ref={contentRef}>
                                                        <div className="grid grid-cols-1 divide-y">
                                                            <div className="flex-1">
                                                                <div className="grid grid-cols-1 divide-x divide-y">
                                                                    {[
                                                                        { label: '업체명', value: cnsutCompRslt?.compName || '' },
                                                                        { label: '제목', value: cnsutCompRslt?.title || '' },
                                                                        { label: '자문내용 구분', value: cnsutCompRslt?.cateList?.map((cate) => cate.cateNm).join(', ') || '' },
                                                                        {
                                                                            label: '기술구분',
                                                                            value: cnsutCompRslt?.cnsutTechMainCateReqDTOList?.map((mainCate) => mainCate.mainCateNm).join(', ') || '',
                                                                        },
                                                                        {
                                                                            label: '세부기술 구분',
                                                                            value:
                                                                                cnsutCompRslt?.cnsutTechMainCateReqDTOList
                                                                                    ?.flatMap((mainCate) => mainCate.cnsutTechSubCateReqDTOS)
                                                                                    ?.map((subCate) => subCate.subCateNm)
                                                                                    .join(', ') || '',
                                                                        },
                                                                        {
                                                                            label: '자문일시',
                                                                            value: `${
                                                                                cnsutCompRslt?.scheduleInfoList?.length > 0 ? cnsutCompRslt.scheduleInfoList[0].startDate.split('T').join(' ') : ''
                                                                            } ~ ${cnsutCompRslt?.scheduleInfoList?.length > 0 ? cnsutCompRslt.scheduleInfoList[0].endDate.split('T').join(' ') : ''}`,
                                                                        },
                                                                        { label: '자문장소', value: cnsutCompRslt?.scheduleInfoList?.length > 0 ? cnsutCompRslt.scheduleInfoList[0].place : '' },
                                                                        { label: '자문전문가', value: cnsutCompRslt?.expertNm || '' },
                                                                        { label: '참석인원', value: `${cnsutCompRslt?.participantCnt || ''}명` },
                                                                        {
                                                                            label: '자문참석자 명단',
                                                                            value: (
                                                                                <>
                                                                                    {cnsutCompRslt?.fileList.length > 0
                                                                                        ? cnsutCompRslt?.fileList
                                                                                              .filter((file) => file.type === 716)
                                                                                              .map((file) => (
                                                                                                  <div
                                                                                                      key={`file-${file.fileId}`}
                                                                                                      className="cursor-pointer text-blue-600 hover:text-blue-800"
                                                                                                      onClick={() => downloadCnsutExpertsRsltFile(file.fileId)}
                                                                                                  >
                                                                                                      {file.fileName as ReactNode}
                                                                                                  </div>
                                                                                              ))
                                                                                        : ''}
                                                                                </>
                                                                            ),
                                                                        },
                                                                        {
                                                                            label: '기타첨부파일',
                                                                            value: (
                                                                                <>
                                                                                    {cnsutCompRslt?.fileList.length > 0
                                                                                        ? cnsutCompRslt?.fileList
                                                                                              .filter((file) => file.type !== 716)
                                                                                              .map((file) => (
                                                                                                  <div
                                                                                                      key={`file-${file.fileId}`}
                                                                                                      className="cursor-pointer text-blue-600 hover:text-blue-800"
                                                                                                      onClick={() => downloadCnsutExpertsRsltFile(file.fileId)}
                                                                                                  >
                                                                                                      {file.fileName as ReactNode}
                                                                                                  </div>
                                                                                              ))
                                                                                        : ''}
                                                                                </>
                                                                            ),
                                                                        },
                                                                    ].map(({ label, value }, index) => (
                                                                        <div key={index} className="flex">
                                                                            <div className="w-72 bg-gray-100 p-2 font-medium">{label}</div>
                                                                            <div className="flex-1 p-2">{value}</div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className={`mt-8 flex items-center justify-end`}>
                                                        <button
                                                            type="button"
                                                            className="btn btn-primary ltr:ml-3 rtl:mr-3"
                                                            onClick={() => downloadCnsutCompRsltExcel(cnsutCompRslt?.scheduleId)}
                                                            disabled={!cnsutCompRslt}
                                                        >
                                                            다운로드
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark text-nowrap ltr:ml-3 rtl:mr-3" onClick={() => reactToPrintFn()} disabled={!cnsutCompRslt}>
                                                            인쇄
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-primary ltr:ml-3 rtl:mr-3"
                                                            onClick={() => handleClickSurvey(cnsutCompRslt?.scheduleId)}
                                                            disabled={!cnsutCompRslt}
                                                        >
                                                            설문조사
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-primary ltr:ml-3 rtl:mr-3"
                                                            onClick={() => handleUpdateCnsutCompRsltStatus(cnsutCompRslt?.corpRsltId)}
                                                            disabled={!cnsutCompRslt}
                                                        >
                                                            승인
                                                        </button>
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => handleCloseAppDetail()}>
                                                            목록
                                                        </button>
                                                    </div>
                                                </div>
                                                {/* 설문조사 수정 필요 */}
                                                <Transition appear show={modal3} as={Fragment}>
                                                    <Dialog as="div" open={modal3} onClose={() => handleCloseSurvey()}>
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
                                                                        className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-8 text-black dark:text-white-dark md:px-10 lg:px-20"
                                                                    >
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => handleCloseSurvey()}
                                                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                                        >
                                                                            <IconX />
                                                                        </button>
                                                                        <>
                                                                            <div className="mt-6 border bg-white p-6 ">
                                                                                <div>
                                                                                    <h1 className="text-center text-2xl font-bold">{cnsutSurvey?.title}</h1>
                                                                                </div>

                                                                                {cnsutSurvey?.surveyItems.map((surveyItem, index) => (
                                                                                    <div className="rounded-lg border p-2">
                                                                                        <div key={index}>
                                                                                            <div className="bg-grey-600 mb-3 flex h-9 items-center px-4">
                                                                                                {index + 1}. {surveyItem.itemQuestion}
                                                                                            </div>
                                                                                            <div className="mx-6 space-y-2">
                                                                                                {surveyItem.respType === 805 ? (
                                                                                                    surveyItem.cnsutSurveyInfoList.map((item, itemIndex) => (
                                                                                                        <div key={`item-${index}-${itemIndex}`} className="mx-6 space-y-2">
                                                                                                            <label className="flex items-center">
                                                                                                                <input
                                                                                                                    type="radio"
                                                                                                                    name={`group-${index}-${itemIndex}`}
                                                                                                                    className="mr-2 h-4 w-4"
                                                                                                                    checked={
                                                                                                                        cnsutResponse.surveyResItemList.filter(
                                                                                                                            (resItem) =>
                                                                                                                                resItem.surveyItemId === surveyItem.surveyItemId &&
                                                                                                                                resItem.optionResNumber === itemIndex + 1
                                                                                                                        ).length > 0
                                                                                                                    }
                                                                                                                />
                                                                                                                <span>{item.content}</span>
                                                                                                                {item.content === '기타' && (
                                                                                                                    <input
                                                                                                                        type="text"
                                                                                                                        className="form-input mx-2 flex-1"
                                                                                                                        value={
                                                                                                                            cnsutResponse.surveyResItemList.filter(
                                                                                                                                (resItem) =>
                                                                                                                                    resItem.surveyItemId === surveyItem.surveyItemId &&
                                                                                                                                    resItem.optionResNumber === itemIndex + 1
                                                                                                                            ).length > 0
                                                                                                                                ? cnsutResponse.surveyResItemList.filter(
                                                                                                                                      (resItem) =>
                                                                                                                                          resItem.surveyItemId === surveyItem.surveyItemId &&
                                                                                                                                          resItem.optionResNumber === itemIndex + 1
                                                                                                                                  )[0].textRes
                                                                                                                                : ''
                                                                                                                        }
                                                                                                                    />
                                                                                                                )}
                                                                                                            </label>
                                                                                                            <div>{surveyItem.textRes || ''}</div>
                                                                                                        </div>
                                                                                                    ))
                                                                                                ) : (
                                                                                                    <input
                                                                                                        type="text"
                                                                                                        className="form-input mx-2 flex-1"
                                                                                                        value={
                                                                                                            cnsutResponse.surveyResItemList.filter(
                                                                                                                (resItem) => resItem.surveyItemId === surveyItem.surveyItemId
                                                                                                            ).length > 0
                                                                                                                ? cnsutResponse.surveyResItemList.filter(
                                                                                                                      (resItem) => resItem.surveyItemId === surveyItem.surveyItemId
                                                                                                                  )[0].textRes
                                                                                                                : ''
                                                                                                        }
                                                                                                    />
                                                                                                )}
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                ))}
                                                                            </div>

                                                                            <div className={`my-4 flex items-center justify-end gap-2`}>
                                                                                <button type="button" className="btn btn-primary gap-2" onClick={() => setModal2(false)}>
                                                                                    설문내용 다운로드
                                                                                </button>
                                                                                <button type="button" className="btn btn-primary gap-2" onClick={() => setModal2(false)}>
                                                                                    인쇄
                                                                                </button>
                                                                                <button type="button" className="btn btn-primary gap-2" onClick={() => handleCloseSurvey()}>
                                                                                    닫기
                                                                                </button>
                                                                            </div>
                                                                        </>
                                                                    </Dialog.Panel>
                                                                </Transition.Child>
                                                            </div>
                                                        </div>
                                                    </Dialog>
                                                </Transition>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="p-5">
                                                    <form>
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="version" className="w-24 shrink-0 sm:w-32">
                                                                담당관리자
                                                            </label>
                                                            <select
                                                                id="version"
                                                                className="form-select"
                                                                value={adminOpinionRequest.adminId}
                                                                onChange={(e) => setAdminOpinionRequest({ ...adminOpinionRequest, adminId: e.target.value })}
                                                            >
                                                                {adminManagers.map((col, i) => (
                                                                    <option key={i} value={col.memberId}>
                                                                        {col.name}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                        <div className="mb-4 flex items-center justify-end gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => setModal2(true)}>
                                                                담당관리자 변경 이력
                                                            </button>
                                                        </div>
                                                        <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                            <label className="w-24 shrink-0" htmlFor="desc">
                                                                특이사항
                                                            </label>
                                                            <textarea
                                                                id="description"
                                                                rows={10}
                                                                className="form-textarea min-h-[130px] resize-none"
                                                                placeholder="특이사항 내용"
                                                                value={adminOpinionRequest.specialNotes}
                                                                onChange={(e) => setAdminOpinionRequest({ ...adminOpinionRequest, specialNotes: e.target.value })}
                                                            ></textarea>
                                                            {/* <input id="specialNotes" type="text" className="form-input" placeholder="관리자 기술사항 입력" 
                                                                value={adminOpinionRequest.specialNotes}
                                                                onChange={(e) => setAdminOpinionRequest({ ...adminOpinionRequest, specialNotes: e.target.value })}
                                                            /> */}
                                                        </div>
                                                        <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                            <label className="w-24 shrink-0" htmlFor="desc">
                                                                참고사항
                                                            </label>
                                                            <textarea
                                                                id="description"
                                                                rows={10}
                                                                className="form-textarea min-h-[130px] resize-none"
                                                                placeholder="참고사항 내용"
                                                                value={adminOpinionRequest.reference}
                                                                onChange={(e) => setAdminOpinionRequest({ ...adminOpinionRequest, reference: e.target.value })}
                                                            ></textarea>
                                                            {/* <input id="reference" type="text" className="form-input" placeholder="관리자 기술사항 입력" 
                                                                value={adminOpinionRequest.reference} 
                                                                onChange={(e) => setAdminOpinionRequest({ ...adminOpinionRequest, reference: e.target.value })} /> */}
                                                        </div>
                                                        <div className={`mt-8 flex items-center justify-end`}>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-dark gap-2"
                                                                onClick={() => updateAdminOpinion(selectedCnsutResult?.cnsutId, selectedCnsutResult?.scheduleId)}
                                                            >
                                                                수정저장
                                                            </button>
                                                            <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => handleCloseAppDetail()}>
                                                                목록
                                                            </button>
                                                        </div>
                                                    </form>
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
                                                                    <Dialog.Panel
                                                                        as="div"
                                                                        className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-8 text-black dark:text-white-dark md:px-10 lg:px-20"
                                                                    >
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => setModal2(false)}
                                                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                                        >
                                                                            <IconX />
                                                                        </button>
                                                                        <>
                                                                            <h1 className="mt-6 text-center text-2xl font-bold">담당관리자 변경이력</h1>
                                                                            <DataTable
                                                                                className="table-hover whitespace-nowrap"
                                                                                records={cnsutChangeManager}
                                                                                noRecordsText="등록된 데이터가 없습니다."
                                                                                columns={[
                                                                                    {
                                                                                        accessor: 'name',
                                                                                        title: '이름',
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
                                                                                        accessor: 'updatedDate',
                                                                                        title: '변경일자',
                                                                                        sortable: false,
                                                                                        textAlign: 'center',
                                                                                    },
                                                                                ]}
                                                                                highlightOnHover
                                                                                totalRecords={cnsutChangeManagerTotalRecords}
                                                                                recordsPerPage={cnsutChangeManagerPageSize}
                                                                                page={cnsutChangeManagerPage}
                                                                                onPageChange={(p) => setCnsutChangeManagerPage(p)}
                                                                                onRecordsPerPageChange={setCnsutChangeManagerPageSize}
                                                                                recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                                                sortStatus={sortStatus}
                                                                                onSortStatusChange={setSortStatus}
                                                                                minHeight={200}
                                                                                withTableBorder={true}
                                                                            />
                                                                            <div className={`my-4 flex items-center justify-center`}>
                                                                                <button type="button" className="btn btn-primary gap-2" onClick={() => setModal2(false)}>
                                                                                    닫기
                                                                                </button>
                                                                            </div>
                                                                        </>
                                                                    </Dialog.Panel>
                                                                </Transition.Child>
                                                            </div>
                                                        </div>
                                                    </Dialog>
                                                </Transition>
                                            </TabPanel>
                                        </TabPanels>
                                    </TabGroup>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    );
};

export default AppConsultResultManagerListTable;
