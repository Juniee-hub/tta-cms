'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment, ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { 
    GetInterruptionCnsutResponse,
    GetInterruptionCnsutDetailResponse,
    GetAllMainCateResponse,
    InterruptionCnsuts
} from '@/types/advisorySystem/types';
import { 
    GetInterruptionCnsutRequestDTO,
    CnsutIdRequestDTO,
    GetAllMainCateRequestDTO
} from '@/types/advisorySystem/parameters';

interface TableRecord {
    no: number;
    companyName: string;
    consultTopic: string;
    appDate: string;
    progressStatus: string;
    expert: string;
    classify: string;
}

const rowData = [
    { no: '순번', companyName: `업체명`, consultTopic: `자문주제`, appDate: `2024.11.10`, progressStatus: `중단 전 진행상태`, expert: `전문가`, classify: `구분` },
    { no: '순번', companyName: `업체명`, consultTopic: `자문주제`, appDate: `2024.11.07`, progressStatus: `중단 전 진행상태`, expert: `전문가`, classify: `구분` },
    { no: '순번', companyName: `업체명`, consultTopic: `자문주제`, appDate: `신청일`, progressStatus: `중단 전 진행상태`, expert: `전문가`, classify: `구분` },
    { no: '순번', companyName: `업체명`, consultTopic: `자문주제`, appDate: `신청일`, progressStatus: `중단 전 진행상태`, expert: `전문가`, classify: `구분` },
    { no: '순번', companyName: `업체명`, consultTopic: `자문주제`, appDate: `신청일`, progressStatus: `중단 전 진행상태`, expert: `전문가`, classify: `구분` },
    { no: '순번', companyName: `업체명`, consultTopic: `자문주제`, appDate: `신청일`, progressStatus: `중단 전 진행상태`, expert: `전문가`, classify: `구분` },
    { no: '순번', companyName: `업체명`, consultTopic: `자문주제`, appDate: `신청일`, progressStatus: `중단 전 진행상태`, expert: `전문가`, classify: `구분` },
    { no: '순번', companyName: `업체명`, consultTopic: `자문주제`, appDate: `신청일`, progressStatus: `중단 전 진행상태`, expert: `전문가`, classify: `구분` },
    { no: '순번', companyName: `업체명`, consultTopic: `자문주제`, appDate: `신청일`, progressStatus: `중단 전 진행상태`, expert: `전문가`, classify: `구분` },
    { no: '순번', companyName: `업체명`, consultTopic: `자문주제`, appDate: `신청일`, progressStatus: `중단 전 진행상태`, expert: `전문가`, classify: `구분` },
];

const CompanyListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<GetInterruptionCnsutResponse>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [checkedCnsut, setCheckedCnsut] = useState<number[]>([]);
    const [selectedCnsut, setSelectedCnsut] = useState<InterruptionCnsuts | null>(null);
    const [cnsutDetail, setCnsutDetail] = useState<GetInterruptionCnsutDetailResponse | null>(null);

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'no',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal, setModal] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState<TableRecord | null>(null);
    const [selectedDate, setSelectedDate] = useState('');
    const [radioValue, setRadioValue] = useState('접수대기');

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const { 
        postDownloadInterruptionCnsutExcel,
        postGetInterruptionCnsut,
        postGetInterruptionCnsutDetail,
        postGetAllMainCate
    } = useApiAdvisorySystem();

    const yearCols = [];
    yearCols.push({ accessor: '', title: '전체년도' });
    for (let i = 0; i < 20; i++) {
        yearCols.push({ accessor: 'year', title: `${new Date().getFullYear() - i}` });
    }

    const cols = [
        { accessor: 'compName', title: '업체명' },
        { accessor: 'title', title: '주제' },
    ];

    const [cnsutSearch, setCnsutSearch] = useState<string>('');
    const [cnsutSearchType, setCnsutSearchType] = useState<string|null>(cols[0].accessor);
    const [cnsutYear, setCnsutYear] = useState<string>('');

    const fetchInterruptionCnsutData = async (searchType = cnsutSearchType, keyword = cnsutSearch, year = cnsutYear) => {
        let reqDTO: GetInterruptionCnsutRequestDTO = {
            compName: "",
            title: "",
            year: year,
        };

        if (keyword === null) {
            setCnsutSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postGetInterruptionCnsut(reqDTO, page-1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchInterruptionCnsutDetailData = async (cnsutId: number) => {
        let reqDTO: CnsutIdRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postGetInterruptionCnsutDetail(reqDTO);
            if (response.length > 0) {
                setCnsutDetail(response[0]);
            } else {
                setCnsutDetail(null);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const downloadInterruptionCnsutExcel = async (searchType = cnsutSearchType, keyword = cnsutSearch, year = cnsutYear) => {
        let reqDTO: GetInterruptionCnsutRequestDTO = {
            compName: "",
            title: "",
            year: year,
        };

        if (keyword === null) {
            setCnsutSearchType(null);
        } else {
            reqDTO[searchType] = keyword;
        }

        try {
            const response = await postDownloadInterruptionCnsutExcel(reqDTO);
            // 수정필요. excel 다운로드 처리
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const handleCnsutSearch = () => {
        setPage(1);
        fetchInterruptionCnsutData();
        setCheckedCnsut([]);
    }

    const handleClickDetail = (rowData: InterruptionCnsuts) => {
        setSelectedCnsut(rowData);
        fetchInterruptionCnsutDetailData(rowData.cnsutId);
        setModal(true);
    };

    const handleCloseDetail = () => {
        setModal(false);
        setSelectedCnsut(null);
        setCnsutDetail(null);
    };

    useEffect(() => {
        fetchInterruptionCnsutData();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    // useEffect(() => {
    //     const from = (page - 1) * pageSize;
    //     const to = from + pageSize;
    //     setRecordsData([...initialRecords.slice(from, to)]);
    // }, [page, pageSize, initialRecords]);

    // useEffect(() => {
    //     const data = sortBy(initialRecords, sortStatus.columnAccessor);
    //     setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
    //     setPage(1);
    // }, [sortStatus]);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        <select
                            className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                            value={cnsutYear}
                            onChange={(e) => {
                                const selectedValue = e.target.value;
                                setCnsutYear(selectedValue === '전체년도' ? '' : selectedValue);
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
                            value={cnsutSearchType}
                            onChange={(e) => setCnsutSearchType(e.target.value)}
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
                                    value={cnsutSearch} 
                                    onChange={(e) => setCnsutSearch(e.target.value)} 
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleCnsutSearch();
                                        }
                                    }}
                                />

                                <button 
                                    type="button" 
                                    className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                    onClick={() => {
                                        handleCnsutSearch();
                                    }}
                                >
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mb-4 flex items-center justify-end">
                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => downloadInterruptionCnsutExcel()}>
                        다운로드
                    </button>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={recordsData}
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
                                title: '업체명',
                                sortable: false,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleClickDetail(row)}>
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
                                accessor: 'createdDate',
                                title: '신청일',
                                sortable: false,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="text-center">
                                        {new Date(row.createdDate).toISOString().split('T')[0]}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'beforeProgressStatusNm',
                                title: '중단 전 진행상태',
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'expertNm',
                                title: '전문가',
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'cateNm',
                                title: '구분',
                                sortable: false,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="text-center">
                                        {row.cnsutCateList.length > 0 ? row.cnsutCateList.map(cate => cate.cateNm).join(", ") : ""}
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
                                            checked={checkedCnsut.includes(row.cnsutId)}
                                            onChange={() => {
                                                if (checkedCnsut.includes(row.cnsutId)) {
                                                    setCheckedCnsut(checkedCnsut.filter(cnsutId => cnsutId !== row.cnsutId));
                                                } else {
                                                    setCheckedCnsut([...checkedCnsut, row.cnsutId]);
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
                </div>

                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={() => handleCloseDetail()}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-2xl overflow-hidden rounded-lg border-0 p-0 px-10 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => handleCloseDetail()}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <div className="p-6">
                                                <div className="rounded border">
                                                    <div className="grid grid-cols-1 divide-y">
                                                        <div className="flex">
                                                            <div className="flex w-48 items-center border-r bg-gray-100 p-2">신청사항</div>
                                                            <div className="flex-1">
                                                                <div className="grid grid-cols-1 divide-x divide-y">
                                                                    {[
                                                                        { label: '문서번호', value: cnsutDetail?.cnsutDocumentNumber || '' },
                                                                        { label: '신청주제', value: cnsutDetail?.applicationTitle || '' },
                                                                        { label: '자문내용 구분', value: cnsutDetail?.cateList?.map(cate => cate.cateNm).join(", ") || '' },
                                                                        { label: '기술구분', value: cnsutDetail?.cnsutTechMainCateReqDTOList?.map(mainCate => mainCate.mainCateNm).join(", ") || ''},
                                                                        { label: '세부기술 구분', value: cnsutDetail?.cnsutTechMainCateReqDTOList?.flatMap(mainCate => mainCate.cnsutTechSubCateReqDTOS)?.map(subCate => subCate.subCateNm).join(", ") || ''},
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
                                                                        { label: '자문희망일', value: `${cnsutDetail?.desiredDateFirst.split('T')[0] || ''}, ${cnsutDetail?.desiredDateSecond.split('T')[0] || ''}` },
                                                                        { label: '참석 예정인원', value: `${cnsutDetail?.expectedParticipantsCnt || ''}명` },
                                                                        { label: '자문 신청배경 및 목적', value: cnsutDetail?.applicationBackground || ''},
                                                                        { label: '자문요청사항', value: cnsutDetail?.requestDetails || '' },
                                                                        {
                                                                            label: '자문으로 기획 또는 구현하고자 하는 기술/제품/서비스 및 관련 표준',
                                                                            value: cnsutDetail?.targetTechStd,
                                                                        },
                                                                        { label: '관련하여 추진중인 정부사업', value: cnsutDetail?.ongoingGovProjects || '' },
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
                                                                    {[
                                                                        { label: '자문전문가', value: `${cnsutDetail?.expertNm || '' }(${cnsutDetail?.typeNm || ''})` }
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
                                                            <div className="w-28 bg-gray-100 p-2">중단사유</div>
                                                            <div className="col-span-4 p-2">
                                                                <p>{cnsutDetail?.interruptReason || ''}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="mt-8 flex items-center justify-center gap-2">
                                                    <button type="button" className="btn btn-primary text-nowrap" onClick={() => handleCloseDetail()}>
                                                        목록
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
            </>
        </div>
    );
};

export default CompanyListTable;
