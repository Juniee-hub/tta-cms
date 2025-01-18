'use client';

import { IRootState } from '@/store';
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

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

const rowData = [
    {
        id: 1,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 2,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 3,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 4,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 5,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 6,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 7,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
    {
        id: 8,
        number: '번호',
        companyName: '업체명',
        appTopic: '신청주제',
        appDate: '신청일',
        consultDate: '자문일',
        status: '진행상황',
        noConsult: '자문횟수',
        classify: '구분',
        remarks: '비고',
    },
];


const menuTabs = [
    {
        label: '신청내용',
    },
    {
        label: '기업정보',
    },
];

const StatisticalManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [selectedCompany, setSelectedCompany] = useState<TableRecord | null>(null);
    const [showDetails, setShowDetails] = useState(false);
    const [modal2, setModal2] = useState(false);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const cols = [
        { accessor: 'turn', title: '순번' },
        { accessor: 'title', title: '제목' },
        { accessor: 'modificationDate', title: '수정일' },
        { accessor: 'registrationDate', title: '등록일' },
    ];

    const handleRowClick = (rowData) => {
        setSelectedCompany(rowData);
        setShowDetails(true);
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    return (
        <>
            <div className="panel mt-6">
                <>
                    <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                        <div className="flex w-full flex-col gap-4 md:flex-row md:gap-6">
                            <div className="mb-4 sm:flex">
                                <label htmlFor="programCode" className="w-20 shrink-0 sm:w-28">
                                    통계종류 선택
                                </label>
                                <div className="lg:min-w-[12rem]">
                                    <table className="table-auto border-collapse border border-gray-400 bg-white">
                                        <tbody>
                                            <tr>
                                                <td className="border border-gray-400 px-4">홈페이지 방문횟수</td>
                                            </tr>
                                            <tr>
                                                <td className="border border-gray-400 px-4">메뉴별 방문횟수</td>
                                            </tr>
                                            <tr>
                                                <td className="border border-gray-400 px-4">회원통계</td>
                                            </tr>
                                            <tr>
                                                <td className="border border-gray-400 px-4">자문통계</td>
                                            </tr>
                                        </tbody>
                                    </table> 
                                </div>
                            </div>
                            <div className="mb-4 sm:flex">
                                <label htmlFor="programCode" className="w-20 shrink-0 sm:w-28">
                                    연도
                                </label>
                                <div className="lg:min-w-[12rem]">
                                    <table className="table-auto border-collapse border border-gray-400 bg-white">
                                        <tbody>
                                            <tr>
                                                <td className="border border-gray-400 px-4 h-44 text-center">전체 및 특정 연도 선택 기능</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-4 flex items-center justify-end">
                        <button type="button" className="btn btn-primary text-nowrap  text-white">
                            다운로드
                        </button>
                    </div>
                    <TabGroup className="panel">
                        <div className="overflow-x-auto">
                            <TabList className="mt-3 flex flex-nowrap border-b border-white-light dark:border-[#191e3a]">
                                {menuTabs.map((item, i) => (
                                    <Tab as={Fragment} key={`tab-ict-${i}`}>
                                        {({ selected }) => (
                                            <button
                                                className={`${selected ? '!border-white-light !border-b-white text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''} 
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
                                <div className='h-[30rem] w-full border rounded flex items-center justify-center'>통계자료 차트 표출 영역</div>

                            </TabPanel>
                            <TabPanel>
                                <div className="pt-5 text-center text-gray-600">Implementation after mid-December</div>
                            </TabPanel>
                        </TabPanels>
                    </TabGroup>
                </>
            </div>

        </>
    );
};

export default StatisticalManagerListTable;
