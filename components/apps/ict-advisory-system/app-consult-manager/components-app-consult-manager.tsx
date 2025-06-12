'use client';

import { IRootState } from '@/store';
import { Dialog, Tab, TabGroup, TabList, TabPanel, TabPanels, Transition } from '@headlessui/react';
import { Fragment, ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';

import { AdvisoryStatus } from '@/components/apps/ict-advisory-system/static-common/advisory-status/advisory-status';
import { RegionStatic } from '@/components/apps/ict-advisory-system/static-common/region-static/region-static';
import { CreateFormButton, DeleteFormButton, ListFormButton, SecondaryFormButton, UpdateFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton, UnderlineButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import { FormField, FormLabel } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import {
    CnsutIdRequestDTO,
    CnsutsExcelRequestDTO,
    CreateCnsutMngRequestDTO,
    CreateScheduleRequestDTO,
    DeleteCnsutSchedulesRequestDTO,
    GetAllMainCateRequestDTO,
    GetCnsutAppRequestDTO,
    GetCnsutExpertsRequestDTO,
    GetScheduleRequestDTO,
    UpdateCnsutAppRequestDTO,
    UpdateCnsutMngRequestDTO,
    UpdateCnsutSchedulesRequestDTO,
    UpdateCnsutStatusRequestDTO,
    UpdateScheduleRequestDTO,
} from '@/types/advisorySystem/parameters';
import {
    CnsutApps,
    CnsutSchedules,
    GetAdminManagersResponse,
    GetAllMainCateResponse,
    GetCnsutAppDetailResponse,
    GetCnsutCompDetailResponse,
    GetCnsutsAppStatisticsResponse,
    GetScheduleResponse,
    RecognizedExperts,
    TotalExperts,
} from '@/types/advisorySystem/types';
import { CreateCnsutMngSchema, CreateCnsutMngType, CreateCmsScheduleReqDTO, CreateCmsScheduleReqDTOType, UpdateCmsScheduleType, CreateCmsScheduleSchema, UpdateCmsScheduleSchema, EditApplicationContentType, EditApplicationContentSchema } from '@/types/apps/ict-advisory-system/app-consult-manager/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useReactToPrint } from 'react-to-print';
import { DataTableColumn } from 'mantine-datatable';
import { SelectFilter } from '@/components/common/search/select-filter';
import LoadingDialog from '@/components/common/form/Loading';
import PDFViewerDownloader from '@/components/common/PDFController/PDFController';
import { cnsutMethodOptions } from '@/utils/option';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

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
        label: '기업정보',
        status: 0
    },
    {
        label: '신청내용',
        status: 0
    },
    {
        label: '자문관리',
        status: 387
    },
];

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

const defaultCnsutMng = {
    cate: 0,
    adminId: '',
    adminNotes: '',
    approvalDate: '',
}

const defaultScheduleReq: CreateScheduleRequestDTO & UpdateCnsutSchedulesRequestDTO & GetScheduleResponse = {
    cnsutId: 0,
    scheduleId: 0,
    title: '',
    stdScheduleStart: '',
    startTime: '00:00',
    endTime: '00:00',
    launchFlag: 'N',
    potShowFlag: 'Y',
    place: '',
    expertId: 0,
    lunchFlag: 'N',
    compId: 0,
    compNm: '',
    applicationTitle: '',
    expertName: '',
    progressStatus: 0,
    progressStatusName: '',
    cnsutFee: 0,
    type: 0,
}

const defaultAppContent = {
    cnsutId: 0,
    applicationTitle: '',
    applicationBackground: '',
    requestDetails: '',
    targetTechStd: '',
    ongoingGovProjects: '',
    desiredDateFirst: '',
    desiredDateSecond: '',
    expectedParticipantsCnt: 0,
}

let fixedFilters = defaultFilters;

const AppConsultManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const { toast } = useToast();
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

    const [files, setFiles] = useState<any[]>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState<boolean>(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [selectedRowData, setSelectedRowData] = useState<any>({});

    const [cnsutMngCreate, setCnsutMngCreate] = useState(false);
    const [cnsutMngRequest, setCnsutMngRequest] = useState<CreateCnsutMngRequestDTO | UpdateCnsutMngRequestDTO>({
        managementId: 0,
        cate: 788,
        adminId: '',
        adminNotes: '',
        cnsutId: 0,
        approvalDate: '',
        deleteFiles: [],
    });

    const [cnsutScheduleRequest, setCnsutScheduleRequest] = useState<CreateScheduleRequestDTO & UpdateScheduleRequestDTO & GetScheduleResponse>(defaultScheduleReq);

    const [modal, setModal] = useState(false); // 신청내용
    const [modal2, setModal2] = useState(false); // 반려사유 입력
    const [modal3, setModal3] = useState(false); // 자문일정 추가
    const [modal4, setModal4] = useState(false); // 반려사유 조회
    const [modal5, setModal5] = useState(false); // 전문가 조회

    const [isStopConsultModalOpen, setIsStopConsultModalOpen] = useState(false);
    const [isRejectConsultModalOpen, setIsRejectConsultModalOpen] = useState(false);
    const [isApproveConsultModalOpen, setIsApproveConsultModalOpen] = useState(false);
    const [isApproveConsultManagerModalOpen, setIsApproveConsultManagerModalOpen] = useState(false);
    const [isCreateScheduleModalOpen, setIsCreateScheduleModalOpen] = useState(false);
    const [isUpdateScheduleModalOpen, setIsUpdateScheduleModalOpen] = useState(false);
    const [isUpdateFinishScheduleModalOpen, setIsUpdateFinishScheduleModalOpen] = useState(false);
    const [isUpdateFinishRollbackScheduleModalOpen, setIsUpdateFinishRollbackScheduleModalOpen] = useState(false);
    const [isDeleteScheduleModalOpen, setIsDeleteScheduleModalOpen] = useState(false);
    const [isSaveConsultModalOpen, setIsSaveConsultModalOpen] = useState(false);
    const [isSaveConsultResultModalOpen, setIsSaveConsultResultModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [selectedSchedule, setSelectedSchedule] = useState<CnsutSchedules | null>(null);

    const [radioValue, setRadioValue] = useState('접수대기');
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

    const [cnsutsAppStatistics, setCnsutsAppStatistics] = useState<GetCnsutsAppStatisticsResponse>(defaultCnsutsAppStatistics);

    const [cnsutAppContent, setCnsutAppContent] = useState<EditApplicationContentType>(defaultAppContent);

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
        postGetCnsutSchedules,
        postUpdateCnsutSchedules,
        postDeleteCnsutSchedules,
        postGetSchedule,
        postCreateCnsutMng,
        postUpdateCnsutMng,
        postCreateSchedule,
        postGetCnsutExperts,
        postGetRecognizedExperts,
        postGetRegionStatistics,
        getDownloadCnsutExpertsRsltFile,
        getPDFViewerCnsutExpertsRsltFile,
        postGetCnsutsAppStatistics,
        postDownloadCnsutExcel,
        postUpdateSchedule,
        postUpdateCnsutApp,
    } = useApiAdvisorySystem();

    const cols = [
        { accessor: 'compName', title: '기업명' },
        { accessor: 'applicationTilte', title: '신청주제' },
        { accessor: 'adminName', title: '담당관리자' },
    ];

    const yearCols: { accessor: string; title: string }[] = [];
    const currentYear = new Date().getFullYear();
    yearCols.push({ accessor: '', title: '전체연도' });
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
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [selectedCnsutProcessStatus, setSelectedCnsutProcessStatus] = useState<number>(0);
    
    const [isEditSchedule, setIsEditSchedule] = useState(false);

    const columns2 = [
        {
            accessor: 'rowNum',
            title: '번호',
            // sortable: false,
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>자문주제</div>,
            width: 350,
            textAlign: 'left',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.title}</div>,
        },
        {
            accessor: 'startDate',
            title: '자문일정',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.startDate ? new Date(row.startDate).toISOString().split('T')[0] : ''}</div>,
        },
        {
            accessor: 'cnsutTime',
            title: '자문시간',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.cnsutTime}</div>,
        },
        {
            accessor: 'place',
            title: '자문장소',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'expertName',
            title: '전문가',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.expertName}</div>,
        },
        {
            accessor: 'progressStatusName',
            title: '진행상황',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.progressStatusName}</div>,
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        text="삭제"
                        onClick={() => {
                            setSelectedSchedule(row);
                            setIsDeleteScheduleModalOpen(true);
                        }}
                        disabled={row.progressStatusName !== '자문진행중'}
                    />
                    
                    <EditButton
                        text={row.progressStatusName === "자문진행중" ? "수정" : "상세보기"}
                        onClick={() => {
                            setSelectedSchedule(row);
                            handleClickEditSchedule(row);
                        }}
                    />

                    {row.progressStatus === 335 ? (
                        <EditButton
                            text="완료 취소"
                            onClick={() => {
                                setSelectedSchedule(row);
                                setIsUpdateFinishRollbackScheduleModalOpen(true);
                            }}
                        />
                    ) : (
                        <EditButton
                            text="자문완료"
                            onClick={() => {
                                setSelectedSchedule(row);
                                setIsUpdateFinishScheduleModalOpen(true);
                            }}
                            disabled={row.progressStatusName !== '자문진행중'}
                        />   
                    )}
                    

                    
                </div>
            ),
        },
    ] as DataTableColumn<CnsutSchedules>[];

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'compName',
            title: '기업명',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <UnderlineButton
                    onClick={() => {
                        setSelectedRowData(row);
                        handleClickAppDetail(row);
                    }}
                    text={row.compName as ReactNode}
                    className="cursor-pointer whitespace-pre-wrap break-keep text-blue-500 underline hover:text-blue-700"
                />
            ),
        },
        {
            accessor: 'applicationTitle',
            title: <div style={{ textAlign: 'center' }}>신청주제</div>,
            width: 350,
            textAlign: 'left',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.applicationTitle}</div>,
        },
        {
            accessor: 'createdDate',
            title: '신청일',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="text-center">{new Date(row.createdDate).toISOString().split('T')[0]}</div>,
        },
        {
            accessor: 'startDate',
            title: '자문일시',
            width: 200,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.startDate ? row.startDate.replace('T', ' ').slice(0, -3) : ''}</div>,
        },
        {
            accessor: 'statusNm',
            title: '신청상태',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'progressStatusNm',
            title: '진행상태',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'scheduleCnt',
            title: '자문횟수',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'cateNm',
            title: '자문구분',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep text-center">{row.cnsutCateResDTOList.length > 0 ? row.cnsutCateResDTOList.map((cate) => cate.cateNm).join(', ') : ''}</div>
            ),
        },
        {
            accessor: 'etc',
            title: '비고',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div
                    className={row.status === 389 ? 'cursor-pointer whitespace-pre-wrap break-keep text-blue-600 hover:text-blue-800' : ''}
                    onClick={() => {
                        handleClickAppReject(row);
                    }}
                >
                    {row.status === 389 ? ('비고' as ReactNode) : ''}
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
    ] as DataTableColumn<CnsutApps>[];

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        register,
        reset,
    } = useForm<CreateCnsutMngType>({
        resolver: zodResolver(CreateCnsutMngSchema),
        defaultValues: defaultCnsutMng,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const {
        handleSubmit: handleSubmitAppContent,
        formState: { errors: errorsAppContent },
        setValue: setValueAppContent,
        register: registerAppContent,
        reset: resetAppContent,
        getValues: getValuesAppContent,
    } = useForm<EditApplicationContentType>({
        resolver: zodResolver(EditApplicationContentSchema),
        defaultValues: defaultAppContent,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const {
        handleSubmit: handleSubmitSchedule,
        formState: { errors: errorsSchedule },
        setValue: setValueSchedule,
        register: registerSchedule,
        reset: resetSchedule,
    } = useForm<CreateCmsScheduleReqDTOType & UpdateCmsScheduleType>({
        resolver: zodResolver(isEditSchedule ? UpdateCmsScheduleSchema : CreateCmsScheduleSchema),
        defaultValues: defaultScheduleReq,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit((data) => {
        setIsApproveConsultManagerModalOpen(true);
    }, (error) => {
        console.log('error', error);
    });

    const onSubmitAppContent = handleSubmitAppContent(async (data) => {
        // console.log('data', data);

        let reqDTO: UpdateCnsutAppRequestDTO = {
            cnsutId: data.cnsutId,
            applicationTitle: data.applicationTitle,
            desiredDateFirst: data.desiredDateFirst,
            desiredDateSecond: data.desiredDateSecond,
            expectedParticipantsCnt: data.expectedParticipantsCnt,
            applicationBackground: data.applicationBackground,
            requestDetails: data.requestDetails,
            targetTechStd: data.targetTechStd,
            ongoingGovProjects: data.ongoingGovProjects,
        };

        await postUpdateCnsutApp(reqDTO).then(() => {
            toast({
                title: 'Save Success',
                description: '자문 내용이 저장되었습니다.'
            });
        })
        
        setIsSaveConsultModalOpen(false);


        
        

    }, (error) => {
        console.log('error', error);
        toast({
            title: 'Save Failed',
            description: '자문 내용 저장에 실패했습니다.',
            variant: "destructive",
        });
        setIsSaveConsultModalOpen(false);

    });

    const onSubmitSchedule = handleSubmitSchedule((data) => {
        if (isEditSchedule) {
            setIsUpdateScheduleModalOpen(true);
        } else {
            setIsCreateScheduleModalOpen(true);
        }
    }, (error) => {
        console.log('error', error);
    });

    const column_recognized_experts = [
        {
            accessor: 'expertName',
            title: '전문가 이름',
            width: 200,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-words">{row.expertName}</div>,
        },
        {
            accessor: 'workPlace',
            title: '소속',
            width: 200,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-words">{row.workPlace}</div>,
        },
        {
            accessor: 'mainCateList',
            title: '전문분야',
            width: 300,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep text-center">
                    {row.mainCateList?.map((item, index) => (
                        <span key={index}>{item.mainCateNm}</span>
                    ))}
                </div>
            ),
        },
        {
            accessor: 'check',
            title: '선택',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center">
                    <EditButton text="선택" onClick={() => handleSelectExpert(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<TotalExperts>[];

    const column_all_experts = [
        {
            accessor: 'expertName',
            title: '전문가 이름',
            width: 200,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-words">{row.expertName}</div>,
        },
        {
            accessor: 'workPlace',
            title: '소속',
            width: 200,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-words">{row.workPlace}</div>,
        },
        {
            accessor: 'mainCateList',
            title: '전문분야',
            width: 300,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep text-center">
                    {row.mainCateList?.map((item, index) => (index === row.mainCateList.length - 1 ? <span key={index}>{item.mainCateNm}</span> : <span key={index}>{item.mainCateNm}, </span>))}
                </div>
            ),
        },
        {
            accessor: 'check',
            title: '선택',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center">
                    <EditButton text="선택" onClick={() => handleSelectExpert(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<TotalExperts>[];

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
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFilters.cnsutDate = '';
        fetchCnsutAppData();
    }, []);

    const resetCnsutAppDetail = (data: any) => {
        if(data){
            setCnsutAppDetail(data);
            resetAppContent({...data, desiredDateFirst: format(data.desiredDateFirst, 'yyyy-MM-dd'), desiredDateSecond: format(data.desiredDateSecond, 'yyyy-MM-dd')});
            setCnsutAppContent(data);
        }else{
            setCnsutAppDetail(null);
            resetAppContent({...defaultAppContent, desiredDateFirst: format(defaultAppContent.desiredDateFirst, 'yyyy-MM-dd'), desiredDateSecond: format(defaultAppContent.desiredDateSecond, 'yyyy-MM-dd')});
            setCnsutAppContent(defaultAppContent);
        }
    }

    const fetchCnsutAppDataDetail = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postGetCnsutAppDetail(reqDTO);
            // setCnsutAppDetail(response);
            resetCnsutAppDetail(response);
        } catch (error) {
            console.log('Error:', error);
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
            console.log('Error:', error);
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
            console.log('Error:', error);
        }
    };

    const fetchCnsutSchedules = useCallback(async (cnsutId: number) => {
        if(!selectedCnsutApp || selectedCnsutApp.status !== 387){
            return;
        }
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postGetCnsutSchedules(reqDTO, cnsutSchedulesPage - 1, pageSize);
            setCnsutSchedules(response.content);
            setCnsutSchedulesTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    }, [cnsutSchedulesPage, pageSize, selectedCnsutApp]);


    const handleClickEditSchedule = async (row: CnsutSchedules) => {
        setIsEditSchedule(true);
        await handleGetCnsutSchedules(row);
    }

    const handleGetCnsutSchedules = async (row: CnsutSchedules) => {
        let reqDTO: GetScheduleRequestDTO = {
            cnsutId: row.cnsutId,
            scheduleId: row.scheduleId,
        };
        
        try {
            const response = await postGetSchedule(reqDTO);
            setCnsutScheduleRequest({...defaultScheduleReq, ...response,type:response.typeCd,cnsutFee: Number(response?.cnsutFee || 0)});
            resetSchedule({...defaultScheduleReq, ...response,type:response.typeCd,cnsutFee: Number(response?.cnsutFee || 0)});
        } catch (error) {
            console.log('Error:', error);
        }
        setModal3(true);
    }

    const handleUpdateCnsutSchedules = async (cnsutId: number) => {
        setIsUpdateScheduleModalOpen(false);
        setIsLoading(true);

        let reqDTO: UpdateCnsutSchedulesRequestDTO = {
            cnsutId: cnsutId,
            scheduleId: cnsutScheduleRequest.scheduleId,
            title: cnsutScheduleRequest.title,
            stdScheduleStart: cnsutScheduleRequest.stdScheduleStart,
            startTime: cnsutScheduleRequest.startTime,
            endTime: cnsutScheduleRequest.endTime,
            lunchFlag: cnsutScheduleRequest.lunchFlag,
            potShowFlag: cnsutScheduleRequest.potShowFlag || "Y",
            place: cnsutScheduleRequest.place,
            expertId: cnsutScheduleRequest.expertId,
            type: cnsutScheduleRequest.type,
            cnsutFee: cnsutScheduleRequest.cnsutFee,
        };

        try {
            await postUpdateCnsutSchedules(reqDTO);
            await fetchCnsutSchedules(cnsutId);
        } catch (error) {
            console.log('Error:', error);
        }
        handleCloseCreateSchedule();
        setIsLoading(false);
    }

    const handleDeleteSchedule = async (cnsutId: number) => {
        setIsDeleteScheduleModalOpen(false);
        setIsLoading(true);

        let reqDTO: DeleteCnsutSchedulesRequestDTO = {
            cnsutId: cnsutId,
            scheduleId: selectedSchedule?.scheduleId || 0,
        };

        try {
            await postDeleteCnsutSchedules(reqDTO);
            await fetchCnsutSchedules(cnsutId);
        } catch (error) {
            console.log('Error:', error);
        }
        setIsLoading(false);
    }
    

    const fetchAdminManagers = async () => {
        try {
            const response = await postGetAdminManagers();
            setAdminManagers(response);
            console.log('response', response);
        } catch (error) {
            console.log('Error:', error);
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
                    managementId: response.managementId,
                    cate: response.cateId,
                    adminId: response.adminId,
                    adminNotes: response.adminNote,
                    cnsutId: cnsutId,
                    approvalDate: response.approvalDate,
                });
                if (response.cnsutMngAttaFileList?.length > 0) {
                    setFiles(response.cnsutMngAttaFileList);
                } else {
                    setFiles([]);
                }

                setCnsutMngCreate(false);

                setValue('cate', response.cateId);
                setValue('adminId', response.adminId);
                setValue('adminNotes', response.adminNote);
                setValue('approvalDate', response.approvalDate);
            } else {
                handleInitCnsutMngRequest(cnsutId);
                setCnsutMngCreate(true);
            }
        } catch (error) {
            console.log('Error:', error);
        }

        setValue('cnsutId', cnsutId);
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
            console.log('Error:', error);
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
            console.log('Error:', error);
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
            console.log('Error:', error);
        }
    };

    const createCnsutMng = async (file: File | null) => {
        setCnsutMngCreate(false);

        let reqDTO: CreateCnsutMngRequestDTO = cnsutMngRequest;

        reqDTO.approvalDate = reqDTO.approvalDate?.split('T')[0];

        try {
            if (file) {
                const response = await postCreateCnsutMng(reqDTO, file);
            } else {
                const response = await postCreateCnsutMng(reqDTO);
            }
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const updateCnsutMng = async (files) => {
        setCnsutMngCreate(false);

        let reqDTO: UpdateCnsutMngRequestDTO = {
            managementId: cnsutMngRequest.managementId,
            cate: cnsutMngRequest.cate,
            adminId: cnsutMngRequest.adminId,
            adminNotes: cnsutMngRequest.adminNotes,
            cnsutId: cnsutMngRequest.cnsutId,
            deleteFiles: deleteFileIds,
        };

        try {
            const response = await postUpdateCnsutMng(reqDTO, files);
        } catch (error) {
            console.log('Error:', error);
        }
    };



    const CreateSchedule = async () => {
        let reqDTO: CreateScheduleRequestDTO = {
            cnsutId: cnsutScheduleRequest.cnsutId,
            title: cnsutScheduleRequest.title,
            stdScheduleStart: cnsutScheduleRequest.stdScheduleStart,
            startTime: cnsutScheduleRequest.startTime,
            endTime: cnsutScheduleRequest.endTime,
            launchFlag: cnsutScheduleRequest.launchFlag,
            place: cnsutScheduleRequest.place,
            expertId: cnsutScheduleRequest.expertId,
            potShowFlag: cnsutScheduleRequest.potShowFlag || "Y",
            cnsutFee: cnsutScheduleRequest.cnsutFee,
            type: cnsutScheduleRequest.type,
        
        };
        try {
            const response = await postCreateSchedule(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
        setModal3(false);
        setSelectedExpert(null);
    };

    
    const UpdateSchedule = async (row: CnsutSchedules | null, status: number) => {
        setIsUpdateFinishScheduleModalOpen(false);
        if (!row) return;
        setIsLoading(true);

        let reqDTO: UpdateScheduleRequestDTO = {
            scheduleId: row.scheduleId,
            progressStatus: status,
        };
        try {
            const response = await postUpdateSchedule(reqDTO);
            fetchCnsutSchedules(selectedCnsutApp.cnsutId);
        } catch (error) {
            console.log('Error:', error);
        }
        setSelectedSchedule(null);
        setIsLoading(false);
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
            console.log('Error:', error);
        }
    };

    const handleSetFileDeleteIds = (fileId: number) => {
        setDeleteFileIds([...deleteFileIds, fileId]);
        setFiles((prevFiles) => prevFiles.filter((file: any) => file.mgnFileId !== fileId));
    };

    const downloadCnsutUnitExcel = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        setIsLoading(true);
        try {
            const response = await postDownloadCnsutUnitExcel(reqDTO);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '자문신청내용.xlsx';
            }
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.log('Error:', error);
        }
        setIsLoading(false);
    };

    const downloadCnsutCompExcel = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        setIsLoading(true);
        try {
            const response = await postDownloadCnsutCompExcel(reqDTO);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '기업정보.xlsx';
            }
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.log('Error:', error);
        }
        setIsLoading(false);
    };

    const downloadCnsutExcel = async () => {
        let reqDTO: CnsutsExcelRequestDTO = {
            compName: fixedFilters.compName,
            applicationTitle: fixedFilters.applicationTitle,
            adminName: fixedFilters.adminName,
            cnsutDate: fixedFilters.cnsutDate,
        };

        setIsLoading(true);
        try {
            const response = await postDownloadCnsutExcel(reqDTO);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '자문신청관리.xlsx';
            }
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.log('Error:', error);
        }
        setIsLoading(false);
    };

    const downloadFile = async (fileId: number) => {
        setIsLoading(true);
        try {
            const response = await getDownloadCnsutExpertsRsltFile(fileId);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob); //
            const a = document.createElement('a');
            a.href = url;
            a.download = response.fileName || "설명자료.pdf";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        } catch (error) {
            console.log('Error:', error);
        }
        setIsLoading(false);
    };

    const handleCnsutAppSearch = () => {
        setPage(1);
        setCnsutAppSearch(cnsutAppSearch);
        fetchCnsutAppData();
        setCheckedCnsutApps([]);
    };

    const handleClickAppDetail = async (cnsutApp: CnsutApps) => {
        try {
            await fetchCnsutAppDataDetail(cnsutApp.cnsutId);
            await fetchCnsutCompDetail(cnsutApp.cnsutId);
            // await fetchCnsutSchedules(cnsutApp.cnsutId);
            await fetchCnsutMng(cnsutApp.cnsutId);
            await fetchAdminManagers();
            await fetchAllMainCateData();
            handleInitCnsutScheduleRequest(cnsutApp.cnsutId);

        } catch (error) {
            console.log('Error:', error);
        }

        setSelectedCnsutProcessStatus(cnsutApp.progressStatus);
        setSelectedCnsutApp(cnsutApp);

        setModal(true);
    };

    const handleCloseAppDetail = () => {
        setModal(false);
        setTimeout(() => {
            setSelectedCnsutApp(null);
            // setCnsutAppDetail(null);
            resetCnsutAppDetail(null);
            setCnsutSchedules([]);
            setCnsutSchedulesPage(1);
            setFiles([]);
            setDeleteFileIds([]);
            handleInitCnsutMngRequest();
            reset();
        }, 200);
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
        setCnsutScheduleRequest(defaultScheduleReq);
        resetSchedule(defaultScheduleReq);
    };

    const handleCreateCnsutMng = async () => {
        setIsApproveConsultManagerModalOpen(false);
        setIsLoading(true);

        if (files.length > 0) {
            await createCnsutMng(files[0]);
        } else {
            await createCnsutMng(null);
        }
        setCnsutMngCreate(false);
        setIsLoading(false);
        // if (selectedCnsutApp) {
        //     await fetchCnsutMng(selectedCnsutApp.cnsutId);
        //     handleInitCnsutMngRequest(selectedCnsutApp.cnsutId);
        // }
        // setFiles([]);
    };

    const handleUpdateCnsutMng = async () => {
        setIsApproveConsultManagerModalOpen(false);
        setIsLoading(true);

        await updateCnsutMng(files);
        if (selectedCnsutApp) {
            await fetchCnsutMng(selectedCnsutApp.cnsutId);
            // handleInitCnsutMngRequest(selectedCnsutApp.cnsutId);
        }
        // setFiles([]);

        setDeleteFileIds([]);
        setIsLoading(false);
    };

    const handleUpdateCnsutStatus = async (status: number, rejectReason: string | null) => {
        if (status === 390) {
            setIsStopConsultModalOpen(false);
            setIsLoading(true);
            setModal2(false);
            setModal3(false);
            // handleClickAppDetail(selectedRowData);
        } else if (status === 389) {
            setIsLoading(true);
            setIsRejectConsultModalOpen(false);
            setModal2(false);
            // setModal(false);
            // handleClickAppDetail(selectedRowData);
        } else if (status === 387) {
            setIsLoading(true);
            setIsApproveConsultModalOpen(false);
            // setModal(false);
            selectedRowData.progressStatus = 822;
            handleClickAppDetail(selectedRowData);
        }

        try {
            await updateCnsutStatus(cnsutAppDetail.cnsutId, status, rejectReason);
            // handleCloseAppDetail();
        } catch (error) {
            console.log('Error:', error);
        }

        await fetchCnsutAppData();
        
        if (status === 390 || status === 389) {
            handleCloseAppDetail();
        };

        setRejectReason('');
        setIsLoading(false);
    };

    const handleClickAddSchedule = () => {
        setCnsutScheduleRequest({
            ...defaultScheduleReq,
            cnsutId: selectedCnsutApp?.cnsutId || 0,
            title: '',
            stdScheduleStart: '',
            startTime: '00:00',
            endTime: '00:00',
            launchFlag: 'N',
            place: '',
            expertId: 0,
        });
        setValueSchedule('cnsutId', selectedCnsutApp?.cnsutId || 0);
        setValueSchedule('startTime', '00:00');
        setValueSchedule('endTime', '00:00');
        setModal3(true);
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
        setIsCreateScheduleModalOpen(false);
        setIsLoading(true);

        setModal3(false);

        await CreateSchedule();
        await fetchCnsutAppData();
        if (selectedCnsutApp) {
            await fetchCnsutSchedules(selectedCnsutApp.cnsutId);
            handleInitCnsutScheduleRequest(selectedCnsutApp.cnsutId);
        }
        setIsLoading(false);
    };

    const handleCloseCreateSchedule = () => {
        // setTimeout(() => {
        //     // handleInitCnsutScheduleRequest(selectedCnsutApp?.cnsutId || 0);
        //     resetSchedule({});
        // }, 200);
        resetSchedule(defaultScheduleReq);
        setSelectedExpert(null);
        setIsEditSchedule(false);
        setModal3(false);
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
        setValueSchedule('expertId', expert.expertId);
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
        fixedFilters.cnsutDate = filters.cnsutDate;
        fetchCnsutAppData();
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
        fetchCnsutExpertsData();
    }, [pageExpertsList]);

    useEffect(() => {
        fetchCnsutRecognizedExpertsData();
    }, [pageRecognizedExpertsList]);

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setCnsutMngRequest((prev) => ({ ...prev, [id]: value }));
    };

    const handleChangeAppContent = (e: any) => {
        const { id, value } = e.target;
        setCnsutAppContent((prev) => ({ ...prev, [id]: value }));
    };

    useEffect(() => {
        if (modal2) {
            setRejectReason('');
        }
    }, [modal2]);

    useEffect(() => {
        if (selectedCnsutApp) {
            // console.log(selectedCnsutApp);
            fetchCnsutSchedules(selectedCnsutApp.cnsutId);
        }
    }, [selectedCnsutApp]);

    const calculateConsultTime = (startTime: string, endTime: string) => {
        const [startHour, startMinute] = startTime.split(':').map(Number);
        const [endHour, endMinute] = endTime.split(':').map(Number);
        
        const startTotalMinutes = startHour * 60 + startMinute;
        const endTotalMinutes = endHour * 60 + endMinute;

        const diffMinutes = endTotalMinutes - startTotalMinutes;

        const hours = Math.floor(diffMinutes / 60);

        return hours;
    }

    const calculateConsultFee = useCallback((startTime: string, endTime: string, type: number=cnsutScheduleRequest.type) => {
        // 시간 문자열을 분으로 변환
        const hours = calculateConsultTime(startTime, endTime);

        let fee = 0;
        
        if (type === 723) { // 대면자문
            if (hours === 1) {
                fee = 200000; // 1시간: 200,000원
            } else if (hours >= 2 && hours <= 4) {
                fee = 200000 + (hours - 1) * 150000; // 2~4시간: 첫 1시간 200,000원 + 추가 시간당 150,000원
            } else if (hours > 4) {
                fee = 200000 + (hours - 1) * 150000; // 4시간 초과시에도 4시간까지만 계산
            }
        } else if (type === 724) { // 서면자문
            fee = 100000; // 서면자문: 1건당 100,000원
        }

        // 시간이 변경될 때마다 비용 업데이트
        setCnsutScheduleRequest((prev) => ({
            ...prev,
            cnsutFee: fee
        }));
        setValueSchedule('cnsutFee', fee);
    }, [cnsutScheduleRequest.type]);

    const handleChangeType = useCallback((value: string) => {
        setCnsutScheduleRequest((prev) => ({
            ...prev,
            type: Number(value)
        }));
        setValueSchedule('type', Number(value));
        calculateConsultFee(cnsutScheduleRequest.startTime, cnsutScheduleRequest.endTime, Number(value));
    }, [cnsutScheduleRequest.startTime, cnsutScheduleRequest.endTime]);

    return (
        <>
            <div className="panel mt-0">
                <>
                    <div className="mb-6 gap-6 md:flex">
                        {/* 왼쪽 검색 필터 영역 (3) */}
                        <div className="md:w-3/4">
                            <SearchFilter
                                onSearch={handleSearch}
                                onReset={resetFilters}
                                initialFilters={defaultFilters}
                                additionalComponent={<SecondaryFormButton type="button" text="다운로드" onClick={() => downloadCnsutExcel()} />}
                            >
                                <SelectFilter
                                    label="자문연도"
                                    value={filters.cnsutDate}
                                    onChange={(value) => setFilters({ ...filters, cnsutDate: value })}
                                    options={yearCols.map((year) => ({ value: year.accessor, label: year.title }))}
                                    selectMinWidth=''
                                />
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

                        <AdvisoryStatus cnsutsAppStatistics={cnsutsAppStatistics} filters={filters} />
                    </div>

                    <DataTableWrapper columns={columns} data={cnsutAppList} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />
                </>
            </div>

            <RegionStatic />

            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={handleCloseAppDetail}>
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
                                <Dialog.Panel as="div" className="panel my-8 min-w-[60rem] overflow-hidden rounded-lg border-0 p-4 text-black dark:text-white-dark md:p-6">
                                    <ModalCloseButton handleCloseModal={handleCloseAppDetail} />
                                    <ModalTitle title="신청자문관리" />
                                    <TabGroup>
                                        <div className="overflow-x-auto">
                                            <TabList className="flex flex-nowrap border-b border-white-light dark:border-[#191e3a]">
                                                {menuTabs.filter((item) => item.status === 0 || item.status === selectedCnsutApp?.status).map((item, i) => (
                                                    <Tab as={Fragment} key={`tab-ict-${i}`}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`${
                                                                    selected ? '!border-white-light !border-b-white text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                                                } 
                                        -mb-[1px] block whitespace-nowrap border border-transparent p-2 text-sm hover:text-primary dark:hover:border-b-black sm:p-2 sm:text-base`}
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
                                                <div className="pt-4">
                                                    <div className="max-w-full overflow-x-auto">
                                                        <div className="w-full">
                                                            <div className="border" ref={contentRef}>
                                                                <div className="grid grid-cols-1 divide-y">
                                                                    <div className="flex">
                                                                        <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-medium">기업현황</div>
                                                                        <div className="w-full flex-1">
                                                                            <div className="grid grid-cols-1 divide-y">
                                                                                {[
                                                                                    { label: '기업명', value: cnsutCompDetail?.compName || '' },
                                                                                    { label: '설립연도', value: `${cnsutCompDetail?.estbYear}년` || ' 년' },
                                                                                    { label: '전년도 매출액', value: cnsutCompDetail?.salesAmountNm || '' },
                                                                                    { label: '상시종업원수', value: cnsutCompDetail?.employeeStatusNm || '' },
                                                                                    { label: '홈페이지', value: cnsutCompDetail?.url || '' },
                                                                                    { label: '주요제품/서비스', value: cnsutCompDetail?.service || '' },
                                                                                    { label: '주소', value: cnsutCompDetail?.addr || '' },
                                                                                ].map(({ label, value }, index) => (
                                                                                    <div key={index} className="flex">
                                                                                        <div className="w-56 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                                        <div className="flex-1 p-2">{value}</div>
                                                                                    </div>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                     </div>
                                                                     <div className="flex">
                                                                    <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-medium">대표담당자</div>
                                                                        <div className='flex flex-col flex-1'>
                                                                        <div className="flex ">
                                                                            <div className="flex w-24 flex-shrink-0 items-center border-r bg-gray-100 p-2 text-center font-medium">
                                                                                인적사항
                                                                            </div>
                                                                            <div className="w-full flex-1">
                                                                                <div className="grid grid-cols-1 divide-y">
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
                                                                                        <div key={index} className="flex">
                                                                                            <div className="w-32 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                                            <div className="flex-1 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                                
                                                                            </div> 
                                                                        </div>
                                                                        <div className="flex items-stretch border-t">
                                                                            <div className="flex w-56 flex-shrink-0 items-center border-r bg-gray-100 p-2 font-medium">
                                                                                제품/서비스 설명자료
                                                                            </div>
                                                                            <div className="w-full p-2">
                                                                                {cnsutCompDetail?.productServiceList?.length ? (
                                                                                    cnsutCompDetail.productServiceList.map((item, index) => (
                                                                                        <PDFViewerDownloader
                                                                                            fileName={item?.fileName}
                                                                                            fileId={item?.fileId || 0}
                                                                                            onView={getPDFViewerCnsutExpertsRsltFile}
                                                                                            onDownload={downloadFile}
                                                                                        />
                                                                                    ))
                                                                                ) : (
                                                                                    <span className="text-gray-500">-</span>
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                        </div>

                                                                            
                                                                        {/* <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-medium">기업정보</div> */}
                                                                       

                                                                            {/* <div className="grid grid-cols-5 divide-x border-t ">
                                                                                <div className="col-span-1 flex items-center bg-gray-100 p-2 font-medium">대표담당자</div>
                                                                                <div className="col-span-4 divide-y">
                                                                                    <div className="flex">
                                                                                        <div className="flex w-24 flex-shrink-0 items-center border-r bg-gray-100 p-2 text-center font-medium">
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
                                                                                                    <div className="w-24 flex-shrink-0 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                                                    <div className="col-span-5 p-2">{value}</div>
                                                                                                </div>
                                                                                            ))}
                                                                                        </div>
                                                                                        
                                                                                    </div>
                                                                                    <div className="flex items-stretch">
                                                                                        <div className="flex w-48 flex-shrink-0 items-center border-r bg-gray-100 p-2 font-medium">
                                                                                            제품/서비스 설명자료
                                                                                        </div>
                                                                                        <div className="w-full p-2">
                                                                                            {cnsutCompDetail?.productServiceList?.length ? (
                                                                                                cnsutCompDetail.productServiceList.map((item, index) => (
                                                                                                    <PDFViewerDownloader
                                                                                                        fileName={item?.fileName}
                                                                                                        fileId={item?.fileId || 0}
                                                                                                        onView={getPDFViewerCnsutExpertsRsltFile}
                                                                                                        onDownload={downloadFile}
                                                                                                    />
                                                                                                ))
                                                                                            ) : (
                                                                                                <span className="text-gray-500">-</span>
                                                                                            )}
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div> */}
                                                                       
                                                                    
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="mt-4 flex items-center justify-end gap-2">
                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
                                                        {/* <SecondaryFormButton type="button" text="다운로드" onClick={() => downloadCnsutCompExcel(cnsutAppDetail?.cnsutId)} /> */}
                                                        <SecondaryFormButton type="button" text="인쇄" onClick={() => reactToPrintFn()} />
                                                    </div>
                                                </div>
                                            </TabPanel>

                                            <TabPanel>
                                                <>
                                                    <div className="pt-4">
                                                        <div className="max-w-full overflow-x-auto">
                                                            <div className="w-full">
                                                                <div className="overflow-hidden rounded-md border" ref={contentRef}>
                                                                    <form onSubmit={onSubmitAppContent}>
                                                                    
                                                                    <div className="grid grid-cols-1">

                                                                    <div className="flex">
                                                                        <div className="w-full flex-1">
                                                                            <div className="grid grid-cols-1 divide-y">
                                                                               
                                                                                {[
                                                                                    { label: '문서번호', value: cnsutAppDetail?.cnsutDocumentNumber || '' },
                                                                                    // { label: '신청목적', value: cnsutAppDetail?.applicationTitle || '' },
                                                                                ].map(({ label, value }, index) => (
                                                                                    <div key={index} className="flex">
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                                        <div className="flex-1 p-2">{value}</div>
                                                                                    </div>
                                                                                ))}
                                                                                <div  className="flex">
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">신청주제</div>
                                                                                        <div className="flex-1 p-2">
                                                                                            <FormField.Input
                                                                                                label=''
                                                                                                minWidth='min-w-0'
                                                                                                value={cnsutAppContent.applicationTitle || ''}
                                                                                                id='applicationTitle'
                                                                                                onChange={(e) => {
                                                                                                    handleChangeAppContent(e);
                                                                                                    setValueAppContent('applicationTitle', e.target.value);
                                                                                                }}
                                                                                                maxLength={100}
                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                <div className="flex">
                                                                                    <div className="w-40 border-r bg-gray-100 p-2 font-medium">자문구분</div>
                                                                                    <div className="flex-1 p-2">
                                                                                    {[
                                                                                            {
                                                                                                options: ['표준적용', '표준개발', '동향파악'],
                                                                                                codes: [347, 348, 349],
                                                                                                name: 'cnsutCate',
                                                                                                value: cnsutAppDetail?.cnsutCateReqDTOList || [],
                                                                                            },
                                                                                        ].map((item, idx) => (
                                                                                            <div className="flex flex-wrap gap-4" key={`cnsutCate-${idx}`}>
                                                                                                {item.options.map((option, index) => (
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
                                                                                                ))}
                                                                                            </div>
                                                                                        ))}
                                                                                    </div>
                                                                                </div>
                                                                                <div className="flex">
                                                                                    <div className="w-40 border-r bg-gray-100 p-2 font-medium">기술구분</div>
                                                                                    <div className="flex-1 p-2">
                                                                                    {[
                                                                                        {
                                                                                            options: allMainCate?.map((item) => item.mainCateNm) || [],
                                                                                            codes: allMainCate?.map((item) => item.mainCateCd) || [],
                                                                                            name: 'mainCate',
                                                                                            value: cnsutAppDetail?.cnsutTechMainCateReqDTOList || [],
                                                                                        },
                                                                                    ].map((item, idx) => (
                                                                                        <div className="flex flex-wrap gap-4" key={`mainCate-${idx}`}>
                                                                                            {item.options.map((option, index) => (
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
                                                                                            ))}
                                                                                        </div>
                                                                                    ))}
                                                                                    </div>
                                                                                </div>
                                                                                <div className="flex">
                                                                                    <div className="w-40 border-r bg-gray-100 p-2 font-medium">세부기술구분</div>
                                                                                    <div className="flex-1 p-2">
                                                                                    {[
                                                                                        {
                                                                                            options: allMainCate?.map((item) => item.mainCateNm) || [],
                                                                                            codes: allMainCate?.map((item) => item.mainCateCd) || [],
                                                                                            name: 'mainCate',
                                                                                            value:
                                                                                                cnsutAppDetail?.cnsutTechMainCateReqDTOList.flatMap((item) => item.cnsutTechSubCateReqDTOS) ||
                                                                                                [],
                                                                                        },
                                                                                    ].map((item, idx) => (
                                                                                        <div className="flex flex-wrap gap-4" key={`mainCate-${idx}`}>
                                                                                            {item.value
                                                                                                // .filter((v) => v.subCateNm !== '기타')
                                                                                                .map((subCate, index) => (
                                                                                                    <label key={index} className="tta-checkbox">
                                                                                                        {subCate.subCateNm }{ subCate.subCateNm==='기타' && (": "+ subCate.etcName) }
                                                                                                        <input
                                                                                                            type="checkbox"
                                                                                                            name={item.name}
                                                                                                            className="form-checkbox cursor-default"
                                                                                                            checked={true}
                                                                                                        />
                                                                                                        <span className="tta-checkbox--checkmark"></span>
                                                                                                    </label>
                                                                                                ))}
                                                                                            {/* {item.value
                                                                                                .filter((v) => v.subCateNm === '기타')
                                                                                                .map((subCate, index) => (
                                                                                                    <label key={index} className="flex min-w-[100px] items-center gap-2">
                                                                                                        <input
                                                                                                            type="checkbox"
                                                                                                            name={item.name}
                                                                                                            className="form-checkbox cursor-default"
                                                                                                            checked={true}
                                                                                                        />
                                                                                                        <span className="">{`${subCate.subCateNm}: ${subCate.etcName}`}</span>
                                                                                                    </label>
                                                                                                ))} */}
                                                                                        </div>
                                                                                    ))}
                                                                                    </div>
                                                                                </div>
                                                                                <div className="flex ">
                                                                            <div className="flex w-40 flex-shrink-0 items-center border-r bg-gray-100 p-2 text-center font-medium">
                                                                                신청사항
                                                                            </div>
                                                                            <div className="w-full flex-1">
                                                                                <div className="grid grid-cols-1 divide-y">
                                                                                {/* {[
                                                                                    {
                                                                                        label: '자문희망일',
                                                                                        value:
                                                                                            cnsutAppDetail?.desiredDateFirst && cnsutAppDetail?.desiredDateSecond
                                                                                                ? `${new Date(cnsutAppDetail.desiredDateFirst).toISOString().split('T')[0]} ~ ${
                                                                                                        new Date(cnsutAppDetail.desiredDateSecond).toISOString().split('T')[0]
                                                                                                    }`
                                                                                                : '',
                                                                                    },
                                                                                    { label: '참석 예정인원', value: cnsutAppDetail?.expectedParticipantsCnt || '' },
                                                                                    // { label: '자문 신청 배경 및 목적', value: cnsutAppDetail?.applicationBackground || '' },
                                                                                    // { label: '자문요청사항', value: cnsutAppDetail?.requestDetails || '' },
                                                                                    // {
                                                                                    //     label: '자문으로 기획 또는 구현하고자 하는 \n기술/제품/서비스 및 관련 표준',
                                                                                    //     value: cnsutAppDetail?.targetTechStd || '',
                                                                                    // },
                                                                                    // { label: '관련하여 추진중인 정부사업', value: cnsutAppDetail?.ongoingGovProjects || '' },
                                                                                ].map(({ label, value }, index) => (
                                                                                        <div key={index} className="flex">
                                                                                            <div className="w-64 border-r bg-gray-100 p-2 font-medium whitespace-pre-line break-keep">{label}</div>
                                                                                            <div className="flex-1 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))} */}
                                                                                    <div  className="flex">
                                                                                        <div className="w-64 border-r bg-gray-100 p-2 font-medium whitespace-pre-line break-keep">자문희망일</div>
                                                                                        <div className="flex-1 p-2 ">
                                                                                            <div className="flex items-center gap-2">
                                                                                            <FormField.DatePicker
                                                                                                label=''
                                                                                                minWidth='min-w-0'
                                                                                                value={cnsutAppContent.desiredDateFirst || ''}
                                                                                                id='desiredDateFirst'
                                                                                                onChange={(value) => {
                                                                                                    const date = format(value, 'yyyy-MM-dd');
                                                                                                    handleChangeAppContent({
                                                                                                        target: {
                                                                                                            id: 'desiredDateFirst',
                                                                                                            value: value,
                                                                                                        },
                                                                                                    });
                                                                                                    setValueAppContent('desiredDateFirst', date);
                                                                                                }}
                                                                                            />
                                                                                            <span className="ml-4 mb-4">~</span>
                                                                                            <FormField.DatePicker
                                                                                                label=''
                                                                                                minWidth='min-w-0'
                                                                                                value={cnsutAppContent.desiredDateSecond || ''}
                                                                                                id='desiredDateSecond'
                                                                                                onChange={(value) => {
                                                                                                    const date = format(value, 'yyyy-MM-dd');   
                                                                                                    handleChangeAppContent({
                                                                                                        target: {
                                                                                                            id: 'desiredDateSecond',
                                                                                                            value: value,
                                                                                                        },
                                                                                                    });
                                                                                                    setValueAppContent('desiredDateSecond', date);
                                                                                                }}
                                                                                            />
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div  className="flex">
                                                                                        <div className="w-64 border-r bg-gray-100 p-2 font-medium whitespace-pre-line break-keep">참석 예정인원</div>
                                                                                        <div className="flex-1 p-2 ">
                                                                                            <div className="flex items-center gap-2">
                                                                                                <FormField.Input
                                                                                                    type='number'
                                                                                                    min={0}
                                                                                                    label=''
                                                                                                    minWidth='min-w-0'
                                                                                                    value={cnsutAppContent.expectedParticipantsCnt || ''}
                                                                                                    id='expectedParticipantsCnt'
                                                                                                    onChange={(e) => {
                                                                                                        handleChangeAppContent(e);
                                                                                                        setValueAppContent('expectedParticipantsCnt', Number(e.target.value));
                                                                                                    }}
                                                                                                />
                                                                                                <span className="mb-4">명</span>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>

                                                                                    <div  className="flex">
                                                                                        <div className="w-64 border-r bg-gray-100 p-2 font-medium whitespace-pre-line break-keep">자문 신청 배경 및 목적</div>
                                                                                        <div className="flex-1 p-2 ">
                                                                                            <FormField.TextArea
                                                                                                label=''
                                                                                                minWidth='min-w-0'
                                                                                                value={cnsutAppContent.applicationBackground || ''}
                                                                                                id='applicationBackground'
                                                                                                onChange={(e) => {
                                                                                                    handleChangeAppContent(e);
                                                                                                    setValueAppContent('applicationBackground', e.target.value);
                                                                                                }}
                                                                                                
                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                    <div  className="flex">
                                                                                        <div className="w-64 border-r bg-gray-100 p-2 font-medium whitespace-pre-line break-keep">자문요청사항</div>
                                                                                        <div className="flex-1 p-2 ">
                                                                                            <FormField.TextArea
                                                                                                label=''
                                                                                                minWidth='min-w-0'
                                                                                                value={cnsutAppContent.requestDetails || ''}
                                                                                                id='requestDetails'
                                                                                                onChange={(e) => {
                                                                                                    handleChangeAppContent(e);
                                                                                                    setValueAppContent('requestDetails', e.target.value);
                                                                                                }}
                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                    <div  className="flex">
                                                                                        <div className="w-64 border-r bg-gray-100 p-2 font-medium whitespace-pre-line break-keep">자문으로 기획 또는 구현하고자 하는 기술/제품/서비스 및 관련 표준</div>
                                                                                        <div className="flex-1 p-2 ">
                                                                                            <FormField.TextArea
                                                                                                label=''
                                                                                                minWidth='min-w-0'
                                                                                                value={cnsutAppContent.targetTechStd || ''}
                                                                                                id='targetTechStd'
                                                                                                onChange={(e) => {
                                                                                                    handleChangeAppContent(e);
                                                                                                    setValueAppContent('targetTechStd', e.target.value);
                                                                                                }}
                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                    <div  className="flex">
                                                                                        <div className="w-64 border-r bg-gray-100 p-2 font-medium whitespace-pre-line break-keep">추진중인 정부사업</div>
                                                                                        <div className="flex-1 p-2 ">
                                                                                            <FormField.TextArea
                                                                                                label=''
                                                                                                minWidth='min-w-0'
                                                                                                value={cnsutAppContent.ongoingGovProjects || ''}
                                                                                                id='ongoingGovProjects'
                                                                                                onChange={(e) => {
                                                                                                    handleChangeAppContent(e);
                                                                                                    setValueAppContent('ongoingGovProjects', e.target.value);
                                                                                                }}
                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                            
                                                                        </div>
                                                                        <div className="flex">
                                                                                    <div className="w-40 border-r bg-gray-100 p-2 font-medium">자문전문가</div>
                                                                                    <div className="flex-1 p-2">
                                                                                        {cnsutAppDetail?.directInput
                                                                                                ? `직접입력: ${cnsutAppDetail?.directInput}`
                                                                                                : cnsutAppDetail?.expertList.map((item) => item.expertNm).join(', ') || '-'}
                                                                                    </div>
                                                                            </div>
                                                                    </div>
                                                                            
                                                                        </div>
                                                                     </div>
                                                                        
                                                                    </div>
                                                                    </form>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
                                                            <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
                                                            {/* <SecondaryFormButton
                                                                type="button"
                                                                text="다운로드"
                                                                onClick={() => cnsutAppDetail?.cnsutId && downloadCnsutUnitExcel(cnsutAppDetail.cnsutId)}
                                                            /> */}
                                                            <SecondaryFormButton type="button" text="인쇄" onClick={() => reactToPrintFn()} />
                                                            <SecondaryFormButton type="button" text="저장" onClick={() => setIsSaveConsultModalOpen(true)} />

                                                            {selectedCnsutProcessStatus === 333 && (
                                                                <>
                                                                    <DeleteFormButton
                                                                        type="button"
                                                                        text="자문반려"
                                                                        onClick={() => {
                                                                            setRejectType(0);
                                                                            setModal2(true);
                                                                        }}
                                                                    />
                                                                </>
                                                            )}

                                                            {(selectedCnsutProcessStatus === 821 || selectedCnsutProcessStatus === 822) && (
                                                                <>
                                                                    <DeleteFormButton
                                                                        type="button"
                                                                        text="자문중단"
                                                                        onClick={() => {
                                                                            setRejectType(1);
                                                                            setModal2(true);
                                                                        }}
                                                                    />
                                                                </>
                                                            )}

                                                            {selectedCnsutProcessStatus == 333 && (
                                                                <>
                                                                    <UpdateFormButton
                                                                        type="button"
                                                                        text="자문승인"
                                                                        // onClick={() => cnsutAppDetail?.cnsutId && handleUpdateCnsutStatus(cnsutAppDetail.cnsutId, 387, null)}
                                                                        onClick={() => setIsApproveConsultModalOpen(true)}
                                                                    />
                                                                </>
                                                            )}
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
                                                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-[40rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                                                            <ModalCloseButton handleCloseModal={() => setModal2(false)} />
                                                                            <ModalTitle title={rejectType === 0 ? '반려사유 입력' : '중단사유 입력'} />
                                                                            {rejectType === 0 ? (
                                                                                <>
                                                                                    <FormField.RejectNote
                                                                                        value={rejectReason}
                                                                                        placeholder="반려사유를 입력하세요."
                                                                                        onChange={(value) => setRejectReason(value)}
                                                                                        maxLength={300}
                                                                                        // error={rejectReason.length === 0 ? '반려사유를 입력하세요.' : ''}
                                                                                    />

                                                                                    <div className="mt-4 flex justify-center sm:mt-6">
                                                                                        <UpdateFormButton
                                                                                            type="button"
                                                                                            text="저장"
                                                                                            onClick={() => {
                                                                                                setIsRejectConsultModalOpen(true);
                                                                                            }}
                                                                                            disabled={rejectReason.length === 0}
                                                                                        />
                                                                                    </div>
                                                                                </>
                                                                            ) : rejectType === 1 ? (
                                                                                <>
                                                                                    {/* <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">중단사유 입력</h1> */}
                                                                                    <FormField.RejectNote
                                                                                        value={rejectReason}
                                                                                        placeholder="중단사유를 입력하세요."
                                                                                        onChange={(value) => setRejectReason(value)}
                                                                                        maxLength={300}
                                                                                        // error={rejectReason.length === 0 ? '반려사유를 입력하세요.' : ''}
                                                                                    />

                                                                                    <div className="mt-4 flex justify-center sm:mt-6">
                                                                                        <UpdateFormButton
                                                                                            type="button"
                                                                                            text="저장"
                                                                                            onClick={() => {
                                                                                                setIsStopConsultModalOpen(true);
                                                                                            }}
                                                                                            disabled={rejectReason.length === 0}
                                                                                        />
                                                                                    </div>
                                                                                </>
                                                                            ) : (
                                                                                <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">유효하지 않은 선택입니다.</h1>
                                                                            )}
                                                                        </Dialog.Panel>
                                                                    </Transition.Child>
                                                                </div>
                                                            </div>
                                                        </Dialog>
                                                    </Transition>
                                                </>
                                            </TabPanel>

                                            <TabPanel>
                                                <div className="pt-5 sm:pt-8">
                                                    <form onSubmit={onSubmit}>
                                                        <div className="mb-4 items-center justify-start gap-4 sm:flex">
                                                            <label htmlFor="active" className={`min-w-[7.5rem] ${FormLabel}`}>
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
                                                                        },
                                                                    ].map((item, idx) => (
                                                                        <div className="flex flex-col md:flex-row md:items-center" key={`cate-${idx}`}>
                                                                            <div className="flex flex-wrap gap-4">
                                                                                {item.options.map((option, index) => (
                                                                                    <label key={index} className="tta-radio">
                                                                                        {option}
                                                                                        <input
                                                                                            type="radio"
                                                                                            {...register('cate')}
                                                                                            value={item.codes[index]}
                                                                                            checked={cnsutMngRequest.cate === item.codes[index]}
                                                                                            onChange={(e) => {
                                                                                                const newValue = parseInt(e.target.value, 10);
                                                                                                setCnsutMngRequest((prev) => ({ ...prev, cate: newValue }));
                                                                                                setValue('cate', newValue, { shouldValidate: true });
                                                                                            }}
                                                                                            
                                                                                        />

                                                                                        <span className="tta-radio--checkmark"></span>
                                                                                    </label>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                                {errors.cate && <p className="text-sm text-red-500">{errors.cate?.message}</p>}
                                                            </div>
                                                        </div>

                                                        <FormField.Input
                                                            label="관리자 기술사항"
                                                            id="adminNotes"
                                                            value={cnsutMngRequest.adminNotes}
                                                            // maxLength={100}
                                                            // placeholder="관리자 기술사항 입력"
                                                            onChange={(e) => {
                                                                handleInputChange(e);
                                                                setValue('adminNotes', e.target.value);
                                                            }}
                                                            count={false}
                                                            // error={errors.adminNotes?.message}
                                                            minWidth="min-w-[7.5rem]"
                                                            // required
                                                        />

                                                        <FormField.Select
                                                            label="담당관리자"
                                                            error={errors.adminId?.message}
                                                            value={cnsutMngRequest.adminId}
                                                            options={adminManagers.map((col) => ({
                                                                label: col.name,
                                                                value: col.memberId,
                                                            }))}
                                                            {...register('adminId')}
                                                            onChange={(value) => {
                                                                setValue('adminId', value);
                                                                setCnsutMngRequest((prev) => ({ ...prev, adminId: value }));
                                                            }}
                                                            minWidth="min-w-[7.5rem]"
                                                            required
                                                        />

                                                        <FormField.DatePicker
                                                            label="신청접수 승인일"
                                                            value={cnsutMngRequest.approvalDate}
                                                            onChange={(date) => {
                                                                setCnsutMngRequest((prev) => ({ ...prev, approvalDate: date }));
                                                                setValue('approvalDate', date);
                                                            }}
                                                            required
                                                            minWidth="min-w-[7.5rem]"
                                                            readOnly={!cnsutMngCreate}
                                                            error={errors.approvalDate?.message}
                                                        />

                                                        <FormField.FileAttachmentForm
                                                            label="첨부파일"
                                                            files={files}
                                                            setFiles={setFiles}
                                                            activeDeleteFile={activeDeleteFile}
                                                            setActiveDeleteFile={setActiveDeleteFile}
                                                            handleSetFileDeleteIds={handleSetFileDeleteIds}
                                                            onlyOneFile={true}
                                                            minWidth="min-w-[7.5rem]"
                                                            _type='cnsut'
                                                        />

                                                        <div className="mt-6 mb-10 flex items-center justify-end gap-2">
                                                            <CreateFormButton type="submit" text={cnsutMngCreate ? '저장' : '수정'} />
                                                        </div>
                                                    </form>

                                                    <div className="mb-4 items-start justify-between gap-4">
                                                        <label className="text-[17px] font-medium">
                                                            자문일정
                                                        </label>
                                                    </div>

                                                    <DataTableWrapper 
                                                        div_classname='min-h-[1rem]'
                                                        columns={columns2}
                                                        data={cnsutSchedules}
                                                        totalRecords={cnsutSchedulesTotalRecords}
                                                        pageSize={cnsutSchedulesPageSize}
                                                        page={cnsutSchedulesPage}
                                                        onPageChange={setCnsutSchedulesPage}
                                                    />

                                                    <div className="mt-4 flex items-center justify-end gap-2">
                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
                                                        <CreateFormButton type="button" text="자문일정추가" onClick={handleClickAddSchedule} disabled={cnsutMngCreate || selectedRowData?.progressStatusNm === '자문완료'} />
                                                    </div>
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

            <Transition appear show={modal3} as={Fragment}>
                <Dialog as="div" open={modal3} onClose={() => handleCloseCreateSchedule()}>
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
                                    <ModalCloseButton handleCloseModal={handleCloseCreateSchedule} />
                                    <ModalTitle title={isEditSchedule ? '자문일정수정' : '자문일정추가'} />
                                    <form onSubmit={onSubmitSchedule}>
                                        <>
                                            <FormField.Input
                                                label=" 자문주제"
                                                id="title"
                                                error={errorsSchedule.title?.message}
                                                value={cnsutScheduleRequest.title}
                                                maxLength={300}
                                                // placeholder="주제를 입력하세요"
                                                onChange={(e) => {
                                                    setCnsutScheduleRequest({ ...cnsutScheduleRequest, title: e.target.value });
                                                    setValueSchedule('title', e.target.value);
                                                }}
                                                required
                                                readOnly={isEditSchedule && cnsutScheduleRequest.progressStatusName !== "자문진행중"}
                                                disabled={isEditSchedule && cnsutScheduleRequest.progressStatusName !== "자문진행중"}
                                            />

                                            <FormField.DatePicker
                                                label="자문일"
                                                id="date"
                                                value={isEditSchedule ? cnsutScheduleRequest.stdScheduleStart ? cnsutScheduleRequest.stdScheduleStart : '' : selectedDate}
                                                onChange={(date) => {
                                                    const dateObj = date.split('T')[0];
                                                    setCnsutScheduleRequest((prev) => ({
                                                        ...prev,
                                                        stdScheduleStart: dateObj,
                                                    }));
                                                    setValueSchedule('stdScheduleStart', dateObj);
                                                }}
                                                error={errorsSchedule.stdScheduleStart?.message}
                                                required
                                                readOnly={isEditSchedule && cnsutScheduleRequest.progressStatusName !== "자문진행중"}
                                                disabled={isEditSchedule && cnsutScheduleRequest.progressStatusName !== "자문진행중"}
                                            />

                                            <div className="mb-4 items-start justify-start gap-4 sm:flex">
                                                <label className={`min-w-[6.25rem] ${FormLabel}`}>
                                                    자문시간
                                                    <span className="ml-1 text-red-500">*</span>
                                                </label>
                                                <div className="flex flex-col">
                                                    <div className="flex items-center space-x-2">
                                                        {/* Start Time */}
                                                        <div className="flex items-center space-x-1">
                                                            <select
                                                                className="rounded border p-2"
                                                                value={cnsutScheduleRequest.startTime.split(':')[0]}
                                                                onChange={(e) => {
                                                                    const selectedHour = e.target.value;
                                                                    setCnsutScheduleRequest((prev) => ({
                                                                        ...prev,
                                                                        startTime: `${selectedHour}:${prev.startTime.split(':')[1]}`,
                                                                    }));
                                                                    setValueSchedule('startTime', `${selectedHour}:${cnsutScheduleRequest.startTime.split(':')[1]}`);
                                                                    calculateConsultFee(`${selectedHour}:${cnsutScheduleRequest.startTime.split(':')[1]}`, cnsutScheduleRequest.endTime);
                                                                    
                                                                }}
                                                                disabled={isEditSchedule && cnsutScheduleRequest.progressStatusName !== "자문진행중"}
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
                                                                value={cnsutScheduleRequest.startTime.split(':')[1]}
                                                                onChange={(e) => {
                                                                    const selectedMinute = e.target.value;
                                                                    setCnsutScheduleRequest((prev) => ({
                                                                        ...prev,
                                                                        startTime: `${prev.startTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`, // 분도 두 자리로 포맷팅
                                                                    }));
                                                                    setValueSchedule('startTime', `${cnsutScheduleRequest.startTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`);
                                                                    calculateConsultFee(`${cnsutScheduleRequest.startTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`, cnsutScheduleRequest.endTime);
                                                                }}
                                                                disabled={isEditSchedule && cnsutScheduleRequest.progressStatusName !== "자문진행중"}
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
                                                                value={cnsutScheduleRequest.endTime.split(':')[0]}
                                                                onChange={(e) => {
                                                                    const selectedHour = e.target.value;
                                                                    setCnsutScheduleRequest((prev) => ({
                                                                        ...prev,
                                                                        endTime: `${selectedHour}:${prev.endTime.split(':')[1]}`, // 시간 설정
                                                                    }));
                                                                    setValueSchedule('endTime', `${selectedHour}:${cnsutScheduleRequest.endTime.split(':')[1]}`);
                                                                    calculateConsultFee(cnsutScheduleRequest.startTime, `${selectedHour}:${cnsutScheduleRequest.endTime.split(':')[1]}`);
                                                                }}
                                                                disabled={isEditSchedule && cnsutScheduleRequest.progressStatusName !== "자문진행중"}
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
                                                                value={cnsutScheduleRequest.endTime.split(':')[1]}
                                                                onChange={(e) => {
                                                                    const selectedMinute = e.target.value;
                                                                    setCnsutScheduleRequest((prev) => ({
                                                                        ...prev,
                                                                        endTime: `${prev.endTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`, // 분도 두 자리로 포맷팅
                                                                    }));
                                                                    setValueSchedule('endTime', `${cnsutScheduleRequest.endTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`);
                                                                    calculateConsultFee(cnsutScheduleRequest.startTime, `${cnsutScheduleRequest.endTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`);
                                                                }}
                                                                disabled={isEditSchedule && cnsutScheduleRequest.progressStatusName !== "자문진행중"}
                                                            >
                                                                {[0, 10, 20, 30, 40, 50].map((v) => (
                                                                    <option key={v}>{v.toString().padStart(2, '0')}</option> // 두 자리로 포맷팅
                                                                ))}
                                                            </select>
                                                            <span>분</span>
                                                        </div>
                                                        <div className="text-sm text-gray-500">
                                                            {"* 자문시간 : "+ calculateConsultTime(cnsutScheduleRequest.startTime, cnsutScheduleRequest.endTime) + "시간"}
                                                        </div>
                                                    </div>
                                                    <div className="mt-2 flex cursor-pointer items-center space-x-2">
                                                        <input
                                                            type="checkbox"
                                                            id="include-lunch"
                                                            className="cursor-pointer"
                                                            checked={isEditSchedule ? cnsutScheduleRequest.lunchFlag === 'Y' : cnsutScheduleRequest.launchFlag === 'Y'} // 체크박스 상태 설정
                                                            onChange={(e) =>
                                                                setCnsutScheduleRequest({
                                                                    ...cnsutScheduleRequest,
                                                                    lunchFlag: e.target.checked ? 'Y' : 'N',
                                                                    launchFlag: e.target.checked ? 'Y' : 'N',
                                                                })
                                                            }
                                                            disabled={isEditSchedule && cnsutScheduleRequest.progressStatusName !== "자문진행중"}
                                                        />
                                                        <div className="flex items-center text-sm text-red-500">점심시간(1시간) 포함 시 체크</div>
                                                    </div>
                                                </div>
                                            </div>

                                            <FormField.MultiRadio
                                                label="자문방법"
                                                name="type"
                                                value={cnsutScheduleRequest?.type?.toString() || ''}
                                                options={cnsutMethodOptions}
                                                onChange={(value) => {
                                                    handleChangeType(value);
                                                }}
                                                required
                                                error={errorsSchedule.type?.message}
                                                readOnly={isEditSchedule && cnsutScheduleRequest.progressStatusName !== "자문진행중"}
                                            />
                                            <FormField.Input
                                                label='자문비용'
                                                id='cnsutFee'
                                                value={(Number(cnsutScheduleRequest?.cnsutFee||0) || 0).toLocaleString() + ' 원'}
                                                count={false}
                                                readOnly
                                               
                                            />


                                            <FormField.Input
                                                label="자문장소"
                                                id="place"
                                                value={cnsutScheduleRequest.place}
                                                maxLength={100}
                                                error={errorsSchedule.place?.message}
                                                // placeholder="자문장소를 입력하세요"
                                                onChange={(e) => {
                                                    setCnsutScheduleRequest({ ...cnsutScheduleRequest, place: e.target.value });
                                                    setValueSchedule('place', e.target.value);
                                                }}
                                                required
                                                readOnly={isEditSchedule && cnsutScheduleRequest.progressStatusName !== "자문진행중"}
                                                disabled={isEditSchedule && cnsutScheduleRequest.progressStatusName !== "자문진행중"}
                                            />

                                            <div className="mb-4 items-start justify-between gap-4 sm:flex">
                                                <label className="min-w-[6.25rem] font-medium shrink-0 md:pt-2">
                                                    전문가
                                                    <span className="ml-1 text-red-500">*</span>
                                                </label>
                                                <div className="flex-1">
                                                    <div className="flex grow gap-2">
                                                        <input
                                                            type="text"
                                                            className="form-input rounded-md rounded-r-md"
                                                            placeholder="전문가 찾기"
                                                            value={isEditSchedule ? cnsutScheduleRequest.expertName || '' : selectedExpert?.expertName || ''}
                                                            disabled={true}
                                                        />
                                                        <CreateFormButton
                                                            type="button"
                                                            text="찾아보기"
                                                            className="tta-btn tta-btn--md tta-btn-primary text-nowrap"
                                                            onClick={() => {
                                                                handleSearchExpertsList();
                                                            }}
                                                            disabled={isEditSchedule}
                                                        />
                                                    </div>
                                                    <ErrorMessage message={errorsSchedule.expertId?.message} />
                                                </div>
                                            </div>

                                            {/* <FormField.Radio
                                                label="표출 여부"
                                                name="potShowFlag"
                                                value={cnsutScheduleRequest.potShowFlag as "Y" | "N"}
                                                options={[
                                                    { label: '표출', value: 'Y' },
                                                    { label: '미표출', value: 'N' },
                                                ]}
                                                onChange={(value) => {
                                                    setCnsutScheduleRequest({ ...cnsutScheduleRequest, potShowFlag: value })
                                                    setValueSchedule('potShowFlag', value)
                                                }}
                                            /> */}

                                            <div className="mt-4 flex items-center justify-end gap-2">
                                                <ListFormButton type="button" text="취소" onClick={() => handleCloseCreateSchedule()} />
                                                <CreateFormButton type="submit" text={isEditSchedule ? '수정' : '추가'} onClick={() => console.log('errorsSchedule', errorsSchedule)} disabled={isEditSchedule && cnsutScheduleRequest.progressStatusName !== "자문진행중"} />
                                                {/* <ListFormButton type="button" text="취소" onClick={() => handleCloseCreateSchedule()} />
                                                <CreateFormButton type="button" text="추가" onClick={() => setIsCreateScheduleModalOpen(true)} /> */}
                                            </div>
                                        </>
                                    </form>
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
                                    <>
                                        <div className="space-y-6 pt-4">
                                            <div>
                                                <h3 className="mb-4 font-medium">1. 추천 전문가 목록에서 선택하기</h3>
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
                                                <DataTableWrapper
                                                    columns={column_recognized_experts}
                                                    data={recognizedExpertsList}
                                                    totalRecords={totalRecordsRecognizedExpertsList}
                                                    pageSize={pageSizeRecognizedExpertsList}
                                                    page={pageRecognizedExpertsList}
                                                    onPageChange={setPageRecognizedExpertsList}
                                                />
                                            </div>

                                            <div>
                                                <h3 className="mb-4 font-medium">2. 전체 전문가 목록에서 선택하기</h3>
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
                                                <DataTableWrapper
                                                    columns={column_all_experts}
                                                    data={expertsList}
                                                    totalRecords={totalRecordsExpertsList}
                                                    pageSize={pageSizeExpertsList}
                                                    page={pageExpertsList}
                                                    onPageChange={setPageExpertsList}
                                                />
                                            </div>

                                            <div className="flex justify-center">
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
                                            className="form-input flex flex-col gap-2 rounded border px-3 py-6 text-sm sm:gap-4 sm:px-4 sm:py-12 sm:text-base md:py-32"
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

            {/* 자문 중단 확인 */}
            <CheckModal
                isOpen={isStopConsultModalOpen}
                onClose={() => setIsStopConsultModalOpen(false)}
                onConfirm={() => handleUpdateCnsutStatus(390, rejectReason)}
                type="delete"
                title="자문 중단"
                message="자문을 중단하시겠습니까?"
                buttonText2="중단"
            />

            {/* 자문 반려 확인 */}
            <CheckModal
                isOpen={isRejectConsultModalOpen}
                onClose={() => setIsRejectConsultModalOpen(false)}
                onConfirm={() => handleUpdateCnsutStatus(389, rejectReason)}
                type="delete"
                title="자문 반려"
                message="자문을 반려하시겠습니까?"
                buttonText2="반려"
            />

            {/* 자문 승인 확인 */}
            <CheckModal
                isOpen={isApproveConsultModalOpen}
                onClose={() => setIsApproveConsultModalOpen(false)}
                onConfirm={() => handleUpdateCnsutStatus(387, null)}
                type="update"
                title="자문 승인"
                message="자문을 승인하시겠습니까?"
                buttonText2="승인"
            />

            {/* 자문관리 승인 확인 */}
            <CheckModal
                isOpen={isApproveConsultManagerModalOpen}
                onClose={() => setIsApproveConsultManagerModalOpen(false)}
                onConfirm={cnsutMngCreate ? handleCreateCnsutMng : handleUpdateCnsutMng}
                type="update"
                title="자문 관리"
                message={cnsutMngCreate ? '자문 내역을 저장하시겠습니까?' : '자문 내역을 수정하시겠습니까?'}
                buttonText2={cnsutMngCreate ? '저장' : '수정'}
            />

            {/* 자문일정 등록 확인 */}
            <CheckModal
                isOpen={isCreateScheduleModalOpen}
                onClose={() => setIsCreateScheduleModalOpen(false)}
                onConfirm={handleCreateSchedule}
                type="update"
                title="자문 일정 등록"
                message="자문 일정을 등록하시겠습니까?"
                buttonText2="등록"
            />

            {/* 자문일정 자문완료로 수정 확인 */}
            <CheckModal
                isOpen={isUpdateFinishScheduleModalOpen}
                onClose={() => setIsUpdateFinishScheduleModalOpen(false)}
                onConfirm={() => UpdateSchedule(selectedSchedule, 334)}
                type="update"
                title="자문 일정 완료"
                message="자문 일정을 완료하시겠습니까?"
                buttonText2="완료"
            />

            {/* 자문일정 자문완료 취소 확인 */}
            <CheckModal
                isOpen={isUpdateFinishRollbackScheduleModalOpen}
                onClose={() => setIsUpdateFinishRollbackScheduleModalOpen(false)}
                onConfirm={() => UpdateSchedule(selectedSchedule, 334)}
                type="update"
                title="결과접수중으로 변경"
                message="완료된 자문을 결과접수중으로 변경하시겠습니까?"
                buttonText2="변경"
            />

            {/* 자문일정 수정 확인 */}
            <CheckModal
                isOpen={isUpdateScheduleModalOpen}
                onClose={() => setIsUpdateScheduleModalOpen(false)}
                onConfirm={() => handleUpdateCnsutSchedules(selectedSchedule?.cnsutId || 0)}
                type="update"
                title="자문 일정 수정"
                message="자문 일정을 수정하시겠습니까?"
                buttonText2="수정"
            />

            {/* 자문일정 삭제 확인 */}
            <CheckModal
                isOpen={isDeleteScheduleModalOpen}
                onClose={() => setIsDeleteScheduleModalOpen(false)}
                onConfirm={() => handleDeleteSchedule(selectedSchedule?.cnsutId || 0)}
                type="delete"
                title="자문 일정 삭제"
                message="자문 일정을 삭제하시겠습니까?"
                buttonText2="삭제"
            />

            {/* 자문 저장 확인 */}
            <CheckModal
                isOpen={isSaveConsultModalOpen}
                onClose={() => setIsSaveConsultModalOpen(false)}
                onConfirm={() => onSubmitAppContent()}
                type="update"
                title="자문 저장"
                message="자문을 저장하시겠습니까?"
                buttonText2="저장"
            />
            
            {/* 기업 자문 결과 확인 */}
            <CheckModal
                isOpen={isSaveConsultResultModalOpen}
                onClose={() => setIsSaveConsultResultModalOpen(false)}
                onConfirm={() => {
                    console.log('saveConsultResult');
                }}
                type="update"
                title="기업 자문 결과 저장"
                message="기업 자문 결과를 저장하시겠습니까?"
                buttonText2="저장"
            />
            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default AppConsultManagerListTable;
