'use client';

import { IRootState } from '@/store';
import { Dialog, Tab, TabGroup, TabList, TabPanel, TabPanels, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from 'flatpickr/dist/l10n/ko.js';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';

import { FileAttachmentButton, FileDeleteButton } from '@/components/common/button/file';
import DataTableWrapper from '@/components/common/datatable/data-table';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import { FormField } from '@/components/common/form/FormField';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import {
    CnsutIdRequestDTO,
    CnsutsExcelRequestDTO,
    CreateCnsutMngRequestDTO,
    CreateScheduleRequestDTO,
    GetAllMainCateRequestDTO,
    GetCnsutAppRequestDTO,
    GetCnsutExpertsRequestDTO,
    UpdateCnsutStatusRequestDTO,
} from '@/types/advisorySystem/parameters';
import {
    CnsutApps,
    CnsutSchedules,
    GetAdminManagersResponse,
    GetAllMainCateResponse,
    GetCnsutAppDetailResponse,
    GetCnsutCompDetailResponse,
    GetCnsutsAppStatisticsResponse,
    GetRegionStatisticsResponse,
    RecognizedExperts,
    TotalExperts,
} from '@/types/advisorySystem/types';
import { CreateCmsScheduleSchema, CreateCnsutMngSchema } from '@/types/apps/ict-advisory-system/app-consult-manager/schema';
import { useReactToPrint } from 'react-to-print';
import { z } from 'zod';
import { CreateFormButton, ListFormButton, SecondaryFormButton, UpdateFormButton } from '@/components/common/button/form';
import { EditButton, UnderlineButton } from '@/components/common/datatable/button';
import { RegionStatic } from '@/components/apps/ict-advisory-system/static-common/region-static/region-static';
import { AdvisoryStatus } from '@/components/apps/ict-advisory-system/static-common/advisory-status/advisory-status';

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
    applicationTitle: '',
    adminName: '',
    cnsutDate: '',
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

    const [regionStatistics, setRegionStatistics] = useState<GetRegionStatisticsResponse>(defaultStats);
    const [cnsutsAppStatistics, setCnsutsAppStatistics] = useState<GetCnsutsAppStatisticsResponse>(defaultCnsutsAppStatistics);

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
        postGetCnsutsAppStatistics,
        postDownloadCnsutExcel,
    } = useApiAdvisorySystem();

    const cols = [
        { accessor: 'compName', title: '업체명' },
        { accessor: 'applicationTilte', title: '신청주제' },
        { accessor: 'adminName', title: '담당관리자' },
    ];

    const yearCols: { accessor: string; title: string }[] = [];
    const currentYear = new Date().getFullYear();
    yearCols.push({ accessor: '', title: '전체년도' });
    for (let year = currentYear; year >= 2010; year--) {
        yearCols.push({ accessor: year.toString(), title: year.toString() });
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
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validateForm = (schema, data) => {
        try {
            schema.parse(data);
            setErrors({});
            return true;
        } catch (err) {
            if (err instanceof z.ZodError) {
                const formattedErrors = err.errors.reduce((acc, e) => {
                    const field = e.path
                        .map((part) => (typeof part === 'number' ? `[${part}]` : `.${part}`))
                        .join('')
                        .replace(/^\./, '');
                    acc[field] = e.message;
                    return acc;
                }, {});
                setErrors(formattedErrors);
            }
            return false;
        }
    };

    const columns2 = [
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
    ];

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 50,
            textAlign: 'center',
        },
        {
            accessor: 'compName',
            title: '기업명',
            width: 75,
            textAlign: 'center',
            render: (row) => (
                // <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleClickAppDetail(row)}>
                //     {row.compName as ReactNode}
                // </div>
                <UnderlineButton onClick={() => handleClickAppDetail(row)} text={row.compName as ReactNode} />
            ),
        },
        {
            accessor: 'applicationTitle',
            title: <div style={{ textAlign: 'center' }}>신청주제</div>,
            width: 150,
            textAlign: 'left',
        },
        {
            accessor: 'createdDate',
            title: '신청일',
            width: 75,
            textAlign: 'center',
            render: (row) => <div className="text-center">{new Date(row.createdDate).toISOString().split('T')[0]}</div>,
        },
        {
            accessor: 'startDate',
            title: '자문일',
            width: 75,
            textAlign: 'center',
            render: (row) => <div className="text-center">{new Date(row.startDate).toISOString().split('T')[0]}</div>,
        },
        {
            accessor: 'statusNm',
            title: '신청상태',
            width: 75,
            textAlign: 'center',
        },
        {
            accessor: 'progressStatusNm',
            title: '진행상태',
            width: 75,
            textAlign: 'center',
        },
        {
            accessor: 'scheduleCnt',
            title: '자문횟수',
            width: 75,
            textAlign: 'center',
        },
        {
            accessor: 'cateNm',
            title: '구분',
            width: 100,
            textAlign: 'center',
            render: (row) => <div className="text-center">{row.cnsutCateResDTOList.length > 0 ? row.cnsutCateResDTOList.map((cate) => cate.cateNm).join(', ') : ''}</div>,
        },
        {
            accessor: 'etc',
            title: '비고',
            width: 50,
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
        //                 checked={checkedCnsutApps.includes(row.cnsutId)}
        //                 onChange={() => {
        //                     if (checkedCnsutApps.includes(row.cnsutId)) {
        //                         setCheckedCnsutApps(checkedCnsutApps.filter((cnsutId) => cnsutId !== row.cnsutId));
        //                     } else {
        //                         setCheckedCnsutApps([...checkedCnsutApps, row.cnsutId]);
        //                     }
        //                 }}
        //             />
        //         </div>
        //     ),
        // },
    ] as const;
    
    const fetchCnsutAppData = async () => {
        let reqDTO: GetCnsutAppRequestDTO = {
            compName: fixedFilters.compName,
            applicationTilte: fixedFilters.applicationTitle,
            adminName: fixedFilters.adminName,
            cnsutDate: fixedFilters.cnsutDate,
        };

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

    const fetchCnsutsAppStatistics = async () => {
        let reqDTO = {
            cnsutDate: filters.cnsutDate,
        };

        try {
            const response = await postGetCnsutsAppStatistics(reqDTO);
            setCnsutsAppStatistics(response);
        } catch (error) {
            setCnsutsAppStatistics(defaultCnsutsAppStatistics);
            console.error('Error:', error);
        }
    };

    const createCnsutMng = async (file: File) => {
        let reqDTO: CreateCnsutMngRequestDTO = cnsutMngRequest;
        const isValid = validateForm(CreateCnsutMngSchema, {
            ...reqDTO,
        });
        if (!isValid) return;
        try {
            const response = await postCreateCnsutMng(file, reqDTO);
            setCnsutMngCreate(false);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const CreateSchedule = async () => {
        let reqDTO: CreateScheduleRequestDTO = cnsutScheduleRequest;
        const isValid = validateForm(CreateCmsScheduleSchema, {
            ...reqDTO,
        });
        if (!isValid) return;
        try {
            const response = await postCreateSchedule(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
        setModal3(false);
        setSelectedExpert(null);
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
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '자문신청내용.xlsx';
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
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
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '기업정보.xlsx';
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const downloadCnsutExcel = async () => {
        let reqDTO: CnsutsExcelRequestDTO = {
            compName: fixedFilters.compName,
            applicationTitle: fixedFilters.applicationTitle,
            adminName: fixedFilters.adminName,
            cnsutDate: fixedFilters.cnsutDate,
        };

        try {
            const response = await postDownloadCnsutExcel(reqDTO);
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '자문신청관리.xlsx';
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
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
        setErrors({});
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
    };

    const handleCloseAppReject = () => {
        setModal4(false);
        setSelectedCnsutApp(null);
        // 반려사유 api 추가? 있을 것 같음
    };

    const handleCreateSchedule = async () => {
        await CreateSchedule();
        fetchCnsutSchedules(selectedCnsutApp.cnsutId);
        handleInitCnsutScheduleRequest(selectedCnsutApp.cnsutId);
    };

    const handleCloseCreateSchedule = () => {
        setModal3(false);
        setErrors({});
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

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const handleSearch = () => {
        fixedFilters = {
            compName: filters.compName,
            applicationTitle: filters.applicationTitle,
            adminName: filters.adminName,
            cnsutDate: filters.cnsutDate,
        };

        if (page === 1) {
            fetchCnsutAppData();
        } else {
            setPage(1);
        }

        setCnsutAppSearch(cnsutAppSearch);
        setCheckedCnsutApps([]);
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

    // // 필터나 페이지 변경 시 API 호출
    // useEffect(() => {
    //     fetchRegionStatistics();
    // }, []);

    useEffect(() => {
        fetchCnsutAppData();
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [page, resetfilters]);

    useEffect(() => {
        fetchCnsutsAppStatistics();
    }, [filters.cnsutDate]);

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
        fetchRegionStatistics();
    }, []);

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
                                    <select className="form-select flex-1" value={filters.cnsutDate} onChange={(e) => setFilters({ ...filters, cnsutDate: e.target.value })}>
                                        {yearCols.map((year) => (
                                            <option key={year.accessor} value={year.accessor}>
                                                {year.title}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <TextFilter
                                    label="기업명"
                                    value={filters.compName}
                                    onChange={(value) => setFilters({ ...filters, compName: value })}
                                    placeholder="기업명 검색어 입력"
                                    onKeyPress={handleKeyPress}
                                />
                                <TextFilter
                                    label="신청주제"
                                    value={filters.applicationTitle}
                                    onChange={(value) => setFilters({ ...filters, applicationTitle: value })}
                                    placeholder="신청주제 검색어 입력"
                                    onKeyPress={handleKeyPress}
                                />
                                <TextFilter
                                    label="담당관리자"
                                    value={filters.adminName}
                                    onChange={(value) => setFilters({ ...filters, adminName: value })}
                                    placeholder="담당관리자 검색어 입력"
                                    onKeyPress={handleKeyPress}
                                />
                            </SearchFilter>
                        </div>
                        
                        {/* 오른쪽 통계표 영역 (2) */}
                        {/* <div className="flex-1">
                            <div className="rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                                <div className="mb-4 text-center text-xl font-bold">{filters.cnsutDate ? filters.cnsutDate + '년' : '전체년도'} 자문 현황</div>
                                <table className="mb-6 w-full table-auto border-collapse border">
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
                        <SecondaryFormButton type="button" text="다운로드" onClick={() => downloadCnsutExcel()} />
                    </div>
                    <DataTableWrapper columns={columns} data={cnsutAppList} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-4 text-black dark:text-white-dark md:p-6">
                                    <ModalCloseButton
                                        handleCloseModal={() => {
                                            setModal(false);
                                        }}
                                    />
                                    <ModalTitle title="신청자문관리" />
                                    <TabGroup>
                                        <div className="overflow-x-auto">
                                            <TabList className="flex flex-nowrap border-b border-white-light dark:border-[#191e3a]">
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
                                                                            <div className="flex w-28 items-center whitespace-nowrap border-r bg-gray-100 p-2 text-body-sm font-bold md:text-body-md">
                                                                                신청내용
                                                                            </div>
                                                                            <div>
                                                                                <div className="grid grid-cols-5 divide-x">
                                                                                    <div className="bg-gray-100 p-2 text-body-sm font-bold md:text-body-md">문서번호</div>
                                                                                    <div className="col-span-4 p-2">{cnsutAppDetail?.cnsutDocumentNumber}</div>
                                                                                </div>

                                                                                <div className="grid grid-cols-5 divide-x">
                                                                                    <div className="bg-gray-100 p-2 text-body-sm font-bold md:text-body-md">신청목적</div>
                                                                                    <div className="col-span-4 p-2 font-semibold">{cnsutAppDetail?.applicationTitle}</div>
                                                                                </div>

                                                                                <div className="grid grid-cols-5 divide-x">
                                                                                    <div className="bg-gray-100 p-2 text-body-sm font-bold md:text-body-md">자문내용구분</div>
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
                                                                                                                <label key={index} className="tta-checkbox">
                                                                                                                    {option}
                                                                                                                    <input
                                                                                                                        type="checkbox"
                                                                                                                        name={item.name}
                                                                                                                        className="form-checkbox cursor-default"
                                                                                                                        checked={item.value.some((v) => v.cate === item.codes[index])}
                                                                                                                    />
                                                                                                                    <span className="tta-checkbox--checkmark"></span>
                                                                                                                </label>
                                                                                                            );
                                                                                                        })}
                                                                                                    </div>
                                                                                                </div>
                                                                                            ))}
                                                                                        </div>
                                                                                    </div>
                                                                                </div>

                                                                                <div className="grid grid-cols-5">
                                                                                    <div className="bg-gray-100 p-2 text-body-sm font-bold md:text-body-md">기술구분</div>
                                                                                    <div className="col-span-4 border-l p-2">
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
                                                                                                                <label key={index} className="tta-checkbox">
                                                                                                                    {option}
                                                                                                                    <input
                                                                                                                        type="checkbox"
                                                                                                                        name={item.name}
                                                                                                                        className="form-checkbox cursor-default"
                                                                                                                        checked={item.value.some((v) => v.mainCateNm === item.options[index])}
                                                                                                                    />
                                                                                                                    <span className="tta-checkbox--checkmark"></span>
                                                                                                                </label>
                                                                                                            );
                                                                                                        })}
                                                                                                    </div>
                                                                                                </div>
                                                                                            ))}
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="bg-gray-100 p-2 text-body-sm font-bold md:text-body-md">세부기술구분</div>
                                                                                    <div className="col-span-4 border-l p-2">
                                                                                        <div className="flex flex-wrap gap-4">
                                                                                            {[
                                                                                                {
                                                                                                    label: '세부기술구분',
                                                                                                    options: allMainCate?.map((item) => item.mainCateNm) || [],
                                                                                                    codes: allMainCate?.map((item) => item.mainCateCd) || [],
                                                                                                    name: 'mainCate',
                                                                                                    value:
                                                                                                        cnsutAppDetail?.cnsutTechMainCateReqDTOList.flatMap((item) => item.cnsutTechSubCateReqDTOS) ||
                                                                                                        [],
                                                                                                },
                                                                                            ].map((item, idx) => (
                                                                                                <div className="flex flex-col md:flex-row md:items-center" key={`mainCate-${idx}`}>
                                                                                                    <div className="flex flex-wrap gap-4">
                                                                                                        {item.value
                                                                                                            .filter((v) => v.subCateNm !== '기타')
                                                                                                            .map((subCate, index) => {
                                                                                                                return (
                                                                                                                    <label key={index} className="tta-checkbox">
                                                                                                                        {subCate.subCateNm}
                                                                                                                        <input
                                                                                                                            type="checkbox"
                                                                                                                            name={item.name}
                                                                                                                            className="form-checkbox cursor-default"
                                                                                                                            checked={true}
                                                                                                                        />
                                                                                                                        <span className="tta-checkbox--checkmark"></span>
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
                                                                                    <div className="row-span-2 flex items-center bg-gray-100 p-2 text-body-sm font-bold md:text-body-md">신청사항</div>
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
                                                                                            <textarea
                                                                                                className="form-input w-full resize-none overflow-auto"
                                                                                                rows={4}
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
                                                                                                <div className="mb-2 font-semibold">
                                                                                                    자문으로 기획 도는 구현하고자 하는 기술/제품/서비스 및 관련 표준
                                                                                                </div>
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
                                                                                                <textarea
                                                                                                    className="form-textarea w-full"
                                                                                                    rows={2}
                                                                                                    placeholder=""
                                                                                                    value={cnsutAppDetail?.ongoingGovProjects}
                                                                                                    disabled={true}
                                                                                                ></textarea>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="grid grid-cols-5 divide-x border-t">
                                                                                    <div className="flex items-center bg-gray-100 p-2 text-body-sm font-bold md:text-body-md">자문 전문가</div>
                                                                                    <div className="col-span-4 p-2">
                                                                                        <input
                                                                                            type="text"
                                                                                            className="form-input w-full"
                                                                                            placeholder=""
                                                                                            value={cnsutAppDetail?.expertNm ?? '아직 전문가가 없습니다'}
                                                                                            disabled={true}
                                                                                        />
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
                                                            {/* <button
                                                                type="button"
                                                                className="tta-btn tta-btn--md tta-btn-secondary"
                                                                onClick={() => cnsutAppDetail?.cnsutId && downloadCnsutUnitExcel(cnsutAppDetail.cnsutId)}
                                                            >
                                                                다운로드
                                                            </button>
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={() => reactToPrintFn()}>
                                                                인쇄
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="tta-btn tta-btn--md tta-btn-primary"
                                                                onClick={() => cnsutAppDetail?.cnsutId && handleUpdateCnsutStatus(cnsutAppDetail.cnsutId, 387, null)}
                                                            >
                                                                자문승인
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="tta-btn tta-btn--md tta-btn-primary"
                                                                onClick={() => {
                                                                    setRejectType(0);
                                                                    setModal2(true);
                                                                }}
                                                            >
                                                                자문반려
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="tta-btn tta-btn--md tta-btn-primary"
                                                                onClick={() => {
                                                                    setRejectType(1);
                                                                    setModal2(true);
                                                                }}
                                                                disabled={selectedCnsutApp?.progressStatus !== 822}
                                                            >
                                                                자문중단
                                                            </button> */}
                                                            {/* <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                수정저장
                                                            </button> */}
                                                            {/* <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseAppDetail()}>
                                                                목록
                                                            </button> */}
                                                            <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
                                                            <SecondaryFormButton
                                                                type="button"
                                                                text="다운로드"
                                                                onClick={() => cnsutAppDetail?.cnsutId && downloadCnsutUnitExcel(cnsutAppDetail.cnsutId)}
                                                            />
                                                            <SecondaryFormButton type="button" text="인쇄" onClick={() => reactToPrintFn()} />
                                                            <UpdateFormButton
                                                                type="button"
                                                                text="자문승인"
                                                                onClick={() => cnsutAppDetail?.cnsutId && handleUpdateCnsutStatus(cnsutAppDetail.cnsutId, 387, null)}
                                                            />
                                                            <CreateFormButton
                                                                type="button"
                                                                text="자문반려"
                                                                onClick={() => {
                                                                    setRejectType(0);
                                                                    setModal2(true);
                                                                }}
                                                            />
                                                            <CreateFormButton
                                                                type="button"
                                                                text="자문중단"
                                                                onClick={() => {
                                                                    setRejectType(1);
                                                                    setModal2(true);
                                                                }}
                                                                disabled={selectedCnsutApp?.progressStatus !== 822}
                                                            />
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
                                                                            className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark"
                                                                        >
                                                                            <ModalCloseButton handleCloseModal={() => setModal2(false)} />
                                                                            <ModalTitle title={rejectType === 0 ? '반려사유 입력' : '중단사유 입력'} />
                                                                            <div className="p-4 sm:p-6">
                                                                                {rejectType === 0 ? (
                                                                                    <>
                                                                                        {/* <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">반려사유 입력</h1> */}

                                                                                        <textarea
                                                                                            className="form-input flex flex-col gap-3 rounded border px-3 py-6 text-sm sm:gap-4 sm:px-4 sm:py-12 sm:text-base md:py-32"
                                                                                            placeholder="반려사유를 입력하세요."
                                                                                            value={rejectReason}
                                                                                            onChange={(e) => setRejectReason(e.target.value)}
                                                                                        />
                                                                                        {rejectReason.length > 300 && <ErrorMessage message="사유는 300자를 초과할 수 없습니다" />}

                                                                                        <div className="mt-4 flex justify-center sm:mt-6">
                                                                                            {/* <button
                                                                                                type="button"
                                                                                                className="tta-btn tta-btn--md tta-btn-primary"
                                                                                                onClick={() => {
                                                                                                    handleUpdateCnsutStatus(cnsutAppDetail?.cnsutId, 389, rejectReason);
                                                                                                    setModal2(false);
                                                                                                }}
                                                                                                disabled={rejectReason.length > 300}
                                                                                            >
                                                                                                저장
                                                                                            </button> */}
                                                                                            <UpdateFormButton
                                                                                                type="button"
                                                                                                text="저장"
                                                                                                onClick={() => {
                                                                                                    handleUpdateCnsutStatus(cnsutAppDetail?.cnsutId, 389, rejectReason);
                                                                                                    setModal2(false);
                                                                                                }}
                                                                                                disabled={rejectReason.length > 300}
                                                                                            />
                                                                                        </div>
                                                                                    </>
                                                                                ) : rejectType === 1 ? (
                                                                                    <>
                                                                                        {/* <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">중단사유 입력</h1> */}

                                                                                        <textarea
                                                                                            className="form-input flex flex-col gap-3 rounded border px-3 py-6 text-sm sm:gap-4 sm:px-4 sm:py-12 sm:text-base md:py-32"
                                                                                            placeholder="중단사유를 입력하세요."
                                                                                            value={rejectReason}
                                                                                            onChange={(e) => setRejectReason(e.target.value)}
                                                                                        />
                                                                                        {rejectReason.length > 300 && <ErrorMessage message="사유는 300자를 초과할 수 없습니다" />}
                                                                                        <div className="mt-4 flex justify-center sm:mt-6">
                                                                                            {/* <button
                                                                                                type="button"
                                                                                                className="tta-btn tta-btn--md tta-btn-primary"
                                                                                                onClick={() => {
                                                                                                    handleUpdateCnsutStatus(cnsutAppDetail?.cnsutId, 390, rejectReason);
                                                                                                    setModal2(false);
                                                                                                }}
                                                                                                disabled={rejectReason.length > 300}
                                                                                            >
                                                                                                저장
                                                                                            </button> */}
                                                                                            <UpdateFormButton
                                                                                                type="button"
                                                                                                text="저장"
                                                                                                onClick={() => {
                                                                                                    handleUpdateCnsutStatus(cnsutAppDetail?.cnsutId, 390, rejectReason);
                                                                                                    setModal2(false);
                                                                                                }}
                                                                                                disabled={rejectReason.length > 300}
                                                                                            />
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
                                                <div className="pt-4">
                                                    <div className="max-w-full overflow-x-auto">
                                                        <div className="w-[910px]">
                                                            <div className="border" ref={contentRef}>
                                                                <div className="grid grid-cols-1 divide-y">
                                                                    <div className="flex">
                                                                        <div className="flex w-28 items-center border-r bg-gray-100 p-2 font-bold">기업정보</div>
                                                                        <div className="w-full flex-1">
                                                                            <div className="grid grid-cols-5 divide-x">
                                                                                <div className="row-span-2 bg-gray-100 p-2 font-bold">기업현황</div>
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
                                                                                        <div key={index} className="flex">
                                                                                            <div className="flex w-48 flex-shrink-0 items-center border-r bg-gray-100 p-2 font-bold">{label}</div>
                                                                                            <div className="col-span-4 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>

                                                                            <div className="grid grid-cols-5 divide-x border-t">
                                                                                <div className="row-span-2 flex items-center bg-gray-100 p-2 font-bold">대표담당자</div>
                                                                                <div className="col-span-4 divide-y">
                                                                                    <div className="flex">
                                                                                        <div className="flex w-24 flex-shrink-0 items-center border-r bg-gray-100 p-2 text-center font-bold">
                                                                                            인적사항
                                                                                        </div>
                                                                                        <div className="col-span-4 w-full flex-grow divide-y">
                                                                                            {[
                                                                                                { label: '성명', value: cnsutCompDetail?.name || '' },
                                                                                                { label: '부서', value: cnsutCompDetail?.department || '' },
                                                                                                { label: '직위', value: cnsutCompDetail?.position || '' },
                                                                                                {
                                                                                                    label: '휴대폰',
                                                                                                    value:
                                                                                                        `${cnsutCompDetail?.mobileHead}-${cnsutCompDetail?.mobileMid}-${cnsutCompDetail?.mobileTail}` ||
                                                                                                        '',
                                                                                                },
                                                                                                {
                                                                                                    label: '유선전화',
                                                                                                    value:
                                                                                                        `${cnsutCompDetail?.phoneHead}-${cnsutCompDetail?.phoneMid}-${cnsutCompDetail?.phoneTail}` ||
                                                                                                        '',
                                                                                                },
                                                                                                { label: 'E-mail', value: `${cnsutCompDetail?.emailHead}@${cnsutCompDetail?.emailTail}` || '' },
                                                                                            ].map(({ label, value }, index) => (
                                                                                                <div key={index} className="flex items-center">
                                                                                                    <div className="w-24 flex-shrink-0 border-r bg-gray-100 p-2 font-bold">{label}</div>
                                                                                                    <div className="col-span-5 p-2">{value}</div>
                                                                                                </div>
                                                                                            ))}
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="flex items-stretch">
                                                                                        <div className="flex w-48 flex-shrink-0 items-center border-r bg-gray-100 p-2 font-bold">
                                                                                            제품/서비스 설명자료
                                                                                        </div>
                                                                                        <div className="w-full p-2">
                                                                                            {cnsutCompDetail?.productServiceList?.length ? (
                                                                                                cnsutCompDetail.productServiceList.map((item, index) => (
                                                                                                    <div
                                                                                                        key={index}
                                                                                                        className="cursor-pointer whitespace-normal break-words text-blue-600 hover:text-blue-800"
                                                                                                        onClick={() => downloadFile(item.fileId, item.fileName)}
                                                                                                        title={item.fileName}
                                                                                                    >
                                                                                                        {item.fileName}
                                                                                                    </div>
                                                                                                ))
                                                                                            ) : (
                                                                                                <span className="text-gray-500">첨부 파일 없음</span>
                                                                                            )}
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="mt-4 flex items-center justify-end gap-2">
                                                        {/* <button
                                                            type="button"
                                                            className="tta-btn tta-btn--md tta-btn-secondary"
                                                            onClick={() => cnsutAppDetaildownloadCnsutCompExcel(cnsutAppDetail?.cnsutId)}
                                                        >
                                                            다운로드
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={() => reactToPrintFn()}>
                                                            인쇄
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
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseAppDetail()}>
                                                            목록
                                                        </button> */}
                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
                                                        <SecondaryFormButton type="button" text="다운로드" onClick={() => cnsutAppDetaildownloadCnsutCompExcel(cnsutAppDetail?.cnsutId)} />
                                                        <SecondaryFormButton type="button" text="인쇄" onClick={() => reactToPrintFn()} />
                                                    </div>
                                                </div>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="pt-5 sm:pt-8">
                                                    <form>
                                                        {cnsutMngCreate ? (
                                                            <>
                                                                <div className="mb-4 items-center justify-start gap-4 sm:flex">
                                                                    <label htmlFor="active" className="min-w-[6.75rem] shrink-0">
                                                                        자문구분
                                                                    </label>
                                                                    <div className="flex flex-col">
                                                                        <div>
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
                                                                                                <label key={index} className="tta-radio">
                                                                                                    {option}
                                                                                                    <input
                                                                                                        type="radio"
                                                                                                        name={item.name}
                                                                                                        className=""
                                                                                                        checked={item.value?.cate === item.codes[index]}
                                                                                                        onChange={() => setCnsutMngRequest({ ...cnsutMngRequest, cate: item.codes[index] })}
                                                                                                    />
                                                                                                    <span className="tta-radio--checkmark"></span>
                                                                                                </label>
                                                                                            );
                                                                                        })}
                                                                                    </div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                        <ErrorMessage message={errors.cate} />
                                                                    </div>
                                                                </div>

                                                                <FormField.Input
                                                                    label="신청주제"
                                                                    id="policyName"
                                                                    value={cnsutMngRequest.adminNotes}
                                                                    maxLength={100}
                                                                    error={errors.adminNotes}
                                                                    placeholder="관리자 기술사항 입력"
                                                                    onChange={(e) => setCnsutMngRequest({ ...cnsutMngRequest, adminNotes: e.target.value })}
                                                                    minWidth="min-w-[7.00rem]"
                                                                />

                                                                <FormField.Select
                                                                    label="담당관리자"
                                                                    name="type"
                                                                    error={errors.adminId}
                                                                    options={adminManagers.map((col) => ({
                                                                        label: col.name,
                                                                        value: col.memberId,
                                                                    }))}
                                                                    value={cnsutMngRequest.adminId}
                                                                    onChange={(value) => {
                                                                        setCnsutMngRequest({ ...cnsutMngRequest, adminId: value });
                                                                    }}
                                                                    minWidth="min-w-[7.00rem]"
                                                                />

                                                                <div className="mb-4 items-center justify-start gap-4 sm:flex">
                                                                    <label className="min-w-[7rem] shrink-0" htmlFor="version">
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
                                                                        className="form-input"
                                                                        onChange={(date) => {
                                                                            setCnsutMngRequest((prev) => ({
                                                                                ...prev,
                                                                                approvalDate: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                                                            }));
                                                                        }}
                                                                        placeholder="자문일정 선택"
                                                                    />
                                                                    <ErrorMessage message={errors.cate} />
                                                                </div>
                                                                <div className="mb-4 flex flex-col items-start gap-4 sm:flex-row sm:items-start">
                                                                    <label htmlFor="image" className="min-w-[7rem] shrink-0 pt-2 text-left">
                                                                        파일선택
                                                                    </label>
                                                                    <div className="flex grow flex-col gap-2">
                                                                        <div className="gap flex">
                                                                            <div className="flex grow gap-2">
                                                                                <FileAttachmentButton text="파일선택" onClick={handleUploadClick} />
                                                                                <input
                                                                                    ref={fileInputRef}
                                                                                    id="fileInput"
                                                                                    type="file"
                                                                                    accept=".pdf, .docx"
                                                                                    onChange={handleFileChange}
                                                                                    className="hidden"
                                                                                />
                                                                                <input
                                                                                    type="text"
                                                                                    placeholder="현재 등록된 파일이 없습니다."
                                                                                    value={file ? file.name : ''}
                                                                                    readOnly
                                                                                    className={`form-input rounded-md ${file && 'rounded-none'}`}
                                                                                />
                                                                            </div>
                                                                            {file && (
                                                                                <FileDeleteButton
                                                                                    text="삭제"
                                                                                    onClick={() => {
                                                                                        handleRemoveFile();
                                                                                    }}
                                                                                />
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="mb-4 mt-4 flex items-center justify-end gap-1">
                                                                    {/* <button
                                                                        type="button"
                                                                        className="tta-btn tta-btn--md tta-btn-primary"
                                                                        onClick={() => {
                                                                            handleCreateCnsutMng();
                                                                        }}
                                                                    >
                                                                        저장
                                                                    </button> */}
                                                                    <CreateFormButton type="button" text="저장" onClick={() => handleCreateCnsutMng()} />
                                                                </div>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <div className="mb-4 items-center justify-start gap-4 sm:flex">
                                                                    <label htmlFor="active" className="min-w-[6.75rem] shrink-0">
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
                                                                                        <label key={index} className="tta-radio">
                                                                                            {option}
                                                                                            <input type="radio" name={item.name} className="" checked={item.value?.cate === item.codes[index]} />
                                                                                            <span className="tta-radio--checkmark"></span>
                                                                                        </label>
                                                                                    );
                                                                                })}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                                <FormField.Input
                                                                    label="신청주제"
                                                                    id="policyName"
                                                                    value={cnsutMngRequest.adminNotes}
                                                                    maxLength={100}
                                                                    placeholder="관리자 기술사항 입력"
                                                                    disabled
                                                                />
                                                                <FormField.Input label="담당관리자" id="adminName" value={cnsutMngRequest.adminName} maxLength={100} placeholder="" disabled />
                                                                <FormField.Input
                                                                    label="신청접수 승인일"
                                                                    id="approvalDate"
                                                                    value={cnsutMngRequest.approvalDate}
                                                                    maxLength={100}
                                                                    placeholder=""
                                                                    disabled
                                                                />

                                                                <FormField.Input label=" 파일첨부" id="approvalDate" value={file ? file : ''} maxLength={100} placeholder="" disabled />

                                                                <div className="mb-4 mt-4 flex items-center justify-end gap-1">
                                                                    {/* <button
                                                                        type="button"
                                                                        className="tta-btn tta-btn--md tta-btn-primary"
                                                                        onClick={() => {
                                                                            handleCreateCnsutMng();
                                                                        }}
                                                                        disabled={true}
                                                                    >
                                                                        저장
                                                                    </button> */}
                                                                    <CreateFormButton
                                                                        type="button"
                                                                        text="저장"
                                                                        onClick={() => {
                                                                            handleCreateCnsutMng();
                                                                        }}
                                                                        disabled={true}
                                                                    />
                                                                </div>
                                                            </>
                                                        )}
                                                        <div className="mb-2 mt-8 rounded border bg-black p-2 text-white">자문일정</div>
                                                        <div className="mb-4 flex items-center justify-end gap-2">
                                                            {/* <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => setModal3(true)} disabled={cnsutMngCreate}>
                                                                자문일정추가
                                                            </button> */}
                                                            <CreateFormButton type="button" text="자문일정추가" onClick={() => setModal3(true)} disabled={cnsutMngCreate} />
                                                        </div>
                                                        <DataTableWrapper
                                                            columns={columns2}
                                                            data={cnsutSchedules}
                                                            totalRecords={totalRecords}
                                                            pageSize={pageSize}
                                                            page={page}
                                                            onPageChange={(newPage) => setPage(newPage)}
                                                        />

                                                        <div className="mt-4 flex items-center justify-end gap-1">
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
                                                            {/* <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseAppDetail()}>
                                                                목록
                                                            </button> */}
                                                            <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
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
                                                                                className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-4 text-black dark:text-white-dark md:p-6"
                                                                            >
                                                                                <ModalCloseButton handleCloseModal={handleCloseCreateSchedule} />
                                                                                <ModalTitle title="자문주제 추가" />
                                                                                {/* <div className="flex justify-end">
                                                                                    <button
                                                                                        type="button"
                                                                                        onClick={() => handleCloseCreateSchedule()}
                                                                                        className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                                                    >
                                                                                        <IconX />
                                                                                    </button>
                                                                                </div> */}
                                                                                <form className="">
                                                                                    <>
                                                                                        <div className="space-y-4 pt-4">
                                                                                            <FormField.Input
                                                                                                label=" 자문주제"
                                                                                                id="title"
                                                                                                error={errors.title}
                                                                                                value={cnsutScheduleRequest.title}
                                                                                                maxLength={100}
                                                                                                placeholder="주제를 입력하세요"
                                                                                                onChange={(e) => setCnsutScheduleRequest({ ...cnsutScheduleRequest, title: e.target.value })}
                                                                                            />

                                                                                            <div className="flex items-center gap-4">
                                                                                                <label htmlFor="date" className="min-w-[6.75rem] shrink-0 font-medium">
                                                                                                    생성일
                                                                                                </label>
                                                                                                <div className="flex flex-col gap-2">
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
                                                                                                        className="form-input w-52"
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
                                                                                                    <ErrorMessage message={errors.stdScheduleStart} />
                                                                                                </div>
                                                                                            </div>

                                                                                            <div className="mb-4 items-center justify-start gap-4 sm:flex">
                                                                                                <label className="min-w-[6.75rem] shrink-0 font-medium">자문시간</label>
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
                                                                                                    <ErrorMessage message={errors.startTime} />
                                                                                                    <ErrorMessage message={errors.endTime} />
                                                                                                </div>
                                                                                            </div>
                                                                                            <FormField.Input
                                                                                                label=" 자문장소"
                                                                                                id="place"
                                                                                                value={cnsutScheduleRequest.place}
                                                                                                maxLength={100}
                                                                                                error={errors.place}
                                                                                                placeholder="자문장소를 입력하세요"
                                                                                                onChange={(e) => setCnsutScheduleRequest({ ...cnsutScheduleRequest, place: e.target.value })}
                                                                                            />

                                                                                            <div className="flex items-center gap-4">
                                                                                                <label className="min-w-[6.75rem] shrink-0 font-medium">전문가</label>
                                                                                                <div className="flex w-full flex-col">
                                                                                                    <div className="flex flex-grow items-center space-x-2">
                                                                                                        <input
                                                                                                            type="text"
                                                                                                            className="form-input"
                                                                                                            placeholder="전문가 찾기"
                                                                                                            value={selectedExpert?.expertName || ''}
                                                                                                            disabled={true}
                                                                                                        />
                                                                                                        {/* <button
                                                                                                            type="button"
                                                                                                            className="tta-btn tta-btn--md tta-btn-primary text-nowrap"
                                                                                                            onClick={() => handleSearchExpertsList()}
                                                                                                        >
                                                                                                            찾아보기
                                                                                                        </button> */}
                                                                                                        <CreateFormButton
                                                                                                            type="button"
                                                                                                            text="찾아보기"
                                                                                                            className="tta-btn tta-btn--md tta-btn-primary text-nowrap"
                                                                                                            onClick={() => {
                                                                                                                handleSearchExpertsList();
                                                                                                            }}
                                                                                                        />
                                                                                                    </div>
                                                                                                    <ErrorMessage message={errors.expertId} />
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>

                                                                                        <div className="mt-4 flex items-center justify-center gap-1">
                                                                                            {/* <button
                                                                                                type="button"
                                                                                                className="tta-btn tta-btn--md tta-btn-primary"
                                                                                                onClick={() => handleCreateSchedule()}
                                                                                            >
                                                                                                추가
                                                                                            </button>
                                                                                            <button
                                                                                                type="button"
                                                                                                className="tta-btn tta-btn--md tta-btn-tertiary"
                                                                                                onClick={() => handleCloseCreateSchedule()}
                                                                                            >
                                                                                                취소
                                                                                            </button> */}
                                                                                            <CreateFormButton type="button" text="추가" onClick={() => handleCreateSchedule()} />
                                                                                            <ListFormButton type="button" text="취소" onClick={() => handleCloseCreateSchedule()} />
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
                    <div className="fixed inset-0 z-[999] overflow-y-auto ">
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-4 text-black dark:text-white-dark md:p-6">
                                    <ModalCloseButton handleCloseModal={handleSelectCancelExpert} />
                                    <ModalTitle title="전문가 검색" />
                                    {/* <div className="flex justify-end">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                handleSelectCancelExpert();
                                            }}
                                            className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                    </div> */}
                                    <>
                                        <div className="space-y-6 pt-4">
                                            <div>
                                                <h3 className="mb-4 font-bold">1. 추천 전문가 목록에서 선택하기</h3>
                                                <div className="mb-4 flex justify-end gap-2">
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
                                                        className="form-input rounded-md"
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
                                                        className="btn btn-outline-primary text-nowrap rounded-md bg-blue-500 text-white"
                                                        onClick={() => {
                                                            setPageRecognizedExpertsList(1);
                                                            setRecognizedExpertSearch(recognizedExpertSearch);
                                                            fetchCnsutRecognizedExpertsData();
                                                        }}
                                                    >
                                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                        </svg>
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
                                                                        {/* <button className="tta-btn tta-btn--sm tta-btn-primary" onClick={() => handleSelectExpert(row)}>
                                                                            선택
                                                                        </button> */}
                                                                        <EditButton text="선택" onClick={() => handleSelectExpert(row)} />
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
                                                <h3 className="mb-4 font-bold">2. 전체 전문가 목록에서 선택하기</h3>
                                                <div className="mb-4 flex justify-end gap-2">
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
                                                        className="form-input rounded-md"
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
                                                        className="btn btn-outline-primary text-nowrap rounded-md bg-blue-500 text-white"
                                                        onClick={() => {
                                                            setPageExpertsList(1);
                                                            setExpertSearch(expertSearch);
                                                            fetchCnsutExpertsData();
                                                        }}
                                                    >
                                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                        </svg>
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
                                                                        {/* <button className="tta-btn tta-btn--sm tta-btn-primary" onClick={() => handleSelectExpert(row)}>
                                                                            선택
                                                                        </button> */}
                                                                        <EditButton text="선택" onClick={() => handleSelectExpert(row)} />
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
                                                {/* <button
                                                    className="tta-btn tta-btn--md tta-btn-tertiary"
                                                    onClick={() => {
                                                        handleSelectCancelExpert();
                                                    }}
                                                >
                                                    취소
                                                </button> */}
                                                <ListFormButton type="button" text="취소" onClick={() => handleSelectCancelExpert()} />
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton handleCloseModal={handleCloseAppReject} />
                                    <ModalTitle title="반려사유 조회" />
                                    <div className="p-4 sm:p-6">
                                        {/* <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">반려사유 조회</h1> */}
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
        </>
    );
};

export default AppConsultManagerListTable;
