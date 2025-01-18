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
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'no'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [search, setSearch] = useState('');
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

    const handleRowClick = (rowData) => {
        setSelectedCompany(rowData);
        setModal(true);
    };

    const cols = [
        { accessor: 'number', title: '번호' },
        { accessor: 'name', title: '성명' },
        { accessor: 'id', title: '아이디' },
        { accessor: 'department_name', title: '부서명' },
        { accessor: 'contact', title: '연락처' },
        { accessor: 'selected', title: '선택' },
    ];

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
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        {/* Dropdown */}
                        <div className="dropdown">
                            <Dropdown
                                placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                button={
                                    <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                        <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">타이틀</span>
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

                        <div className="w-full">
                            <div className="flex">
                                <input type="text" className="form-input ltr:rounded-r-none rtl:rounded-l-none" placeholder="검색어 입력" value={search} onChange={(e) => setSearch(e.target.value)} />

                                <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-primary text-nowrap  text-white">
                        다운로드
                    </button>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={recordsData}
                        columns={[
                            {
                                accessor: 'no',
                                title: '번호',
                                sortable: true,
                            },
                            {
                                accessor: 'companyName',
                                title: '성명',
                                sortable: true,
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                        {row.companyName as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'consultTopic',
                                title: '아이디',
                                sortable: true,
                            },
                            {
                                accessor: 'appDate',
                                title: '부서명',
                                sortable: true,
                            },
                            {
                                accessor: 'progressStatus',
                                title: '연락처',
                                sortable: true,
                            },
                            {
                                accessor: 'expert',
                                title: '선택',
                                sortable: true,
                            },
                            {
                                accessor: 'classify',
                                title: '선택',
                                sortable: true,
                            },
                        ]}
                        highlightOnHover
                        totalRecords={initialRecords.length}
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-2xl overflow-hidden rounded-lg border-0 p-0 px-10 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setModal(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <div className="p-6">
                                                <div className="rounded border">
                                                    <div className="grid grid-cols-1 divide-y">
                                                        {/* Title Row */}
                                                        <div className="flex">
                                                            <div className="flex w-28 items-center border-r bg-gray-100 p-2">신청내용</div>
                                                            <div>
                                                                <div className="grid grid-cols-5 divide-x">
                                                                    <div className="bg-gray-100 p-2">문서번호</div>
                                                                    <div className="col-span-4 p-2">자동 임시저장 자동 임상</div>
                                                                </div>

                                                                {/* Name Row */}
                                                                <div className="grid grid-cols-5 divide-x">
                                                                    <div className="bg-gray-100 p-2">신청목적</div>
                                                                    <div className="col-span-4 p-2">신청목적 입력 (임의항)</div>
                                                                </div>

                                                                {/* Category Checkboxes */}
                                                                <div className="grid grid-cols-5 divide-x">
                                                                    <div className="bg-gray-100 p-2">자문내용구분</div>
                                                                    <div className="col-span-4 p-2">
                                                                        <div className="flex flex-wrap gap-4">
                                                                            <label className="inline-flex items-center">
                                                                                <input type="checkbox" className="form-checkbox" />
                                                                                <span className="ml-2">품목허가</span>
                                                                            </label>
                                                                            <label className="inline-flex items-center">
                                                                                <input type="checkbox" className="form-checkbox" />
                                                                                <span className="ml-2">품목신고</span>
                                                                            </label>
                                                                            <label className="inline-flex items-center">
                                                                                <input type="checkbox" className="form-checkbox" checked />
                                                                                <span className="ml-2">동등성력</span>
                                                                            </label>
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                {/* More Checkboxes */}
                                                                <div className="grid grid-cols-5 divide-x">
                                                                    <div className="bg-gray-100 p-2 ">세부기술구분</div>
                                                                    <div className="col-span-4 p-2">
                                                                        <div className="space-y-2">
                                                                            <div className="flex flex-wrap gap-4">
                                                                                <label className="inline-flex items-center">
                                                                                    <input type="checkbox" className="form-checkbox" />
                                                                                    <span className="ml-2">품질</span>
                                                                                </label>
                                                                                <label className="inline-flex items-center">
                                                                                    <input type="checkbox" className="form-checkbox" />
                                                                                    <span className="ml-2">임상/기준시험</span>
                                                                                </label>
                                                                                <label className="inline-flex items-center">
                                                                                    <input type="checkbox" className="form-checkbox" />
                                                                                    <span className="ml-2">심사보완</span>
                                                                                </label>
                                                                                <label className="inline-flex items-center">
                                                                                    <input type="checkbox" className="form-checkbox" checked />
                                                                                    <span className="ml-2">오프라인/미팅리뷰</span>
                                                                                </label>
                                                                                <label className="inline-flex items-center">
                                                                                    <input type="checkbox" className="form-checkbox" />
                                                                                    <span className="ml-2">방법</span>
                                                                                </label>
                                                                                <label className="inline-flex items-center">
                                                                                    <input type="checkbox" className="form-checkbox" />
                                                                                    <span className="ml-2">전비/이종동물</span>
                                                                                </label>
                                                                            </div>
                                                                            <div className="flex flex-wrap gap-4">
                                                                                <label className="inline-flex items-center">
                                                                                    <input type="checkbox" className="form-checkbox" checked />
                                                                                    <span className="ml-2">물리구조근링분</span>
                                                                                </label>
                                                                                <label className="inline-flex items-center">
                                                                                    <input type="checkbox" className="form-checkbox" />
                                                                                    <span className="ml-2">멸균공정</span>
                                                                                </label>
                                                                                <label className="inline-flex items-center">
                                                                                    <input type="checkbox" className="form-checkbox" />
                                                                                    <span className="ml-2">기타</span>
                                                                                </label>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                {/* Application Details */}
                                                                <div className="grid grid-cols-5 divide-x border-t">
                                                                    <div className="row-span-2 bg-gray-100 p-2">신청사항</div>
                                                                    <div className="col-span-4 divide-y">
                                                                        <div className="grid grid-cols-2 divide-x">
                                                                            <div className="p-2">
                                                                                <div className="mb-2 font-semibold">지문회망일</div>
                                                                                <input type="date" className="form-input" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
                                                                            </div>
                                                                        </div>
                                                                        <div className="p-2">
                                                                            <div className="mb-2 font-semibold">참석 예정인원</div>
                                                                            <input type="text" className="form-input w-full" placeholder="텍스트박스" value={`참석인원수 입력 (입력폼)`} />
                                                                        </div>
                                                                        <div className="p-2">
                                                                            <div className="mb-2 font-semibold">현재 진행대금 및 목적</div>
                                                                            <input type="text" className="form-input w-full" placeholder="텍스트박스" />
                                                                        </div>
                                                                        <div className="grid grid-cols-1">
                                                                            <div className="p-2">
                                                                                <div className="mb-2 font-semibold">자문요청사항</div>
                                                                                <textarea className="form-textarea w-full" rows={4} placeholder="텍스트박스"></textarea>
                                                                            </div>
                                                                        </div>
                                                                        <div className="grid grid-cols-1">
                                                                            <div className="p-2">
                                                                                <div className="mb-2 font-semibold">유망으로 가능 또는 구체화고자 하는 기술/계획/서비스 관련한 설명</div>
                                                                                <textarea
                                                                                    className="form-textarea w-full"
                                                                                    rows={4}
                                                                                    placeholder="텍스트박스, 첨부 파일에 해다이 폼 업로드해야지"
                                                                                ></textarea>
                                                                            </div>
                                                                        </div>
                                                                        <div className="grid grid-cols-1">
                                                                            <div className="p-2">
                                                                                <div className="mb-2 font-semibold">관련국어 주요용어 일람사징</div>
                                                                                <textarea className="form-textarea w-full" rows={4} placeholder="텍스트박스"></textarea>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                {/* Progress Status */}
                                                                <div className="grid grid-cols-5 divide-x border-t">
                                                                    <div className=" flex items-center bg-gray-100 p-2">저분진규키</div>
                                                                    <div className="col-span-4 p-2">
                                                                        <div className="flex gap-4">
                                                                            <label className="inline-flex items-center">
                                                                                <input
                                                                                    type="radio"
                                                                                    className="form-radio"
                                                                                    name="progress"
                                                                                    value="접수대기"
                                                                                    checked={radioValue === '접수대기'}
                                                                                    onChange={(e) => setRadioValue(e.target.value)}
                                                                                />
                                                                                <span className="ml-2">접수대기</span>
                                                                            </label>
                                                                            <label className="inline-flex items-center">
                                                                                <input
                                                                                    type="radio"
                                                                                    className="form-radio"
                                                                                    name="progress"
                                                                                    value="검토중"
                                                                                    checked={radioValue === '검토중'}
                                                                                    onChange={(e) => setRadioValue(e.target.value)}
                                                                                />
                                                                                <span className="ml-2">검토중</span>
                                                                            </label>
                                                                            <label className="inline-flex items-center">
                                                                                <input
                                                                                    type="radio"
                                                                                    className="form-radio"
                                                                                    name="progress"
                                                                                    value="주답변완"
                                                                                    checked={radioValue === '주답변완'}
                                                                                    onChange={(e) => setRadioValue(e.target.value)}
                                                                                />
                                                                                <span className="ml-2">주답변완</span>
                                                                            </label>
                                                                        </div>
                                                                        <div className="flex p-1">
                                                                            <p className="mr-2 rounded bg-dark p-1 text-sm text-white">찾아보기 버튼</p>
                                                                            <div className="flex items-center text-sm text-gray-600">
                                                                                자라스/기업 비밀: 자린스/과학재단의 산역의 자문원구가 이용 보관, 법령 서 정하가자 바르으로 공개커능 - 신청자분가 법안
                                                                                포함, 원단가 안에
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* Terms */}
                                                        <div className="flex">
                                                            <div className="w-28 bg-gray-100 p-2">동당사항</div>
                                                            <div className="col-span-4 p-2">
                                                                <p>위문 옷다시 실대한 문단사람 표함</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="mt-8 flex items-center justify-center gap-2">
                                                    <button type="button" className="btn btn-primary text-nowrap" onClick={() => setModal(false)}>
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
