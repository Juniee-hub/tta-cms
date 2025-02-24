'use client';

import { Dialog, Transition } from '@headlessui/react';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import 'react-quill/dist/quill.snow.css';

import { ListFormButton } from '@/components/common/button/form';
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
import { DEXT5Editor } from 'dext5editor-react';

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

    const validateFields = () => {
        const newErrors: Record<string, string> = {};

        if (!expertsAdditionalInfo.publicFlag) newErrors.publicFlag = '외부 공개 여부를 선택해주세요.';
        if (!expertsAdditionalInfo.type) newErrors.type = '전문가 분류를 선택해주세요.';
        if (!expertsAdditionalInfo.cate) newErrors.cate = '구분을 선택해주세요.';

        if (!expertsAdditionalInfo.recognizedExpert.trim()) {
            newErrors.recognizedExpert = '우수전문가 내용을 입력해주세요.';
        }

        if (!expertsAdditionalInfo.others.trim()) {
            newErrors.others = '기타 내용을 입력해주세요.';
        }

        setErrorsCustom(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = () => {
        if (validateFields()) {
            setIsUpdateModalOpen(true);
        }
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
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateExpertAdditionalInfo = async () => {
        let reqDTO: UpdateExpertAdditionalInfoRequestDTO = expertsAdditionalInfo;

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

    const handleRowClickLog = (row) => {
        setSelectedExpert(row);
        fetchExpertLogData(row.username);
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
        setIsUpdateModalOpen(false);
        await updateExpertAdditionalInfo();
        await fetchExpertsData();
        await fetchExpertAppData(selectedExpert.username);
        // setSelectedExpert(null);
        // setShowDetails(false);
    };

    const handleDownload = async () => {
        await fetchExpertDownloadExcelData();
    };

    const handleInitExpertAdditionalInfo = () => {
        setExpertsAdditionalInfo(defaultExpertsAdditionalInfo);
    };

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const handleSearch = () => {
        fixedFilters = {
            name: filters.name,
            userId: filters.userId,
            cnsutAreas: filters.cnsutAreas,
            currentWorkplace: filters.currentWorkplace,
            notApproveFlag: null,
        };

        setPage(1);
        setSearch(search);
        setCheckedExperts([]);
        fetchExpertsData();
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

    return (
        <>
            {!showDetails ? (
                <div className="panel mt-6">
                    <>
                        <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                            <TextFilter label="성명" value={filters.name} onChange={(value) => setFilters({ ...filters, name: value })} placeholder="성명 검색어 입력" onKeyPress={handleKeyPress} />

                            <TextFilter
                                label="아이디"
                                value={filters.userId}
                                onChange={(value) => setFilters({ ...filters, userId: value })}
                                placeholder="아이디 검색어 입력"
                                onKeyPress={handleKeyPress}
                            />

                            <TextFilter
                                label="소속"
                                value={filters.currentWorkplace}
                                onChange={(value) => setFilters({ ...filters, currentWorkplace: value })}
                                placeholder="소속 검색어 입력"
                                onKeyPress={handleKeyPress}
                            />
                        </SearchFilter>

                        <div className="mb-4 flex items-center justify-end gap-2">
                            <button
                                type="button"
                                className={`btn text-nowrap text-white ${notApproveFlag ? 'btn-primary' : 'bg-gray-400'}`}
                                onClick={() => {
                                    setNotApproveFlag(notApproveFlag === null ? 'Y' : null);
                                    setPage(1);
                                }}
                            >
                                {notApproveFlag === null ? '미승인 전문가만 보기' : '미승인 전문가만 보기 해제'}
                            </button>
                            <button type="button" className="btn btn-success text-nowrap text-white" onClick={handleDownload}>
                                다운로드
                            </button>
                        </div>
                        <div className="datatables">
                            <DataTable<Experts>
                                className="table-hover whitespace-nowrap"
                                withTableBorder={true}
                                withColumnBorders
                                striped
                                highlightOnHover
                                records={experts}
                                noRecordsText="등록된 데이터가 없습니다."
                                columns={[
                                    {
                                        accessor: 'rowNum',
                                        title: '번호',
                                        width: 50,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'name',
                                        title: '성명',
                                        width: 100,
                                        textAlign: 'center',
                                        render: (row) => (
                                            <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                                {row.name as ReactNode}
                                            </div>
                                        ),
                                    },
                                    {
                                        accessor: 'username',
                                        title: '아이디',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'currentWorkplace',
                                        title: '소속',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'position',
                                        title: '직위',
                                        width: 75,
                                        textAlign: 'center',
                                    },

                                    {
                                        accessor: 'cateNm',
                                        title: '대분류',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'category',
                                        title: '휴대폰',
                                        width: 75,
                                        textAlign: 'center',
                                        render: (row) => <div className="break-words text-center">{`${row.mobileHead}-${row.mobileMid}-${row.mobileTail}`}</div>,
                                    },
                                    {
                                        accessor: 'email',
                                        title: '이메일',
                                        width: 100,
                                        textAlign: 'center',
                                        render: (row) => <div className="break-words text-left">{`${row.emailHead}@${row.emailTail}`}</div>,
                                    },
                                    {
                                        accessor: 'approvalDate',
                                        title: '승인일자',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'publicFlag',
                                        title: '외부공개여부',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'expertType',
                                        title: '전문가',
                                        width: 75,
                                        textAlign: 'center',
                                    },
                                    {
                                        accessor: 'typeNm',
                                        title: '구분',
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
                                        accessor: 'selection',
                                        title: '선택',
                                        width: 75,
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
                                            <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                                <div className="flex items-center justify-center py-5 dark:bg-[#121c2c]">
                                                    <h1 className="text-center text-xl font-bold">관리자 이관 내역</h1>
                                                </div>
                                                <>
                                                    <div className="datatables">
                                                        <DataTable
                                                            className="table-hover whitespace-nowrap"
                                                            records={expertLog}
                                                            noRecordsText="등록된 데이터가 없습니다."
                                                            columns={[
                                                                {
                                                                    accessor: 'rowNum',
                                                                    title: '번호',
                                                                    sortable: false,
                                                                },
                                                                {
                                                                    accessor: 'cnsutTitle',
                                                                    title: '자문주제',
                                                                    sortable: false,
                                                                },
                                                                {
                                                                    accessor: 'statusNm',
                                                                    title: '진행상태',
                                                                    sortable: false,
                                                                },
                                                                {
                                                                    accessor: 'cnsutDate',
                                                                    title: '자문일',
                                                                    sortable: false,
                                                                },
                                                                {
                                                                    accessor: 'cateNm',
                                                                    title: '구분',
                                                                    sortable: false,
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
                                                        className="btn btn-outline-dark gap-2"
                                                        onClick={() => {
                                                            setModal(false);
                                                            handleInitExpert();
                                                        }}
                                                    >
                                                        목록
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
                        <div className="w-full">
                            <div className="rounded border p-3 md:p-4">
                                <h3 className="mb-3 text-center text-base font-bold md:mb-4 md:text-lg">기본정보</h3>
                                <div className="space-y-3 md:space-y-4">
                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="mb-1 w-full font-medium md:mb-0 md:w-32">유선전화</label>
                                        <div className="flex flex-1 flex-wrap gap-2">
                                            <input type="text" value={expertApp?.phoneHead || ''} readOnly className="w-20 rounded border bg-gray-100 px-2 py-1 text-center md:w-24" />
                                            <span className="self-center text-gray-500">-</span>
                                            <input type="text" value={expertApp?.phoneMid || ''} readOnly className="w-20 rounded border bg-gray-100 px-2 py-1 text-center md:w-24" />
                                            <span className="self-center text-gray-500">-</span>
                                            <input type="text" value={expertApp?.phoneTail || ''} readOnly className="w-20 rounded border bg-gray-100 px-2 py-1 text-center md:w-24" />
                                        </div>
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="mb-1 w-full font-medium md:mb-0 md:w-32">휴대전화</label>
                                        <div className="flex flex-1 flex-wrap gap-2">
                                            <input type="text" value={expertApp?.mobileHead || ''} readOnly className="w-20 rounded border bg-gray-100 px-2 py-1 text-center md:w-24" />
                                            <span className="self-center text-gray-500">-</span>
                                            <input type="text" value={expertApp?.mobileMid || ''} readOnly className="w-20 rounded border bg-gray-100 px-2 py-1 text-center md:w-24" />
                                            <span className="self-center text-gray-500">-</span>
                                            <input type="text" value={expertApp?.mobileTail || ''} readOnly className="w-20 rounded border bg-gray-100 px-2 py-1 text-center md:w-24" />
                                        </div>
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="mb-1 w-full font-medium md:mb-0 md:w-32">현 근무처</label>
                                        <input type="text" className="form-input w-full rounded border-gray-300 bg-gray-100 md:flex-1" value={expertApp?.currentWorkplace || ''} readOnly />
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="mb-1 w-full font-medium md:mb-0 md:w-32">직위</label>
                                        <input type="text" className="form-input w-full rounded border-gray-300 bg-gray-100 md:flex-1" value={expertApp?.position || ''} readOnly />
                                    </div>
                                    <div className="flex flex-col md:flex-row">
                                        <label className="mb-1 w-full font-medium md:mb-0 md:w-40">전공분야</label>
                                        <div className="w-full rounded border">
                                            <div className="space-y-3 p-3 md:p-4">
                                                {expertApp?.expertAppEduReqDTOList?.map((degree, index) => (
                                                    <div key={`edu-${index}`} className="flex flex-col md:flex-row md:items-center">
                                                        <div className="grid w-full grid-cols-5 gap-2 md:flex-1 md:gap-4">
                                                            <label className="col-span-1 mb-1 md:mb-0">{degree.typeNm}</label>
                                                            <label className="col-span-1 mb-1 md:mb-0">{degree.schoolName}</label>
                                                            <label className="col-span-3 mb-1 text-right md:mb-0">{`${degree.enrollmentDate} ~ ${degree.graduationDate}`}</label>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col md:flex-row">
                                        <label className="mb-1 w-full font-medium md:mb-0 md:w-40">경력</label>
                                        <div className="w-full rounded border">
                                            <div className="space-y-3 p-3 md:p-4">
                                                {expertApp?.expertAppCareerReqDTOList?.map((career, index) => (
                                                    <div key={`career-${index}`} className="flex flex-col md:flex-row md:items-center">
                                                        <label className="mb-1 w-full md:mb-0 md:w-28">{career.compName}</label>
                                                        <div className="grid w-full grid-cols-1 gap-2 md:flex-1 md:gap-4">
                                                            <label className="mb-1 w-full text-right md:mb-0">{`${career.resignationDate} ~ ${career.resignationDate}`}</label>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col md:flex-row">
                                        <label className="mb-1 w-full font-medium md:mb-0 md:w-40">전문가 기술분류</label>
                                        <div className="w-full rounded border">
                                            <div className="w-full space-y-2 px-4">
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
                                                                        <input type="checkbox" name={`tech_${cate.mainCateNm}`} className="form-checkbox cursor-default" checked={isChecked} />
                                                                        <span className="text-xs md:text-sm">{cate.mainCateNm}</span>
                                                                    </label>
                                                                );
                                                            })}
                                                        </div>
                                                    ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col md:flex-row">
                                        <label className="mb-1 w-full font-medium md:mb-0 md:w-32">자문가능분야</label>
                                        <input
                                            type="text"
                                            className="form-input h-10 w-full rounded border-gray-300 bg-gray-100 text-center md:h-12 md:flex-1"
                                            value={expertApp?.cnsutAreas || ''}
                                            readOnly
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full">
                            <div className="rounded border p-3 md:p-4">
                                <div className="space-y-3 md:space-y-4">
                                    <h3 className="mb-3 text-center text-base font-bold md:mb-4 md:text-lg">승인정보</h3>
                                    {[{ label: '승인여부', options: ['미승인', '승인', '반려'], codes: [295, 296, 297], name: 'approval', value: expertApp?.statusCd || 0 }].map((item, idx) => (
                                        <div className="flex flex-col md:flex-row md:items-center" key={idx}>
                                            <label className="mb-1 w-full font-medium md:mb-0 md:w-32">{item.label}</label>
                                            <div className="flex flex-wrap gap-4">
                                                {item.options.map((option, index) => {
                                                    return (
                                                        <label key={index} className="flex min-w-[100px] items-center gap-2">
                                                            <input type="radio" name={item.name} className="form-radio cursor-default" checked={item.value === item.codes[index]} />
                                                            <span className="text-sm md:text-base">{option}</span>
                                                        </label>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-3 space-y-3 md:mt-4 md:space-y-4">
                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="mb-1 w-full font-medium md:mb-0 md:w-32">등록일</label>
                                        <input
                                            type="text"
                                            className="form-input w-full rounded border-gray-300 bg-gray-100 md:flex-1"
                                            placeholder="YYYY-MM-DD"
                                            value={expertApp?.createdDate ? new Date(expertApp.createdDate).toISOString().split('T')[0].replace(/-/g, '-') : ''}
                                            readOnly
                                        />
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="mb-1 w-full font-medium md:mb-0 md:w-32">승인일</label>
                                        <input
                                            type="text"
                                            className="form-input w-full rounded border-gray-300 bg-gray-100 md:flex-1"
                                            placeholder="YYYY-MM-DD"
                                            value={expertApp?.approvalDate ? new Date(expertApp.approvalDate).toISOString().split('T')[0].replace(/-/g, '-') : ''}
                                            readOnly
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="mb-4 mt-4 flex items-center justify-end gap-2">
                                <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => handleUpdateExpertStatus(expertApp.expertId, 296, ' ')}>
                                    승인
                                </button>
                                <button type="button" className="btn btn-danger text-nowrap text-white" onClick={() => setModal2(true)}>
                                    반려
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="p-4">
                        <div className="w-full">
                            <div className="rounded border p-3 md:p-4">
                                <div className="space-y-3 md:space-y-4">
                                    <h3 className="mb-3 text-center text-base font-bold md:mb-4 md:text-lg">추가정보</h3>
                                    {[
                                        { label: '외부공개', options: ['공개', '미공개'], codes: [299, 300], name: 'publicFlag' },
                                        { label: '전문가 분류', options: ['내부전문가', '외부전문가'], codes: [302, 303], name: 'type' },
                                        { label: '구분', options: ['산업계', '학계', '연구소'], codes: [305, 306, 307], name: 'cate' },
                                    ].map((item, idx) => (
                                        <div className="flex flex-col md:flex-row md:items-center" key={idx}>
                                            <label className="mb-1 w-full font-medium md:mb-0 md:w-32">
                                                {item.label}
                                                {item.name !== 'cate' && <span className="ml-2 text-red-500">*</span>}
                                            </label>
                                            <div className="flex flex-wrap gap-4">
                                                {item.options.map((option, index) => (
                                                    <label key={index} className="flex min-w-[100px] items-center gap-2">
                                                        <input
                                                            type="radio"
                                                            className="form-radio"
                                                            name={item.name}
                                                            value={item.codes[index]}
                                                            checked={expertsAdditionalInfo[item.name] === item.codes[index]}
                                                            onChange={() => {
                                                                setExpertsAdditionalInfo((prev) => ({ ...prev, [item.name]: item.codes[index] }));
                                                                setErrorsCustom((prev) => ({ ...prev, [item.name]: '' })); // Xóa lỗi khi chọn
                                                            }}
                                                        />
                                                        <span className="text-sm md:text-base">{option}</span>
                                                    </label>
                                                ))}
                                            </div>
                                            {errorsCustom[item.name] && <p className="self-start text-sm text-red-500">{errorsCustom[item.name]}</p>}
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-4 flex flex-col md:flex-row md:items-center">
                                    <label className="mb-1 w-full font-medium md:mb-0 md:w-40">추가정보</label>
                                    <DEXT5Editor
                                        id="content"
                                        initData={expertApp?.additionalInfo}
                                        config={{
                                            HandlerUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL + '/api/v1/cnsut/web-editor',
                                            ImageBaseUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL,
                                        }}
                                    />
                                    {errorsCustom.content && <p className="text-sm text-red-500">{errorsCustom.content}</p>}
                                </div>

                                <div className="mt-3 space-y-3 md:mt-4 md:space-y-4">
                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="mb-1 w-full font-medium md:mb-0 md:w-32">
                                            우수전문가 <span className="text-red-500">*</span>
                                        </label>
                                        <div className="w-full md:flex-1">
                                            <input
                                                type="text"
                                                className={`form-input w-full rounded ${errorsCustom.recognizedExpert ? 'border-red-500' : ''}`}
                                                value={expertsAdditionalInfo.recognizedExpert || ''}
                                                onChange={(e) => {
                                                    setExpertsAdditionalInfo((prev) => ({ ...prev, recognizedExpert: e.target.value }));
                                                    setErrorsCustom((prev) => ({ ...prev, recognizedExpert: '' }));
                                                }}
                                            />
                                            {errorsCustom.recognizedExpert && <p className="mt-1 self-start text-sm text-red-500">{errorsCustom.recognizedExpert}</p>}
                                        </div>
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <label className="mb-1 w-full font-medium md:mb-0 md:w-32">
                                            기타 <span className="text-red-500">*</span>
                                        </label>
                                        <div className="w-full md:flex-1">
                                            <input
                                                type="text"
                                                className={`form-input w-full rounded ${errorsCustom.others ? 'border-red-500' : ''}`}
                                                value={expertsAdditionalInfo.others || ''}
                                                onChange={(e) => {
                                                    setExpertsAdditionalInfo((prev) => ({ ...prev, others: e.target.value }));
                                                    setErrorsCustom((prev) => ({ ...prev, others: '' }));
                                                }}
                                            />
                                            {errorsCustom.others && <p className="mt-1 self-start text-sm text-red-500">{errorsCustom.others}</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mb-4 mt-4 flex items-center justify-end gap-2">
                                <button type="button" className="btn btn-primary text-nowrap text-white" onClick={handleSave}>
                                    저장
                                </button>

                                <ListFormButton
                                    type="button"
                                    onClick={() => {
                                        handleInitExpert();
                                        setShowDetails(false);
                                    }}
                                />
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
                                        <Dialog.Panel
                                            as="div"
                                            className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-4 text-black dark:text-white-dark md:px-10 lg:px-36"
                                        >
                                            <div className="p-4 sm:p-6">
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
                                                            handleUpdateExpertStatus(expertApp.expertId, 297, rejectReason);
                                                            setModal2(false);
                                                        }}
                                                    >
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
            )}
        </>
    );
};

export default ExpertListTable;
