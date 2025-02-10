'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { FusionServiceEntryResponse, FusionServiceResponse } from '@/types/icts/types';
import { FusionServiceEntryRequest } from '@/types/parameters';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { sortBy } from 'lodash';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const rowData = [
    {
        keywords: '공공안전, 재난예방 ICT',
        artificial_intelligence: '-',
        data: '-',
        mobile_communications: '66건',
        next_generation_security: '-',
        digital_contents: '-',
        quantum_information_communications: '-',
        total_standard_information: '66건',
    },
    {
        keywords: '교육ICT',
        artificial_intelligence: '1건',
        data: '31건',
        mobile_communications: '-',
        next_generation_security: '-',
        digital_contents: '28건',
        quantum_information_communications: '-',
        total_standard_information: '60건',
    },
    {
        keywords: '기타ICT융합',
        artificial_intelligence: '3건',
        data: '40건',
        mobile_communications: '38건',
        next_generation_security: '-',
        digital_contents: '-',
        quantum_information_communications: '-',
        total_standard_information: '81건',
    },
    {
        keywords: '농축수산ICT',
        artificial_intelligence: '1건',
        data: '30건',
        mobile_communications: '-',
        next_generation_security: '-',
        digital_contents: '-',
        quantum_information_communications: '-',
        total_standard_information: '31건',
    },
    {
        keywords: '디지털콘텐츠',
        artificial_intelligence: '-',
        data: '-',
        mobile_communications: '20건',
        next_generation_security: '-',
        digital_contents: '-',
        quantum_information_communications: '-',
        total_standard_information: '20건',
    },
    {
        keywords: '로봇ICT',
        artificial_intelligence: '10건',
        data: '-',
        mobile_communications: '-',
        next_generation_security: '-',
        digital_contents: '-',
        quantum_information_communications: '-',
        total_standard_information: '10건',
    },
    {
        keywords: '무인기ICT',
        artificial_intelligence: '10건',
        data: '-',
        mobile_communications: '-',
        next_generation_security: '-',
        digital_contents: '-',
        quantum_information_communications: '-',
        total_standard_information: '10건',
    },
    {
        keywords: '기타ICT융합',
        artificial_intelligence: '3건',
        data: '40건',
        mobile_communications: '38건',
        next_generation_security: '-',
        digital_contents: '-',
        quantum_information_communications: '-',
        total_standard_information: '81건',
    },
    {
        keywords: '기타ICT융합',
        artificial_intelligence: '3건',
        data: '40건',
        mobile_communications: '38건',
        next_generation_security: '-',
        digital_contents: '-',
        quantum_information_communications: '-',
        total_standard_information: '81건',
    },
    {
        keywords: '농축수산ICT',
        artificial_intelligence: '1건',
        data: '30건',
        mobile_communications: '-',
        next_generation_security: '-',
        digital_contents: '-',
        quantum_information_communications: '-',
        total_standard_information: '31건',
    },
    {
        keywords: '디지털콘텐츠',
        artificial_intelligence: '-',
        data: '-',
        mobile_communications: '20건',
        next_generation_security: '-',
        digital_contents: '-',
        quantum_information_communications: '-',
        total_standard_information: '20건',
    },
    {
        keywords: '로봇ICT',
        artificial_intelligence: '10건',
        data: '-',
        mobile_communications: '-',
        next_generation_security: '-',
        digital_contents: '-',
        quantum_information_communications: '-',
        total_standard_information: '10건',
    },
    {
        keywords: '무인기ICT',
        artificial_intelligence: '10건',
        data: '-',
        mobile_communications: '-',
        next_generation_security: '-',
        digital_contents: '-',
        quantum_information_communications: '-',
        total_standard_information: '10건',
    },
];

const detailRowData: RowData[] = [
    {
        keyword: '공공안전 재난예방ICT',
        technicalField: '이동통신',
        standardizationOrganization: 'TTA PG413',
        standardNumber: 'TTAS.KO-10.0267',
        standardName: 'A',
        mainContents: 'A1',
    },
    {
        keyword: '공공안전 재난예방ICT',
        technicalField: '이동통신',
        standardizationOrganization: 'TTA PG413',
        standardNumber: 'TTAS.KO-10.0267',
        standardName: 'B',
        mainContents: 'C2',
    },
    {
        keyword: '공공안전 재난예방ICT',
        technicalField: '이동통신',
        standardizationOrganization: 'TTA PG413',
        standardNumber: 'TTAS.KO-10.0267',
        standardName: 'C',
        mainContents: 'B2',
    },
    {
        keyword: '공공안전 재난예방ICT',
        technicalField: '이동통신',
        standardizationOrganization: 'TTA PG413',
        standardNumber: 'TTAS.KO-10.0267',
        standardName: 'A',
        mainContents: 'A1',
    },
    {
        keyword: '공공안전 재난예방ICT',
        technicalField: '이동통신',
        standardizationOrganization: 'TTA PG413',
        standardNumber: 'TTAS.KO-10.0267',
        standardName: 'C',
        mainContents: 'B2',
    },
    {
        keyword: '공공안전 재난예방ICT',
        technicalField: '이동통신',
        standardizationOrganization: 'TTA PG413',
        standardNumber: 'TTAS.KO-10.0267',
        standardName: 'A',
        mainContents: 'D2',
    },
    {
        keyword: '공공안전 재난예방ICT',
        technicalField: '이동통신',
        standardizationOrganization: 'TTA PG413',
        standardNumber: 'TTAS.KO-10.0267',
        standardName: 'A',
        mainContents: 'B2',
    },
    {
        keyword: '공공안전 재난예방ICT',
        technicalField: '이동통신',
        standardizationOrganization: 'TTA PG413',
        standardNumber: 'TTAS.KO-10.0267',
        standardName: 'C',
        mainContents: 'C1',
    },
    {
        keyword: '공공안전 재난예방ICT',
        technicalField: '이동통신',
        standardizationOrganization: 'TTA PG413',
        standardNumber: 'TTAS.KO-10.0267',
        standardName: 'D',
        mainContents: 'A1',
    },
    {
        keyword: '공공안전 재난예방ICT',
        technicalField: '이동통신',
        standardizationOrganization: 'TTA PG413',
        standardNumber: 'TTAS.KO-10.0267',
        standardName: 'B',
        mainContents: 'A2',
    },
];

interface RowData {
    keyword: string;
    technicalField: string;
    standardizationOrganization: string;
    standardNumber: string;
    standardName: string;
    mainContents: string;
}

const ComponentsTab3 = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [pageSizeDetail, setPageSizeDetail] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState(rowData.slice(0, pageSize));
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'keyword'));
    const [showDialog, setShowDialog] = useState(false);
    const [checkboxes, setCheckboxes] = useState({
        '로드맵/전략맵': false,
        활용맵: false,
    });
    
    const [loading, setLoading] = useState(true);
    const { getFusionService, getFusionServiceEntry } = useApiPortals();
    
    const cols = [
        { accessor: 'std_num', title: '표준번호' },
        { accessor: 'std_name', title: '표준명' },
        { accessor: 'std_desc', title: '주요내용' },
    ];
    const [search, setSearch] = useState('');
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [fusionentry, setFusionEntry] = useState<FusionServiceEntryResponse>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = (await getFusionService()) as unknown as FusionServiceResponse[];
                console.log('API Response:', response); // Debug log

                // Group by fusionService
                const groupedData = Object.values(
                    response.reduce((acc: Record<string, any>, item) => {
                        // Initialize if not exists
                        if (!acc[item.fusionService]) {
                            acc[item.fusionService] = {
                                keywords: item.fusionService,
                                인공지능: '-',
                                데이터: '-',
                                이동통신: '-',
                                차세대보안: '-',
                                디지털콘텐츠: '-',
                                양자정보통신: '-',
                                total_standard_information: '0',
                            };
                        }

                        // Update count for the specific tech field
                        if (item.count && item.techDivName) {
                            acc[item.fusionService][item.techDivName] = `${item.count}건`;

                            // Update total
                            const currentTotal = parseInt(acc[item.fusionService].total_standard_information) || 0;
                            const itemCount = parseInt(item.count) || 0;
                            acc[item.fusionService].total_standard_information = `${currentTotal + itemCount}건`;
                        }

                        return acc;
                    }, {})
                );

                console.log('Transformed Data:', groupedData); // Debug log

                const sortedData = sortBy(groupedData, 'keywords');
                setInitialRecords(sortedData);

                const from = (page - 1) * pageSize;
                const to = from + pageSize;
                setRecordsData(sortedData.slice(from, to));
            } catch (error) {
                console.error('Failed to fetch fusion service data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [page, pageSize]);

    const handleCheckboxChangeDropdown = (option) => {
        setCheckboxes((prev) => ({
            ...prev,
            [option]: !prev[option],
        }));
    };

    const handleGetFusionServiceEntry = async (searchType: string, keyWord: string) => {

        const request: FusionServiceEntryRequest = {
            fusionService: 120,
            searchType: searchType,
            keyword: keyWord,
        };

        const response = await getFusionServiceEntry(request);
        setFusionEntry(response);

        console.log('API Response:', response); // Debug log
    };

    const getTechField = (techDivName: string): string | null => {
        const mapping = {
            인공지능: 'artificial_intelligence',
            데이터: 'data',
            이동통신: 'mobile_communications',
            차세대보안: 'next_generation_security',
            디지털콘텐츠: 'digital_contents',
            양자정보통신: 'quantum_information_communications',
        };
        return mapping[techDivName] || null;
    };

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    const handleDownloadClick = () => {
        const link = document.createElement('a');
        link.href = 'industry.csv';
        link.download = `example.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <>
            <div className="panel">
                <h1 className="font-bol mb-4 text-xl">융합서비스 키워드 관리</h1>
                <div className="datatables">
                    {loading ? (
                        <div className="flex min-h-[200px] items-center justify-center">
                            <span className="text-primary">Loading...</span>
                        </div>
                    ) : (
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            records={recordsData}
                            noRecordsText="등록된 데이터가 없습니다."
                            columns={[
                                { accessor: 'keywords', title: '키워드', textAlign: 'center' },
                                { accessor: '인공지능', title: '인공지능', textAlign: 'center' },
                                { accessor: '데이터', title: '데이터', textAlign: 'center' },
                                { accessor: '이동통신', title: '이동통신', textAlign: 'center' },
                                { accessor: '차세대보안', title: '차세대보안', textAlign: 'center' },
                                { accessor: '디지털콘텐츠', title: '디지털콘텐츠', textAlign: 'center' },
                                { accessor: '양자정보통신', title: '양자정보통신', textAlign: 'center' },
                                { accessor: 'total_standard_information', title: '총 해당 표준정보', textAlign: 'center' },
                                {
                                    accessor: 'details',
                                    title: '상세목록',
                                    render: () => (
                                        <button type="button" className="btn btn-success mx-auto" onClick={() => { handleGetFusionServiceEntry('', ''); setShowDialog(true); }}>
                                            확인
                                        </button>
                                    ),
                                    textAlign: 'center',
                                },
                            ]}
                            totalRecords={initialRecords.length}
                            recordsPerPage={pageSize}
                            page={page}
                            onPageChange={(p) => setPage(p)}
                            paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                            minHeight={250}
                            paginationWithEdges
                            paginationActiveBackgroundColor="blue"
                            getPaginationControlProps={(control) => ({
                                onClick: () => {
                                    if (control === 'first') setPage(1);
                                    else if (control === 'last') setPage(Math.ceil(initialRecords.length / pageSize));
                                    else if (control === 'previous') setPage(page - 1);
                                    else if (control === 'next') setPage(page + 1);
                                }
                            })}                
                        />
                    )}
                </div>
                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog as="div" open={showDialog} onClose={() => setShowDialog(false)} className="relative z-50">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <div className="fixed inset-0 bg-[black]/60" />
                        </Transition.Child>

                        <div className="fixed inset-0 overflow-y-auto">
                            <div className="flex min-h-full items-center justify-center px-4 py-8">
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                        <h1 className="py-6 text-lg font-bold sm:text-xl">키워드 별 상세 표준 정보 목록</h1>

                                        {/* Filter and Search Section */}
                                        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center">
                                            <div className="flex w-full flex-col items-center gap-2 md:flex-row md:justify-start">
                                                {/* Dropdown */}
                                                <div className="dropdown w-full sm:w-auto">
                                                    {/* <Dropdown
                                                        placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                                        btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                                        button={
                                                            <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                                                <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">선택하다</span>
                                                                <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                                            </div>
                                                        }
                                                    >
                                                        <ul className="!min-w-[140px]">
                                                            {['표준번호', '표준명', '주요내용'].map((option, index) => (
                                                                <li key={index} className="flex flex-col text-nowrap" onClick={(e) => e.stopPropagation()}>
                                                                    <div className="flex items-center px-4 py-1">
                                                                        <label className="mb-0 cursor-pointer">
                                                                            <input
                                                                                type="checkbox"
                                                                                checked={checkboxes[option]}
                                                                                onChange={() => handleCheckboxChangeDropdown(option)}
                                                                                className="form-checkbox"
                                                                                defaultValue={option}
                                                                            />
                                                                            <span>{option}</span>
                                                                        </label>
                                                                    </div>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </Dropdown> */}
                                                    <select
                                                        className="form-select border border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                                        value={searchtype}
                                                        onChange={(e) => {
                                                            setSearchType(e.target.value);
                                                        }}
                                                    >
                                                        {cols.map((col, i) => (
                                                            <option key={i} value={col.accessor}>
                                                                {col.title}
                                                            </option>
                                                        ))}
                                                    </select>

                                                </div>

                                                {/* Search Input */}
                                                <div className="w-full">
                                                    <div className="flex">
                                                        <input 
                                                            type="text" 
                                                            className="form-input ltr:rounded-r-none rtl:rounded-l-none" 
                                                            placeholder="검색어 입력" 
                                                            value={search} 
                                                            onChange={(e) => setSearch(e.target.value)} 
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter') {
                                                                    setPage(1);
                                                                    handleGetFusionServiceEntry(searchtype, search);
                                                                }
                                                            }}
                                                        />
                                                        <button 
                                                            type="button" 
                                                            className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                                            onClick={() => { setPage(1); handleGetFusionServiceEntry(searchtype, search); }}
                                                        >
                                                            검색
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Data Table */}
                                        <div className="datatables overflow-x-auto" style={{ maxHeight: '420px', overflowY: 'auto' }}>
                                            <DataTable
                                                className="table-hover whitespace-nowrap"
                                                records={fusionentry}
                                                noRecordsText="등록된 데이터가 없습니다."
                                                columns={[
                                                    { accessor: 'fusionServiceName', title: '키워드', textAlign: 'center' },
                                                    { accessor: 'techDivIdName', title: '기술분야', textAlign: 'center' },
                                                    {
                                                        accessor: 'stdOrg',
                                                        title: '표준화기구',
                                                        textAlign: 'center',
                                                    },
                                                    { accessor: 'stdNum', title: '표준번호', textAlign: 'center' },
                                                    { accessor: 'stdName', title: '표준명', textAlign: 'center' },
                                                    { accessor: 'stdDesc', title: '주요내용', textAlign: 'center' },
                                                ]}
                                                minHeight={250}
                                            />
                                        </div>

                                        {/* Buttons */}
                                        <div className="my-4 flex flex-col items-center justify-center gap-2 sm:flex-row">
                                            <button type="button" className="btn btn-outline-dark w-full sm:w-auto" onClick={handleDownloadClick}>
                                                전체 데이터 다운로드
                                            </button>
                                            <button type="button" className="btn btn-primary w-full sm:w-auto" onClick={() => setShowDialog(false)}>
                                                확인
                                            </button>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
        </>
    );
};

export default ComponentsTab3;
