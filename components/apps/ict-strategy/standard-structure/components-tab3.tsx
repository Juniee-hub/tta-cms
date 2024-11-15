'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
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
    const [hideCols, setHideCols] = useState<any>(['thumbnail', 'date', 'status']);
    const [search, setSearch] = useState('');
    const [showDialog, setShowDialog] = useState(false);

    const cols = [
        { accessor: 'no', title: 'No' },
        { accessor: 'version', title: '버전' },
        { accessor: 'title', title: '제목' },
        { accessor: 'publishDate', title: '발행일' },
        { accessor: 'author', title: '저자' },
        { accessor: 'edit', title: '수정' },
    ];

    useEffect(() => {
        setPage(1);
        setPageSizeDetail(1);
    }, [pageSize, , pageSizeDetail, search]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    return (
        <>
            <div className="panel">
                <h1 className="font-bol mb-4 text-xl">융합서비스 키워드 관리</h1>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={recordsData}
                        columns={[
                            { accessor: 'keywords', title: '키워드', textAlign: 'center' },
                            { accessor: 'artificial_intelligence', title: '인공지능', textAlign: 'center' },
                            { accessor: 'data', title: '데이터', textAlign: 'center' },
                            { accessor: 'mobile_communications', title: '이동통신', textAlign: 'center' },
                            { accessor: 'next_generation_security', title: '차세대보안', textAlign: 'center' },
                            { accessor: 'digital_contents', title: '디지털콘텐츠', textAlign: 'center' },
                            { accessor: 'quantum_information_communications', title: '양자정보통신', textAlign: 'center' },
                            { accessor: 'total_standard_information', title: '총 해당 표준정보', textAlign: 'center' },
                            {
                                accessor: 'details',
                                title: '상세목록',
                                render: () => (
                                    <button type="button" className="btn btn-success mx-auto" onClick={() => setShowDialog(true)}>
                                        확인
                                    </button>
                                ),
                                textAlign: 'center',
                            },
                        ]}
                        totalRecords={rowData.length}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={(p) => setPage(p)}
                        minHeight={200}
                        paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                    />
                </div>
                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog as="div" open={showDialog} onClose={() => setShowDialog(false)}>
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
                        <div className="fixed inset-0 z-[999] overflow-y-auto">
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
                                    <Dialog.Panel className="panel w-full max-w-2xl overflow-hidden rounded-lg border-0 bg-white p-0 px-4 text-black dark:bg-[#1b2e4b] dark:text-white-dark sm:px-8">
                                        <h1 className="py-6 text-lg font-bold sm:text-xl">키워드 별 상세 표준 정보 목록</h1>

                                        {/* Filter and Search Section */}
                                        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center">
                                            <div className="flex w-full flex-col items-center gap-2 md:flex-row md:justify-start">
                                                {/* Dropdown */}
                                                <div className="dropdown w-full md:w-auto">
                                                    <Dropdown
                                                        placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                                        btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full h-10 px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                                        button={
                                                            <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                                                <span className="text-xs sm:text-sm">타이틀</span>
                                                                <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                                            </div>
                                                        }
                                                    >
                                                        <ul className="!min-w-[140px]">
                                                            {cols.map((col, i) => (
                                                                <li
                                                                    key={i}
                                                                    className="flex flex-col"
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                    }}
                                                                >
                                                                    <div className="flex items-center px-4 py-1">
                                                                        <label className="mb-0 cursor-pointer">
                                                                            <input
                                                                                type="checkbox"
                                                                                checked={!hideCols.includes(col.accessor)}
                                                                                className="form-checkbox"
                                                                                defaultValue={col.accessor}
                                                                                onChange={(event) => {
                                                                                    setHideCols(event.target.value);
                                                                                    showHideColumns(col.accessor, event.target.checked);
                                                                                }}
                                                                            />
                                                                            <span>{col.title}</span>
                                                                        </label>
                                                                    </div>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </Dropdown>
                                                </div>

                                                {/* Search Input */}
                                                <div className="w-full md:w-auto">
                                                    <div className="flex">
                                                        <input
                                                            type="text"
                                                            className="form-input w-full ltr:rounded-r-none rtl:rounded-l-none"
                                                            placeholder="검색어 입력"
                                                            value={search}
                                                            onChange={(e) => setSearch(e.target.value)}
                                                        />
                                                        <button type="button" className="btn btn-primary text-nowrap text-white ltr:rounded-l-none rtl:rounded-r-none">
                                                            검색
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Data Table */}
                                        <div className="datatables overflow-x-auto">
                                            <DataTable
                                                className="table-hover whitespace-nowrap"
                                                records={detailRowData}
                                                columns={[
                                                    { accessor: 'keyword', title: '키워드', textAlign: 'center' },
                                                    { accessor: 'technicalField', title: '기술분야', textAlign: 'center' },
                                                    {
                                                        accessor: 'standardizationOrganization',
                                                        title: '표준화기구',
                                                        textAlign: 'center',
                                                    },
                                                    { accessor: 'standardNumber', title: '표준번호', textAlign: 'center' },
                                                    { accessor: 'standardName', title: '표준명', textAlign: 'center' },
                                                    { accessor: 'mainContents', title: '주요내용', textAlign: 'center' },
                                                ]}
                                                minHeight={200}
                                            />
                                        </div>

                                        {/* Buttons */}
                                        <div className="my-4 flex flex-col items-center justify-center gap-2 sm:flex-row">
                                            <button type="button" className="btn btn-outline-dark w-full sm:w-auto" onClick={() => setShowDialog(false)}>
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
