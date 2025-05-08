'use client';

import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import DataTableWrapper from '@/components/common/datatable/data-table';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { CnsutIdRequestDTO, GetInterruptionCnsutRequestDTO } from '@/types/advisorySystem/parameters';
import { GetInterruptionCnsutDetailResponse, InterruptionCnsuts } from '@/types/advisorySystem/types';
import { ListFormButton, SecondaryFormButton } from '@/components/common/button/form';
import { EditButton, UnderlineButton } from '@/components/common/datatable/button';
import { SelectFilter } from '@/components/common/search/select-filter';
import LoadingDialog from '@/components/common/form/Loading';
import CheckModal from '@/components/common/modal/check-modal';

interface TableRecord {
    no: number;
    companyName: string;
    consultTopic: string;
    appDate: string;
    progressStatus: string;
    expert: string;
    classify: string;
}

const defaultFilters = {
    compName: '',
    title: '',
    year: '',
};

let fixedFilters = defaultFilters;

const CompanyListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [isCheckModalOpen, setIsCheckModalOpen] = useState(false);

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<InterruptionCnsuts[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [checkedCnsut, setCheckedCnsut] = useState<number[]>([]);
    const [selectedCnsut, setSelectedCnsut] = useState<InterruptionCnsuts | null>(null);
    const [cnsutDetail, setCnsutDetail] = useState<GetInterruptionCnsutDetailResponse | null>(null);
    const [showDetails, setShowDetails] = useState(false);

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'no',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal, setModal] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState<TableRecord | null>(null);
    const [selectedDate, setSelectedDate] = useState('');
    const [radioValue, setRadioValue] = useState('접수대기');
    const [isLoading, setIsLoading] = useState(false);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const { postDownloadInterruptionCnsutExcel, postGetInterruptionCnsut, postGetInterruptionCnsutDetail, postGetAllMainCate,postRestoreInterruptionCnsut } = useApiAdvisorySystem();

    const yearCols: { accessor: string; title: string }[] = [];
    const currentYear = new Date().getFullYear();
    yearCols.push({ accessor: '', title: '전체연도' });
    for (let year = currentYear; year >= 2010; year--) {
        yearCols.push({ accessor: year.toString(), title: year.toString() });
    }

    const cols = [
        { accessor: 'compName', title: '기업명' },
        { accessor: 'title', title: '주제' },
    ];

    const [cnsutSearch, setCnsutSearch] = useState<string>('');

    const resetCheckModal = () => {
        setIsCheckModalOpen(false);
        setSelectedCnsut(null);
    };

    const handleRestoreClick = async (cnsutId: number) => {
        if(cnsutId === 0) {
            return;
        }
        
        try {
            await postRestoreInterruptionCnsut({ cnsutId }).then(() => {
                fetchInterruptionCnsutData();
                resetCheckModal();
            });
        } catch (error) {
            console.log('Error:', error);
        }
    };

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
                    onClick={() => handleClickDetail(row)}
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
            accessor: 'createdDate',
            title: '신청일',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="text-center">{new Date(row.createdDate).toISOString().split('T')[0]}</div>,
        },
        {
            accessor: 'beforeProgressStatusNm',
            title: '중단 전 진행상태',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'expertNm',
            title: '전문가',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'cateNm',
            title: '자문구분',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep text-center">{row.cnsutCateList.length > 0 ? row.cnsutCateList.map((cate) => cate.cateNm).join(', ') : ''}</div>,
        },
        {
            accessor: 'restoreFlag',
            title: '복구',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                row.restoreFlag === 'N'  && <EditButton text="복구" onClick={() => {
                    setIsCheckModalOpen(true);
                    setSelectedCnsut(row);
                }} />
            ),
        },
    ] as DataTableColumn<InterruptionCnsuts>[];

    const fetchInterruptionCnsutData = async () => {
        let reqDTO: GetInterruptionCnsutRequestDTO = {
            compName: fixedFilters.compName,
            title: fixedFilters.title,
            year: fixedFilters.year,
        };

        try {
            const response = await postGetInterruptionCnsut(reqDTO, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };
    
    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFilters.year = '';
        fetchInterruptionCnsutData();
    }, []);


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
            console.log('Error:', error);
        }
    };

    const downloadInterruptionCnsutExcel = async () => {
        let reqDTO: GetInterruptionCnsutRequestDTO = {
            compName: fixedFilters.compName,
            title: fixedFilters.title,
            year: fixedFilters.year,
        };

        setIsLoading(true);
        try {
            const response = await postDownloadInterruptionCnsutExcel(reqDTO);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '자문중단관리.xlsx';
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

    const handleCnsutSearch = () => {
        setPage(1);
        fetchInterruptionCnsutData();
        setCheckedCnsut([]);
    };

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

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const handleSearch = () => {
        fixedFilters = {
            compName: filters.compName,
            title: filters.title,
            year: filters.year,
        };

        if (page === 1) {
            fetchInterruptionCnsutData();
        } else {
            setPage(1);
        }
        setCnsutSearch(cnsutSearch);
        setCheckedCnsut([]);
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

    useEffect(() => {
        fixedFilters.year = filters.year;
        fetchInterruptionCnsutData();
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [page, resetfilters, filters.year]);

    return (
        <div className="panel mt-0">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<SecondaryFormButton type="button" text="다운로드" onClick={() => downloadInterruptionCnsutExcel()} />}>
                    <SelectFilter
                        label="자문연도"
                        value={filters.year}
                        onChange={(value) => setFilters({ ...filters, year: value })}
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
                    <TextFilter label="자문주제" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} placeholder="자문주제 검색어 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>
                
                <DataTableWrapper columns={columns} data={recordsData} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />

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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={handleCloseDetail} />
                                        <ModalTitle title="자문관리 상세" />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => handleCloseDetail()}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <div className="max-w-full overflow-x-auto">
                                            <div className="min-w-[910px]">
                                                <div className="border">
                                                    <div className="grid grid-cols-1 divide-y">
                                                        <div className="flex">
                                                            <div className="flex w-48 items-center border-r bg-gray-100 p-2 font-medium">신청사항</div>
                                                            <div className="w-full flex-1">
                                                                <div className="grid grid-cols-1 divide-y">
                                                                    {[
                                                                        { label: '문서번호', value: cnsutDetail?.cnsutDocumentNumber || '' },
                                                                        { label: '신청주제', value: cnsutDetail?.applicationTitle || '' },
                                                                        { label: '자문내용 구분', value: cnsutDetail?.cateList?.map((cate) => cate.cateNm).join(', ') || '' },
                                                                        { label: '기술구분', value: cnsutDetail?.cnsutTechMainCateReqDTOList?.map((mainCate) => mainCate.mainCateNm).join(', ') || '' },
                                                                        {
                                                                            label: '세부기술 구분',
                                                                            value:
                                                                                cnsutDetail?.cnsutTechMainCateReqDTOList
                                                                                    ?.flatMap((mainCate) => mainCate.cnsutTechSubCateReqDTOS)
                                                                                    ?.map((subCate) => subCate.subCateNm)
                                                                                    .join(', ') || '',
                                                                        },
                                                                    ].map(({ label, value }, index) => (
                                                                        <div key={index} className="flex">
                                                                            <div className="flex w-72 items-center border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                            <div
                                                                                className="flex-1 whitespace-pre-line break-keep p-2"
                                                                                style={{ wordBreak: 'break-word', overflowWrap: 'break-word', whiteSpace: 'normal' }}
                                                                            >
                                                                                {value}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex">
                                                            <div className="flex w-48 items-center border-r bg-gray-100 p-2 font-medium">기업정보</div>
                                                            <div className="w-full flex-1">
                                                                <div className="grid grid-cols-1 divide-y break-keep">
                                                                    {[
                                                                        {
                                                                            label: '자문희망일',
                                                                            value: `${cnsutDetail?.desiredDateFirst ? cnsutDetail.desiredDateFirst.split('T')[0] : ''} ~ ${
                                                                                cnsutDetail?.desiredDateSecond ? cnsutDetail.desiredDateSecond.split('T')[0] : ''
                                                                            }`,
                                                                        },
                                                                        { label: '참석 예정인원', value: `${cnsutDetail?.expectedParticipantsCnt || ''}명` },
                                                                        { label: '자문 신청배경 및 목적', value: cnsutDetail?.applicationBackground || '' },
                                                                        { label: '자문요청사항', value: cnsutDetail?.requestDetails || '' },
                                                                        {
                                                                            label: '자문으로 기획 또는 구현하고자 하는 기술/제품/서비스 및 관련 표준',
                                                                            value: cnsutDetail?.targetTechStd,
                                                                        },
                                                                        { label: '관련하여 추진중인 정부사업', value: cnsutDetail?.ongoingGovProjects || '' },
                                                                    ].map(({ label, value }, index) => (
                                                                        <div key={index} className="flex">
                                                                            <div className="flex w-72 items-center border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                            <div
                                                                                className="flex-1 whitespace-pre-line break-keep p-2"
                                                                                style={{ wordBreak: 'break-word', overflowWrap: 'break-word', whiteSpace: 'normal' }}
                                                                            >
                                                                                {value}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex">
                                                            <div className="flex w-48 items-center border-r bg-gray-100 p-2 font-medium">자문전문가</div>
                                                            <div className="w-full flex-1">
                                                                <div className="grid grid-cols-1 divide-y">
                                                                    {[
                                                                        {
                                                                            label: '자문전문가',
                                                                            value: `${
                                                                                cnsutDetail?.expertSelectionList?.map((expert) => `${expert.selectExpertNm || ''} (${expert.typeNm})`).join(', ') || ''
                                                                            }`,
                                                                        },
                                                                    ].map(({ label, value }, index) => (
                                                                        <div key={index} className="flex">
                                                                            <div className="w-72 border-r bg-gray-100 p-2 font-medium">{label}</div>
                                                                            <div className="flex-1 p-2">{value}</div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="flex">
                                                            <div className="w-48 border-r bg-gray-100 p-2 font-medium">중단사유</div>
                                                            <div className="col-span-4 p-2">
                                                                <p>{cnsutDetail?.interruptReason || ''}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-4 flex items-center justify-end gap-2">
                                            <ListFormButton type="button" text="목록" onClick={() => handleCloseDetail()} />
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <CheckModal
                    isOpen={isCheckModalOpen}
                    onClose={resetCheckModal}
                    onConfirm={() => handleRestoreClick(selectedCnsut?.cnsutId || 0)}
                    type="save"
                    title="복구 확인"
                    message="중단 자문을 복구하시겠습니까?"
                    buttonText2='복구'
                />
                <LoadingDialog isLoading={isLoading} />
            </>
        </div>
    );
};

export default CompanyListTable;
