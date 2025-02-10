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
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from 'flatpickr/dist/l10n/ko.js';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import {
    CnsutApps,
    GetCnsutAppDetailResponse,
    CnsutTechMainCateReqDTOList,
    CnsutCateReqDTOList,
    GetAllMainCateResponse,
    GetCnsutCompDetailResponse,
    CnsutSchedules,
    GetAdminManagersResponse,
    RecognizedExperts,
    TotalExperts,
    GetRegionStatisticsResponse,
} from '@/types/advisorySystem/types';
import {
    GetCnsutAppRequestDTO,
    CnsutIdRequestDTO,
    UpdateCnsutStatusRequestDTO,
    GetAllMainCateRequestDTO,
    CreateCnsutMngRequestDTO,
    UpdateCnsutSchedulesRequestDTO,
    CreateScheduleRequestDTO,
    GetCnsutExpertsRequestDTO,
} from '@/types/advisorySystem/parameters';
import { useReactToPrint } from 'react-to-print';

export interface TableRecord {
    id: number;
    number: string;
    companyName: string;
    appTopic: string;
    appDate: string;
    consultDate: string;
    status: string;
    noConsult: string;
    classify: string;
    remarks: boolean;
}

const menuTabs = [
    {
        label: '신청내용',
    },
    {
        label: '기업정보',
    },
    {
        label: '자문관리',
    },
];

const AppConsultManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [cnsutAppList, setCnsutAppList] = useState<CnsutApps[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [checkedCnsutApps, setCheckedCnsutApps] = useState<number[]>([]);
    const [selectedCnsutApp, setSelectedCnsutApp] = useState<CnsutApps | null>(null);

    const [cnsutAppDetail, setCnsutAppDetail] = useState<GetCnsutAppDetailResponse | null>(null);
    const [cnsutCompDetail, setCnsutCompDetail] = useState<GetCnsutCompDetailResponse | null>(null);
    const [allMainCate, setAllMainCate] = useState<GetAllMainCateResponse>();
    const [adminManagers, setAdminManagers] = useState<GetAdminManagersResponse[]>([]);

    const [cnsutSchedulesPage, setCnsutSchedulesPage] = useState(1);
    const CNSUT_SCHEDULES_PAGE_SIZES = [10, 20, 30, 50, 100];
    const [cnsutSchedulesPageSize, setCnsutSchedulesPageSize] = useState(CNSUT_SCHEDULES_PAGE_SIZES[0]);
    const [cnsutSchedules, setCnsutSchedules] = useState<CnsutSchedules[]>([]);
    const [cnsutSchedulesTotalRecords, setCnsutSchedulesTotalRecords] = useState(0);

    const [pageExpertsList, setPageExpertsList] = useState(1);
    const PAGE_SIZES_EXPERTS_LIST = [10, 20, 30, 50, 100];
    const [pageSizeExpertsList, setPageSizeExpertsList] = useState(PAGE_SIZES_EXPERTS_LIST[0]);
    const [expertsList, setExpertsList] = useState<TotalExperts[]>([]);
    const [totalRecordsExpertsList, setTotalRecordsExpertsList] = useState(0);

    const [pageRecognizedExpertsList, setPageRecognizedExpertsList] = useState(1);
    const PAGE_SIZES_RECOGNIZED_EXPERTS_LIST = [10, 20, 30, 50, 100];
    const [pageSizeRecognizedExpertsList, setPageSizeRecognizedExpertsList] = useState(PAGE_SIZES_RECOGNIZED_EXPERTS_LIST[0]);
    const [recognizedExpertsList, setRecognizedExpertsList] = useState<RecognizedExperts[]>([]); //추천 전문가 리스트, 수정필요.
    const [totalRecordsRecognizedExpertsList, setTotalRecordsRecognizedExpertsList] = useState(0);

    const [selectedExpert, setSelectedExpert] = useState<TotalExperts | RecognizedExperts | null>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const reactToPrintFn = useReactToPrint({ contentRef });

    const [file, setFile] = useState<File | string | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const [cnsutMngCreate, setCnsutMngCreate] = useState(false);
    const [cnsutMngRequest, setCnsutMngRequest] = useState<CreateCnsutMngRequestDTO>({
        cate: 0,
        adminId: '',
        adminNotes: '',
        cnsutId: 0,
        approvalDate: '',
    });

    const [cnsutScheduleRequest, setCnsutScheduleRequest] = useState<CreateScheduleRequestDTO>({
        cnsutId: 0,
        title: '',
        stdScheduleStart: '',
        startTime: '00:00',
        endTime: '00:00',
        launchFlag: 'N',
        place: '',
        expertId: '',
    });

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal, setModal] = useState(false); // 신청내용
    const [modal2, setModal2] = useState(false); // 반려사유 입력
    const [modal3, setModal3] = useState(false); // 자문일정 추가
    const [modal4, setModal4] = useState(false); // 반려사유 조회
    const [modal5, setModal5] = useState(false); // 전문가 조회
    const [radioValue, setRadioValue] = useState('접수대기');
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

    const [regionStatistics, setRegionStatistics] = useState<GetRegionStatisticsResponse | null>(null);

    const {
        postGetCnsutApp,
        postGetCnsutAppDetail,
        postUpdateCnsutStatus,
        postDownloadCnsutUnitExcel,
        postGetAllMainCate,
        postDownloadCnsutCompExcel,
        postGetCnsutCompDetail,
        postGetAdminManagers,
        postGetCnsutMng,
        postGetCnsutScedules,
        postUpdateCnsutScedules,
        postCreateCnsutMng,
        postCreateSchedule,
        postGetCnsutExperts,
        postGetRecognizedExperts,
        postGetRegionStatistics,
        getDownloadCnsutExpertsRsltFile,
    } = useApiAdvisorySystem();

    const cols = [
        { accessor: 'compName', title: '업체명' },
        { accessor: 'applicationTilte', title: '신청주제' },
        { accessor: 'adminName', title: '담당관리자' },
    ];

    const yearCols = [];
    yearCols.push({ accessor: '', title: '전체년도' });
    for (let i = 0; i < 20; i++) {
        yearCols.push({ accessor: 'cnsutDate', title: `${new Date().getFullYear() - i}` });
    }

    const ExpertCols = [{ accessor: 'expertName', title: '전문가이름' }];

    const [cnsutAppSearch, setCnsutAppSearch] = useState<string>('');
    const [cnsutAppSearchType, setCnsutAppSearchType] = useState<string | null>(cols[0].accessor);
    const [cnsutAppYear, setCnsutAppYear] = useState<string>('');

    const [rejectReason, setRejectReason] = useState('');
    const [rejectType, setRejectType] = useState(0); // 0: 반려, 1: 중단 , 2: 조회

    const [expertSearchType, setExpertSearchType] = useState<any>('');
    const [expertSearch, setExpertSearch] = useState('');
    const [recognizedExpertSearchType, setRecognizedExpertSearchType] = useState<any>('');
    const [recognizedExpertSearch, setRecognizedExpertSearch] = useState('');

    const fetchCnsutAppData = async (searchType = cnsutAppSearchType, keyword = cnsutAppSearch, year = cnsutAppYear) => {
        let reqDTO: GetCnsutAppRequestDTO = {
            compName: '',
            applicationTilte: '',
            adminName: '',
            cnsutDate: year,
        };

        if (keyword === null) {
            setCnsutAppSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postGetCnsutApp(reqDTO, page - 1, pageSize);
            setCnsutAppList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCnsutAppDataDetail = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postGetCnsutAppDetail(reqDTO);
            setCnsutAppDetail(response);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchAllMainCateData = async (codeId: number | null = null) => {
        let reqDTO: GetAllMainCateRequestDTO = {
            codeId: codeId,
        };

        try {
            const response = await postGetAllMainCate(reqDTO);
            setAllMainCate(response);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCnsutCompDetail = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postGetCnsutCompDetail(reqDTO);
            setCnsutCompDetail(response);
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

    const fetchAdminManagers = async () => {
        try {
            const response = await postGetAdminManagers();
            setAdminManagers(response);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCnsutMng = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postGetCnsutMng(reqDTO);
            if (response) {
                setCnsutMngRequest({
                    cate: response.cateId,
                    adminId: response.adminId,
                    adminNotes: response.adminNote,
                    cnsutId: response.cnsutId,
                    approvalDate: response.approvalDate,
                    adminName: response.adminName,
                });
                if (response.cnsutMngAttaFileList?.length > 0) {
                    setFile(response.cnsutMngAttaFileList[0].fileName);
                } else {
                    setFile(null);
                }
                setCnsutMngCreate(false);
            } else {
                handleInitCnsutMngRequest(cnsutId);
                setCnsutMngCreate(true);
            }
            console.log(cnsutMngCreate);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCnsutExpertsData = async () => {
        let reqDTO: GetCnsutExpertsRequestDTO = {
            cateList: [],
            expertName: expertSearch,
        };

        if (cnsutAppDetail && cnsutAppDetail.cnsutTechMainCateReqDTOList) {
            reqDTO.cateList = cnsutAppDetail.cnsutTechMainCateReqDTOList.map((item) => ({
                mainCateId: item.mainCateId,
                subCateId: null,
            }));
        }

        console.log(reqDTO);

        try {
            const response = await postGetCnsutExperts(reqDTO, pageExpertsList - 1, pageSizeExpertsList);
            setExpertsList(response.content);
            setTotalRecordsExpertsList(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchCnsutRecognizedExpertsData = async () => {
        let reqDTO: GetCnsutExpertsRequestDTO = {
            cateList: [],
            expertName: recognizedExpertSearch,
        };

        if (cnsutAppDetail && cnsutAppDetail.cnsutTechMainCateReqDTOList) {
            reqDTO.cateList = cnsutAppDetail.cnsutTechMainCateReqDTOList.map((item) => ({
                mainCateId: item.mainCateId,
                subCateId: null,
            }));
        }

        console.log(reqDTO);

        try {
            const response = await postGetRecognizedExperts(reqDTO, pageRecognizedExpertsList - 1, pageSizeRecognizedExpertsList);
            setRecognizedExpertsList(response.content);
            setTotalRecordsRecognizedExpertsList(response.totalElements);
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

    const createCnsutMng = async (file: File) => {
        let reqDTO: CreateCnsutMngRequestDTO = cnsutMngRequest;

        try {
            const response = await postCreateCnsutMng(file, reqDTO);
            setCnsutMngCreate(false);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const CreateSchedule = async () => {
        let reqDTO: CreateScheduleRequestDTO = cnsutScheduleRequest;

        try {
            const response = await postCreateSchedule(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateCnsutStatus = async (cnsutId: number, status: number, rejectReason: string | null) => {
        let reqDTO: UpdateCnsutStatusRequestDTO = {
            cnsutId: cnsutId,
            status: status,
            rejectReason: rejectReason,
        };

        try {
            const response = await postUpdateCnsutStatus(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const downloadCnsutUnitExcel = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postDownloadCnsutUnitExcel(reqDTO);
            // 수정필요. excel 다운로드 처리
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const downloadCnsutCompExcel = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postDownloadCnsutCompExcel(reqDTO);
            // 수정필요. excel 다운로드 처리
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const downloadFile = async (fileId: number, fileName: string) => {
        try {
            const response = await getDownloadCnsutExpertsRsltFile(fileId);
            const url = window.URL.createObjectURL(new Blob([response])); // Blob 객체로 변환
            const a = document.createElement('a'); // 링크 요소 생성
            a.href = url;
            a.download = fileName; // 파일 이름 설정
            document.body.appendChild(a);
            a.click(); // 클릭하여 다운로드 시작
            document.body.removeChild(a); // 링크 요소 제거
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleCnsutAppSearch = () => {
        setPage(1);
        setCnsutAppSearch(cnsutAppSearch);
        fetchCnsutAppData();
        setCheckedCnsutApps([]);
    };

    const handleClickAppDetail = (cnsutApp: CnsutApps) => {
        setSelectedCnsutApp(cnsutApp);
        fetchCnsutAppDataDetail(cnsutApp.cnsutId);
        fetchCnsutCompDetail(cnsutApp.cnsutId);
        fetchCnsutSchedules(cnsutApp.cnsutId);
        fetchCnsutMng(cnsutApp.cnsutId);
        handleInitCnsutScheduleRequest(cnsutApp.cnsutId);
        fetchAdminManagers();
        fetchAllMainCateData();
        setModal(true);
    };

    const handleCloseAppDetail = () => {
        setModal(false);
        setSelectedCnsutApp(null);
        setCnsutAppDetail(null);
        setCnsutSchedules([]);
        setCnsutSchedulesPage(1);
        setFile(null);
        handleInitCnsutMngRequest();
    };

    const handleInitCnsutMngRequest = (cnsutId: number = 0) => {
        setCnsutMngRequest({
            cate: 0,
            adminId: '',
            adminNotes: '',
            cnsutId: cnsutId,
            approvalDate: '',
        });
    };

    const handleInitCnsutScheduleRequest = (cnsutId: number = 0) => {
        setCnsutScheduleRequest({
            cnsutId: cnsutId,
            title: '',
            stdScheduleStart: '',
            startTime: '00:00',
            endTime: '00:00',
            launchFlag: 'N',
            place: '',
            expertId: '',
        });
    };

    const handleCreateCnsutMng = async () => {
        await createCnsutMng(file);
        handleInitCnsutMngRequest(selectedCnsutApp.cnsutId);
        setFile(null);
    };

    const handleUpdateCnsutStatus = (cnsutId: number, status: number, rejectReason: string | null) => {
        updateCnsutStatus(cnsutId, status, rejectReason);
        handleCloseAppDetail();
        setRejectReason('');
    };

    const handleClickAppReject = (cnsutApp: CnsutApps) => {
        setSelectedCnsutApp(cnsutApp);
        // 반려사유 api 추가? 있을 것 같음
        setModal4(true);
        console.log(cnsutApp);
    };

    const handleCloseAppReject = () => {
        setModal4(false);
        setSelectedCnsutApp(null);
        // 반려사유 api 추가? 있을 것 같음
    };

    const handleCreateSchedule = async () => {
        await CreateSchedule();
        console.log(cnsutScheduleRequest);
        fetchCnsutSchedules(selectedCnsutApp.cnsutId);
        setModal3(false);
        handleInitCnsutScheduleRequest(selectedCnsutApp.cnsutId);
        setSelectedExpert(null);
    };

    const handleCloseCreateSchedule = () => {
        setModal3(false);
        handleInitCnsutScheduleRequest(selectedCnsutApp.cnsutId);
        setSelectedExpert(null);
    };

    const handleFileChange = (e) => {
        const uploadedFile = e.target.files[0];
        if (uploadedFile) {
            setFile(uploadedFile);
        }
    };

    const handleRemoveFile = () => {
        setFile(null);
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleSearchExpertsList = () => {
        fetchCnsutExpertsData();
        fetchCnsutRecognizedExpertsData();
        setPageExpertsList(1);
        setPageRecognizedExpertsList(1);
        setModal5(true);
    };

    const handleSelectExpert = (expert: TotalExperts | RecognizedExperts) => {
        setSelectedExpert(expert);
        setCnsutScheduleRequest((prev) => ({
            ...prev,
            expertId: expert.expertId,
        }));
        setModal5(false);
        setExpertSearch('');
        setPageExpertsList(1);
        setPageRecognizedExpertsList(1);
        setExpertSearchType(null);
        setRecognizedExpertSearchType(null);
        setRecognizedExpertSearch('');
    };

    const handleSelectCancelExpert = () => {
        setSelectedExpert(null);
        setModal5(false);
        setExpertSearch('');
        setPageExpertsList(1);
        setPageRecognizedExpertsList(1);
        setExpertSearchType(null);
        setRecognizedExpertSearchType(null);
        setRecognizedExpertSearch('');
    };

    useEffect(() => {
        fetchCnsutAppData();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        if (selectedCnsutApp) {
            fetchCnsutSchedules(selectedCnsutApp.cnsutId);
        }
    }, [cnsutSchedulesPage]);

    useEffect(() => {
        setCnsutSchedulesPage(1);
    }, [cnsutSchedulesPageSize]);

    useEffect(() => {
        if (!regionStatistics) {
            fetchRegionStatistics();
        }
    }, []);

    return (
        <>
            <div className="panel mt-6">
                <>
                    {/* <div className="lg:min-w-[17rem]">
                        <table className="table-auto border-collapse border border-gray-400 bg-white">
                            <div className="flex items-center justify-end py-2 text-base font-semibold">해당연도 자문 통계</div>

                            <tbody>
                                <tr>
                                    <td className="border border-gray-400 px-4">총계</td>
                                    <td className="border border-gray-400 px-4">00</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4">집중자문</td>
                                    <td className="border border-gray-400 px-4">00</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4">표준특허자문</td>
                                    <td className="border border-gray-400 px-4">00</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4">단기자문</td>
                                    <td className="border border-gray-400 px-4">00</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4">기타</td>
                                    <td className="border border-gray-400 px-4">00</td>
                                </tr>
                            </tbody>
                        </table>
                    </div> */}
                    <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                        <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                            <select
                                className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                value={cnsutAppYear}
                                onChange={(e) => {
                                    const selectedValue = e.target.value;
                                    setCnsutAppYear(selectedValue === '전체년도' ? '' : selectedValue);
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
                                value={cnsutAppSearchType}
                                onChange={(e) => setCnsutAppSearchType(e.target.value)}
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
                                        value={cnsutAppSearch}
                                        onChange={(e) => setCnsutAppSearch(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                handleCnsutAppSearch();
                                            }
                                        }}
                                    />

                                    <button
                                        type="button"
                                        className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                        onClick={() => {
                                            handleCnsutAppSearch();
                                        }}
                                    >
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-4 flex items-center justify-end">
                        <button type="button" className="btn btn-primary text-nowrap  text-white">
                            다운로드
                        </button>
                    </div>
                    <div className="datatables">
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            records={cnsutAppList}
                            noRecordsText="등록된 데이터가 없습니다."
                            columns={[
                                {
                                    accessor: 'rowNum',
                                    title: '번호',
                                    sortable: false,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'compName',
                                    title: '기업명',
                                    sortable: false,
                                    textAlign: 'center',
                                    render: (row) => (
                                        <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleClickAppDetail(row)}>
                                            {row.compName as ReactNode}
                                        </div>
                                    ),
                                },
                                {
                                    accessor: 'applicationTitle',
                                    title: <div style={{ textAlign: 'center' }}>신청주제</div>,
                                    sortable: false,
                                    textAlign: 'left',
                                },
                                {
                                    accessor: 'createdDate',
                                    title: '신청일',
                                    sortable: false,
                                    textAlign: 'center',
                                    render: (row) => <div className="text-center">{new Date(row.createdDate).toISOString().split('T')[0]}</div>,
                                },
                                {
                                    accessor: 'startDate',
                                    title: '자문일',
                                    sortable: false,
                                    textAlign: 'center',
                                    render: (row) => <div className="text-center">{new Date(row.startDate).toISOString().split('T')[0]}</div>,
                                },
                                {
                                    accessor: 'statusNm',
                                    title: '신청상태',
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
                                    accessor: 'scheduleCnt',
                                    title: '자문횟수',
                                    sortable: false,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'cateNm',
                                    title: '구분',
                                    sortable: false,
                                    textAlign: 'center',
                                    render: (row) => <div className="text-center">{row.cnsutCateResDTOList.length > 0 ? row.cnsutCateResDTOList.map((cate) => cate.cateNm).join(', ') : ''}</div>,
                                },
                                {
                                    accessor: 'etc',
                                    title: '비고',
                                    sortable: false,
                                    textAlign: 'center',
                                    render: (row) => (
                                        <div
                                            className={row.status === 390 ? 'cursor-pointer text-blue-600 hover:text-blue-800' : ''}
                                            onClick={() => {
                                                handleClickAppReject(row);
                                            }}
                                        >
                                            {row.status === 390 ? ('비고' as ReactNode) : ''}
                                        </div>
                                    ),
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
                                                checked={checkedCnsutApps.includes(row.cnsutId)}
                                                onChange={() => {
                                                    if (checkedCnsutApps.includes(row.cnsutId)) {
                                                        setCheckedCnsutApps(checkedCnsutApps.filter((cnsutId) => cnsutId !== row.cnsutId));
                                                    } else {
                                                        setCheckedCnsutApps([...checkedCnsutApps, row.cnsutId]);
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
                                        <td className="border px-4 py-2">{regionStatistics?.gyeongbuk}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.gyeongnam}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.jeonbuk}</td>
                                        <td className="border px-4 py-2">{regionStatistics?.jeonnam}</td>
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
                                        onClick={() => setModal(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <TabGroup className="panel">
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
                                                                    <div className="flex w-28 items-center whitespace-nowrap border-r bg-gray-100 p-2">신청내용</div>
                                                                    <div>
                                                                        <div className="grid grid-cols-5 divide-x">
                                                                            <div className="bg-gray-100 p-2">문서번호</div>
                                                                            <div className="col-span-4 p-2">{cnsutAppDetail?.cnsutDocumentNumber}</div>
                                                                        </div>

                                                                        <div className="grid grid-cols-5 divide-x">
                                                                            <div className="bg-gray-100 p-2">신청목적</div>
                                                                            <div className="col-span-4 p-2">{cnsutAppDetail?.applicationTitle}</div>
                                                                        </div>

                                                                        <div className="grid grid-cols-5 divide-x">
                                                                            <div className="bg-gray-100 p-2">자문내용구분</div>
                                                                            <div className="col-span-4 p-2">
                                                                                <div className="flex flex-wrap gap-4">
                                                                                    {[
                                                                                        {
                                                                                            label: '자문내용구분',
                                                                                            options: ['표준적용', '표준개발', '동향파악'],
                                                                                            codes: [347, 348, 349],
                                                                                            name: 'cnsutCate',
                                                                                            value: cnsutAppDetail?.cnsutCateReqDTOList || [],
                                                                                        },
                                                                                    ].map((item, idx) => (
                                                                                        <div className="flex flex-col md:flex-row md:items-center" key={`cnsutCate-${idx}`}>
                                                                                            <div className="flex flex-wrap gap-4">
                                                                                                {item.options.map((option, index) => {
                                                                                                    return (
                                                                                                        <label key={index} className="flex min-w-[100px] items-center gap-2">
                                                                                                            <input
                                                                                                                type="checkbox"
                                                                                                                name={item.name}
                                                                                                                className="form-checkbox cursor-default"
                                                                                                                checked={item.value.some((v) => v.cate === item.codes[index])}
                                                                                                            />
                                                                                                            <span className="ml-2">{option}</span>
                                                                                                        </label>
                                                                                                    );
                                                                                                })}
                                                                                            </div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>

                                                                        <div className="grid grid-cols-5 divide-x">
                                                                            <div className="bg-gray-100 p-2 ">기술구분</div>
                                                                            <div className="col-span-4 p-2">
                                                                                <div className="flex flex-wrap gap-4">
                                                                                    {[
                                                                                        {
                                                                                            label: '기술구분',
                                                                                            options: allMainCate?.map((item) => item.mainCateNm) || [],
                                                                                            codes: allMainCate?.map((item) => item.mainCateCd) || [],
                                                                                            name: 'mainCate',
                                                                                            value: cnsutAppDetail?.cnsutTechMainCateReqDTOList || [],
                                                                                        },
                                                                                    ].map((item, idx) => (
                                                                                        <div className="flex flex-col md:flex-row md:items-center" key={`mainCate-${idx}`}>
                                                                                            <div className="flex flex-wrap gap-4">
                                                                                                {item.options.map((option, index) => {
                                                                                                    return (
                                                                                                        <label key={index} className="flex min-w-[100px] items-center gap-2">
                                                                                                            <input
                                                                                                                type="checkbox"
                                                                                                                name={item.name}
                                                                                                                className="form-checkbox cursor-default"
                                                                                                                checked={item.value.some((v) => v.mainCateNm === item.options[index])}
                                                                                                            />
                                                                                                            <span className="ml-2">{option}</span>
                                                                                                        </label>
                                                                                                    );
                                                                                                })}
                                                                                            </div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                            <div className="bg-gray-100 p-2 ">세부기술구분</div>
                                                                            <div className="col-span-4 p-2">
                                                                                <div className="flex flex-wrap gap-4">
                                                                                    {[
                                                                                        {
                                                                                            label: '세부기술구분',
                                                                                            options: allMainCate?.map((item) => item.mainCateNm) || [],
                                                                                            codes: allMainCate?.map((item) => item.mainCateCd) || [],
                                                                                            name: 'mainCate',
                                                                                            value: cnsutAppDetail?.cnsutTechMainCateReqDTOList.flatMap((item) => item.cnsutTechSubCateReqDTOS) || [],
                                                                                        },
                                                                                    ].map((item, idx) => (
                                                                                        <div className="flex flex-col md:flex-row md:items-center" key={`mainCate-${idx}`}>
                                                                                            <div className="flex flex-wrap gap-4">
                                                                                                {item.value
                                                                                                    .filter((v) => v.subCateNm !== '기타')
                                                                                                    .map((subCate, index) => {
                                                                                                        return (
                                                                                                            <label key={index} className="flex min-w-[100px] items-center gap-2">
                                                                                                                <input
                                                                                                                    type="checkbox"
                                                                                                                    name={item.name}
                                                                                                                    className="form-checkbox cursor-default"
                                                                                                                    checked={true}
                                                                                                                />
                                                                                                                <span className="ml-2">{subCate.subCateNm}</span>
                                                                                                            </label>
                                                                                                        );
                                                                                                    })}
                                                                                                {item.value
                                                                                                    .filter((v) => v.subCateNm === '기타')
                                                                                                    .map((subCate, index) => {
                                                                                                        return (
                                                                                                            <label key={index} className="flex min-w-[100px] items-center gap-2">
                                                                                                                <input
                                                                                                                    type="checkbox"
                                                                                                                    name={item.name}
                                                                                                                    className="form-checkbox cursor-default"
                                                                                                                    checked={true}
                                                                                                                />
                                                                                                                <span className="ml-2">{`${subCate.subCateNm}: ${subCate.etcName}`}</span>
                                                                                                            </label>
                                                                                                        );
                                                                                                    })}
                                                                                            </div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>

                                                                        <div className="grid grid-cols-5 divide-x border-t">
                                                                            <div className="row-span-2 bg-gray-100 p-2">신청사항</div>
                                                                            <div className="col-span-4 divide-y">
                                                                                <div className="grid grid-cols-2 divide-x">
                                                                                    <div className="p-2">
                                                                                        <div className="mb-2 font-semibold">자문희망일</div>
                                                                                        <input
                                                                                            type="text"
                                                                                            className="form-input w-full"
                                                                                            value={
                                                                                                cnsutAppDetail?.desiredDateFirst && cnsutAppDetail?.desiredDateSecond
                                                                                                    ? `${new Date(cnsutAppDetail.desiredDateFirst).toISOString().split('T')[0]} ~ ${
                                                                                                          new Date(cnsutAppDetail.desiredDateSecond).toISOString().split('T')[0]
                                                                                                      }`
                                                                                                    : ''
                                                                                            }
                                                                                            disabled={true}
                                                                                        />
                                                                                    </div>
                                                                                </div>
                                                                                <div className="p-2">
                                                                                    <div className="mb-2 font-semibold">참석 예정인원</div>
                                                                                    <input
                                                                                        type="text"
                                                                                        className="form-input w-full"
                                                                                        placeholder=""
                                                                                        value={cnsutAppDetail?.expectedParticipantsCnt}
                                                                                        disabled={true}
                                                                                    />
                                                                                </div>
                                                                                <div className="p-2">
                                                                                    <div className="mb-2 font-semibold">자문 신청 배경 및 목적</div>
                                                                                    <input
                                                                                        type="text"
                                                                                        className="form-input w-full"
                                                                                        placeholder=""
                                                                                        value={cnsutAppDetail?.applicationBackground}
                                                                                        disabled={true}
                                                                                    />
                                                                                </div>
                                                                                <div className="grid grid-cols-1">
                                                                                    <div className="p-2">
                                                                                        <div className="mb-2 font-semibold">자문요청사항</div>
                                                                                        <textarea
                                                                                            className="form-textarea w-full"
                                                                                            rows={4}
                                                                                            placeholder=""
                                                                                            value={cnsutAppDetail?.requestDetails}
                                                                                            disabled={true}
                                                                                        ></textarea>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="grid grid-cols-1">
                                                                                    <div className="p-2">
                                                                                        <div className="mb-2 font-semibold">자문으로 기획 도는 구현하고자 하는 기술/제품/서비스 및 관련 표준</div>
                                                                                        <textarea
                                                                                            className="form-textarea w-full"
                                                                                            rows={4}
                                                                                            placeholder=""
                                                                                            value={cnsutAppDetail?.targetTechStd}
                                                                                            disabled={true}
                                                                                        ></textarea>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="grid grid-cols-1">
                                                                                    <div className="p-2">
                                                                                        <div className="mb-2 font-semibold">관련하여 추진중인 정부사업</div>
                                                                                        <input
                                                                                            type="text"
                                                                                            className="form-input w-full"
                                                                                            placeholder=""
                                                                                            value={cnsutAppDetail?.ongoingGovProjects}
                                                                                            disabled={true}
                                                                                        />{' '}
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="grid grid-cols-5 divide-x border-t">
                                                                            <div className=" flex items-center bg-gray-100 p-2">자문 전문가</div>
                                                                            <input type="text" className="form-input w-full" placeholder="" value={cnsutAppDetail?.expertNm} disabled={true} />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="mb-4 mt-4 flex items-center justify-end gap-1">
                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => downloadCnsutUnitExcel(cnsutAppDetail?.cnsutId)}>
                                                                다운로드
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => reactToPrintFn()}>
                                                                인쇄
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-dark text-nowrap"
                                                                onClick={() => handleUpdateCnsutStatus(cnsutAppDetail?.cnsutId, 387, null)}
                                                            >
                                                                자문승인
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-dark text-nowrap"
                                                                onClick={() => {
                                                                    setRejectType(0);
                                                                    setModal2(true);
                                                                }}
                                                            >
                                                                자문반려
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-dark text-nowrap"
                                                                onClick={() => {
                                                                    setRejectType(1);
                                                                    setModal2(true);
                                                                }}
                                                                disabled={selectedCnsutApp?.progressStatus !== 822}
                                                            >
                                                                자문중단
                                                            </button>
                                                            {/* <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                수정저장
                                                            </button> */}
                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => handleCloseAppDetail()}>
                                                                목록
                                                            </button>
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
                                                                        <Dialog.Panel
                                                                            as="div"
                                                                            className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-4 text-black dark:text-white-dark md:px-10 lg:px-36"
                                                                        >
                                                                            <div className="p-4 sm:p-6">
                                                                                {rejectType === 0 ? (
                                                                                    <>
                                                                                        <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">반려사유 입력</h1>

                                                                                        <textarea
                                                                                            className="form-input flex flex-col gap-3 rounded border px-3 py-6 text-sm sm:gap-4 sm:px-4 sm:py-12 sm:text-base md:py-32"
                                                                                            placeholder="반려사유를 입력하세요."
                                                                                            value={rejectReason}
                                                                                            onChange={(e) => setRejectReason(e.target.value)}
                                                                                        />

                                                                                        <div className="mt-4 flex justify-center sm:mt-6">
                                                                                            <button
                                                                                                type="button"
                                                                                                className="btn btn-success px-6 py-2 text-white"
                                                                                                onClick={() => {
                                                                                                    handleUpdateCnsutStatus(cnsutAppDetail?.cnsutId, 389, rejectReason);
                                                                                                    setModal2(false);
                                                                                                }}
                                                                                            >
                                                                                                저장
                                                                                            </button>
                                                                                        </div>
                                                                                    </>
                                                                                ) : rejectType === 1 ? (
                                                                                    <>
                                                                                        <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">중단사유 입력</h1>

                                                                                        <textarea
                                                                                            className="form-input flex flex-col gap-3 rounded border px-3 py-6 text-sm sm:gap-4 sm:px-4 sm:py-12 sm:text-base md:py-32"
                                                                                            placeholder="중단사유를 입력하세요."
                                                                                            value={rejectReason}
                                                                                            onChange={(e) => setRejectReason(e.target.value)}
                                                                                        />

                                                                                        <div className="mt-4 flex justify-center sm:mt-6">
                                                                                            <button
                                                                                                type="button"
                                                                                                className="btn btn-success px-6 py-2 text-white"
                                                                                                onClick={() => {
                                                                                                    handleUpdateCnsutStatus(cnsutAppDetail?.cnsutId, 390, rejectReason);
                                                                                                    setModal2(false);
                                                                                                }}
                                                                                            >
                                                                                                저장
                                                                                            </button>
                                                                                        </div>
                                                                                    </>
                                                                                ) : (
                                                                                    <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">유효하지 않은 선택입니다.</h1>
                                                                                )}
                                                                            </div>
                                                                        </Dialog.Panel>
                                                                    </Transition.Child>
                                                                </div>
                                                            </div>
                                                        </Dialog>
                                                    </Transition>
                                                </>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="p-6">
                                                    <div className="rounded border" ref={contentRef}>
                                                        <div className="grid grid-cols-1 divide-y">
                                                            <div className="flex">
                                                                <div className="flex w-28 items-center border-r bg-gray-100 p-2">기업정보</div>
                                                                <div className="flex-1">
                                                                    <div className="grid grid-cols-5 divide-x border-t">
                                                                        <div className="row-span-2 bg-gray-100 p-2">기업현황</div>
                                                                        <div className="col-span-4 divide-y">
                                                                            {[
                                                                                { label: '기업명', value: cnsutCompDetail?.compName || '' },
                                                                                { label: '설립년도', value: `${cnsutCompDetail?.estbYear}년` || ' 년' },
                                                                                { label: '전년도매출액', value: cnsutCompDetail?.salesAmountNm || '' },
                                                                                { label: '상시종업원수', value: cnsutCompDetail?.employeeStatusNm || '' },
                                                                                { label: '홈페이지', value: cnsutCompDetail?.url || '' },
                                                                                { label: '주요제품/서비스', value: cnsutCompDetail?.service || '' },
                                                                                { label: '주소', value: cnsutCompDetail?.addr || '' },
                                                                            ].map(({ label, value }, index) => (
                                                                                <div key={index} className="flex items-center">
                                                                                    <div className="w-48 flex-shrink-0 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                    <div className="col-span-4 p-2">{value}</div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>

                                                                    <div className="grid grid-cols-5 divide-x border-t">
                                                                        <div className="row-span-2 bg-gray-100 p-2">대표담당자</div>
                                                                        <div className="col-span-4 divide-y">
                                                                            <div className="flex divide-x border-t">
                                                                                <div className="w-24 flex-shrink-0 bg-gray-100 p-2 text-center font-medium">인적사항</div>
                                                                                <div className="col-span-4 w-full flex-grow divide-y">
                                                                                    {[
                                                                                        { label: '성명', value: cnsutCompDetail?.name || '' },
                                                                                        { label: '부서', value: cnsutCompDetail?.department || '' },
                                                                                        { label: '직위', value: cnsutCompDetail?.position || '' },
                                                                                        {
                                                                                            label: '휴대폰',
                                                                                            value: `${cnsutCompDetail?.mobileHead}-${cnsutCompDetail?.mobileMid}-${cnsutCompDetail?.mobileTail}` || '',
                                                                                        },
                                                                                        {
                                                                                            label: '유선전화',
                                                                                            value: `${cnsutCompDetail?.phoneHead}-${cnsutCompDetail?.phoneMid}-${cnsutCompDetail?.phoneTail}` || '',
                                                                                        },
                                                                                        { label: 'E-mail', value: `${cnsutCompDetail?.emailHead}@${cnsutCompDetail?.emailTail}` || '' },
                                                                                    ].map(({ label, value }, index) => (
                                                                                        <div key={index} className="flex items-center">
                                                                                            <div className="w-24 flex-shrink-0 bg-gray-100 p-2 font-medium">{label}</div>
                                                                                            <div className="col-span-5 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                            <div className="flex items-center">
                                                                                <div className="w-48 flex-shrink-0 bg-gray-100 p-2 font-medium">제품/서비스 설명자료</div>
                                                                                <div>
                                                                                    {cnsutCompDetail?.productServiceList.length > 0 &&
                                                                                        cnsutCompDetail?.productServiceList.map((item, index) => (
                                                                                            <div
                                                                                                className="cursor-pointer p-2 text-blue-600 hover:text-blue-800"
                                                                                                onClick={() => downloadFile(item.fileId, item.fileName)}
                                                                                            >
                                                                                                {item.fileName as ReactNode}
                                                                                            </div>
                                                                                        ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 mt-4 flex items-center justify-end gap-1">
                                                        <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => downloadCnsutCompExcel(cnsutAppDetail?.cnsutId)}>
                                                            다운로드
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => reactToPrintFn()}>
                                                            인쇄
                                                        </button>
                                                        {/* <button type="button" className="btn btn-outline-dark text-nowrap">
                                                            자문승인
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal2(true)}>
                                                            자문반려
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark text-nowrap">
                                                            자문중단
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark text-nowrap">
                                                            수정저장
                                                        </button> */}
                                                        <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => handleCloseAppDetail()}>
                                                            목록
                                                        </button>
                                                    </div>
                                                </div>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="p-5 sm:p-8">
                                                    <form>
                                                        {cnsutMngCreate ? (
                                                            <>
                                                                <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                                    <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                                        자문구분
                                                                    </label>
                                                                    {[
                                                                        {
                                                                            label: '자문구분',
                                                                            options: ['집중자문', '표준특허자문', '단기자문', '기타'],
                                                                            codes: [788, 789, 790, 791],
                                                                            name: 'cate',
                                                                            value: cnsutMngRequest,
                                                                        },
                                                                    ].map((item, idx) => (
                                                                        <div className="flex flex-col md:flex-row md:items-center" key={`cate-${idx}`}>
                                                                            <div className="flex flex-wrap gap-4">
                                                                                {item.options.map((option, index) => {
                                                                                    return (
                                                                                        <label key={index} className="flex min-w-[100px] items-center gap-2">
                                                                                            <input
                                                                                                type="radio"
                                                                                                name={item.name}
                                                                                                className="form-radio"
                                                                                                checked={item.value?.cate === item.codes[index]}
                                                                                                onChange={() => setCnsutMngRequest({ ...cnsutMngRequest, cate: item.codes[index] })}
                                                                                            />
                                                                                            <span className="ml-2">{option}</span>
                                                                                        </label>
                                                                                    );
                                                                                })}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                                        관리자 기술사항
                                                                    </label>
                                                                    <input
                                                                        id="policyName"
                                                                        type="text"
                                                                        className="form-input"
                                                                        placeholder="관리자 기술사항 입력"
                                                                        value={cnsutMngRequest.adminNotes}
                                                                        onChange={(e) => setCnsutMngRequest({ ...cnsutMngRequest, adminNotes: e.target.value })}
                                                                    />
                                                                </div>
                                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                                    <label htmlFor="version" className="w-24 shrink-0 sm:w-32">
                                                                        담당관리자
                                                                    </label>
                                                                    <select
                                                                        id="version"
                                                                        className="form-select"
                                                                        value={cnsutMngRequest.adminId}
                                                                        onChange={(e) => setCnsutMngRequest({ ...cnsutMngRequest, adminId: e.target.value })}
                                                                    >
                                                                        {adminManagers.map((col, i) => (
                                                                            <option key={i} value={col.memberId}>
                                                                                {col.name}
                                                                            </option>
                                                                        ))}
                                                                    </select>
                                                                </div>
                                                                <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                                        신청접수 승인일
                                                                    </label>
                                                                    <Flatpickr
                                                                        value={selectedDate}
                                                                        options={{
                                                                            dateFormat: 'Y-m-d',
                                                                            position: 'auto left',
                                                                            defaultDate: new Date(),
                                                                            locale: Korean,
                                                                            disableMobile: true,
                                                                            onReady: function (selectedDates, dateStr, instance) {
                                                                                instance.monthElements.forEach((month) => {
                                                                                    month.style.order = '2';
                                                                                });
                                                                                instance.yearElements.forEach((year) => {
                                                                                    year.style.order = '1';
                                                                                });
                                                                            },
                                                                        }}
                                                                        className="form-input w-40"
                                                                        onChange={(date) => {
                                                                            setCnsutMngRequest((prev) => ({
                                                                                ...prev,
                                                                                approvalDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                                                            }));
                                                                        }}
                                                                        placeholder="자문일정 선택"
                                                                    />
                                                                </div>
                                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                                        파일첨부
                                                                    </label>
                                                                    <div className="flex grow">
                                                                        <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                                                                            파일선택
                                                                        </button>
                                                                        <input ref={fileInputRef} id="fileInput" type="file" accept=".pdf, .docx" onChange={handleFileChange} className="hidden" />
                                                                        <input
                                                                            type="text"
                                                                            id="attachment"
                                                                            placeholder="No file selected"
                                                                            value={file ? file.name : ''}
                                                                            readOnly
                                                                            className={`form-input rounded-l-none ${file && 'rounded-none'}`}
                                                                        />
                                                                        {file && (
                                                                            <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                                                파일삭제
                                                                            </button>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                                <div className="mb-4 mt-4 flex items-center justify-end gap-1">
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-outline-dark text-nowrap"
                                                                        onClick={() => {
                                                                            handleCreateCnsutMng();
                                                                        }}
                                                                    >
                                                                        저장
                                                                    </button>
                                                                </div>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                                    <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                                        자문구분
                                                                    </label>
                                                                    {[
                                                                        {
                                                                            label: '자문구분',
                                                                            options: ['집중자문', '표준특허자문', '단기자문', '기타'],
                                                                            codes: [788, 789, 790, 791],
                                                                            name: 'cate',
                                                                            value: cnsutMngRequest,
                                                                        },
                                                                    ].map((item, idx) => (
                                                                        <div className="flex flex-col md:flex-row md:items-center" key={`cate-${idx}`}>
                                                                            <div className="flex flex-wrap gap-4">
                                                                                {item.options.map((option, index) => {
                                                                                    return (
                                                                                        <label key={index} className="flex min-w-[100px] items-center gap-2">
                                                                                            <input
                                                                                                type="radio"
                                                                                                name={item.name}
                                                                                                className="form-radio cursor-default"
                                                                                                checked={item.value?.cate === item.codes[index]}
                                                                                            />
                                                                                            <span className="ml-2">{option}</span>
                                                                                        </label>
                                                                                    );
                                                                                })}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                                        관리자 기술사항
                                                                    </label>
                                                                    <input
                                                                        id="policyName"
                                                                        type="text"
                                                                        className="form-input"
                                                                        placeholder="관리자 기술사항 입력"
                                                                        value={cnsutMngRequest.adminNotes}
                                                                        disabled={true}
                                                                    />
                                                                </div>
                                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                                    <label htmlFor="version" className="w-24 shrink-0 sm:w-32">
                                                                        담당관리자
                                                                    </label>
                                                                    <input id="adminName" type="text" className="form-input" placeholder="" value={cnsutMngRequest.adminName} disabled={true} />
                                                                </div>
                                                                <div className="mb-4 items-center justify-start gap-5 sm:flex md:gap-10">
                                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                                        신청접수 승인일
                                                                    </label>
                                                                    <input id="approvalDate" type="text" className="form-input" placeholder="" value={cnsutMngRequest.approvalDate} disabled={true} />
                                                                </div>
                                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                                        파일첨부
                                                                    </label>
                                                                    <input id="approvalDate" type="text" className="form-input" placeholder="" value={file ? file : ''} disabled={true} />
                                                                </div>
                                                                <div className="mb-4 mt-4 flex items-center justify-end gap-1">
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-outline-dark text-nowrap"
                                                                        onClick={() => {
                                                                            handleCreateCnsutMng();
                                                                        }}
                                                                        disabled={true}
                                                                    >
                                                                        저장
                                                                    </button>
                                                                </div>
                                                            </>
                                                        )}
                                                        <div className="mb-2 rounded border bg-black p-2 text-white">자문일정</div>
                                                        <div className="mb-4 flex items-center justify-end gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => setModal3(true)}>
                                                                자문일정추가
                                                            </button>
                                                        </div>
                                                        <div className="datatables">
                                                            <DataTable
                                                                className="table-hover whitespace-nowrap"
                                                                records={cnsutSchedules}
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
                                                                        accessor: 'startDate',
                                                                        title: '자문일정',
                                                                        sortable: false,
                                                                        textAlign: 'center',
                                                                    },
                                                                    {
                                                                        accessor: 'cnsutTime',
                                                                        title: '자문시간',
                                                                        sortable: false,
                                                                        textAlign: 'center',
                                                                    },
                                                                    {
                                                                        accessor: 'place',
                                                                        title: '자문장소',
                                                                        sortable: false,
                                                                        textAlign: 'center',
                                                                    },
                                                                    {
                                                                        accessor: 'expertName',
                                                                        title: '전문가',
                                                                        sortable: false,
                                                                        textAlign: 'center',
                                                                    },
                                                                    {
                                                                        accessor: 'progressStatusName',
                                                                        title: '진행상황',
                                                                        sortable: false,
                                                                        textAlign: 'center',
                                                                    },
                                                                    // {
                                                                    //     accessor: 'select',
                                                                    //     title: '선택',
                                                                    //     sortable: false,
                                                                    //     render: () => (
                                                                    //         <div className="flex justify-center">
                                                                    //             <input type="checkbox" />
                                                                    //         </div>
                                                                    //     ),
                                                                    // },
                                                                ]}
                                                                highlightOnHover
                                                                totalRecords={cnsutSchedulesTotalRecords}
                                                                recordsPerPage={cnsutSchedulesPageSize}
                                                                page={cnsutSchedulesPage}
                                                                onPageChange={(p) => setCnsutSchedulesPage(p)}
                                                                onRecordsPerPageChange={setCnsutSchedulesPageSize}
                                                                recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                                sortStatus={sortStatus}
                                                                onSortStatusChange={setSortStatus}
                                                                minHeight={200}
                                                                withTableBorder={true}
                                                            />
                                                        </div>
                                                        <div className="mb-4 mt-4 flex items-center justify-end gap-1">
                                                            {/* <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => downloadCnsutCompExcel(cnsutAppDetail?.cnsutId)}>
                                                                다운로드
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                인쇄
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                메일발송
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                자문승인
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal2(true)}>
                                                                자문반려
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                자문중단
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                수정저장
                                                            </button> */}
                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => handleCloseAppDetail()}>
                                                                목록
                                                            </button>
                                                        </div>
                                                        <Transition appear show={modal3} as={Fragment}>
                                                            <Dialog as="div" open={modal3} onClose={() => handleCloseCreateSchedule()}>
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
                                                                                className="panel my-8 w-full max-w-xl overflow-hidden rounded-lg border-0 p-0 px-4 text-black dark:text-white-dark"
                                                                            >
                                                                                <button
                                                                                    type="button"
                                                                                    onClick={() => handleCloseCreateSchedule()}
                                                                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                                                >
                                                                                    <IconX />
                                                                                </button>
                                                                                <form className="py-10">
                                                                                    <>
                                                                                        <div className="space-y-4 p-4">
                                                                                            <div className="flex items-center">
                                                                                                <label className="w-24 shrink-0 font-medium sm:w-32">자문주제</label>
                                                                                                <input
                                                                                                    id="title"
                                                                                                    type="text"
                                                                                                    className="form-input"
                                                                                                    placeholder="주제를 입력하세요"
                                                                                                    value={cnsutScheduleRequest.title}
                                                                                                    onChange={(e) => setCnsutScheduleRequest({ ...cnsutScheduleRequest, title: e.target.value })}
                                                                                                />
                                                                                            </div>
                                                                                            <div className="flex items-center">
                                                                                                <label htmlFor="date" className="w-24 shrink-0 font-medium sm:w-32">
                                                                                                    생성일
                                                                                                </label>
                                                                                                <div className="flex gap-2">
                                                                                                    <Flatpickr
                                                                                                        value={selectedDate}
                                                                                                        options={{
                                                                                                            dateFormat: 'Y-m-d',
                                                                                                            position: 'auto left',
                                                                                                            defaultDate: new Date(),
                                                                                                            locale: Korean,
                                                                                                            disableMobile: true,
                                                                                                            onReady: function (selectedDates, dateStr, instance) {
                                                                                                                instance.monthElements.forEach((month) => {
                                                                                                                    month.style.order = '2';
                                                                                                                });
                                                                                                                instance.yearElements.forEach((year) => {
                                                                                                                    year.style.order = '1';
                                                                                                                });
                                                                                                            },
                                                                                                        }}
                                                                                                        className="form-input w-40"
                                                                                                        onChange={(date) => {
                                                                                                            setCnsutScheduleRequest((prev) => ({
                                                                                                                ...prev,
                                                                                                                stdScheduleStart: new Date(date[0].getTime() + 24 * 60 * 60 * 1000)
                                                                                                                    .toISOString()
                                                                                                                    .split('T')[0],
                                                                                                            }));
                                                                                                        }}
                                                                                                        placeholder="자문일정 선택"
                                                                                                    />
                                                                                                </div>
                                                                                            </div>

                                                                                            <div className="mb-4 items-center justify-start sm:flex">
                                                                                                <label className="w-24 shrink-0 font-medium sm:w-32">자문시간</label>
                                                                                                <div className="flex flex-col">
                                                                                                    <div className="flex items-center space-x-2">
                                                                                                        {/* Start Time */}
                                                                                                        <div className="flex items-center space-x-1">
                                                                                                            <select
                                                                                                                className="rounded border p-2"
                                                                                                                onChange={(e) => {
                                                                                                                    const selectedHour = e.target.value;
                                                                                                                    setCnsutScheduleRequest((prev) => ({
                                                                                                                        ...prev,
                                                                                                                        startTime: `${selectedHour}:${prev.startTime.split(':')[1]}`, // 시간 설정
                                                                                                                    }));
                                                                                                                }}
                                                                                                            >
                                                                                                                {[...Array(24)].map((_, i) => (
                                                                                                                    <option key={i} value={i.toString().padStart(2, '0')}>
                                                                                                                        {i.toString().padStart(2, '0')}
                                                                                                                    </option>
                                                                                                                ))}
                                                                                                            </select>
                                                                                                            <span>시</span>
                                                                                                            <select
                                                                                                                className="rounded border p-2"
                                                                                                                onChange={(e) => {
                                                                                                                    const selectedMinute = e.target.value;
                                                                                                                    setCnsutScheduleRequest((prev) => ({
                                                                                                                        ...prev,
                                                                                                                        startTime: `${prev.startTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`, // 분도 두 자리로 포맷팅
                                                                                                                    }));
                                                                                                                }}
                                                                                                            >
                                                                                                                {[0, 10, 20, 30, 40, 50].map((v) => (
                                                                                                                    <option key={v}>{v.toString().padStart(2, '0')}</option> // 두 자리로 포맷팅
                                                                                                                ))}
                                                                                                            </select>
                                                                                                            <span>분</span>
                                                                                                        </div>
                                                                                                        <span>~</span>
                                                                                                        {/* End Time */}
                                                                                                        <div className="flex items-center space-x-1">
                                                                                                            <select
                                                                                                                className="rounded border p-2"
                                                                                                                onChange={(e) => {
                                                                                                                    const selectedHour = e.target.value;
                                                                                                                    setCnsutScheduleRequest((prev) => ({
                                                                                                                        ...prev,
                                                                                                                        endTime: `${selectedHour}:${prev.endTime.split(':')[1]}`, // 시간 설정
                                                                                                                    }));
                                                                                                                }}
                                                                                                            >
                                                                                                                {[...Array(24)].map((_, i) => (
                                                                                                                    <option key={i} value={i.toString().padStart(2, '0')}>
                                                                                                                        {i.toString().padStart(2, '0')}
                                                                                                                    </option>
                                                                                                                ))}
                                                                                                            </select>
                                                                                                            <span>시</span>
                                                                                                            <select
                                                                                                                className="rounded border p-2"
                                                                                                                onChange={(e) => {
                                                                                                                    const selectedMinute = e.target.value;
                                                                                                                    setCnsutScheduleRequest((prev) => ({
                                                                                                                        ...prev,
                                                                                                                        endTime: `${prev.endTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`, // 분도 두 자리로 포맷팅
                                                                                                                    }));
                                                                                                                }}
                                                                                                            >
                                                                                                                {[0, 10, 20, 30, 40, 50].map((v) => (
                                                                                                                    <option key={v}>{v.toString().padStart(2, '0')}</option> // 두 자리로 포맷팅
                                                                                                                ))}
                                                                                                            </select>
                                                                                                            <span>분</span>
                                                                                                        </div>
                                                                                                    </div>
                                                                                                    <div className="mt-2 flex cursor-pointer items-center space-x-2">
                                                                                                        <input
                                                                                                            type="checkbox"
                                                                                                            id="include-lunch"
                                                                                                            className="cursor-pointer"
                                                                                                            checked={cnsutScheduleRequest.launchFlag === 'Y'} // 체크박스 상태 설정
                                                                                                            onChange={(e) =>
                                                                                                                setCnsutScheduleRequest({
                                                                                                                    ...cnsutScheduleRequest,
                                                                                                                    launchFlag: e.target.checked ? 'Y' : 'N',
                                                                                                                })
                                                                                                            }
                                                                                                        />
                                                                                                        <div className="flex items-center text-sm text-red-500">점심시간(1시간) 포함 시 체크</div>
                                                                                                    </div>
                                                                                                </div>
                                                                                            </div>
                                                                                            <div className="flex items-center">
                                                                                                <label className="w-24 shrink-0 font-medium sm:w-32">자문장소</label>
                                                                                                <input
                                                                                                    id="place"
                                                                                                    type="text"
                                                                                                    className="form-input"
                                                                                                    placeholder="자문장소를 입력하세요"
                                                                                                    value={cnsutScheduleRequest.place}
                                                                                                    onChange={(e) => setCnsutScheduleRequest({ ...cnsutScheduleRequest, place: e.target.value })}
                                                                                                />
                                                                                            </div>
                                                                                            <div className="flex items-center">
                                                                                                <label className="w-24 shrink-0 font-medium sm:w-32">전문가</label>
                                                                                                <div className="flex flex-grow items-center space-x-2">
                                                                                                    <input
                                                                                                        type="text"
                                                                                                        className="form-input"
                                                                                                        placeholder="전문가 찾기"
                                                                                                        value={selectedExpert?.expertName || ''}
                                                                                                        disabled={true}
                                                                                                    />
                                                                                                    <button
                                                                                                        type="button"
                                                                                                        className="btn btn-primary text-nowrap"
                                                                                                        onClick={() => handleSearchExpertsList()}
                                                                                                    >
                                                                                                        찾아보기
                                                                                                    </button>
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>

                                                                                        <div className="mb-4 mt-4 flex items-center justify-center gap-1">
                                                                                            <button type="button" className="btn btn-primary text-nowrap" onClick={() => handleCreateSchedule()}>
                                                                                                추가
                                                                                            </button>
                                                                                            <button
                                                                                                type="button"
                                                                                                className="btn btn-outline-dark text-nowrap"
                                                                                                onClick={() => handleCloseCreateSchedule()}
                                                                                            >
                                                                                                취소
                                                                                            </button>
                                                                                        </div>
                                                                                    </>
                                                                                </form>
                                                                            </Dialog.Panel>
                                                                        </Transition.Child>
                                                                    </div>
                                                                </div>
                                                            </Dialog>
                                                        </Transition>
                                                    </form>
                                                </div>
                                            </TabPanel>
                                        </TabPanels>
                                    </TabGroup>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
            <Transition appear show={modal5} as={Fragment}>
                <Dialog as="div" open={modal5} onClose={() => handleSelectCancelExpert()}>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            handleSelectCancelExpert();
                                        }}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <>
                                        <div className="space-y-6 py-10">
                                            <div>
                                                <h3 className="mb-2 font-bold">1. 추천 전문가 목록에서 선택하기</h3>
                                                <div className="mb-2 flex justify-end">
                                                    <select
                                                        className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                                        value={recognizedExpertSearchType}
                                                        onChange={(e) => setRecognizedExpertSearchType(e.target.value)}
                                                    >
                                                        {ExpertCols.map((col, i) => (
                                                            <option key={i} value={col.accessor}>
                                                                {col.title}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <input
                                                        type="text"
                                                        className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                                        placeholder="검색어 입력"
                                                        value={recognizedExpertSearch}
                                                        onChange={(e) => setRecognizedExpertSearch(e.target.value)}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') {
                                                                setPageRecognizedExpertsList(1);
                                                                setRecognizedExpertSearch(recognizedExpertSearch);
                                                                fetchCnsutRecognizedExpertsData();
                                                            }
                                                        }}
                                                    />

                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                                        onClick={() => {
                                                            setPageRecognizedExpertsList(1);
                                                            setRecognizedExpertSearch(recognizedExpertSearch);
                                                            fetchCnsutRecognizedExpertsData();
                                                        }}
                                                    >
                                                        검색
                                                    </button>
                                                </div>
                                                <div className="datatables">
                                                    <DataTable
                                                        className="table-hover whitespace-nowrap"
                                                        records={recognizedExpertsList}
                                                        noRecordsText="등록된 데이터가 없습니다."
                                                        columns={[
                                                            {
                                                                accessor: 'expertName',
                                                                title: '전문가 이름',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'techMainCateList',
                                                                title: '전문분야',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="flex justify-center">
                                                                        {row.techMainCateList.map((item, index) => (
                                                                            <span key={index}>{item.mainCateNm}</span>
                                                                        ))}
                                                                    </div>
                                                                ),
                                                            },
                                                            {
                                                                accessor: 'check',
                                                                title: '선택',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="flex justify-center">
                                                                        <button className="btn btn-sm btn-outline-primary" onClick={() => handleSelectExpert(row)}>
                                                                            선택
                                                                        </button>
                                                                    </div>
                                                                ),
                                                            },
                                                        ]}
                                                        highlightOnHover
                                                        totalRecords={totalRecordsRecognizedExpertsList}
                                                        recordsPerPage={pageSizeRecognizedExpertsList}
                                                        page={pageRecognizedExpertsList}
                                                        onPageChange={(p) => setPageRecognizedExpertsList(p)}
                                                        onRecordsPerPageChange={setPageSizeRecognizedExpertsList}
                                                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                        minHeight={200}
                                                        withTableBorder={true}
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <h3 className="mb-2 font-bold">2. 전체 전문가 목록에서 선택하기</h3>
                                                <div className="mb-2 flex justify-end">
                                                    <select
                                                        className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                                        value={expertSearchType}
                                                        onChange={(e) => setExpertSearchType(e.target.value)}
                                                    >
                                                        {ExpertCols.map((col, i) => (
                                                            <option key={i} value={col.accessor}>
                                                                {col.title}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <input
                                                        type="text"
                                                        className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                                        placeholder="검색어 입력"
                                                        value={expertSearch}
                                                        onChange={(e) => setExpertSearch(e.target.value)}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') {
                                                                setPageExpertsList(1);
                                                                setExpertSearch(expertSearch);
                                                                fetchCnsutExpertsData();
                                                            }
                                                        }}
                                                    />

                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                                        onClick={() => {
                                                            setPageExpertsList(1);
                                                            setExpertSearch(expertSearch);
                                                            fetchCnsutExpertsData();
                                                        }}
                                                    >
                                                        검색
                                                    </button>
                                                </div>
                                                <div className="datatables">
                                                    <DataTable
                                                        className="table-hover whitespace-nowrap"
                                                        records={expertsList}
                                                        noRecordsText="등록된 데이터가 없습니다."
                                                        columns={[
                                                            {
                                                                accessor: 'expertName',
                                                                title: '전문가 이름',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'mainCateList',
                                                                title: '전문분야',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="flex justify-center">
                                                                        {row.mainCateList.map((item, index) =>
                                                                            index === row.mainCateList.length - 1 ? (
                                                                                <span key={index}>{item.mainCateNm}</span>
                                                                            ) : (
                                                                                <span key={index}>{item.mainCateNm}, </span>
                                                                            )
                                                                        )}
                                                                    </div>
                                                                ),
                                                            },
                                                            {
                                                                accessor: 'check',
                                                                title: '선택',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="flex justify-center">
                                                                        <button className="btn btn-sm btn-outline-primary" onClick={() => handleSelectExpert(row)}>
                                                                            선택
                                                                        </button>
                                                                    </div>
                                                                ),
                                                            },
                                                        ]}
                                                        highlightOnHover
                                                        totalRecords={totalRecordsExpertsList}
                                                        recordsPerPage={pageSizeExpertsList}
                                                        page={pageExpertsList}
                                                        onPageChange={(p) => setPageExpertsList(p)}
                                                        onRecordsPerPageChange={setPageSizeExpertsList}
                                                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                        minHeight={200}
                                                        withTableBorder={true}
                                                    />
                                                </div>
                                            </div>

                                            <div className="flex justify-center">
                                                <button
                                                    className="btn btn-primary"
                                                    onClick={() => {
                                                        handleSelectCancelExpert();
                                                    }}
                                                >
                                                    취소
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
            <Transition appear show={modal4} as={Fragment}>
                <Dialog as="div" open={modal4} onClose={() => handleCloseAppReject()}>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-4 text-black dark:text-white-dark md:px-10 lg:px-36">
                                    <div className="p-4 sm:p-6">
                                        <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">반려사유 조회</h1>
                                        <textarea
                                            className="form-input flex flex-col gap-3 rounded border px-3 py-6 text-sm sm:gap-4 sm:px-4 sm:py-12 sm:text-base md:py-32"
                                            placeholder=""
                                            value={selectedCnsutApp?.rejctReason || ''}
                                            disabled={true}
                                        />
                                        <div className="mt-4 flex justify-center sm:mt-6">
                                            <button
                                                type="button"
                                                className="btn btn-success px-6 py-2 text-white"
                                                onClick={() => {
                                                    handleCloseAppReject();
                                                }}
                                            >
                                                닫기
                                            </button>
                                        </div>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
            <style jsx>{`
                :global(.flatpickr-current-month) {
                    display: flex !important;
                    flex-direction: row !important;
                    align-items: center !important;
                    gap: 8px !important;
                }

                :global(.flatpickr-current-month .cur-month) {
                    order: 2 !important;
                }

                :global(.flatpickr-current-month .numInputWrapper) {
                    order: 1 !important;
                }
            `}</style>
        </>
    );
};

export default AppConsultManagerListTable;
