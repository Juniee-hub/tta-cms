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
    GetCnsutsAppStatisticsRequestDTO,
} from '@/types/advisorySystem/parameters';
import { useReactToPrint } from 'react-to-print';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { FormField } from '@/components/common/form/FormField';
import { CreateFormButton, ListFormButton, SecondaryFormButton, UpdateFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';
import { useToast } from '@/hooks/use-toast';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { UnderlineButton } from '@/components/common/datatable/button';
import { RegionStatic } from '@/components/apps/ict-advisory-system/static-common/region-static/region-static';
import { AdvisoryStatus } from '@/components/apps/ict-advisory-system/static-common/advisory-status/advisory-status';
const menuTabs = [
    {
        label: '자문신청서',
    },
    {
        label: '전문가 자문 결과',
    },
    {
        label: '기업 자문 결과',
    },
    {
        label: '관리자 의견',
    },
];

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
    title: '',
    expertsNm: '',
    adminNm: '',
    cnsutYear: '',
};

const defaultCnsutsAppStatistics = {
    totals: 0,
    completion: 0,
    intensive: 0,
    standard: 0,
    shortTerm: 0,
    etc: 0,
};
let fixedFilters = defaultFilters;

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

    const [modal, setModal] = useState(false); // 자문결과 상세
    const [modal2, setModal2] = useState(false); // 자문결과 작성
    const [modal3, setModal3] = useState(false); // 설문조사

    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [expertIdCnsut, setExpertIdCnsut] = useState(null);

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

    const yearCols: { accessor: string; title: string }[] = [];
    const currentYear = new Date().getFullYear();
    yearCols.push({ accessor: '', title: '전체년도' });
    for (let year = currentYear; year >= 2010; year--) {
        yearCols.push({ accessor: year.toString(), title: year.toString() });
    }

    const cols = [
        { accessor: 'compName', title: '업체명' },
        { accessor: 'title', title: '주제' },
        { accessor: 'expertsNm', title: '전문가' },
        { accessor: 'adminNm', title: '담당관리자' },
    ];

    const { toast } = useToast();

    const [cnsutResultSearch, setCnsutResultSearch] = useState<string>('');
    const [cnsutResultSearchType, setCnsutResultSearchType] = useState<string | null>(cols[0].accessor);
    const [cnsutResultYear, setCnsutResultYear] = useState<string>('');

    const [regionStatistics, setRegionStatistics] = useState<GetRegionStatisticsResponse>(defaultStats);
    const [cnsutsAppStatistics, setCnsutsAppStatistics] = useState<GetCnsutsAppStatisticsResponse>(defaultCnsutsAppStatistics);

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'compName',
            title: '업체명',
            width: 250,
            textAlign: 'center',
            render: (row) => (
                // <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleClickAppDetail(row)}>
                //     {row.compName as ReactNode}
                // </div>
                <UnderlineButton onClick={() => handleClickAppDetail(row)} text={row.compName as ReactNode} />
            ),
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>자문주제</div>,
            // width: 150,
            textAlign: 'left',
        },
        {
            accessor: 'name',
            title: '전문가',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'progressStatusNm',
            title: '진행상태',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'startDate',
            title: '자문일',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="text-center">{new Date(row.startDate).toISOString().split('T')[0]}</div>,
        },
        {
            accessor: 'cateNm',
            title: '자문구분',
            width: 250,
            textAlign: 'center',
            render: (row) => <div className="text-center">{row.cateList.length > 0 ? row.cateList.map((cate) => cate.cateNm).join(', ') : ''}</div>,
        },
        {
            accessor: 'corpStatusNm',
            title: '결과작성 (기업)',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="text-center">{row.corpStatusList.length > 0 ? row.corpStatusList[0].corpStatusNm : ''}</div>,
        },
        {
            accessor: 'expertStatusNm',
            title: '결과작성 (전문가)',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="text-center">{row.expertStatusList.length > 0 ? row.expertStatusList[0].expertStatusNm : ''}</div>,
        },
        // {
        //     accessor: 'activate',
        //     title: '선택',
        //     width: 50,
        //     textAlign: 'center',
        //     render: (row) => (
        //         <div className="flex items-center justify-center">
        //             <input
        //                 type="checkbox"
        //                 className="h-4 w-4 cursor-pointer"
        //                 checked={checkedCnsutResult.includes(row.scheduleId)}
        //                 onChange={() => {
        //                     if (checkedCnsutResult.includes(row.scheduleId)) {
        //                         setCheckedCnsutResult(checkedCnsutResult.filter((cnsutId) => cnsutId !== row.scheduleId));
        //                     } else {
        //                         setCheckedCnsutResult([...checkedCnsutResult, row.scheduleId]);
        //                     }
        //                 }}
        //             />
        //         </div>
        //     ),
        // },
    ];

    const columns2 = [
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
    ];

    const fetchCnsutResultData = async () => {
        let reqDTO: GetCnsutResultRequestDTO = {
            compName: fixedFilters.compName,
            title: fixedFilters.title,
            expertsNm: fixedFilters.expertsNm,
            adminNm: fixedFilters.adminNm,
            cnsutYear: fixedFilters.cnsutYear,
        };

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
            cnsutId: selectedCnsutResult?.cnsutId ?? 0,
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
        let reqDTO: GetCnsutsAppStatisticsRequestDTO = {
            cnsutDate: filters.cnsutYear,
        };

        try {
            const response = await postGetCnsutsAppStatistics(reqDTO);
            setCnsutsAppStatistics(response);
        } catch (error) {
            setCnsutsAppStatistics(defaultCnsutsAppStatistics);
            console.error('Error:', error);
        }
    };

    const fetchRegionStatistics = async () => {
        try {
            const response = await postGetRegionStatistics();
            setRegionStatistics(response);
        } catch (error) {
            setRegionStatistics(defaultStats);
            console.error('Error:', error);
        }
    };

    const updateCnsutExpertsRsltStatus = async (expertRsltId: number) => {
        let reqDTO: ExpertRsltIdRequestDTO = {
            expertRsltId: expertRsltId,
        };

        try {
            await postUpdateExpertsCnsutStatus(reqDTO);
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

    const downloadCnsutResultExcel = async () => {
        let reqDTO: GetCnsutResultRequestDTO = {
            compName: fixedFilters.compName,
            title: fixedFilters.title,
            expertsNm: fixedFilters.expertsNm,
            adminNm: fixedFilters.adminNm,
            cnsutYear: fixedFilters.cnsutYear,
        };

        try {
            const response = await postDownloadCnsutResultExcel(reqDTO);
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '자문결과내용.xlsx';
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const downloadCnsutExpertsRsltFile = async (fileId: number) => {
        try {
            const response = await getDownloadCnsutExpertsRsltFile(fileId);
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '전문가 자문결과내용.xlsx';
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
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
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '전문가 자문결과내용.xlsx';
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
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
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '기업 자문결과.xlsx';
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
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
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '사업자등록증.pdf';
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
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

    const handleUpdateCnsutExpertsRsltStatus = async () => {
        if (!expertIdCnsut) return;
        try {
            await updateCnsutExpertsRsltStatus(expertIdCnsut);
            handleCloseAppDetail();
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.error('Error:', error);
        }
        setIsUpdateModalOpen(false);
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

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const handleSearch = () => {
        fixedFilters = {
            cnsutYear: filters.cnsutYear,
            compName: filters.compName,
            title: filters.title,
            expertsNm: filters.expertsNm,
            adminNm: filters.adminNm,
        };

        if (page === 1) {
            fetchCnsutResultData();
        } else {
            setPage(1);
        }
        setCheckedCnsutResult([]);
        // fetchCnsutAppData();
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
        setCnsutsAppStatistics(defaultCnsutsAppStatistics);
    };

    // 필터나 페이지 변경 시 API 호출
    useEffect(() => {
        fetchRegionStatistics();
    }, []);

    useEffect(() => {
        fetchCnsutResultData();
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [page, resetfilters]);

    useEffect(() => {
        fetchCnsutsAppStatistics();
    }, [filters.cnsutYear]);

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
                    <div className="mb-6 gap-6 md:flex">
                        {/* 왼쪽 검색 필터 영역 (3) */}
                        <div className="md:w-3/4">
                            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                                <div className="flex flex-col gap-1 md:flex-row md:items-center">
                                    <label className="mb-0 w-28 text-body-sm md:text-body-md">자문연도</label>
                                    <select className="form-select flex-1" value={filters.cnsutYear} onChange={(e) => setFilters({ ...filters, cnsutYear: e.target.value })}>
                                        {yearCols.map((year) => (
                                            <option key={year.accessor} value={year.accessor}>
                                                {year.title}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <TextFilter
                                    label="업체명"
                                    value={filters.compName}
                                    onChange={(value) => setFilters({ ...filters, compName: value })}
                                    placeholder="업체명 검색어 입력"
                                    onKeyPress={handleKeyPress}
                                />
                                <TextFilter
                                    label="자문주제"
                                    value={filters.title}
                                    onChange={(value) => setFilters({ ...filters, title: value })}
                                    placeholder="자문주제 검색어 입력"
                                    onKeyPress={handleKeyPress}
                                />
                                <TextFilter
                                    label="전문가"
                                    value={filters.adminNm}
                                    onChange={(value) => setFilters({ ...filters, adminNm: value })}
                                    placeholder="전문가 검색어 입력"
                                    onKeyPress={handleKeyPress}
                                />
                            </SearchFilter>
                        </div>

                        {/* 오른쪽 통계표 영역 (2)
                        <div className="flex-1">
                            <div className="rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                                <div className="mb-4 text-center text-xl font-semibold">{filters.cnsutYear ? filters.cnsutYear + '년' : '전체년도'} 자문 현황</div>
                                <table className="mb-6 w-full table-auto border-collapse border border-gray-400">
                                    <tbody>
                                        <tr>
                                            <td className="w-2/5 border bg-gray-100 px-4 py-2 font-bold">총합</td>
                                            <td className="border px-4 py-2 text-center">{cnsutsAppStatistics.totals || 0}</td>
                                        </tr>
                                        <tr>
                                            <td className="border bg-gray-100 px-4 py-2 font-bold">집중자문</td>
                                            <td className="border px-4 py-2 text-center">{cnsutsAppStatistics.intensive || 0}</td>
                                        </tr>
                                        <tr>
                                            <td className="border bg-gray-100 px-4 py-2 font-bold">표준특허자문</td>
                                            <td className="border px-4 py-2 text-center">{cnsutsAppStatistics.standard || 0}</td>
                                        </tr>
                                        <tr>
                                            <td className="border bg-gray-100 px-4 py-2 font-bold">단기자문</td>
                                            <td className="border px-4 py-2 text-center">{cnsutsAppStatistics.shortTerm || 0}</td>
                                        </tr>
                                        <tr>
                                            <td className="border bg-gray-100 px-4 py-2 font-bold">기타</td>
                                            <td className="border px-4 py-2 text-center">{cnsutsAppStatistics.etc || 0}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div> */}
                        <AdvisoryStatus cnsutsAppStatistics={cnsutsAppStatistics} filters={filters} />
                    </div>

                    <div className="mb-4 flex items-center justify-end">
                        {/* <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={() => downloadCnsutResultExcel()}>
                            다운로드
                        </button> */}
                        <SecondaryFormButton type="button" text="다운로드" onClick={() => downloadCnsutResultExcel()} />
                    </div>
                    <DataTableWrapper columns={columns} data={cnsutResultList} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />
                </>
            </div>

            <RegionStatic />

            {/* <div className="mt-6 overflow-x-auto">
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
            </div> */}

            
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton handleCloseModal={handleCloseAppDetail} />
                                    <ModalTitle className="mb-4 text-heading-md font-bold" title="자문결과관리" />
                                    {/* <div className="flex justify-end">
                                        <button
                                            type="button"
                                            onClick={() => handleCloseAppDetail()}
                                            className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                    </div> */}
                                    <TabGroup className="">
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
                                                    <div className="pt-4">
                                                        <div className="max-w-full overflow-x-auto">
                                                            <div className="w-[910px]">
                                                                <div className="border" ref={contentRef}>
                                                                    <div className="grid grid-cols-1 divide-y">
                                                                        <div className="flex">
                                                                            <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-bold">신청사항</div>
                                                                            <div className="w-full flex-1">
                                                                                <div className="grid grid-cols-1 divide-y">
                                                                                    {[
                                                                                        { label: '문서번호', value: cnsutApplicationForm?.cnsutDocumentNumber || '' },
                                                                                        { label: '신청주제', value: cnsutApplicationForm?.applicationTitle || '' },
                                                                                        { label: '자문내용 구분', value: cnsutApplicationForm?.cateList?.map((cate) => cate.cateNm).join(', ') || '' },
                                                                                        {
                                                                                            label: '기술구분',
                                                                                            value:
                                                                                                cnsutApplicationForm?.cnsutTechMainCateReqDTOList?.map((mainCate) => mainCate.mainCateNm).join(', ') ||
                                                                                                '',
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
                                                                                            <div className="w-40 border-r bg-gray-100 p-2 font-bold">{label}</div>
                                                                                            <div className="flex-1 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>

                                                                        <div className="flex">
                                                                            <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-bold">기업정보</div>
                                                                            <div className="w-full flex-1">
                                                                                <div className="grid grid-cols-1 divide-y break-keep">
                                                                                    {[
                                                                                        {
                                                                                            label: '자문희망일',
                                                                                            value:
                                                                                                [cnsutApplicationForm?.desiredDateFirst, cnsutApplicationForm?.desiredDateSecond]
                                                                                                    .filter(Boolean)
                                                                                                    .map((date) => date?.split('T')[0])
                                                                                                    .join(', ') || '날짜 미지정',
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
                                                                                            <div className="w-40 border-r bg-gray-100 p-2 font-bold">{label}</div>
                                                                                            <div className="flex-1 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex">
                                                                            <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-bold">자문전문가</div>
                                                                            <div className="w-full flex-1">
                                                                                <div className="grid grid-cols-1 divide-y break-keep">
                                                                                    {[{ label: '자문전문가', value: cnsutApplicationForm?.expertNm || '' }].map(({ label, value }, index) => (
                                                                                        <div key={index} className="flex">
                                                                                            <div className="w-40 border-r bg-gray-100 p-2 font-bold">{label}</div>
                                                                                            <div className="flex-1 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex">
                                                                            <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-bold">기업정보</div>
                                                                            <div className="w-full flex-1">
                                                                                <div className="grid grid-cols-1 divide-y break-keep">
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
                                                                                            <div className="w-40 border-r bg-gray-100 p-2 font-bold">{label}</div>
                                                                                            <div className="flex-1 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex">
                                                                            <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-bold">
                                                                                대표담당자 <br /> 인적사항
                                                                            </div>
                                                                            <div className="w-full flex-1">
                                                                                <div className="grid grid-cols-1 divide-y">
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
                                                                                                    {/* <button
                                                                                                        type="button"
                                                                                                        className="tta-btn tta-btn--md tta-btn-secondary"
                                                                                                        onClick={() => downloadCnsutExpertsCertification(cnsutApplicationForm?.cnsutId)}
                                                                                                    >
                                                                                                        다운로드
                                                                                                    </button>
                                                                                                    <button
                                                                                                        type="button"
                                                                                                        className="tta-btn tta-btn--md tta-btn-secondary"
                                                                                                        onClick={() => reactToPrintFn()}
                                                                                                    >
                                                                                                        인쇄
                                                                                                    </button> */}
                                                                                                    <SecondaryFormButton
                                                                                                        type="button"
                                                                                                        text="다운로드"
                                                                                                        onClick={() => downloadCnsutExpertsCertification(cnsutApplicationForm?.cnsutId)}
                                                                                                    />
                                                                                                    <SecondaryFormButton type="button" text="인쇄" onClick={() => reactToPrintFn()} />
                                                                                                </div>
                                                                                            ),
                                                                                        }, // 수정필요. 다운로드가 필요할 듯함
                                                                                    ].map(({ label, value }, index) => (
                                                                                        <div key={index} className="flex">
                                                                                            <div className="w-40 border-r bg-gray-100 p-2 font-bold">{label}</div>
                                                                                            <div className="flex-1 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className={`mt-4 flex items-center justify-end`}>
                                                            {/* <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseAppDetail()}>
                                                                목록
                                                            </button> */}
                                                            <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
                                                        </div>
                                                    </div>
                                                </>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="pt-4">
                                                    <div className="max-w-full overflow-x-auto">
                                                        <div className="w-[910px]">
                                                            <div className="border" ref={contentRef}>
                                                                <div className="grid grid-cols-1 divide-y">
                                                                    <div className="flex">
                                                                        <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-bold">전문가정보</div>
                                                                        <div className="w-full flex-1">
                                                                            <div className="grid grid-cols-1 divide-y">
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
                                                                                        value: `${cnsutExpertsRslt?.phoneHead || ''}-${cnsutExpertsRslt?.phoneMid || ''}-${
                                                                                            cnsutExpertsRslt?.phoneTail || ''
                                                                                        }`,
                                                                                    },
                                                                                    { label: 'E-mail', value: `${cnsutExpertsRslt?.emailHead || ''}@${cnsutExpertsRslt?.emailTail || ''}` },
                                                                                ].map(({ label, value }, index) => (
                                                                                    <div key={index} className="flex">
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-bold">{label}</div>
                                                                                        <div className="flex-1 p-2">{value}</div>
                                                                                    </div>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    <div className="flex">
                                                                        <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-bold">자문활동 개요</div>
                                                                        <div className="w-full flex-1">
                                                                            <div className="grid grid-cols-1 divide-y break-keep">
                                                                                {[
                                                                                    { label: '자문제목', value: cnsutExpertsRslt?.title || '' },
                                                                                    { label: '자문내용 구분', value: cnsutExpertsRslt?.cateList?.map((cate) => cate.cateNm).join(', ') || '' },
                                                                                    {
                                                                                        label: '자문방식',
                                                                                        value: (
                                                                                            <div className="flex items-center gap-4">
                                                                                                <label className="tta-radio">
                                                                                                    <input
                                                                                                        type="radio"
                                                                                                        name="consultation_method cursor-default"
                                                                                                        value="대면자문"
                                                                                                        className="mr-2"
                                                                                                        checked={cnsutExpertsRslt?.consultationMethod === '대면자문'}
                                                                                                        disabled={true}
                                                                                                    />
                                                                                                    <span className="tta-radio--checkmark"></span>
                                                                                                    <span className="ltr:pl-2 rtl:pr-2">대면자문</span>
                                                                                                </label>
                                                                                                <label className="tta-radio">
                                                                                                    <input
                                                                                                        type="radio"
                                                                                                        name="consultation_method cursor-default"
                                                                                                        value="비대면자문"
                                                                                                        className="mr-2"
                                                                                                        checked={cnsutExpertsRslt?.consultationMethod === '비대면자문'}
                                                                                                        disabled={true}
                                                                                                    />
                                                                                                    <span className="tta-radio--checkmark"></span>
                                                                                                    <span className="ltr:pl-2 rtl:pr-2">비대면자문</span>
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
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-bold">{label}</div>
                                                                                        <div className="flex-1 p-2">{value}</div>
                                                                                    </div>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    <div className="flex">
                                                                        <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-bold">
                                                                            자문료 지급 <br />
                                                                            신청서
                                                                        </div>
                                                                        <div className="w-full flex-1">
                                                                            <div className="grid grid-cols-1 divide-y break-keep">
                                                                                {[
                                                                                    { label: '자문비용', value: `${cnsutExpertsRslt?.cnsutFee || ''}원` },
                                                                                    {
                                                                                        label: '자문료 지급 신청서 파일업로드',
                                                                                        value: (
                                                                                            <div
                                                                                                key={`file-fee`}
                                                                                                className="cursor-pointer text-blue-600 hover:text-blue-800"
                                                                                                // onClick={() => downloadCnsutExpertsRsltFile(0)}
                                                                                            >
                                                                                                -
                                                                                            </div>
                                                                                            // <div className="flex items-center gap-4">
                                                                                            //     <div className="bg-black p-1 text-white">자문료 지급 신청서 파일업로드 버튼</div>
                                                                                            //     <div>자문료 지급 신청서 파일.확장자</div>
                                                                                            // </div>
                                                                                        ),
                                                                                    },
                                                                                ].map(({ label, value }, index) => (
                                                                                    <div key={index} className="flex">
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-bold">{label}</div>
                                                                                        <div className="flex-1 p-2">{value}</div>
                                                                                    </div>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className={`mt-4 flex flex-wrap items-center justify-end gap-2`}>
                                                        {/* <button
                                                            type="button"
                                                            className="tta-btn tta-btn--md tta-btn-secondary"
                                                            onClick={() => downloadCnsutExpertsRsltExcel(cnsutExpertsRslt?.scheduleId)}
                                                            disabled={!cnsutExpertsRslt}
                                                        >
                                                            다운로드
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={() => reactToPrintFn()} disabled={!cnsutExpertsRslt}>
                                                            인쇄
                                                        </button> */}
                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
                                                        <SecondaryFormButton type="button" text="다운로드" onClick={() => downloadCnsutExpertsRsltExcel(cnsutExpertsRslt?.scheduleId)} />
                                                        <SecondaryFormButton type="button" text="인쇄" onClick={() => reactToPrintFn()} disabled={!cnsutExpertsRslt} />

                                                        {/* <button
                                                            type="button"
                                                            className="tta-btn tta-btn--md tta-btn-primary"
                                                            onClick={() => handleUpdateCnsutExpertsRsltStatus(cnsutExpertsRslt?.expertRsltId)}
                                                            disabled={!cnsutExpertsRslt}
                                                        >
                                                            승인
                                                        </button> */}
                                                        <UpdateFormButton
                                                            type="button"
                                                            text="승인"
                                                            onClick={() => {
                                                                setExpertIdCnsut(cnsutExpertsRslt?.expertRsltId);
                                                                setIsUpdateModalOpen(true);
                                                            }}
                                                            disabled={!cnsutExpertsRslt}
                                                        />
                                                        {/* <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseAppDetail()}>
                                                            목록
                                                        </button> */}
                                                    </div>
                                                </div>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="pt-4">
                                                    <div className="border" ref={contentRef}>
                                                        <div className="grid grid-cols-1 divide-y">
                                                            <div className="w-full flex-1">
                                                                <div className="grid grid-cols-1 divide-y break-keep">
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
                                                                            <div className="w-40 border-r bg-gray-100 p-2 font-bold">{label}</div>
                                                                            <div className="flex-1 p-2">{value}</div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className={`mt-4 flex flex-wrap items-center justify-end gap-2`}>
                                                        {/* <button
                                                            type="button"
                                                            className="tta-btn tta-btn--md tta-btn-secondary"
                                                            onClick={() => downloadCnsutCompRsltExcel(cnsutCompRslt?.scheduleId)}
                                                            disabled={!cnsutCompRslt}
                                                        >
                                                            다운로드
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={() => reactToPrintFn()} disabled={!cnsutCompRslt}>
                                                            인쇄
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="tta-btn tta-btn--md tta-btn-primary"
                                                            onClick={() => handleClickSurvey(cnsutCompRslt?.scheduleId)}
                                                            disabled={!cnsutCompRslt}
                                                        >
                                                            설문조사
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="tta-btn tta-btn--md tta-btn-primary"
                                                            onClick={() => handleUpdateCnsutCompRsltStatus(cnsutCompRslt?.corpRsltId)}
                                                            disabled={!cnsutCompRslt}
                                                        >
                                                            승인
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseAppDetail()}>
                                                            목록
                                                        </button> */}

                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
                                                        <SecondaryFormButton
                                                            type="button"
                                                            text="다운로드"
                                                            onClick={() => downloadCnsutCompRsltExcel(cnsutCompRslt?.scheduleId)}
                                                            disabled={!cnsutCompRslt}
                                                        />
                                                        <SecondaryFormButton type="button" text="인쇄" onClick={() => reactToPrintFn()} disabled={!cnsutCompRslt} />
                                                        <CreateFormButton type="button" text="설문조사" onClick={() => handleClickSurvey(cnsutCompRslt?.scheduleId)} disabled={!cnsutCompRslt} />
                                                        <UpdateFormButton
                                                            type="button"
                                                            text="승인"
                                                            onClick={() => handleUpdateCnsutCompRsltStatus(cnsutCompRslt?.corpRsltId)}
                                                            disabled={!cnsutCompRslt}
                                                        />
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
                                                                        className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark"
                                                                    >
                                                                        <ModalCloseButton handleCloseModal={handleCloseSurvey} />
                                                                        <ModalTitle title="설문내용" />
                                                                        {/* <div className="flex justify-end">
                                                                            <button
                                                                                type="button"
                                                                                onClick={() => handleCloseSurvey()}
                                                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                                            >
                                                                                <IconX />
                                                                            </button>
                                                                        </div> */}
                                                                        <>
                                                                            <div className="space-y-6 px-4 pt-4">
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

                                                                            <div className={`mt-4 flex items-center justify-end gap-2`}>
                                                                                {/* <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={() => setModal2(false)}>
                                                                                    설문내용 다운로드
                                                                                </button>
                                                                                <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={() => setModal2(false)}>
                                                                                    인쇄
                                                                                </button>
                                                                                <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseSurvey()}>
                                                                                    닫기
                                                                                </button> */}
                                                                                <ListFormButton type="button" text="닫기" onClick={() => handleCloseSurvey()} />
                                                                                <SecondaryFormButton type="button" text="설문내용 다운로드" onClick={() => setModal2(false)} />
                                                                                <SecondaryFormButton type="button" text="인쇄" onClick={() => setModal2(false)} />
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
                                                <div className="pt-4">
                                                    <form>
                                                        <FormField.Select
                                                            label="담당 관리자"
                                                            name="type"
                                                            options={adminManagers.map((col) => ({
                                                                label: col.memberId,
                                                                value: col.name,
                                                            }))}
                                                            value={adminOpinionRequest.adminId}
                                                            onChange={(e) => setAdminOpinionRequest({ ...adminOpinionRequest, adminId: e.target.value })}
                                                            placeholder="배너그룹 선택"
                                                        />

                                                        <div className="mb-4 flex items-center justify-end gap-2">
                                                            {/* <button
                                                                type="button"
                                                                className="tta-btn tta-btn--md tta-btn-primary"
                                                                onClick={() => {
                                                                    fetchCnsutChangeManager(selectedCnsutResult?.cnsutId);
                                                                    setModal2(true);
                                                                }}
                                                            >
                                                                담당관리자 변경 이력
                                                            </button> */}
                                                            <CreateFormButton
                                                                type="button"
                                                                text="담당관리자 변경 이력"
                                                                onClick={() => {
                                                                    fetchCnsutChangeManager(selectedCnsutResult?.cnsutId);
                                                                    setModal2(true);
                                                                }}
                                                            />
                                                        </div>
                                                        <FormField.TextArea
                                                            label="특이사항"
                                                            id="description"
                                                            value={adminOpinionRequest.specialNotes}
                                                            maxLength={300}
                                                            onChange={(e) => setAdminOpinionRequest({ ...adminOpinionRequest, specialNotes: e.target.value })}
                                                        />
                                                        <FormField.TextArea
                                                            label="참고사항"
                                                            id="description"
                                                            value={adminOpinionRequest.reference}
                                                            maxLength={300}
                                                            onChange={(e) => setAdminOpinionRequest({ ...adminOpinionRequest, reference: e.target.value })}
                                                        />

                                                        <div className={`mt-4 flex items-center justify-end gap-2`}>
                                                            {/* <button
                                                                type="button"
                                                                className="tta-btn tta-btn--md tta-btn-primary"
                                                                onClick={() => updateAdminOpinion(selectedCnsutResult?.cnsutId, selectedCnsutResult?.scheduleId)}
                                                            >
                                                                수정저장
                                                            </button>
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseAppDetail()}>
                                                                목록
                                                            </button> */}
                                                            <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
                                                            <UpdateFormButton
                                                                type="button"
                                                                text="수정저장"
                                                                onClick={() => updateAdminOpinion(selectedCnsutResult?.cnsutId, selectedCnsutResult?.scheduleId)}
                                                            />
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
                                                                        className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark"
                                                                    >
                                                                        <ModalCloseButton handleCloseModal={() => setModal2(false)} />
                                                                        <ModalTitle title="담당관리자 변경 이력" />
                                                                        {/* <div className="flex justify-end">
                                                                            <button
                                                                                type="button"
                                                                                onClick={() => setModal2(false)}
                                                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                                            >
                                                                                <IconX />
                                                                            </button>
                                                                        </div> */}
                                                                        <>
                                                                            <div className="pt-4">
                                                                                <h1 className="mb-6 text-center text-2xl font-bold">담당관리자 변경 이력</h1>
                                                                                <DataTableWrapper
                                                                                    columns={columns}
                                                                                    data={cnsutChangeManager}
                                                                                    totalRecords={totalRecords}
                                                                                    pageSize={pageSize}
                                                                                    page={page}
                                                                                />

                                                                                <DataTable<GetCnsutChangeManagerResponse>
                                                                                    className="table-hover whitespace-nowrap"
                                                                                    withTableBorder={true}
                                                                                    withColumnBorders
                                                                                    striped
                                                                                    highlightOnHover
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
                                                                                    totalRecords={cnsutChangeManagerTotalRecords}
                                                                                    recordsPerPage={cnsutChangeManagerPageSize}
                                                                                    page={cnsutChangeManagerPage}
                                                                                    onPageChange={(p) => setCnsutChangeManagerPage(p)}
                                                                                    minHeight={250}
                                                                                />
                                                                                <div className={`mt-4 flex items-center justify-end gap-2`}>
                                                                                    {/* <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => setModal2(false)}>
                                                                                        닫기
                                                                                    </button> */}
                                                                                    <ListFormButton type="button" text="닫기" onClick={() => setModal2(false)} />
                                                                                </div>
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

            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateCnsutExpertsRsltStatus} type="update" />
        </>
    );
};

export default AppConsultResultManagerListTable;
