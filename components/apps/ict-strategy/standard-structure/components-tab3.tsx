'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { FusionServiceEntryResponse, FusionServiceResponse, ModelDropDownResponse } from '@/types/icts/types';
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
    const [recordsData, setRecordsData] = useState<FusionServiceResponse[]>([]);
    const [modelDropDownData, setModelDropDownData] = useState<ModelDropDownResponse>([]);
    
    const [showDialog, setShowDialog] = useState(false);
    const [checkboxes, setCheckboxes] = useState({
        '로드맵/전략맵': false,
        활용맵: false,
    });
    
    const [loading, setLoading] = useState(true);
    const { getFusionService, getFusionServiceEntry, getModelDropDown } = useApiPortals();
    
    const cols = [
        { accessor: 'std_num', title: '표준번호' },
        { accessor: 'std_name', title: '표준명' },
        { accessor: 'std_desc', title: '주요내용' },
    ];
    const [search, setSearch] = useState('');
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [fusionentry, setFusionEntry] = useState<FusionServiceEntryResponse>([]);
    const [fusionService, setFusionService] = useState<number>(0);

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = (await getFusionService()) as unknown as FusionServiceResponse[];
            console.log('API Response:', response); // Debug log
            setRecordsData(response);

        } catch (error) {
            console.error('Failed to fetch fusion service data:', error);
        } finally {
            setLoading(false);
        }
    };

    const getModelDropDownData = async () => {
        const request = {
            upCodeId: 112,
        };

        try {
            const response = await getModelDropDown(request);
            console.log('API Response:', response);
            setModelDropDownData(response);
        } catch (error) {
            console.error('Failed to fetch model drop down data:', error);
        }
    };

    useEffect(() => {
        fetchData();
    }, [page, pageSize]);

    useEffect(() => {
        getModelDropDownData();
    }, []);


    const handleGetFusionServiceEntry = async (searchType: string, keyWord: string, fusionService: number) => {

        const request: FusionServiceEntryRequest = {
            fusionService: Number(fusionService),
            searchType: searchType,
            keyword: keyWord,
        };

        const response = await getFusionServiceEntry(request);
        setFusionEntry(response);

        console.log('API Response:', response); // Debug log
    };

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
                        <DataTable<FusionServiceResponse>
                            className="table-hover whitespace-nowrap"
                            records={recordsData}
                            noRecordsText="등록된 데이터가 없습니다."
                            columns={[
                                { 
                                    accessor: 'fusionServiceName', 
                                    title: '키워드', 
                                    textAlign: 'center' 
                                },
                                ...(modelDropDownData?.length > 0 
                                    ? modelDropDownData.map((item) => ({
                                        accessor: 'count',
                                        title: item.techDivName,
                                        textAlign: 'center' as const,
                                        render: (record) => {
                                            const techInfo = record.techInfos.find(tech => tech.techDivName === item.techDivName);
                                            return <div>{techInfo ? techInfo.count : '-'}</div>
                                        }
                                    }))
                                    : []
                                ),
                                { 
                                    accessor: 'total_standard_information', 
                                    title: '총 해당 표준정보', 
                                    textAlign: 'center',
                                    render: (record) => {
                                        const totalCount = record.techInfos.reduce((sum, techInfo) => sum + Number(techInfo.count), 0);
                                        return <div>{totalCount}</div>
                                    }
                                },
                                {
                                    accessor: 'details',
                                    title: '상세목록',
                                    render: (record) => (
                                        <button type="button" className="btn btn-success mx-auto" onClick={() => { setFusionService(Number(record.fusionService)); handleGetFusionServiceEntry('', '', record.fusionService); setShowDialog(true); }}>
                                            확인
                                        </button>
                                    ),
                                    textAlign: 'center',
                                },
                            ]}
                            // recordsPerPage={pageSize}
                            // page={page}
                            // onPageChange={(p) => setPage(p)}
                            // paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                            minHeight={250}
                            paginationWithEdges
                            // paginationActiveBackgroundColor="blue"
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
                                    <Dialog.Panel className="panel w-full max-w-6xl overflow-hidden rounded-lg border-0 p-10 text-black dark:text-white-dark">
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
                                                            className="form-input rounded-md" 
                                                            placeholder="검색어 입력" 
                                                            value={search} 
                                                            onChange={(e) => setSearch(e.target.value)} 
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter') {
                                                                    setPage(1);
                                                                    handleGetFusionServiceEntry(searchtype, search, fusionService);
                                                                }
                                                            }}
                                                        />
                                                        <button 
                                                            type="button" 
                                                            className="btn btn-outline-primary text-nowrap bg-blue-500 text-white rounded-md"
                                                            onClick={() => { setPage(1); handleGetFusionServiceEntry(searchtype, search, fusionService); }}
                                                        >
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                            </svg>
                                                            검색
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Data Table */}
                                        <div className="datatables overflow-x-auto" style={{ maxHeight: '520px', overflowY: 'auto' }}>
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
