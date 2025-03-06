'use client';

import { Dialog, Transition } from '@headlessui/react';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import 'react-quill/dist/quill.snow.css';

import { CreateFormButton, ListFormButton, SecondaryFormButton, UpdateFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import {
    DownloadExcelExpertRequestDTO,
    GetAllMainCateRequestDTO,
    GetExpertIdRequestDTO,
    GetExpertsRequestDTO,
    UpdateExpertAdditionalInfoRequestDTO,
    UpdateExpertStatusRequestDTO,
} from '@/types/advisorySystem/parameters';
import { Experts, GetAllMainCateResponse, GetExpertAppResponse } from '@/types/advisorySystem/types';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { FormField } from '@/components/common/form/FormField';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { UnderlineButton } from '@/components/common/datatable/button';
import { z } from 'zod';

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
};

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
    expertAppEduReqDTOList: [],
    expertAppCareerReqDTOList: [],
    expertAppTechMainCateReqDTOList: [],
    expertAppTechSubCateReqDTOList: [],
};

const defaultAllMainCate = {
    codeId: 0,
    mainCatenm: '',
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
    const [expertLog, setExpertLog] = useState<any[]>([]);
    const [totalRecordsLog, setTotalRecordsLog] = useState(0);

    const [expertApp, setExpertApp] = useState<GetExpertAppResponse>(defaultExpertApp);
    const [allMainCate, setAllMainCate] = useState<GetAllMainCateResponse[]>([defaultAllMainCate]);

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [selectedExpert, setSelectedExpert] = useState<Experts>(defaultSelectedExpert);
    const [showDetails, setShowDetails] = useState(false);
    const [modal, setModal] = useState(false);
    const [modal2, setModal2] = useState(false);
    // const quillFormats = ['header', 'font', 'size', 'bold', 'italic', 'underline', 'strike', 'blockquote', 'align', 'list', 'bullet', 'color', 'background', 'link', 'image'];

    const { postGetExperts, postGetExpertLog, postGetExpertApp, postGetAllMainCate, postUpdateExpertStatus, postUpdateExpertAdditionalInfo, postExpertDownloadExcel } = useApiAdvisorySystem();

    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // const quillModules = {
    //     toolbar: [
    //         [{ header: '1' }, { header: '2' }, { font: [] }],
    //         [{ size: [] }],
    //         ['bold', 'italic', 'underline', 'strike', 'blockquote'],
    //         [{ align: [] }],
    //         [{ list: 'ordered' }, { list: 'bullet' }],
    //         [{ color: [] }, { background: [] }],
    //         ['link', 'image'],
    //         ['clean'],
    //     ],
    // };

    const cols = [
        { accessor: 'name', title: '성명' },
        { accessor: 'userId', title: '아이디' },
        { accessor: 'currentWorkplace', title: '전문가소속' },
    ];

    const [search, setSearch] = useState('');

    const [rejectReason, setRejectReason] = useState('');
    const [errorsCustom, setErrorsCustom] = useState<Record<string, string>>({});

    const columns1 = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'cnsutTitle',
            title: '자문주제',
            // width: 200,
            textAlign: 'center',
            render: (row) => <div className="whitespace-normal break-words">{row.cnsutTitle}</div>,
        },
        {
            accessor: 'statusNm',
            title: '진행상태',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'cnsutDate',
            title: '자문일',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'cateNm',
            title: '구분',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div>
                    {row.cateList?.map((item, index) => (
                        <div key={index}>{item.cateNm}</div>
                    ))}
                </div>
            ),
        },
    ];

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

    const validateFields = () => {
        const newErrors: Record<string, string> = {};

        if (!expertsAdditionalInfo.publicFlag) newErrors.publicFlag = '외부 공개 여부를 선택해주세요.';
        if (!expertsAdditionalInfo.type) newErrors.type = '전문가 분류를 선택해주세요.';
        if (!expertsAdditionalInfo.cate) newErrors.cate = '구분을 선택해주세요.';

        if (expertsAdditionalInfo.recognizedExpert && expertsAdditionalInfo.recognizedExpert.trim().length > 300) {
            newErrors.recognizedExpert = '우수전문가 내용은 300자 이하로 입력해주세요.';
        }

        if (expertsAdditionalInfo.others && expertsAdditionalInfo.others.trim().length > 300) {
            newErrors.others = '기타 내용은 300자 이하로 입력해주세요.';
        }

        setErrorsCustom(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = () => {
        // const isValid = validateForm(UpdateCmsExpertInfoSchema, expertsAdditionalInfo);
        const isValid = validateFields();
        if (!isValid) return;

        handleUpdateExpertAdditionalInfo();
    };

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setExpertsAdditionalInfo((prev) => ({ ...prev, [id]: value }));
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
            console.error('Error:', error);
        }
    };

    const fetchExpertLogData = async (username: string) => {
        let reqDTO: GetExpertIdRequestDTO = {
            expertId: username,
        };

        try {
            const response = await postGetExpertLog(reqDTO, page - 1, pageSize);
            const newContent = response.content.flatMap((item) => (item.cateList.length > 0 ? item.cateList.map((cate) => ({ ...item, cateNm: cate.cateNm })) : [item]));
            setExpertLog(newContent);
            setTotalRecordsLog(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchExpertAppData = async (username: string) => {
        let reqDTO: GetExpertIdRequestDTO = {
            expertId: username,
        };

        try {
            const response = await postGetExpertApp(reqDTO);
            setExpertApp(response);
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

    const fetchExpertDownloadExcelData = async () => {
        let reqDTO: DownloadExcelExpertRequestDTO = {
            name: fixedFilters.name || null,
            userId: fixedFilters.userId || null,
            cnsutAreas: fixedFilters.cnsutAreas || null,
            currentWorkplace: fixedFilters.currentWorkplace || null,
            notApproveFlag: notApproveFlag,
            expertList: checkedExperts,
        };

        try {
            const response = await postExpertDownloadExcel(reqDTO);
            const blob = new Blob([response], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '전문가.xlsx'; // 다운로드할 파일 이름
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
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
            console.error('Error:', error);
        }
    };

    const updateExpertAdditionalInfo = async () => {
        let reqDTO: UpdateExpertAdditionalInfoRequestDTO = {
            expertId: expertsAdditionalInfo.expertId,
            publicFlag: expertsAdditionalInfo.publicFlag,
            type: expertsAdditionalInfo.type,
            cate: expertsAdditionalInfo.cate,
            additionalInfo: expertsAdditionalInfo.additionalInfo,
            recognizedExpert: expertsAdditionalInfo.recognizedExpert || null,
            others: expertsAdditionalInfo.others || null,
        };
        console.log(reqDTO);

        try {
            const response = await postUpdateExpertAdditionalInfo(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleRowClick = async (row) => {
        await setSelectedExpert(row);
        await fetchAllMainCateData();
        await fetchExpertAppData(row.username);
        setShowDetails(true);
    };

    const handleRowClickLog = async (row) => {
        await fetchExpertLogData(row.username);
        setSelectedExpert(row);
        setModal(true);
    };

    const handleInitExpert = () => {
        setSelectedExpert(defaultSelectedExpert);
        setExpertApp(defaultExpertApp);
        handleInitExpertAdditionalInfo();
    };

    const handleUpdateExpertStatus = async (expertId: string, status: number, rejectReason: string = '') => {
        await updateExpertStatus(expertId, status, rejectReason);
        await fetchExpertsData();
        // setRejectReason('');
        // setSelectedExpert(null);
        // setShowDetails(false);
    };

    const handleUpdateExpertAdditionalInfo = async () => {
        // setIsUpdateModalOpen(false);
        await updateExpertAdditionalInfo();
        await fetchExpertsData();
        await fetchExpertAppData(selectedExpert.username);
        // setSelectedExpert(null);
        setShowDetails(false);
    };

    const handleDownload = async () => {
        await fetchExpertDownloadExcelData();
    };

    const handleInitExpertAdditionalInfo = () => {
        setExpertsAdditionalInfo(defaultExpertsAdditionalInfo);
    };

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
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
    }, [page]);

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

    useEffect(() => {
        if (expertApp) {
            setExpertsAdditionalInfo({
                expertId: expertApp?.expertId || '',
                additionalInfo: expertApp?.additionalInfo || '',
                cate: expertApp?.cateCd || 0,
                others: expertApp?.others || '',
                publicFlag: expertApp?.publicFlagCd || 0,
                recognizedExpert: expertApp?.recognizedExpert || '',
                type: expertApp?.typeCd || 0,
            });
        } else {
            handleInitExpertAdditionalInfo();
        }
    }, [expertApp]);

    useEffect(() => {
        let previousContent = '';
        // Function to capture value on changes
        const handleValueChange = () => {
            const content = (window as any).DEXT5?.getBodyValue('content');
            if (content !== previousContent) {
                previousContent = content; // Update the previous content
                setExpertsAdditionalInfo((prev) => ({ ...prev, additionalInfo: content }));
            }
        };

        // Add a periodic check to simulate `onChange`
        const interval = setInterval(() => {
            handleValueChange();
        }, 800);

        return () => clearInterval(interval); // Clean up on unmount
    }, []);

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'name',
            title: '성명',
            width: 150,
            textAlign: 'center',
            render: (row) => <UnderlineButton text={row.name} onClick={() => handleRowClick(row)} />,
        },
        {
            accessor: 'username',
            title: '아이디',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'currentWorkplace',
            title: '소속',
            // width: 75,
            textAlign: 'center',
        },
        {
            accessor: 'position',
            title: '직위',
            width: 200,
            textAlign: 'center',
        },

        {
            accessor: 'cateNm',
            title: '대분류',
            width: 100,
            textAlign: 'center',
        },
        // {
        //     accessor: 'category',
        //     title: '휴대폰',
        //     width: 150,
        //     textAlign: 'center',
        //     render: (row) => <div className="break-words text-center">{`${row.mobileHead}-${row.mobileMid}-${row.mobileTail}`}</div>,
        // },
        // {
        //     accessor: 'email',
        //     title: '이메일',
        //     width: 250,
        //     textAlign: 'center',
        //     render: (row) => <div className="break-words">{`${row.emailHead}@${row.emailTail}`}</div>,
        // },
        {
            accessor: 'approvalDate',
            title: '승인일자',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="break-words">{row.approvalDate ? `${row.approvalDate?.split('T')[0]}` : ''}</div>,
        },
        {
            accessor: 'publicFlag',
            title: '외부공개여부',
            width: 150,
            textAlign: 'center',
        },
        // {
        //     accessor: 'expertType',
        //     title: '전문가 구분',
        //     width: 100,
        //     textAlign: 'center',
        // },
        {
            accessor: 'typeNm',
            title: '구분',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'historyManagement',
            title: '이력관리',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <UnderlineButton
                    text="이력관리"
                    onClick={() => {
                        handleRowClickLog(row);
                    }}
                />
            ),
        },
        {
            accessor: 'selection',
            title: '선택',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div className="flex items-center justify-center">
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
                </div>
            ),
        },
    ];

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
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

                <div className="mb-4 flex items-center justify-end gap-2">
                    {/* <button
                        type="button"
                        className={`tta-btn tta-btn--md tta-btn-secondary`}
                        onClick={() => {
                            setNotApproveFlag(notApproveFlag === null ? 'Y' : null);
                            setPage(1);
                        }}
                    >
                        {notApproveFlag === null ? '미승인 전문가만 보기' : '미승인 전문가만 보기 해제'}
                    </button>
                    <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={handleDownload}>
                        다운로드
                    </button> */}
                    <SecondaryFormButton
                        type="button"
                        text={notApproveFlag === null ? '미승인 전문가만 보기' : '미승인 전문가만 보기 해제'}
                        onClick={() => {
                            setNotApproveFlag(notApproveFlag === null ? 'Y' : null);
                            setPage(1);
                        }}
                    />
                    <SecondaryFormButton type="button" text="다운로드" onClick={handleDownload} />
                </div>

                <DataTableWrapper columns={columns} data={experts} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />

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
                                    <Dialog.Panel className="panel w-full max-w-[70rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setModal(false);
                                                handleInitExpert();
                                            }}
                                        />
                                        <ModalTitle title="이력관리 상세" />

                                        <DataTableWrapper columns={columns1} data={expertLog} totalRecords={totalRecordsLog} pageSize={logPageSize} page={logPage} onPageChange={setLogPage} />

                                        <div className="mt-4 flex items-center justify-end gap-2">
                                            <ListFormButton
                                                type="button"
                                                text="닫기"
                                                onClick={() => {
                                                    setModal(false);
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
                    <Dialog
                        as="div"
                        open={showDetails}
                        onClose={() => {
                            handleInitExpert();
                            setShowDetails(false);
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
                                    <Dialog.Panel className="panel w-full max-w-[80rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                handleInitExpert();
                                                setShowDetails(false);
                                            }}
                                        />
                                        <ModalTitle title="전문가 정보 수정" />

                                        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                                            <div className="w-full">
                                                <div className="rounded border p-3 md:p-4">
                                                    <ModalTitle title="기본정보" />
                                                    <div className="space-y-3 md:space-y-4">
                                                        <FormField.Input
                                                            label="유선전화"
                                                            value={`${expertApp?.phoneHead || ''} - ${expertApp?.phoneMid || ''} - ${expertApp?.phoneTail || ''}`}
                                                            readOnly
                                                            minWidth="min-w-[7.25rem]"
                                                        />
                                                        <FormField.Input
                                                            label="휴대폰"
                                                            value={`${expertApp?.mobileHead || ''} - ${expertApp?.mobileMid || ''} - ${expertApp?.mobileTail || ''}`}
                                                            readOnly
                                                            minWidth="min-w-[7.25rem]"
                                                        />
                                                        <FormField.Input label="현 근무처" value={expertApp?.currentWorkplace || ''} readOnly minWidth="min-w-[7.25rem]" />
                                                        <FormField.Input label="직위" value={expertApp?.position || ''} readOnly minWidth="min-w-[7.25rem]" />

                                                        <div className="flex flex-col gap-4 md:flex-row">
                                                            <label className="min-w-[7.25rem] shrink-0 md:pt-2">전공분야</label>
                                                            <div className="w-full rounded-md border">
                                                                <div className="space-y-3 p-3 md:p-4">
                                                                    {expertApp?.expertAppEduReqDTOList?.map((degree, index) => (
                                                                        <div key={`edu-${index}`} className="flex flex-col md:flex-row md:items-center">
                                                                            <div className="grid w-full grid-cols-5 gap-2 md:flex-1 md:gap-4">
                                                                                <label className="col-span-1 mb-1 font-normal md:mb-0">{degree.typeNm}</label>
                                                                                <label className="col-span-1 mb-1 font-normal md:mb-0">{degree.schoolName}</label>
                                                                                <label className="col-span-3 mb-1 text-right font-normal md:mb-0">{`${degree.enrollmentDate} ~ ${degree.graduationDate}`}</label>
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex flex-col gap-4 md:flex-row">
                                                            <label className="min-w-[7.25rem] shrink-0 md:pt-2">경력</label>
                                                            <div className="w-full rounded-md border">
                                                                <div className="space-y-3 p-3 md:p-4">
                                                                    {expertApp?.expertAppCareerReqDTOList?.map((career, index) => (
                                                                        <div key={`career-${index}`} className="flex flex-col md:flex-row md:items-center">
                                                                            <label className="mb-1 w-full font-normal md:mb-0 md:w-28">{career.compName}</label>
                                                                            <div className="grid w-full grid-cols-1 gap-2 md:flex-1 md:gap-4">
                                                                                <label className="mb-1 w-full text-right font-normal md:mb-0">{`${career.resignationDate} ~ ${career.resignationDate}`}</label>
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex flex-col gap-4 md:flex-row">
                                                            <label className="min-w-[7.25rem] shrink-0 md:pt-2">전문가 기술분류</label>
                                                            <div className="w-full rounded-md border">
                                                                <div className="w-full space-y-2 px-4 pb-2">
                                                                    <div></div>
                                                                    {allMainCate
                                                                        .reduce((rows, cate, index) => {
                                                                            if (index % 2 === 0) rows.push([]); // 새로운 행 추가
                                                                            rows[rows.length - 1].push(cate); // 현재 카테고리 추가
                                                                            return rows;
                                                                        }, [])
                                                                        .map((row, rowIndex) => (
                                                                            <div key={rowIndex} className="grid w-full grid-cols-2 gap-2 md:flex-1 md:gap-4">
                                                                                {row.map((cate, idx) => {
                                                                                    // 체크박스 체크 여부 결정
                                                                                    const isChecked = expertApp?.expertAppTechMainCateReqDTOList?.some((item) => item.mainCateNm === cate.mainCateNm);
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
                                                                        ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <FormField.Input label="자문가능분야" value={expertApp?.cnsutAreas || ''} readOnly minWidth="min-w-[7.25rem]" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="w-full">
                                                <div className="rounded border p-3 md:p-4">
                                                    <div className="">
                                                        <ModalTitle title="승인정보" />
                                                        {[{ label: '승인여부', options: ['미승인', '승인', '반려'], codes: [295, 296, 297], name: 'approval', value: expertApp?.statusCd || 0 }].map(
                                                            (item, idx) => (
                                                                <div className="mb-4 h-10 items-center gap-4 sm:flex" key={idx}>
                                                                    <label className="shrink-0 font-bold md:w-[6.25rem]">{item.label}</label>
                                                                    <div className="flex flex-wrap gap-4">
                                                                        {item.options.map((option, index) => {
                                                                            return (
                                                                                <label key={index} className="tta-radio">
                                                                                    {option}
                                                                                    <input type="radio" name={item.name} checked={item.value === item.codes[index]} readOnly={true} />
                                                                                    <span className="tta-radio--checkmark"></span>
                                                                                </label>
                                                                            );
                                                                        })}
                                                                    </div>
                                                                </div>
                                                            )
                                                        )}
                                                    </div>

                                                    <div className="mt-3 space-y-3 md:mt-4 md:space-y-4">
                                                        <FormField.Input
                                                            label="등록일"
                                                            value={expertApp?.createdDate ? new Date(expertApp.createdDate).toISOString().split('T')[0].replace(/-/g, '-') : ''}
                                                            maxLength={100}
                                                            placeholder="YYYY-MM-DD"
                                                            readOnly
                                                        />
                                                        <FormField.Input
                                                            label="승인일"
                                                            value={expertApp?.approvalDate ? new Date(expertApp.approvalDate).toISOString().split('T')[0].replace(/-/g, '-') : ''}
                                                            maxLength={100}
                                                            placeholder="YYYY-MM-DD"
                                                            readOnly
                                                        />
                                                    </div>
                                                </div>
                                                <div className="mt-4 flex items-center justify-end gap-2">
                                                    {expertApp.statusCd === 295 && (
                                                        <>
                                                            {/* <button
                                                                type="button"
                                                                className="tta-btn tta-btn--md tta-btn-primary"
                                                                onClick={() => handleUpdateExpertStatus(expertApp.expertId, 296, ' ')}
                                                            >
                                                                승인
                                                            </button>
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-secondary" onClick={() => setModal2(true)}>
                                                                반려
                                                            </button> */}
                                                            <CreateFormButton type="button" text="승인" onClick={() => handleUpdateExpertStatus(expertApp.expertId, 296, ' ')} />
                                                            <SecondaryFormButton type="button" text="반려" onClick={() => setModal2(true)} />
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="w-full">
                                            <div className="rounded border p-3 md:p-4">
                                                <div className="">
                                                    <ModalTitle title="추가정보" />
                                                    {[
                                                        { label: '외부공개', options: ['공개', '미공개'], codes: [299, 300], name: 'publicFlag' },
                                                        { label: '전문가 분류', options: ['내부전문가', '외부전문가'], codes: [302, 303], name: 'type' },
                                                        { label: '구분', options: ['산업계', '학계', '연구소'], codes: [305, 306, 307], name: 'cate' },
                                                    ].map((item, idx) => (
                                                        <div className="mb-4 h-10 items-center gap-4 sm:flex" key={idx}>
                                                            <label className="shrink-0 font-bold md:w-[6.25rem]">
                                                                {item.label}
                                                                {item.name !== '' && <span className="ml-2 text-red-500">*</span>}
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
                                                                            onChange={() => {
                                                                                setExpertsAdditionalInfo((prev) => ({ ...prev, [item.name]: item.codes[index] }));
                                                                                setErrorsCustom((prev) => ({ ...prev, [item.name]: '' })); // Xóa lỗi khi chọn
                                                                            }}
                                                                        />
                                                                        <span className="tta-radio--checkmark"></span>
                                                                    </label>
                                                                ))}
                                                            </div>
                                                            {errorsCustom[item.name] && <p className="self-start text-sm text-red-500">{errorsCustom[item.name]}</p>}
                                                        </div>
                                                    ))}
                                                </div>

                                                <FormField.WebEditor
                                                    label="추가정보"
                                                    onChange={(e) => {
                                                        setExpertApp((prev) => ({ ...prev, additionalInfo: e.target.value }));
                                                    }}
                                                    error={errorsCustom.content}
                                                    site="cnsut"
                                                    editorConfig={{
                                                        id: 'content',
                                                        initData: expertApp?.additionalInfo || '',
                                                    }}
                                                />

                                                <div className="mt-3 space-y-3 md:mt-4 md:space-y-4">
                                                    <FormField.Input
                                                        label="우수전문가"
                                                        value={expertsAdditionalInfo.recognizedExpert || ''}
                                                        onChange={(e) => {
                                                            setExpertsAdditionalInfo((prev) => ({ ...prev, recognizedExpert: e.target.value }));
                                                            setErrorsCustom((prev) => ({ ...prev, recognizedExpert: '' }));
                                                        }}
                                                        maxLength={100}
                                                        placeholder="설문항목 입력"
                                                        error={errorsCustom.recognizedExpert}
                                                    />

                                                    <FormField.Input
                                                        label="기타"
                                                        value={expertsAdditionalInfo.others || ''}
                                                        onChange={(e) => {
                                                            setExpertsAdditionalInfo((prev) => ({ ...prev, others: e.target.value }));
                                                            setErrorsCustom((prev) => ({ ...prev, others: '' }));
                                                        }}
                                                        maxLength={100}
                                                        placeholder="설문항목 입력"
                                                        error={errorsCustom.others}
                                                    />
                                                </div>
                                            </div>
                                            <div className="mt-4 flex items-center justify-end gap-2">
                                                <ListFormButton
                                                    type="button"
                                                    onClick={() => {
                                                        handleInitExpert();
                                                        setShowDetails(false);
                                                    }}
                                                />
                                                <UpdateFormButton type="button" text="저장" onClick={handleSave} />
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setModal2(false);
                                            }}
                                        />
                                        <ModalTitle title="반려사유 입력" />
                                        <div className="p-4 sm:p-6">
                                            {/* <h1 className="mb-4 text-center text-base sm:mb-6 sm:text-lg">반려사유 입력</h1> */}
                                            <textarea
                                                className="form-input flex flex-col gap-3 rounded border px-3 py-6 text-sm sm:gap-4 sm:px-4 sm:py-12 sm:text-base md:py-32"
                                                placeholder="반려사유를 입력하세요."
                                                value={rejectReason}
                                                onChange={(e) => setRejectReason(e.target.value)}
                                            />
                                            <div className="mt-4 flex justify-center sm:mt-6">
                                                {/* <button
                                                    type="button"
                                                    className="tta-btn tta-btn--md tta-btn-primary"
                                                    onClick={() => {
                                                        handleUpdateExpertStatus(expertApp.expertId, 297, rejectReason);
                                                        setModal2(false);
                                                    }}
                                                >
                                                    저장
                                                </button> */}
                                                <CreateFormButton
                                                    type="button"
                                                    text="저장"
                                                    onClick={() => {
                                                        handleUpdateExpertStatus(expertApp.expertId, 297, rejectReason);
                                                        setModal2(false);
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

                <CheckModal
                    isOpen={isUpdateModalOpen}
                    onClose={() => setIsUpdateModalOpen(false)}
                    onConfirm={() => {
                        handleUpdateExpertAdditionalInfo();
                        setShowDetails(false);
                    }}
                    type="update"
                />
            </>
        </div>
    );
};

export default ExpertListTable;
