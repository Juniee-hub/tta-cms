'use client';

import { Dialog, Tab, TabGroup, TabList, TabPanel, TabPanels, Transition } from '@headlessui/react';
import { DataTable } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useRef, useState } from 'react';

import { AdvisoryStatus } from '@/components/apps/ict-advisory-system/static-common/advisory-status/advisory-status';
import { RegionStatic } from '@/components/apps/ict-advisory-system/static-common/region-static/region-static';
import { CreateFormButton, ListFormButton, PDFViewer_Download_Button, SecondaryFormButton, UpdateFormButton } from '@/components/common/button/form';
import { UnderlineButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useToast } from '@/hooks/use-toast';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import {
    AdminOpinionRequestDTO,
    CnsutIdRequestDTO,
    CnsutRsltRequestDTO,
    CorpRsltIdRequestDTO,
    ExpertRsltIdRequestDTO,
    GetCnsutResultRequestDTO,
    GetCnsutsAppStatisticsRequestDTO,
    UpdateCnsutAppRequestDTO,
    UpdateCompCnsutRsltRequestDTO,
    UpdateExpertsCnsutRsltRequestDTO,
} from '@/types/advisorySystem/parameters';
import {
    CnsutExpertsResultResponse,
    CnsutResult,
    CnsutSchedules,
    GetAdminManagersResponse,
    GetCnsutApplicationForm,
    GetCnsutChangeManagerResponse,
    GetCnsutsAppStatisticsResponse,
} from '@/types/advisorySystem/types';
import { CreateCmsAdminOpinionReqDTO, CreateCmsAdminOpinionReqDTOType } from '@/types/apps/ict-advisory-system/consult-results-manager/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useReactToPrint } from 'react-to-print';
import { SelectFilter } from '@/components/common/search/select-filter';
import LoadingDialog from '@/components/common/form/Loading';
import PDFViewerDownloader from '@/components/common/PDFController/PDFController';
import { EditApplicationContentSchema, EditApplicationContentType, UpdateCompCnsutRsltSchema, UpdateCompCnsutRsltType, UpdateExpertsCnsutRsltSchema, UpdateExpertsCnsutRsltType } from '@/types/apps/ict-advisory-system/app-consult-manager/schema';
import { format } from 'date-fns';

interface BlobResponse {
    blob: Blob;
    fileName: string;
}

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

const defaultFilters = {
    compName: '',
    title: '',
    expertsNm: '',
    adminNm: '',
    cnsutYear: '',
};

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
};

const defaultCompCnsutRslt = {
    cnsutId: 0,
    scheduleId: 0,
    participantCnt: 0,
    content: '',
    deleteFiles: [],
    etcFiles: [],
    participantFiles: [],
};

const defaultExpertsCnsutRslt = {
    expertRsltId: 0,
    mainIssue: '',
    content: '',
    etcRslt: '',
    cnsutFee: 0,
    deleteFiles: [],
    files:[]

};

const defaultCnsutsAppStatistics = {
    totals: 0,
    completion: 0,
    intensive: 0,
    standard: 0,
    shortTerm: 0,
    etc: 0,
};

const defaultFormData = {
    adminId: '',
    cnsutId: 0,
    reference: '',
    scheduleId: 0,
    specialNotes: '',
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
    const [cnsutAppContent, setCnsutAppContent] = useState(defaultAppContent);
    const [cnsutCompCnsutRslt, setCnsutCompCnsutRslt] = useState(defaultCompCnsutRslt);
    const [cnsutExpertsCnsutRslt, setCnsutExpertsCnsutRslt] = useState(defaultExpertsCnsutRslt);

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

    const [isExpertResultApproveModalOpen, setIsExpertResultApproveModalOpen] = useState(false);
    const [isUpdateModalOpen2, setIsUpdateModalOpen2] = useState(false);
    const [isAdminOpinionModalOpen, setIsAdminOpinionModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [selectedCnsutId, setSelectedCnsutId] = useState(0);
    const [selectedScheduleId, setSelectedScheduleId] = useState(0);

    const [expertIdCnsut, setExpertIdCnsut] = useState(null);
    const [corpRsltIdCnsut, setCorpRsltIdCnsut] = useState(null);

    const contentRef = useRef<HTMLDivElement>(null);
    const reactToPrintFn = useReactToPrint({ contentRef });

    const {
        postGetCnsutResult,
        postDownloadCnsutResultExcel,
        postGetCnsutApplicationForm,
        postGetCnsutSchedules,
        postGetCnsutExpertsRslt,
        getDownloadCnsutExpertsRsltFile,
        getDownloadCnsutExpertsCertificationFile,
        getPDFViewerCnsutExpertsCertificationFile,
        getDownloadCnsutExpertsFile,
        getPDFViewerCnsutExpertsFile,
        getDownloadCnsutCompanyFile,
        getPDFViewerCnsutCompanyFile,
        postDownloadCnsutExpertsCertification,
        postPDFViewerCnsutExpertsCertification,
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
        postDownloadSurvey,
        postUpdateCnsutApp,
        postUpdateCompCnsutRslt,
        postUpdateExpertsCnsutRslt
    } = useApiAdvisorySystem();

    const yearCols: { accessor: string; title: string }[] = [];
    const currentYear = new Date().getFullYear();
    yearCols.push({ accessor: '', title: '전체연도' });
    for (let year = currentYear; year >= 2010; year--) {
        yearCols.push({ accessor: year.toString(), title: year.toString() });
    }

    const cols = [
        { accessor: 'compName', title: '기업명' },
        { accessor: 'title', title: '주제' },
        { accessor: 'expertsNm', title: '전문가' },
        { accessor: 'adminNm', title: '담당관리자' },
    ];

    const { toast } = useToast();

    const [cnsutResultSearch, setCnsutResultSearch] = useState<string>('');
    const [cnsutResultSearchType, setCnsutResultSearchType] = useState<string | null>(cols[0].accessor);

    const [cnsutsAppStatistics, setCnsutsAppStatistics] = useState<GetCnsutsAppStatisticsResponse>(defaultCnsutsAppStatistics);
    const [isSaveConsultModalOpen, setIsSaveConsultModalOpen] = useState(false);
    const [isSaveCompConsultModalOpen, setIsSaveCompConsultModalOpen] = useState(false);
    const [isSaveExpertsConsultModalOpen, setIsSaveExpertsConsultModalOpen] = useState(false);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
        getValues,
    } = useForm<CreateCmsAdminOpinionReqDTOType>({
        resolver: zodResolver(CreateCmsAdminOpinionReqDTO as any),
        defaultValues: defaultFormData as any,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(
        async (data) => {
            setIsAdminOpinionModalOpen(true);
        },
        (errors) => {
            console.log(errors);
        }
    );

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
        handleSubmit: handleSubmitCompCnsutRslt,
        formState: { errors: errorsCompCnsutRslt },
        setValue: setValueCompCnsutRslt,
        register: registerCompCnsutRslt,
        reset: resetCompCnsutRslt,
        getValues: getValuesCompCnsutRslt,
    } = useForm<UpdateCompCnsutRsltType>({
        resolver: zodResolver(UpdateCompCnsutRsltSchema),
        defaultValues: defaultCompCnsutRslt,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });
    

    const {
        handleSubmit: handleSubmitExpertsCnsutRslt,
        formState: { errors: errorsExpertsCnsutRslt },
        setValue: setValueExpertsCnsutRslt,
        register: registerExpertsCnsutRslt,
        reset: resetExpertsCnsutRslt,
        getValues: getValuesExpertsCnsutRslt,
    } = useForm<UpdateExpertsCnsutRsltType>({
        resolver: zodResolver(UpdateExpertsCnsutRsltSchema),
        defaultValues: defaultExpertsCnsutRslt,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });
    

    const onSubmitAppContent = handleSubmitAppContent(
        async (data) => {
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
        },
        (errors) => {
            toast({
                title: 'Save Failed',
                description: '자문 내용 저장에 실패했습니다.',
                variant: "destructive",
            });
            setIsSaveConsultModalOpen(false);
            console.log(errors);
        }
    );

    const onSubmitCompCnsutRslt = handleSubmitCompCnsutRslt(
        async (data) => {
            let reqDTO: UpdateCompCnsutRsltRequestDTO = {
                cnsutId: data.cnsutId,
                scheduleId: data.scheduleId,
                participantCnt: data.participantCnt,
                content: data.content,
                deleteFiles: data.deleteFiles,
            };

            await postUpdateCompCnsutRslt(reqDTO, data.participantFiles, data.etcFiles).then(() => {
                toast({
                    title: 'Save Success',
                    description: '기업 자문 결과가 저장되었습니다.'
                });
                setIsSaveCompConsultModalOpen(false);
                handleClickAppDetail(selectedCnsutResult);

            })

        },
        (errors) => {
            toast({
                title: 'Save Failed',
                description: '기업 자문 결과 저장에 실패했습니다.',
                variant: "destructive",
            });
            setIsSaveCompConsultModalOpen(false);
            console.log(errors);
        }
    );


    const onSubmitExpertsCnsutRslt = handleSubmitExpertsCnsutRslt(
        async (data) => {
            const reqDTO: UpdateExpertsCnsutRsltRequestDTO = {
                expertRsltId: data.expertRsltId,
                mainIssue: data.mainIssue,
                etcRslt: data.etcRslt,
                cnsutFee: data.cnsutFee,
                content: data.content,
                deleteFiles: data.deleteFiles,
            };

            await postUpdateExpertsCnsutRslt(reqDTO, data.files||[]).then(() => {
                toast({
                    title: 'Save Success',
                    description: '전문가 자문 결과가 저장되었습니다.'
                });
                setIsSaveExpertsConsultModalOpen(false);
                handleClickAppDetail(selectedCnsutResult);
            })
            
        },
        (errors) => {
            toast({
                title: 'Save Failed',
                description: '전문가 자문 결과 저장에 실패했습니다.',
                variant: "destructive",
            });
            setIsSaveExpertsConsultModalOpen(false);
            console.log(errors);
        }
    );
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
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <UnderlineButton
                    onClick={() => handleClickAppDetail(row)}
                    text={row.compName as ReactNode}
                    className="cursor-pointer whitespace-pre-wrap break-keep text-blue-500 underline hover:text-blue-700"
                />
            ),
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>자문주제</div>,
            width: 350,
            textAlign: 'left',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.title}</div>,
        },
        {
            accessor: 'name',
            title: '전문가',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-words text-center">{row.name}</div>,
        },
        {
            accessor: 'progressStatusNm',
            title: '진행상태',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'startDate',
            title: '자문일시',
            width: 200,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.startDate ? row.startDate.replace('T', ' ').slice(0, -3) : ''}</div>,
        },
        {
            accessor: 'cateNm',
            title: '자문구분',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.cateList?.length > 0 ? row.cateList.map((cate) => cate.cateNm).join(', ') : ''}</div>,
        },
        {
            accessor: 'corpStatusNm',
            title: '결과작성 (기업)',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.corpStatusList?.length > 0 ? row.corpStatusList[0].corpStatusNm : ''}</div>,
        },
        {
            accessor: 'expertStatusNm',
            title: '결과작성 (전문가)',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.expertStatusList?.length > 0 ? row.expertStatusList[0].expertStatusNm : ''}</div>,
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
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFilters.cnsutYear = '';
        fetchCnsutResultData();
    }, []);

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

    // Add a function to initialize cnsutAppContent from cnsutApplicationForm
    const initCnsutAppContent = (applicationForm: GetCnsutApplicationForm | null) => {
        if (applicationForm) {
            // console.log({...cnsutAppContent});
            resetCnsutAppDetail(applicationForm);
        } else {
            resetCnsutAppDetail(null);
        }
    };


    const resetCnsutAppDetail = (data: any) => {
        if(data){
            // setCnsutAppDetail(data);
            resetAppContent({...data, desiredDateFirst: format(data.desiredDateFirst, 'yyyy-MM-dd'), desiredDateSecond: format(data.desiredDateSecond, 'yyyy-MM-dd')});
            setCnsutAppContent(data);
        }else{
            // setCnsutAppDetail(null);
            resetAppContent({...defaultAppContent, desiredDateFirst: format(defaultAppContent.desiredDateFirst, 'yyyy-MM-dd'), desiredDateSecond: format(defaultAppContent.desiredDateSecond, 'yyyy-MM-dd')});
            setCnsutAppContent(defaultAppContent);
        }
    }

    const resetCnsutCompCnsutRslt = (data: any) => {
        if(data){
            resetCompCnsutRslt({...data, deleteFiles: data.deleteFiles || [], etcFiles: data.fileList?.filter(file => file.type === 717) || [], participantFiles: data.fileList?.filter(file => file.type === 716) || []});
            setCnsutCompCnsutRslt({...data, deleteFiles: data.deleteFiles || [], etcFiles: data.fileList?.filter(file => file.type === 717) || [], participantFiles: data.fileList?.filter(file => file.type === 716) || []});
            setCnsutCompRslt(data);
        }else{
            resetCompCnsutRslt({...defaultCompCnsutRslt});
            setCnsutCompCnsutRslt(defaultCompCnsutRslt);
            setCnsutCompRslt(null);
        }
    }

    const resetCnsutExpertsCnsutRslt = (data: any) => {
        if(data){
            resetExpertsCnsutRslt({...data, cnsutFee: Number(data.cnsutFee), deleteFiles: data.deleteFiles || [], files: data.expertFileList.map(file => ({...file, fileId: file.expertRsltFileId})) || []});
            setCnsutExpertsCnsutRslt({...data, deleteFiles: data.deleteFiles || [], files: data.expertFileList.map(file => ({...file, fileId: file.expertRsltFileId})) || []});
            setCnsutExpertsRslt(data);
        }else{
            resetExpertsCnsutRslt({...defaultExpertsCnsutRslt});
            setCnsutExpertsCnsutRslt(defaultExpertsCnsutRslt);
            setCnsutExpertsRslt(null);
        }
    }


    const handleSetCnsutCompRslt = (filed: keyof UpdateCompCnsutRsltType, value:any) => {
        setValueCompCnsutRslt(filed, value);
        setCnsutCompCnsutRslt((prev) => ({...prev, [filed]: value}));
    }

    const handleDeleteCnsutCompRsltFile = (value:number,type:number) => {
        const newDeleteFiles = [...cnsutCompCnsutRslt?.deleteFiles || [], value];
        if(type === 717){   
            const etcFiles = cnsutCompCnsutRslt?.etcFiles?.filter(file => file.fileId !== value);

            setValueCompCnsutRslt('deleteFiles', newDeleteFiles);
            setValueCompCnsutRslt('etcFiles', etcFiles);
            setCnsutCompCnsutRslt((prev) => ({...prev, deleteFiles: newDeleteFiles, etcFiles: etcFiles}));
        }else if(type === 716){
            const participantFiles = cnsutCompCnsutRslt?.participantFiles?.filter(file => file.fileId !== value);
            setValueCompCnsutRslt('deleteFiles', newDeleteFiles);
            setValueCompCnsutRslt('participantFiles', participantFiles);
            setCnsutCompCnsutRslt((prev) => ({...prev, deleteFiles: newDeleteFiles, participantFiles: participantFiles}));
        }
    }

    const handleDeleteCnsutExpertsRsltFile = (value:number) => {
        const newDeleteFiles = [...cnsutExpertsCnsutRslt?.deleteFiles || [], value];
        setValueExpertsCnsutRslt('deleteFiles', newDeleteFiles);
        setValueExpertsCnsutRslt('files', cnsutExpertsCnsutRslt?.files?.filter(file => file.fileId !== value));
        setCnsutExpertsCnsutRslt((prev) => ({...prev, deleteFiles: newDeleteFiles, files: cnsutExpertsCnsutRslt?.files?.filter(file => file.fileId !== value)}));
    }

   

    const handleSetCnsutExpertsRslt = (filed: keyof UpdateExpertsCnsutRsltType, value:any) => {
        setValueExpertsCnsutRslt(filed, value);
        setCnsutExpertsCnsutRslt((prev) => ({...prev, [filed]: value}));
    }

    // Update fetchCnsutApplicationForm to initialize cnsutAppContent
    const fetchCnsutApplicationForm = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postGetCnsutApplicationForm(reqDTO);
            if (response.length > 0) {
                setCnsutApplicationForm(response[0]);
                initCnsutAppContent(response[0]);
            } else {
                setCnsutApplicationForm(null);
                initCnsutAppContent(null);
            }
        } catch (error) {
            console.log('Error:', error);
            setCnsutApplicationForm(null);
            initCnsutAppContent(null);
        }
    };

    const fetchCnsutSchedules = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postGetCnsutSchedules(reqDTO, page - 1, pageSize);
            setCnsutSchedules(response.content);
            setCnsutSchedulesTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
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
                resetCnsutExpertsCnsutRslt(response[0]);
                // setCnsutExpertsRslt(response[0]);
            } else {
                resetCnsutExpertsCnsutRslt(null);
                // setCnsutExpertsRslt(null);
            }
        } catch (error) {
            console.log('Error:', error);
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
                resetCnsutCompCnsutRslt(response[0]);
                // setCnsutCompRslt(response[0]);
            } else {
                resetCnsutCompCnsutRslt(null);
                // setCnsutCompRslt(null);
            }
        } catch (error) {
            console.log('Error:', error);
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
            console.log('Error:', error);
        }
    };

    const fetchAdminManagers = async () => {
        try {
            const response = await postGetAdminManagers();
            setAdminManagers(response);
        } catch (error) {
            console.log('Error:', error);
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
            setValue('adminId', response.adminId);
            setValue('cnsutId', cnsutId);
            setValue('scheduleId', scheduleId);
            setValue('specialNotes', response.specialNotes);
            setValue('reference', response.reference);
            setAdminOpinionRequest({ ...adminOpinionRequest, adminId: response.adminId, specialNotes: response.specialNotes, reference: response.reference });
        } catch (error) {
            console.log('Error:', error);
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
            console.log('Error:', error);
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
            console.log('Error:', error);
        }
    };

    const updateCnsutExpertsRsltStatus = async (expertRsltId: number) => {
        let reqDTO: ExpertRsltIdRequestDTO = {
            expertRsltId: expertRsltId,
        };

        try {
            await postUpdateExpertsCnsutStatus(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const updateCnsutCompRsltStatus = async (corpRsltId: number) => {
        let reqDTO: CorpRsltIdRequestDTO = {
            corpRsltId: corpRsltId,
        };

        try {
            const response = await postUpdateCompCnsutStatus(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const updateAdminOpinion = async () => {
        setIsAdminOpinionModalOpen(false);
        setIsLoading(true);

        let reqDTO: AdminOpinionRequestDTO = {
            adminId: adminOpinionRequest.adminId,
            specialNotes: adminOpinionRequest.specialNotes,
            reference: adminOpinionRequest.reference,
            cnsutId: selectedCnsutId,
            scheduleId: selectedScheduleId,
        };

        try {
            const response = await postUpdateAdminOpinion(reqDTO);
            setModal(false);
        } catch (error) {
            console.log('Error:', error);
        }
        fetchCnsutSchedules(selectedCnsutResult?.cnsutId);
        setIsLoading(false);
    };

    const downloadCnsutResultExcel = async () => {
        let reqDTO: GetCnsutResultRequestDTO = {
            compName: fixedFilters.compName,
            title: fixedFilters.title,
            expertsNm: fixedFilters.expertsNm,
            adminNm: fixedFilters.adminNm,
            cnsutYear: fixedFilters.cnsutYear,
        };

        setIsLoading(true);
        try {
            const response = await postDownloadCnsutResultExcel(reqDTO);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '자문결과내용.xlsx';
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

    const downloadCnsutExpertsRsltFile = async (fileId: number) => {

        setIsLoading(true);
        let response: BlobResponse = {
            blob: new Blob(),
            fileName: '',
        };

        try {
            response = await getDownloadCnsutExpertsFile(fileId);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '전문가 자문결과내용.xlsx';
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

    const downloadCnsutCompRsltFile = async (fileId: number) => {

        setIsLoading(true);
        let response: BlobResponse = {
            blob: new Blob(),
            fileName: '',
        };

        try {
            response = await getDownloadCnsutCompanyFile(fileId);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '기업 자문결과내용.xlsx';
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

    const downloadCnsutExpertsRsltExcel = async (scheduleId: number) => {
        let reqDTO: CnsutRsltRequestDTO = {
            cnsutId: selectedCnsutResult?.cnsutId,
            scheduleId: scheduleId,
        };

        setIsLoading(true);
        try {
            const response = await postDownloadExpertsResultExcel(reqDTO);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '전문가 자문결과내용.xlsx';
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

    const downloadCnsutCompRsltExcel = async (scheduleId: number) => {
        let reqDTO: CnsutRsltRequestDTO = {
            cnsutId: selectedCnsutResult?.cnsutId,
            scheduleId: scheduleId,
        };

        setIsLoading(true);
        try {
            const response = await postDownloadCompRsltExcel(reqDTO);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '기업 자문결과.xlsx';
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

    const downloadCnsutExpertsCertification = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        setIsLoading(true);
        try {
            const response = await postDownloadCnsutExpertsCertification(reqDTO);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '사업자등록증.pdf';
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

    const downloadSurvey = async (scheduleId: number) => {
        setIsLoading(true);
        try {
            const response = await postDownloadSurvey(scheduleId);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '설문내용.xlsx';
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

    const handleCloseAppDetail = () => {
        reset();
        setModal(false);
        setSelectedCnsutResult(null);
        setCnsutApplicationForm(null);
        setCnsutSchedules([]);
        setCnsutSchedulesPage(1);
        setCnsutExpertsRslt(null);
        setCnsutCompRslt(null);
        setCnsutChangeManager(null);
        handleInitAdminOpinionRequest();
        setCnsutAppContent(defaultAppContent);
    };

    const handleUpdateCnsutExpertsRsltStatus = async () => {
        setIsExpertResultApproveModalOpen(false);
        if (!expertIdCnsut) return;
        setIsLoading(true);

        try {
            await updateCnsutExpertsRsltStatus(expertIdCnsut);
            handleCloseAppDetail();
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.log('Error:', error);
        }
        fetchCnsutSchedules(selectedCnsutResult?.cnsutId);
        setIsLoading(false);
    };

    const handleUpdateCnsutCompRsltStatus = async () => {
        setIsUpdateModalOpen2(false);
        if (!corpRsltIdCnsut) return;
        setIsLoading(true);

        try {
            await updateCnsutCompRsltStatus(corpRsltIdCnsut);
            handleCloseAppDetail();
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.log('Error:', error);
        }
        fetchCnsutSchedules(selectedCnsutResult?.cnsutId);
        setIsLoading(false);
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

    const handleChangeAppContent = (e: any) => {
        const { id, value } = e.target;
        setCnsutAppContent((prev) => ({ ...prev, [id]: value }));
        setValueAppContent(id, value);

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
        fetchCnsutResultData();
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [page, resetfilters]);

    useEffect(() => {
        fetchCnsutsAppStatistics();
        fixedFilters.cnsutYear = filters.cnsutYear;
        fetchCnsutResultData();
    }, [filters.cnsutYear]);

    useEffect(() => {
        if (selectedCnsutResult) {
            fetchCnsutSchedules(selectedCnsutResult.cnsutId);
        }
    }, [cnsutSchedulesPage]);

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
                                additionalComponent={<SecondaryFormButton type="button" text="다운로드" onClick={() => downloadCnsutResultExcel()} />}
                            >
                                <SelectFilter
                                    label="자문연도"
                                    value={filters.cnsutYear}
                                    onChange={(value) => setFilters({ ...filters, cnsutYear: value })}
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

                        <AdvisoryStatus cnsutsAppStatistics={cnsutsAppStatistics} filters={filters} />
                    </div>

                    <DataTableWrapper columns={columns} data={cnsutResultList} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />
                </>
            </div>

            <RegionStatic />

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
                                    <ModalTitle className="mb-4 text-heading-md font-medium" title="자문결과관리" />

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
                                                            <div className="w-full">
                                                                <div className="border" ref={contentRef}>
                                                                    <form onSubmit={onSubmitAppContent} key={cnsutApplicationForm?.cnsutId}>
                                                                    <div className="grid grid-cols-1 divide-y">
                                                                        
                                                                        <div className="flex">
                                                                            <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-medium">신청사항</div>
                                                                            <div className="w-full flex-1">
                                                                                <div className="grid grid-cols-1 divide-y">
                                                                                    {[
                                                                                        { label: '문서번호', value: cnsutApplicationForm?.cnsutDocumentNumber || '' },
                                                                                    ].map(({ label, value }, index) => (
                                                                                        <div key={index} className="flex">
                                                                                            <div className="w-40 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                                            <div className="flex-1 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                    
                                                                                    <div className="flex">
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">신청주제</div>
                                                                                        <div className="flex-1 p-2">
                                                                                            <FormField.Input
                                                                                                label=''
                                                                                                minWidth='min-w-0'
                                                                                                value={cnsutAppContent.applicationTitle || ''}
                                                                                                id='applicationTitle'
                                                                                                onChange={(e) => handleChangeAppContent(e)}
                                                                                                maxLength={100}
                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                    
                                                                                    {[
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
                                                                                            <div className="w-40 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                                            <div className="flex-1 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>

                                                                        <div className="flex">
                                                                            <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-medium">기업정보</div>
                                                                            <div className="w-full flex-1">
                                                                                <div className="grid grid-cols-1 divide-y break-keep">
                                                                                    {[
                                                                                        // {
                                                                                        //     label: '자문희망일',
                                                                                        //     value:
                                                                                        //         [cnsutApplicationForm?.desiredDateFirst, cnsutApplicationForm?.desiredDateSecond]
                                                                                        //             .filter(Boolean)
                                                                                        //             .map((date) => date?.split('T')[0])
                                                                                        //             .join(' ~ ') || '날짜 미지정',
                                                                                        // },
                                                                                        // { label: '참석 예정인원', value: `${cnsutApplicationForm?.expectedParticipantsCnt || ''}명` },
                                                                                    ].map(({ label, value }, index) => (
                                                                                        <div key={index} className="flex">
                                                                                            <div className="w-40 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                                            <div className="flex-1 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                    <div  className="flex">
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium whitespace-pre-line break-keep">자문희망일</div>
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
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium whitespace-pre-line break-keep">참석 예정인원</div>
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
                                                                                    <div className="flex">
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">자문 신청배경 및 목적</div>
                                                                                        <div className="flex-1 p-2">
                                                                                            <FormField.TextArea
                                                                                                label=''
                                                                                                minWidth='min-w-0'
                                                                                                value={cnsutAppContent.applicationBackground || ''}
                                                                                                id='applicationBackground'
                                                                                                onChange={(e) => handleChangeAppContent(e)}
                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="flex">
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">자문요청사항</div>
                                                                                        <div className="flex-1 p-2">
                                                                                            <FormField.TextArea
                                                                                                label=''
                                                                                                minWidth='min-w-0'
                                                                                                value={cnsutAppContent?.requestDetails || ''}
                                                                                                id='requestDetails'
                                                                                                onChange={(e) => handleChangeAppContent(e)}
                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="flex">
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">자문으로 기획 또는 구현하고자 하는 기술/제품/서비스 및 관련 표준</div>
                                                                                        <div className="flex-1 p-2">
                                                                                            <FormField.TextArea
                                                                                                label=''
                                                                                                minWidth='min-w-0'
                                                                                                value={cnsutAppContent?.targetTechStd || ''}
                                                                                                id='targetTechStd'
                                                                                                onChange={(e) => handleChangeAppContent(e)}
                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="flex">
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">관련하여 추진중인 정부사업</div>
                                                                                        <div className="flex-1 p-2">
                                                                                            <FormField.TextArea
                                                                                                label=''
                                                                                                minWidth='min-w-0'
                                                                                                value={cnsutAppContent?.ongoingGovProjects || ''}
                                                                                                id='ongoingGovProjects'
                                                                                                onChange={(e) => handleChangeAppContent(e)}
                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex">
                                                                            <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-medium">자문전문가</div>
                                                                            <div className="w-full flex-1">
                                                                                <div className="grid grid-cols-1 divide-y break-keep">
                                                                                    {[{ label: '자문전문가', value: cnsutApplicationForm?.expertList || '' }].map(({ label, value }, index) => (
                                                                                        <div key={index} className="flex">
                                                                                            <div className="w-40 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                                            <div className="flex-1 p-2">{value.length > 0 ? value.map((expert) => expert.expertNm).join(', ') : '-'}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex">
                                                                            <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-medium">기업정보</div>
                                                                            <div className="w-full flex-1">
                                                                                <div className="grid grid-cols-1 divide-y break-keep">
                                                                                    {[
                                                                                        { label: '기업명', value: cnsutApplicationForm?.compName || '' },
                                                                                        { label: '설립연도', value: `${cnsutApplicationForm?.estbYear || ''}년` },
                                                                                        { label: '전년도 매출액', value: cnsutApplicationForm?.salesAmountNm || '' },
                                                                                        { label: '상시종업원수', value: cnsutApplicationForm?.employeeStatusNm || '' },
                                                                                        { label: '홈페이지', value: cnsutApplicationForm?.url || '' },
                                                                                        { label: '주요제품/서비스', value: cnsutApplicationForm?.service || '' },
                                                                                        { label: '주소', value: `${cnsutApplicationForm?.addr || ''} ${cnsutApplicationForm?.addrDetail || ''}` },
                                                                                    ].map(({ label, value }, index) => (
                                                                                        <div key={index} className="flex">
                                                                                            <div className="w-40 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                                            <div className="flex-1 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex">
                                                                            <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-medium">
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
                                                                                                <PDFViewerDownloader
                                                                                                    fileName={cnsutApplicationForm?.fileName || null}
                                                                                                    fileId={cnsutApplicationForm?.cnsutId || 0}
                                                                                                    onView={postPDFViewerCnsutExpertsCertification}
                                                                                                    onDownload={downloadCnsutExpertsCertification}
                                                                                                />
                                                                                            )
                                                                                        }, // 수정필요. 다운로드가 필요할 듯함
                                                                                    ].map(({ label, value }, index) => (
                                                                                        <div key={index} className="flex">
                                                                                            <div className="w-40 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                                            <div className="flex-1 p-2">{value}</div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    </form>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className={`mt-4 flex items-center justify-end gap-2`}>
                                                            <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
                                                            <SecondaryFormButton type="button" text="인쇄" onClick={() => reactToPrintFn()} />
                                                            <UpdateFormButton type="button" text="저장" onClick={() => setIsSaveConsultModalOpen(true)} />
                                                        </div>
                                                    </div>
                                                </>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="pt-4">
                                                    <div className="max-w-full overflow-x-auto">
                                                        <div className="w-full">
                                                            <div className="border" ref={contentRef}>
                                                                <div className="grid grid-cols-1 divide-y">
                                                                    <div className="flex">
                                                                        <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-medium">전문가정보</div>
                                                                        <div className="w-full flex-1">
                                                                            <div className="grid grid-cols-1 divide-y">
                                                                                {[
                                                                                    { label: '소속', value: cnsutExpertsRslt?.currentWorkplace || '' },
                                                                                    { label: '직위', value: cnsutExpertsRslt?.position || '' },
                                                                                    { label: '성명', value: cnsutExpertsRslt?.name || '' },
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
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                                        <div className="flex-1 p-2">{value}</div>
                                                                                    </div>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    <div className="flex">
                                                                        <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-medium">자문활동 개요</div>
                                                                        <div className="w-full flex-1">
                                                                            <div className="grid grid-cols-1 divide-y break-keep">
                                                                                {[
                                                                                    { label: '자문제목', value: cnsutExpertsRslt?.title || '' },
                                                                                    { label: '자문내용 구분', value: cnsutExpertsRslt?.cateList?.map((cate) => cate.cateNm).join(', ') || '' },
                                                                                    {
                                                                                        label: '자문방식',
                                                                                        value: (
                                                                                            <div className="flex items-center gap-4">
                                                                                                <input 
                                                                                                    type="text"
                                                                                                    value={cnsutExpertsRslt?.typeNm || ''}
                                                                                                    disabled={true}
                                                                                                />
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
                                                                                    // { label: '주요이슈', value: cnsutExpertsRslt?.mainIssue || '' },
                                                                                    // { label: '자문내용', value: cnsutExpertsRslt?.content || '' },
                                                                                    // {
                                                                                    //     label: '자문자료 첨부',
                                                                                    //     value: (
                                                                                    //         cnsutExpertsRslt?.expertFileList?.filter(file => file.typeNm === "자문자료") && cnsutExpertsRslt?.expertFileList?.filter(file => file.typeNm === "자문자료").length > 0 ? (
                                                                                    //             cnsutExpertsRslt?.expertFileList?.filter(file => file.typeNm === "자문자료").map((file) => (
                                                                                    //                 <PDFViewerDownloader
                                                                                    //                     fileName={file?.fileName || null}
                                                                                    //                     fileId={file?.expertRsltFileId || 0}
                                                                                    //                     onView={getPDFViewerCnsutExpertsFile}
                                                                                    //                     onDownload={downloadCnsutExpertsRsltFile}
                                                                                    //                 />
                                                                                    //             ))
                                                                                    //         ):(
                                                                                    //             <span>-</span>
                                                                                    //         )
                                                                                    //     ),
                                                                                    // },
                                                                                    // { label: '자문성과', value: cnsutExpertsRslt?.etcRslt || '' },
                                                                                ].map(({ label, value }, index) => (
                                                                                    <div key={index} className="flex">
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                                        <div className="flex-1 p-2">{value}</div>
                                                                                    </div>
                                                                                ))}
                                                                                <div  className="flex">
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">주요이슈</div>
                                                                                        <div className="flex-1 p-2">
                                                                                            <FormField.TextArea
                                                                                                minWidth="min-w-0"
                                                                                                label=""
                                                                                                id="mainIssue"
                                                                                                value={cnsutExpertsCnsutRslt?.mainIssue || ''}
                                                                                                onChange={(e) => handleSetCnsutExpertsRslt('mainIssue', e.target.value)}
                                                                                            />
                                                                                        </div>   
                                                                                    </div>
                                                                                <div  className="flex">
                                                                                    <div className="w-40 border-r bg-gray-100 p-2 font-medium">자문내용</div>
                                                                                    <div className="flex-1 p-2">
                                                                                        <FormField.TextArea
                                                                                            minWidth="min-w-0"
                                                                                            label=""
                                                                                            id="content"
                                                                                            value={cnsutExpertsCnsutRslt?.content || ''}
                                                                                            onChange={(e) => handleSetCnsutExpertsRslt('content', e.target.value)}
                                                                                        />
                                                                                    </div>
                                                                                </div>
                                                                                <div  className="flex">
                                                                                    <div className="w-40 border-r bg-gray-100 p-2 font-medium">자문성과</div>
                                                                                    <div className="flex-1 p-2">
                                                                                        <FormField.TextArea
                                                                                            minWidth="min-w-0"
                                                                                            label=""
                                                                                            id="etcRslt"
                                                                                            value={cnsutExpertsCnsutRslt?.etcRslt || ''}
                                                                                            onChange={(e) => handleSetCnsutExpertsRslt('etcRslt', e.target.value)}
                                                                                        />
                                                                                    </div>
                                                                                </div>
                                                                                <div  className="flex">
                                                                                    <div className="w-40 border-r bg-gray-100 p-2 font-medium">자문료</div>
                                                                                    <div className="flex-1 p-2">
                                                                                        <div className="flex items-center gap-2">
                                                                                            <FormField.Input
                                                                                                minWidth="min-w-0"
                                                                                                type="number"
                                                                                                label=""
                                                                                                id="cnsutFee"
                                                                                                value={cnsutExpertsCnsutRslt?.cnsutFee || ''}
                                                                                                onChange={(e) => handleSetCnsutExpertsRslt('cnsutFee', Number(e.target.value))}
                                                                                            />
                                                                                            <span className="mb-4">원</span>
                                                                                            <p className='mb-4 text-xs text-gray-500'>{Number(cnsutExpertsCnsutRslt?.cnsutFee).toLocaleString()+' 원'}</p>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div  className="flex">
                                                                                    <div className="w-40 border-r bg-gray-100 p-2 font-medium">자문자료 첨부</div>
                                                                                    <div className="flex-1 p-2">
                                                                                        <FormField.FileAttachmentForm
                                                                                            minWidth='min-w-0'
                                                                                            label=""
                                                                                            files={cnsutExpertsCnsutRslt?.files}
                                                                                            _type='expertRslt'
                                                                                            setFiles={(files)=>{
                                                                                                handleSetCnsutExpertsRslt('files', files);
                                                                                            }}
                                                                                            
                                                                                            handleSetFileDeleteIds={(fileIds) => {
                                                                                                handleDeleteCnsutExpertsRsltFile(fileIds);
                                                                                            }}
                                                                                            accept=".pdf, .doc, .docx, .xls, .xlsx, .ppt, .pptx"
                                                                                        ></FormField.FileAttachmentForm>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    {/* <div className="flex">
                                                                        <div className="flex w-40 items-center border-r bg-gray-100 p-2 font-medium">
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
                                                                                            <>
                                                                                                {cnsutExpertsRslt?.expertFileList?.filter(file => file.typeNm === "경비신청서").map((file) => (
                                                                                                    <PDFViewerDownloader
                                                                                                        fileName={file?.fileName || null}
                                                                                                        fileId={file?.expertRsltFileId || 0}
                                                                                                        onView={getPDFViewerCnsutExpertsFile}
                                                                                                        onDownload={downloadCnsutExpertsRsltFile}
                                                                                                    />
                                                                                                )) || ''}

                                                                                            </>                                                                                        ),
                                                                                    },
                                                                                ].map(({ label, value }, index) => (
                                                                                    <div key={index} className="flex">
                                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                                        <div className="flex-1 p-2">{value}</div>
                                                                                    </div>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    </div> */}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className={`mt-4 flex flex-wrap items-center justify-end gap-2`}>
                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
                                                        {/* <SecondaryFormButton
                                                            type="button"
                                                            text="다운로드"
                                                            onClick={() => downloadCnsutExpertsRsltExcel(cnsutExpertsRslt?.scheduleId)}
                                                            disabled={!cnsutExpertsRslt}
                                                        /> */}
                                                        <SecondaryFormButton type="button" text="인쇄" onClick={() => reactToPrintFn()} disabled={!cnsutExpertsRslt} />
                                                        <SecondaryFormButton type="button" text="저장" onClick={() => setIsSaveExpertsConsultModalOpen(true)} />
                                                        <UpdateFormButton
                                                            type="button"
                                                            text="승인"
                                                            onClick={() => {
                                                                setExpertIdCnsut(cnsutExpertsRslt?.expertRsltId);
                                                                setIsExpertResultApproveModalOpen(true);
                                                            }}
                                                            disabled={!cnsutExpertsRslt || cnsutExpertsRslt.status === '승인완료'}
                                                        />
                                                    </div>
                                                </div>
                                            </TabPanel>
                                            <TabPanel>
                                                <div className="pt-4">
                                                    <div className="border" ref={contentRef}>
                                                        <div className="grid grid-cols-1 divide-y">
                                                            <div className="w-full flex-1">
                                                                <div className="grid grid-cols-1 divide-y">
                                                                    {[
                                                                        { label: '기업명', value: cnsutCompRslt?.compName || '' },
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
                                                                        // { label: '참석인원', value: `${cnsutCompRslt?.participantCnt || ''}명` },
                                                                        // {
                                                                        //     label: '자문참석자 명단',
                                                                        //     value: (
                                                                        //         <>
                                                                        //             {cnsutCompRslt?.fileList.length > 0
                                                                        //                 ? cnsutCompRslt?.fileList
                                                                        //                       .filter((file) => file.type === 716)
                                                                        //                       .map((file) => (
                                                                        //                         <PDFViewerDownloader
                                                                        //                             fileName={file?.fileName || null}
                                                                        //                             fileId={file?.fileId || 0}
                                                                        //                             onView={getPDFViewerCnsutCompanyFile}
                                                                        //                             onDownload={downloadCnsutCompRsltFile}
                                                                        //                         />
                                                                        //                       ))
                                                                        //                 : ''}
                                                                        //         </>
                                                                        //     ),
                                                                        // },
                                                                        // {
                                                                        //     label: '기타첨부파일',
                                                                        //     value: (
                                                                        //         <>
                                                                        //             {cnsutCompRslt?.fileList.length > 0
                                                                        //                 ? cnsutCompRslt?.fileList
                                                                        //                       .filter((file) => file.type !== 716)
                                                                        //                       .map((file) => (
                                                                        //                         <PDFViewerDownloader
                                                                        //                             fileName={file?.fileName || null}
                                                                        //                             fileId={file?.fileId || 0}
                                                                        //                             onView={getPDFViewerCnsutCompanyFile}
                                                                        //                             onDownload={downloadCnsutCompRsltFile}
                                                                        //                         />
                                                                        //                       ))
                                                                        //                 : ''}
                                                                        //         </>
                                                                        //     ),
                                                                        // },
                                                                    ].map(({ label, value }, index) => (
                                                                        <div key={index} className="flex">
                                                                            <div className="w-40 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                            <div className="flex-1 p-2">{value}</div>
                                                                        </div>
                                                                    ))}
                                                                    <div  className="flex">
                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">참석자명단</div>
                                                                        <div className="flex-1 p-2">
                                                                            <FormField.FileAttachmentForm
                                                                                minWidth='min-w-0'
                                                                                label=""
                                                                                files={cnsutCompCnsutRslt?.participantFiles}
                                                                                _type='compRslt'
                                                                                setFiles={(files)=>{
                                                                                    handleSetCnsutCompRslt('participantFiles', files);
                                                                                }}
                                                                                
                                                                                handleSetFileDeleteIds={(fileIds) => {
                                                                                    handleDeleteCnsutCompRsltFile(fileIds,716);
                                                                                }}
                                                                                accept=".pdf, .doc, .docx, .xls, .xlsx, .ppt, .pptx"
                                                                            ></FormField.FileAttachmentForm>
                                                                        </div>
                                                                    </div>
                                                                    <div  className="flex">
                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">참석인원</div>
                                                                        <div className="flex-1 p-2">
                                                                            <FormField.Input
                                                                                minWidth="min-w-0"
                                                                                type="number"
                                                                                label=""
                                                                                id="participantCnt"
                                                                                value={Number(cnsutCompCnsutRslt?.participantCnt)}
                                                                                onChange={(e) => handleSetCnsutCompRslt('participantCnt', Number(e.target.value))}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                    <div  className="flex">
                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">자문내용</div>
                                                                        <div className="flex-1 p-2">
                                                                            <FormField.TextArea
                                                                                minWidth="min-w-0"
                                                                                label=""
                                                                                id="content"
                                                                                value={cnsutCompCnsutRslt?.content}
                                                                                onChange={(e) => handleSetCnsutCompRslt('content', e.target.value)}
                                                                            />
                                                                            
                                                                        </div>
                                                                    </div>
                                                                    
                                                                    <div  className="flex">
                                                                        <div className="w-40 border-r bg-gray-100 p-2 font-medium">기타첨부파일</div>
                                                                        <div className="flex-1 p-2">
                                                                            <FormField.FileAttachmentForm
                                                                                minWidth='min-w-0'
                                                                                label=""
                                                                                files={cnsutCompCnsutRslt?.etcFiles}
                                                                                _type='compRslt'
                                                                                setFiles={(files)=>{
                                                                                    handleSetCnsutCompRslt('etcFiles', files);
                                                                                }}
                                                                                
                                                                                handleSetFileDeleteIds={(fileIds) => {
                                                                                    handleDeleteCnsutCompRsltFile(fileIds,717);
                                                                                }}
                                                                                accept=".pdf, .doc, .docx, .xls, .xlsx, .ppt, .pptx"
                                                                            ></FormField.FileAttachmentForm>
                                                                        </div>
                                                                    </div>

                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className={`mt-4 flex flex-wrap items-center justify-end gap-2`}>
                                                        <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
                                                        {/* <SecondaryFormButton
                                                            type="button"
                                                            text="다운로드"
                                                            onClick={() => downloadCnsutCompRsltExcel(cnsutCompRslt?.scheduleId)}
                                                            disabled={!cnsutCompRslt}
                                                        /> */}
                                                        <SecondaryFormButton type="button" text="인쇄" onClick={() => reactToPrintFn()} disabled={!cnsutCompRslt} />
                                                        <SecondaryFormButton type="button" text="저장" onClick={() => setIsSaveCompConsultModalOpen(true)} />
                                                        <CreateFormButton type="button" text="설문조사" onClick={() => handleClickSurvey(cnsutCompRslt?.scheduleId)} disabled={!cnsutCompRslt} />
                                                        <UpdateFormButton
                                                            type="button"
                                                            text="승인"
                                                            onClick={() => {
                                                                setCorpRsltIdCnsut(cnsutCompRslt?.corpRsltId);
                                                                setIsUpdateModalOpen2(true);
                                                            }}
                                                            disabled={!cnsutCompRslt || cnsutCompRslt.status === '승인완료'}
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
                                                                        <>
                                                                            <div className="space-y-6 px-4 pt-4" ref={contentRef}>
                                                                                <div>
                                                                                    <h1 className="text-center text-2xl font-medium">{cnsutSurvey?.title}</h1>
                                                                                </div>

                                                                                {cnsutSurvey?.surveyItems.map((surveyItem, index) => (
                                                                                    <div className="rounded-lg border p-2">
                                                                                        <div key={index}>
                                                                                            <div className="mb-3 flex h-9 items-center bg-grey-600 px-4">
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
                                                                                                                        cnsutResponse?.surveyResItemList.filter(
                                                                                                                            (resItem) =>
                                                                                                                                resItem.surveyItemId === surveyItem.surveyItemId &&
                                                                                                                                resItem.optionResNumber === itemIndex + 1
                                                                                                                        ).length > 0
                                                                                                                    }
                                                                                                                    readOnly={true}
                                                                                                                />
                                                                                                                <span>
                                                                                                                    {item.inputFlag === "N" 
                                                                                                                        ? item.content 
                                                                                                                        : (
                                                                                                                            <div className="flex items-center gap-2">
                                                                                                                                <span>{item.content}</span>
                                                                                                                                <input
                                                                                                                                    type="text"
                                                                                                                                    className="form-input flex-1 h-8"
                                                                                                                                    readOnly={true}
                                                                                                                                    value={
                                                                                                                                        cnsutResponse?.surveyResItemList.find(
                                                                                                                                            (resItem) => 
                                                                                                                                                resItem.surveyItemId === surveyItem.surveyItemId && 
                                                                                                                                                resItem.optionId === item.optionId
                                                                                                                                        )?.textRes || ''
                                                                                                                                    }
                                                                                                                                />
                                                                                                                            </div>
                                                                                                                        )
                                                                                                                    }
                                                                                                                </span>
                                                                                                            </label>
                                                                                                            <div>{surveyItem.textRes || ''}</div>
                                                                                                        </div>
                                                                                                    ))
                                                                                                ) : (
                                                                                                    <input
                                                                                                        type="text"
                                                                                                        className="form-input mx-2 flex-1"
                                                                                                        readOnly={true}
                                                                                                        value={
                                                                                                            cnsutResponse?.surveyResItemList.filter(
                                                                                                                (resItem) => resItem.surveyItemId === surveyItem.surveyItemId
                                                                                                            ).length > 0
                                                                                                                ? cnsutResponse?.surveyResItemList.filter(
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

                                                                            <div className={`mt-4 flex items-center justify-end gap-2 no-print`}>
                                                                                <ListFormButton type="button" text="닫기" onClick={() => handleCloseSurvey()} />
                                                                                <SecondaryFormButton type="button" text="설문내용 다운로드" onClick={() => downloadSurvey(cnsutCompRslt?.scheduleId)} />
                                                                                <SecondaryFormButton type="button" text="인쇄" onClick={() => reactToPrintFn()} />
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
                                                    <form onSubmit={onSubmit}>
                                                        <FormField.Select
                                                            label="담당 관리자"
                                                            name="adminId"
                                                            error={errors.adminId?.message}
                                                            options={adminManagers.map((col) => ({
                                                                label: col.name,
                                                                value: col.memberId,
                                                            }))}
                                                            value={adminOpinionRequest.adminId}
                                                            onChange={(e) => {
                                                                setAdminOpinionRequest({ ...adminOpinionRequest, adminId: e }), setValue('adminId', e);
                                                            }}
                                                            placeholder="배너그룹 선택"
                                                        />

                                                        <div className="flex items-center justify-end gap-2">
                                                            <CreateFormButton
                                                                type="button"
                                                                text="담당관리자 변경 이력"
                                                                onClick={() => {
                                                                    fetchCnsutChangeManager(selectedCnsutResult?.cnsutId);
                                                                    setModal2(true);
                                                                }}
                                                                className = 'tta-btn tta-btn--md tta-btn-primary mb-4'
                                                            />
                                                        </div>
                                                        <FormField.TextArea
                                                            label="특이사항"
                                                            id="specialNotes"
                                                            error={errors.specialNotes?.message}
                                                            value={adminOpinionRequest.specialNotes}
                                                            maxLength={300}
                                                            onChange={(e) => (
                                                                setAdminOpinionRequest({ ...adminOpinionRequest, specialNotes: e.target.value }),
                                                                setValue('specialNotes', e.target.value)
                                                            )}
                                                        />
                                                        <FormField.TextArea
                                                            label="참고사항"
                                                            id="reference"
                                                            error={errors.reference?.message}
                                                            value={adminOpinionRequest.reference}
                                                            maxLength={300}
                                                            onChange={(e) => {
                                                                setAdminOpinionRequest({ ...adminOpinionRequest, reference: e.target.value }),
                                                                    setValue('reference', e.target.value);
                                                            }}
                                                        />

                                                        <div className={`mt-4 flex items-center justify-end gap-2`}>
                                                            <ListFormButton type="button" text="목록" onClick={() => handleCloseAppDetail()} />
                                                            <UpdateFormButton
                                                                type="submit"
                                                                text="저장"
                                                                onClick={() => {
                                                                    setSelectedCnsutId(selectedCnsutResult?.cnsutId);
                                                                    setSelectedScheduleId(selectedCnsutResult?.scheduleId);
                                                                }}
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
                                                                        <>
                                                                            <div className="pt-4">
                                                                                {/* <h1 className="mb-6 text-center text-2xl font-medium">담당관리자 변경 이력</h1> */}
                                                                                {/* <DataTableWrapper
                                                                                    columns={columns2}
                                                                                    data={cnsutChangeManager}
                                                                                    totalRecords={totalRecords}
                                                                                    pageSize={pageSize}
                                                                                    page={page}
                                                                                /> */}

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

            {/* 전문가 자문 결과 승인 모달 */}
            <CheckModal
                isOpen={isExpertResultApproveModalOpen}
                onClose={() => setIsExpertResultApproveModalOpen(false)}
                onConfirm={handleUpdateCnsutExpertsRsltStatus}
                type="update"
                title="전문가 자문 결과 승인"
                message="전문가 자문 결과를 승인하시겠습니까?"
                buttonText2="승인"
            />

            {/* 기업 자문 결과 승인 모달 */}
            <CheckModal
                isOpen={isUpdateModalOpen2}
                onClose={() => setIsUpdateModalOpen2(false)}
                onConfirm={handleUpdateCnsutCompRsltStatus}
                type="update"
                title="기업 자문 결과 승인"
                message="기업 자문 결과를 승인하시겠습니까?"
                buttonText2="승인"
            />

            {/* 기업 자문 결과 승인 모달 */}
            <CheckModal
                isOpen={isAdminOpinionModalOpen}
                onClose={() => setIsAdminOpinionModalOpen(false)}
                onConfirm={updateAdminOpinion}
                type="update"
                title="관리자 의견 수정"
                message="관리자 의견을 수정하시겠습니까?"
                buttonText2="수정"
            />

            

            <CheckModal
                isOpen={isSaveCompConsultModalOpen}
                onClose={() => setIsSaveCompConsultModalOpen(false)}
                onConfirm={onSubmitCompCnsutRslt}
                type="update"
                title="기업 자문 결과 저장"
                message="기업 자문 결과를 저장하시겠습니까?"
                buttonText2="저장"
            />

<CheckModal
                isOpen={isSaveExpertsConsultModalOpen}
                onClose={() => setIsSaveExpertsConsultModalOpen(false)}
                onConfirm={onSubmitExpertsCnsutRslt}
                type="update"
                title="전문가 자문 결과 저장"
                message="전문가 자문 결과를 저장하시겠습니까?"
                buttonText2="저장"
            />

            <CheckModal
                isOpen={isSaveConsultModalOpen}
                onClose={() => setIsSaveConsultModalOpen(false)}
                onConfirm={onSubmitAppContent}
                type="update"
                title="자문 저장"
                message="자문을 저장하시겠습니까?"
                buttonText2="저장"
            />
            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default AppConsultResultManagerListTable;
