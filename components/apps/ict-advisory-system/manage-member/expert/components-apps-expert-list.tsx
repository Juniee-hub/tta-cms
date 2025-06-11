'use client';

import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import 'react-quill/dist/quill.snow.css';

import { DeleteFormButton, ListFormButton, SecondaryFormButton, UpdateFormButton } from '@/components/common/button/form';
import { SecondaryButton, UnderlineButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import {
    DownloadExcelExpertRequestDTO,
    GetAllMainCateRequestDTO,
    GetExpertIdRequestDTO,
    GetExpertsRequestDTO,
    UpdateExpertAdditionalInfoRequestDTO,
    UpdateExpertManagerStatusRequestDTO,
    UpdateExpertStatusRequestDTO,
} from '@/types/advisorySystem/parameters';
import { ExpertLog, Experts, GetAllMainCateResponse, GetExpertAppResponse } from '@/types/advisorySystem/types';
import { UpdateCmsExpertInfoSchema, UpdateCmsExpertInfoType } from '@/types/apps/ict-advisory-system/manage-member/expert/schema';
import { Dialog, Tab, TabGroup, TabList, TabPanel, TabPanels, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import LoadingDialog from '@/components/common/form/Loading';

const defaultFilters = {
    name: '',
    userId: '',
    cnsutAreas: '',
    currentWorkplace: '',
    notApproveFlag: null,
};

const defaultExpertsAdditionalInfo = {
    expertId: '',
    publicFlag: 0,
    type: 0,
    cate: 0,
    additionalInfo: '',
    recognizedExpert: '',
    others: '',
    additionalFlag: 300,
} as UpdateExpertAdditionalInfoRequestDTO;

const defaultSelectedExpert = {
    rowNum: 0,
    name: '',
    username: '',
    position: '',
    currentWorkplace: '',
    mainCateNm: '',
    mainCateCd: '',
    mobileHead: '',
    mobileMid: '',
    mobileTail: '',
    emailHead: '',
    emailTail: '',
    approvalDate: null,
    publicFlag: '',
    typeNm: null,
    typeCd: null,
    cateNm: null,
    cateCd: null,
};

const defaultExpertApp = {
    expertId: '',
    phoneHead: '',
    phoneMid: '',
    phoneTail: '',
    mobileHead: '',
    mobileMid: '',
    mobileTail: '',
    currentWorkplace: '',
    position: '',
    majorField: '',
    cnsutAreas: '',
    majorProject: '',
    techTransferRecord: '',
    researchAchievements: '',
    additionalNotes: '',
    fileName: null,
    createdDate: '',
    approvalDate: null,
    statusNm: '',
    statusCd: 0,
    publicFlagNm: '',
    publicFlagCd: 0,
    typeNm: null,
    typeCd: null,
    cateNm: null,
    cateCd: null,
    additionalInfo: null,
    recognizedExpert: null,
    others: null,
    additionalFlagCd: 300,
    expertAppEduReqDTOList: [],
    expertAppCareerReqDTOList: [],
    expertAppTechMainCateReqDTOList: [],
    expertAppTechSubCateReqDTOList: [],
} as GetExpertAppResponse;

const defaultAllMainCate = {
    codeId: 0,
    mainCateNm: '',
    mainCateCd: 0,
    subCateList: [],
};

let fixedFilters = defaultFilters;

const ExpertListTable = () => {
    const [page, setPage] = useState(1);
    const [notApproveFlag, setNotApproveFlag] = useState<string | null>(null);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [experts, setExperts] = useState<Experts[]>([]);
    const [expertsAdditionalInfo, setExpertsAdditionalInfo] = useState<UpdateExpertAdditionalInfoRequestDTO>(defaultExpertsAdditionalInfo);
    const [checkedExperts, setCheckedExperts] = useState<string[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);

    const [logPage, setLogPage] = useState(1);
    const LOG_PAGE_SIZES = [10, 20, 30, 50, 100];
    const [logPageSize, setLogPageSize] = useState(LOG_PAGE_SIZES[0]);
    const [expertLog, setExpertLog] = useState<ExpertLog[]>([]);
    const [totalRecordsLog, setTotalRecordsLog] = useState(0);

    const [expertApp, setExpertApp] = useState<GetExpertAppResponse>(defaultExpertApp);
    const [allMainCate, setAllMainCate] = useState<GetAllMainCateResponse[]>([defaultAllMainCate]);

    const [selectedExpert, setSelectedExpert] = useState<Experts>(defaultSelectedExpert);
    const [showDetails, setShowDetails] = useState(false);

    const [isHistoryModal, setIsHistoryModal] = useState(false);
    const [isRejectModal, setIsRejectModal] = useState(false);
    const [isSuspendedExpertModalOpen, setIsSuspendedExpertModalOpen] = useState(false);
    const [isResumeExpertModalOpen, setIsResumeExpertModalOpen] = useState(false);
    const [suspensionReason, setSuspensionReason] = useState('');
    // const quillFormats = ['header', 'font', 'size', 'bold', 'italic', 'underline', 'strike', 'blockquote', 'align', 'list', 'bullet', 'color', 'background', 'link', 'image'];

    const { postGetExperts, postGetExpertLog, postGetExpertApp, postGetAllMainCate, postUpdateExpertStatus, postUpdateExpertAdditionalInfo, postExpertDownloadExcel, postUpdateExpertManagerStatus } = useApiAdvisorySystem();

    // const [errors, setErrors] = useState<Record<string, string>>({});

    const [search, setSearch] = useState('');

    const [rejectReason, setRejectReason] = useState('');
    // const [errorsCustom, setErrorsCustom] = useState<Record<string, string>>({});

    const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [rerenderKey,setRerenderKey] = useState(0);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<UpdateCmsExpertInfoType>({
        resolver: zodResolver(UpdateCmsExpertInfoSchema),
        defaultValues: defaultExpertsAdditionalInfo,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(
        () => {
            setIsSaveModalOpen(true);
        },
        (errors) => {
            console.log('errors', errors);
            console.log('formData', expertsAdditionalInfo);
        }
    );

    const handleSave = () => {
        setIsSaveModalOpen(false);
        setIsLoading(true);
        
        updateExpertAdditionalInfo();
        fetchExpertsData();
        fetchExpertAppData(selectedExpert.username);
        setShowDetails(false);

        setIsLoading(false);
    };

    const fetchExpertsData = async () => {
        let reqDTO: GetExpertsRequestDTO = {
            name: fixedFilters.name || null,
            userId: fixedFilters.userId || null,
            cnsutAreas: fixedFilters.cnsutAreas || null,
            currentWorkplace: fixedFilters.currentWorkplace || null,
            notApproveFlag: notApproveFlag,
        };

        try {
            const response = await postGetExperts(reqDTO, page - 1, pageSize);
            setExperts(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const fetchExpertLogData = async (username: string) => {
        let reqDTO: GetExpertIdRequestDTO = {
            expertId: username,
        };

        try {
            const response = await postGetExpertLog(reqDTO, logPage - 1, logPageSize);
            const newContent = response.content.flatMap((item) => (item.cateList.length > 0 ? item.cateList.map((cate) => ({ ...item, cateNm: cate.cateNm })) : [item]));
            setExpertLog(newContent);
            setTotalRecordsLog(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchExpertsData();
    }, []);

    const fetchExpertAppData = async (username: string) => {
        let reqDTO: GetExpertIdRequestDTO = {
            expertId: username,
        };

        try {
            const response = await postGetExpertApp(reqDTO);
            setExpertApp(response);
            console.log({ response });
            setExpertsAdditionalInfo({
                expertId: response?.expertId || '',
                additionalInfo: response?.additionalInfo || '',
                cate: response?.cateCd || 0,
                others: response?.others || '',
                publicFlag: response?.publicFlagCd || 0,
                recognizedExpert: response?.recognizedExpert || '',
                type: response?.typeCd || 0,
                additionalFlag: response.additionalFlagCd,
            });
            reset({
                expertId: response?.expertId || '',
                additionalInfo: response?.additionalInfo || '',
                cate: response?.cateCd || 0,
                others: response?.others || '',
                publicFlag: response?.publicFlagCd || 0,
                recognizedExpert: response?.recognizedExpert || '',
                type: response?.typeCd || 0,
                additionalFlag: response.additionalFlagCd||300,
            });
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

    const fetchExpertDownloadExcelData = async () => {
        let reqDTO: DownloadExcelExpertRequestDTO = {
            name: fixedFilters.name || null,
            userId: fixedFilters.userId || null,
            cnsutAreas: fixedFilters.cnsutAreas || null,
            currentWorkplace: fixedFilters.currentWorkplace || null,
            notApproveFlag: notApproveFlag,
            expertList: checkedExperts,
        };

        setIsLoading(true);
        try {
            const response = await postExpertDownloadExcel(reqDTO);
            const blob = new Blob([response.blob], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '전문가.xlsx';
            }
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName; // 다운로드할 파일 이름
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.log('Error:', error);
        }
        setIsLoading(false);
    };

    const updateExpertStatus = async (expertId: string, status: number, rejectReason: string = '') => {
        let reqDTO: UpdateExpertStatusRequestDTO = {
            expertId: expertId,
            status: status,
            rejectReason: rejectReason,
        };

        try {
            const response = await postUpdateExpertStatus(reqDTO);
            setExpertApp((prev) => ({
                ...prev,
                statusCd: status,
            }));
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const updateExpertAdditionalInfo = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('additionalInfo');

        let reqDTO: UpdateExpertAdditionalInfoRequestDTO = {
            expertId: expertsAdditionalInfo.expertId,
            publicFlag: expertsAdditionalInfo.publicFlag,
            type: expertsAdditionalInfo.type,
            cate: expertsAdditionalInfo.cate,
            additionalInfo: editorContent,
            recognizedExpert: expertsAdditionalInfo.recognizedExpert || null,
            others: expertsAdditionalInfo.others || null,
            additionalFlag: expertsAdditionalInfo.additionalFlag,
        };
        console.log(reqDTO);

        try {
            const response = await postUpdateExpertAdditionalInfo(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const handleRowClick = async (row) => {
        await setSelectedExpert(row);
        await fetchAllMainCateData();
        await fetchExpertAppData(row.username);
        setShowDetails(true);
    };

    const handelCloseDetail = () => {
        setShowDetails(false);
        setTimeout(() => {
            handleInitExpert();
            handleInitExpertAdditionalInfo();
        }, 100);
        reset();
    };

    const handleRowClickLog = async (row) => {
        await fetchExpertLogData(row.username);
        setSelectedExpert(row);
        setIsHistoryModal(true);
    };

    const handelCloseRejectModal = () => {
        setIsRejectModal(false);
        setTimeout(() => {
            // handleInitExpert();
            // handleInitExpertAdditionalInfo();
        }, 100);
    };

    const handleInitExpert = () => {
        setSelectedExpert(defaultSelectedExpert);
        setExpertApp(defaultExpertApp);
        handleInitExpertAdditionalInfo();
    };

    const handleUpdateExpertStatus = async (expertId: string, status: number, rejectReason: string = '') => {
        setIsApproveModalOpen(false);
        setIsLoading(true);

        await updateExpertStatus(expertId, status, rejectReason);
        await fetchExpertsData();

        setIsLoading(false);
    };

    const handleRejectExpertStatus = async () => {
        setIsRejectModalOpen(false);
        setIsLoading(true);
        
        await updateExpertStatus(expertApp.expertId, 297, rejectReason);
        await fetchExpertsData();
        
        handelCloseRejectModal();
        setRejectReason('');
        setIsLoading(false);
    };

    const expertManagerStatus = async (expertId: string, status: 358 | 359, notes: string = '') => {
        let reqDTO: UpdateExpertManagerStatusRequestDTO = {
            expertId: expertId,
            status: status,
            notes: notes,
        };
        try {
            const response = await postUpdateExpertManagerStatus(reqDTO);
        } catch (error) {
            console.log('Error:', error);
        }
    }


    const handleSuspendExpert = async () => {
        setIsSuspendedExpertModalOpen(false);
        setIsLoading(true);
        
        await expertManagerStatus(expertApp.expertId, 359, suspensionReason)
        await fetchExpertsData()
        await fetchExpertAppData(expertApp.expertId).then(()=>{
            setRerenderKey(prev=>prev+1);
        })
        setSuspensionReason('');
        setIsLoading(false);
    };

    const handleResumeExpert = async () => {
        setIsResumeExpertModalOpen(false);
        setIsLoading(true);
        
        await expertManagerStatus(expertApp.expertId, 358, '');
        await fetchExpertsData()
        await fetchExpertAppData(expertApp.expertId).then(()=>{
            setRerenderKey(prev=>prev+1);
        })
        setIsLoading(false);
    };

    const handleDownload = async () => {
        await fetchExpertDownloadExcelData();
    };

    const handleInitExpertAdditionalInfo = () => {
        setExpertsAdditionalInfo(defaultExpertsAdditionalInfo);
    };

    const [resetfilters, setResetfilters] = useState(false);
    // const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const handleSearch = () => {
        fixedFilters = {
            name: filters.name,
            userId: filters.userId,
            cnsutAreas: filters.cnsutAreas,
            currentWorkplace: filters.currentWorkplace,
            notApproveFlag: null,
        };

        if (page === 1) {
            fetchExpertsData();
        } else {
            setPage(1);
        }

        setSearch(search);
        setCheckedExperts([]);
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
        fetchExpertsData();
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [page, resetfilters]);

    useEffect(() => {
        fetchExpertsData();
        setCheckedExperts([]);
    }, [notApproveFlag]);

    useEffect(() => {
        setPage(1);
        setLogPage(1);
    }, [pageSize, logPageSize, notApproveFlag]);

    useEffect(() => {
        if (selectedExpert) {
            fetchExpertLogData(selectedExpert.username);
        }
    }, [logPage, logPageSize]);


    // useEffect(() => {
    //     if (expertApp) {
    //         setExpertsAdditionalInfo({
    //             expertId: expertApp?.expertId || '',
    //             additionalInfo: expertApp?.additionalInfo || '',
    //             cate: expertApp?.cateCd || 0,
    //             others: expertApp?.others || '',
    //             publicFlag: expertApp?.publicFlagCd || 0,
    //             recognizedExpert: expertApp?.recognizedExpert || '',
    //             type: expertApp?.typeCd || 0,
    //         });
    //     } else {
    //         handleInitExpertAdditionalInfo();
    //     }
    // }, [expertApp]);

    // useEffect(() => {
    //     let previousContent = '';
    //     // Function to capture value on changes
    //     const handleValueChange = () => {
    //         const content = (window as any).DEXT5?.getBodyValue('content');
    //         if (content !== previousContent) {
    //             previousContent = content; // Update the previous content
    //             setExpertsAdditionalInfo((prev) => ({ ...prev, additionalInfo: content }));
    //         }
    //     };

    //     // Add a periodic check to simulate `onChange`
    //     const interval = setInterval(() => {
    //         handleValueChange();
    //     }, 800);

    //     return () => clearInterval(interval); // Clean up on unmount
    // }, []);

    const columns1 = [
        {
            accessor: 'selection',
            title: '선택',
            width: 75,
            textAlign: 'center',
            render: (row) => (
                <div className="flex items-center justify-center">
                    <label className="tta-checkbox -mt-5 ml-2">
                        <input
                            type="checkbox"
                            className="h-4 w-4 cursor-pointer"
                            checked={checkedExperts.includes(row.username)}
                            onChange={() => {
                                if (checkedExperts.includes(row.username)) {
                                    setCheckedExperts(checkedExperts.filter((username) => username !== row.username));
                                } else {
                                    setCheckedExperts([...checkedExperts, row.username]);
                                }
                            }}
                        />
                        <span className="tta-checkbox--checkmark"></span>
                    </label>
                </div>
            ),
        },
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'name',
            title: '이름',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-words">
                    <UnderlineButton text={row.name} onClick={() => handleRowClick(row)} />
                </div>
            ),
        },
        {
            accessor: 'username',
            title: 'ID',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-words">{row.username}</div>,
        },
        {
            accessor: 'expertStatusNm',
            title: '활동 상태',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'currentWorkplace',
            title: '소속',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-words">{row.currentWorkplace}</div>,
        },
        {
            accessor: 'position',
            title: '직위',
            width: 200,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-words">{row.position}</div>,
        },
        {
            accessor: 'cateNm',
            title: '분류',
            width: 100,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.cateNm}</div>,
        },
        // {
        //     accessor: 'category',
        //     title: '휴대폰',
        //     width: 150,
        //     textAlign: 'center',
        //     render: (row) => <div className="break-keep text-center">{`${row.mobileHead}-${row.mobileMid}-${row.mobileTail}`}</div>,
        // },
        // {
        //     accessor: 'email',
        //     title: '이메일',
        //     width: 250,
        //     textAlign: 'center',
        //     render: (row) => <div className="break-keep">{`${row.emailHead}@${row.emailTail}`}</div>,
        // },
        {
            accessor: 'approvalDate',
            title: '승인일자',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.approvalDate ? `${row.approvalDate?.split('T')[0]}` : ''}</div>,
        },
        {
            accessor: 'publicFlag',
            title: '외부공개여부',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.publicFlag}</div>,
        },
        {
            accessor: 'statusNm',
            title: '승인 여부',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'additionalFlagNm',
            title: '추가정보 여부',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'typeNm',
            title: '구분',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.typeNm}</div>,
        },
        {
            accessor: 'historyManagement',
            title: '이력 관리',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div className="flex items-center justify-center">
                    <SecondaryButton text="이력보기" onClick={() => handleRowClickLog(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<Experts>[];

    const columns2 = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'cnsutTitle',
            title: '자문주제',
            width: 350,
            textAlign: 'center',
            render: (row) => <div className="whitespace-normal break-keep text-left">{row.cnsutTitle}</div>,
        },
        {
            accessor: 'statusNm',
            title: '진행상태',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.statusNm}</div>,
        },
        {
            accessor: 'cnsutDate',
            title: '자문일시',
            width: 200,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.cnsutDate.slice(0, -3)}</div>, //cnsutDate": "2025-04-24 00:00:00",
        },
        {
            accessor: 'cateNm',
            title: '구분',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div>
                    {row.cateList?.map((item, index) => (
                        <div key={index} className="whitespace-pre-wrap break-keep">{item.cateNm}</div>
                    ))}
                </div>
            ),
        },
    ] as DataTableColumn<ExpertLog>[];

    return (
        <div className="panel mt-0">
            <>
                <SearchFilter
                    onSearch={handleSearch}
                    onReset={resetFilters}
                    initialFilters={defaultFilters}
                    additionalComponent={
                        <div className="flex items-center justify-end gap-2">
                            <ListFormButton
                                type="button"
                                text={notApproveFlag === null ? '미승인 전문가만 보기' : '미승인 전문가만 보기 해제'}
                                onClick={() => {
                                    setNotApproveFlag(notApproveFlag === null ? 'Y' : null);
                                    setPage(1);
                                }}
                            />
                            <SecondaryFormButton type="button" text="다운로드" onClick={handleDownload} />
                        </div>
                    }
                >
                    <TextFilter label="성명" value={filters.name} onChange={(value) => setFilters({ ...filters, name: value })} placeholder="성명 검색어 입력" onKeyPress={handleKeyPress} />

                    <TextFilter label="아이디" value={filters.userId} onChange={(value) => setFilters({ ...filters, userId: value })} placeholder="아이디 검색어 입력" onKeyPress={handleKeyPress} />

                    <TextFilter
                        label="소속"
                        value={filters.currentWorkplace}
                        onChange={(value) => setFilters({ ...filters, currentWorkplace: value })}
                        placeholder="소속 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <DataTableWrapper columns={columns1} data={experts} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />

                <Transition appear show={isHistoryModal} as={Fragment}>
                    <Dialog as="div" open={isHistoryModal} onClose={() => setIsHistoryModal(false)}>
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
                                    <Dialog.Panel className="panel w-full max-w-[70rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setIsHistoryModal(false);
                                                handleInitExpert();
                                            }}
                                        />
                                        <ModalTitle title="이력관리 상세" />

                                        <DataTableWrapper columns={columns2} data={expertLog} totalRecords={totalRecordsLog} pageSize={logPageSize} page={logPage} onPageChange={setLogPage} />

                                        <div className="mt-4 flex items-center justify-end gap-2">
                                            <ListFormButton
                                                type="button"
                                                text="닫기"
                                                onClick={() => {
                                                    setIsHistoryModal(false);
                                                    handleInitExpert();
                                                }}
                                            />
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={showDetails} as={Fragment}>
                    <Dialog as="div" open={showDetails} onClose={handelCloseDetail} key={rerenderKey}>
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
                                    <Dialog.Panel className="panel w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={handelCloseDetail} />
                                        <ModalTitle title="전문가 정보 수정" />

                                        <TabGroup>
                                            <div className="overflow-x-auto">
                                                <TabList className="flex flex-nowrap border-b border-white-light dark:border-[#191e3a]">
                                                    {['기본정보', '추가정보'].map((item, i) => (
                                                        <Tab as={Fragment} key={`tab-ict-${i}`}>
                                                            {({ selected }) => (
                                                                <button
                                                                    className={`${
                                                                        selected ? '!border-white-light !border-b-white text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                                                    } 
                                                                    -mb-[1px] block whitespace-nowrap border border-transparent p-2 text-sm hover:text-primary dark:hover:border-b-black sm:p-3 sm:text-base`}
                                                                >
                                                                    {item}
                                                                </button>
                                                            )}
                                                        </Tab>
                                                    ))}
                                                </TabList>
                                            </div>
                                            <TabPanels>
                                                <TabPanel>
                                                    <div className="w-full overflow-x-auto pt-4">
                                                        <table className="w-full table-fixed border">
                                                            <colgroup>
                                                                <col style={{ width: 100, minWidth: 100 }} />
                                                                <col style={{ width: 160, minWidth: 160 }} />
                                                                <col style={{ width: 'auto', minWidth: 450 }} />
                                                            </colgroup>
                                                            <tbody>
                                                                <tr>
                                                                    <th rowSpan={14} className="border-r bg-gray-100 px-4 text-center font-medium">
                                                                        기본 정보
                                                                    </th>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">유선전화</th>
                                                                    <td>{`${expertApp?.phoneHead || ''} - ${expertApp?.phoneMid || ''} - ${expertApp?.phoneTail || ''}`}</td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">휴대폰</th>
                                                                    <td>{`${expertApp?.mobileHead || ''} - ${expertApp?.mobileMid || ''} - ${expertApp?.mobileTail || ''}`}</td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">현 근무처</th>
                                                                    <td>{expertApp?.currentWorkplace || ''}</td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">직위</th>
                                                                    <td>{expertApp?.position || ''}</td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">전공분야</th>
                                                                    <td className="whitespace-normal break-keep">{expertApp?.majorField || ''}</td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">학력</th>
                                                                    <td>
                                                                        {expertApp?.expertAppEduReqDTOList?.map((degree, index) => (
                                                                            <div key={`edu-${index}`} className="flex flex-col md:flex-row md:items-center">
                                                                                <div className="grid w-full grid-cols-5 gap-2 md:flex-1 md:gap-4">
                                                                                    <label className="overflow-wrap-anywhere col-span-1 mb-1 whitespace-normal break-all font-normal md:mb-0">
                                                                                        {degree.typeNm}
                                                                                    </label>
                                                                                    <label className="overflow-wrap-anywhere col-span-2 mb-1 whitespace-normal break-all font-normal md:mb-0">
                                                                                        {degree.schoolName}
                                                                                    </label>
                                                                                    <label className="overflow-wrap-anywhere col-span-2 mb-1 whitespace-normal break-all text-right font-normal md:mb-0">{`${degree.enrollmentDate} ~ ${degree.graduationDate}`}</label>
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">경력</th>
                                                                    <td>
                                                                        {expertApp?.expertAppCareerReqDTOList?.map((career, index) => (
                                                                            <div key={`career-${index}`} className="flex flex-col md:flex-row md:items-center">
                                                                                <label className="mb-1 w-full font-normal md:mb-0 md:w-28">{career.compName}</label>
                                                                                <div className="grid w-full grid-cols-1 gap-2 md:flex-1 md:gap-4">
                                                                                    <label className="mb-1 w-full text-right font-normal md:mb-0">{`${career.resignationDate} ~ ${career.resignationDate}`}</label>
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">전문가 기술분류</th>
                                                                    <td>
                                                                        <div className="flex flex-col gap-2">
                                                                            {allMainCate
                                                                                .reduce((rows: any[], cate: any, index: number) => {
                                                                                    if (index % 4 === 0) rows.push([]); // 새로운 행 추가
                                                                                    rows[rows.length - 1].push(cate); // 현재 카테고리 추가
                                                                                    return rows;
                                                                                }, [])
                                                                                .map((row, rowIndex) => (
                                                                                    <div key={rowIndex} className="flex flex-col md:flex-row md:items-center">
                                                                                        <div className="grid w-full grid-cols-4 gap-2 md:flex-1 md:gap-4">
                                                                                            {row.map((cate, idx) => {
                                                                                                // 체크박스 체크 여부 결정
                                                                                                const isChecked = expertApp?.expertAppTechMainCateReqDTOList?.some(
                                                                                                    (item) => item.mainCateNm === cate.mainCateNm
                                                                                                );
                                                                                                return (
                                                                                                    <label key={`${cate.mainCateNm}-${idx}`} className="flex min-w-[120px] items-center gap-2">
                                                                                                        <input
                                                                                                            type="checkbox"
                                                                                                            name={`tech_${cate.mainCateNm}`}
                                                                                                            className="form-checkbox cursor-default"
                                                                                                            checked={isChecked}
                                                                                                        />
                                                                                                        <span className="text-xs font-normal md:text-sm">{cate.mainCateNm}</span>
                                                                                                    </label>
                                                                                                );
                                                                                            })}
                                                                                        </div>
                                                                                    </div>
                                                                                ))}
                                                                        </div>
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">자문가능분야</th>
                                                                    <td className="whitespace-normal break-keep">{expertApp?.cnsutAreas || ''}</td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">주요수행 프로젝트</th>
                                                                    <td className="whitespace-normal break-keep">{expertApp?.majorProject || ''}</td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">기술이전실적</th>
                                                                    <td className="whitespace-normal break-keep">{expertApp?.techTransferRecord || ''}</td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">논문, 특허 저서 등</th>
                                                                    <td className="whitespace-normal break-keep">{expertApp?.researchAchievements || ''}</td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">기타참고사항</th>
                                                                    <td className="whitespace-normal break-keep">{expertApp?.additionalNotes || ''}</td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">첨부파일</th>
                                                                    <td className="whitespace-normal break-keep">{expertApp?.fileName || ''}</td>
                                                                </tr>
                                                            

                                                                <tr>
                                                                    <th rowSpan={3} className="border-r bg-gray-100 px-4 text-center font-medium">
                                                                        승인 정보
                                                                    </th>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">승인여부</th>
                                                                    <td>
                                                                        {[
                                                                            {
                                                                                label: '승인여부',
                                                                                options: ['미승인', '승인', '반려'],
                                                                                codes: [295, 296, 297],
                                                                                name: 'approval',
                                                                                value: expertApp?.statusCd || 0,
                                                                            },
                                                                        ].map((item) =>
                                                                            item.options.map((option, index) => {
                                                                                return <span key={index}>{item.value === item.codes[index] && option}</span>;
                                                                            })
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">등록일</th>
                                                                    <td>{expertApp?.createdDate ? new Date(expertApp.createdDate).toISOString().split('T')[0].replace(/-/g, '-') : '-'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <th className="border-r bg-gray-100 px-4 text-left font-medium">승인일</th>
                                                                    <td>{expertApp?.approvalDate ? new Date(expertApp.approvalDate).toISOString().split('T')[0].replace(/-/g, '-') : '-'}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                    <div className="mt-4 flex items-center justify-end gap-2">
                                                        <ListFormButton type="button" onClick={handelCloseDetail} />
                                                        {expertApp.statusCd === 295 && (
                                                            <>
                                                                <DeleteFormButton type="button" text="반려" onClick={() => setIsRejectModal(true)} />
                                                                <UpdateFormButton type="button" text="승인" onClick={() => setIsApproveModalOpen(true)} />
                                                            </>
                                                        )}
                                                        {expertApp.expertStatusCd === 358 && (
                                                            <>
                                                                <DeleteFormButton 
                                                                    type="button" 
                                                                    text="활동중지" 
                                                                    onClick={() => setIsSuspendedExpertModalOpen(true)} 
                                                                />
                                                            </>
                                                        )}
                                                        {expertApp.expertStatusCd === 558 && (
                                                            <>
                                                                <DeleteFormButton 
                                                                    type="button" 
                                                                    text="활동중지" 
                                                                    onClick={() => setIsSuspendedExpertModalOpen(true)} 
                                                                />
                                                            </>
                                                        )}
                                                        {
                                                            expertApp.expertStatusCd === 359 && (
                                                                <>
                                                                     <UpdateFormButton
                                                                        type="button"
                                                                        text="활동재개"
                                                                        onClick={() => setIsResumeExpertModalOpen(true)}
                                                                    />
                                                                </>
                                                            )}
                                                    </div>
                                                </TabPanel>

                                                <TabPanel>
                                                    <form className="w-full pt-4" onSubmit={onSubmit}>
                                                        <div className="">
                                                            {[
                                                                { label: '외부공개', options: ['공개', '미공개'], codes: [299, 300], name: 'publicFlag' },
                                                                { label: '전문가 분류', options: ['내부전문가', '외부전문가'], codes: [302, 303], name: 'type' },
                                                                { label: '구분', options: ['산업계', '학계', '연구소', '정부관계자', '없음'], codes: [305, 306, 307, 795, 796], name: 'cate' },
                                                            ].map((item, idx) => (
                                                                <div className="mb-4 h-10 items-center gap-4 sm:flex" key={idx}>
                                                                    <label className="shrink-0 font-medium md:w-[6.25rem]">
                                                                        {item.label}
                                                                        {item.name === 'publicFlag' && <span className="ml-2 text-red-500">*</span>}
                                                                    </label>
                                                                    <div className="flex flex-wrap gap-4">
                                                                        {item.options.map((option, index) => (
                                                                            <label key={index} className="tta-radio">
                                                                                {option}
                                                                                <input
                                                                                    type="radio"
                                                                                    // className="form-radio"
                                                                                    name={item.name}
                                                                                    value={item.codes[index]}
                                                                                    checked={expertsAdditionalInfo[item.name] === item.codes[index]}
                                                                                    onChange={(e) => {
                                                                                        setExpertsAdditionalInfo((prev) => ({ ...prev, [item.name]: item.codes[index] }));
                                                                                        setValue(item.name as "publicFlag" | "type" | "cate", item.codes[index]);
                                                                                    }}
                                                                                />
                                                                                <span className="tta-radio--checkmark"></span>
                                                                            </label>
                                                                        ))}
                                                                        {<ErrorMessage message={errors?.[item.name]?.message} />}
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                        
                                                        <FormField.Radio
                                                            label="추가정보 여부"
                                                            name="additionalFlag"
                                                            options={[{ label: '공개', value: 'Y' }, { label: '비공개', value: 'N' }]}
                                                            value={expertsAdditionalInfo.additionalFlag === 299 ? 'Y' : 'N'}
                                                            onChange={(value) => setExpertsAdditionalInfo((prev) => ({ ...prev, additionalFlag: value === 'Y' ? 299 : 300 }))}
                                                        />

                                                        <FormField.WebEditor
                                                            label="추가정보"
                                                            name="additionalInfo"
                                                            site="cnsut"
                                                            editorConfig={{
                                                                id: 'additionalInfo',
                                                                initData: expertApp?.additionalInfo || '',
                                                            }}
                                                            setValue={setValue}
                                                            // required={true}
                                                            error={errors.additionalInfo?.message}
                                                        />

                                                       

                                                        <div className="mt-3 space-y-3 md:mt-4 md:space-y-4">
                                                            <FormField.Input
                                                                label="우수전문가"
                                                                value={expertsAdditionalInfo.recognizedExpert || ''}
                                                                onChange={(e) => {
                                                                    setExpertsAdditionalInfo((prev) => ({ ...prev, recognizedExpert: e.target.value }));
                                                                    setValue('recognizedExpert', e.target.value);
                                                                }}
                                                                maxLength={300}
                                                                // placeholder="우수전문가 입력"
                                                                error={errors.recognizedExpert?.message}
                                                            />

                                                            <FormField.Input
                                                                label="기타"
                                                                value={expertsAdditionalInfo.others || ''}
                                                                onChange={(e) => {
                                                                    setExpertsAdditionalInfo((prev) => ({ ...prev, others: e.target.value }));
                                                                    setValue('others', e.target.value);
                                                                }}
                                                                maxLength={300}
                                                                // placeholder="기타 입력"
                                                                error={errors.others?.message}
                                                            />
                                                        </div>

                                                        <div className="mt-4 flex items-center justify-end gap-2">
                                                            <ListFormButton type="button" onClick={handelCloseDetail} />
                                                            <UpdateFormButton type="submit" text="저장" onClick={() => handleUpdateContent({ setValue, parameterName: 'additionalInfo' })} />
                                                        </div>
                                                    </form>
                                                </TabPanel>
                                            </TabPanels>
                                        </TabGroup>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                {/* 추가정보 저장 모달 */}
                <CheckModal isOpen={isSaveModalOpen} onClose={() => setIsSaveModalOpen(false)} onConfirm={handleSave} type="save" />

                <Transition appear show={isRejectModal} as={Fragment}>
                    <Dialog as="div" open={isRejectModal} onClose={handelCloseRejectModal}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={handelCloseRejectModal} />
                                        <ModalTitle title="반려 사유 입력" />
                                        <FormField.RejectNote
                                            value={rejectReason}
                                            onChange={(value) => setRejectReason(value)}
                                            placeholder="반려사유를 입력하세요."
                                            maxLength={100}
                                        />
                                        <div className="mt-4 flex justify-center gap-2 sm:mt-6">
                                            <ListFormButton type="button" text="취소" onClick={handelCloseRejectModal} />
                                            <DeleteFormButton
                                                type="button"
                                                text="반려"
                                                onClick={() => {
                                                    setIsRejectModalOpen(true);
                                                }}
                                            />
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                {/* 전문가 신청 승인 확인 모달 */}
                <CheckModal
                    isOpen={isApproveModalOpen}
                    onClose={() => setIsApproveModalOpen(false)}
                    onConfirm={() => handleUpdateExpertStatus(expertApp.expertId, 296, ' ')}
                    type="update"
                    title="전문가 신청 승인 확인"
                    message="전문가 신청을 승인하시겠습니까?"
                    buttonText2="승인"
                />

                {/* 반려 확인 모달 */}
                <CheckModal
                    isOpen={isRejectModalOpen}
                    onClose={() => setIsRejectModalOpen(false)}
                    onConfirm={handleRejectExpertStatus}
                    type="delete"
                    title="전문가 신청 반려 확인"
                    message="전문가 신청을 반려하시겠습니까?"
                    buttonText2="확인"
                />

                {/* 활동재개 확인 모달 */}
                <CheckModal
                    isOpen={isResumeExpertModalOpen}
                    onClose={() => setIsResumeExpertModalOpen(false)}
                    onConfirm={handleResumeExpert}
                    type="update"
                    title="활동재개 확인"
                    message="활동재개을 진행하시겠습니까?"
                    buttonText2="활동재개"
                />

                {/* 활동중지 사유 입력 모달 */}
                <Transition appear show={isSuspendedExpertModalOpen} as={Fragment}>
                    <Dialog as="div" open={isSuspendedExpertModalOpen} onClose={() => setIsSuspendedExpertModalOpen(false)}>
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
                                        <ModalCloseButton handleCloseModal={() => setIsSuspendedExpertModalOpen(false)} />
                                        <ModalTitle title="활동중지" />
                                        <FormField.RejectNote
                                            value={suspensionReason}
                                            placeholder="활동중지 사유를 입력하세요."
                                            onChange={(value) => setSuspensionReason(value)}
                                            maxLength={100}
                                        />
                                        <div className='text-end'>{"활동정지를 클릭하면 전문가 활동이 정지됩니다."}</div>
                                        <div className="mt-4 flex justify-end gap-2">
                                            <ListFormButton type="button" text="취소" onClick={() => setIsSuspendedExpertModalOpen(false)} />
                                            <DeleteFormButton
                                                type="button"
                                                text="활동정지"
                                                onClick={handleSuspendExpert}
                                            />
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                
                <LoadingDialog isLoading={isLoading} />
            </>
        </div>
    );
};

export default ExpertListTable;
