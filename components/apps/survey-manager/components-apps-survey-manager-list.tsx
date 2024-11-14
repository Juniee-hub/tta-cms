'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';

interface RoadmapData {
    no: number;
    type: string;
    active: string;
    title: string;
    publishDate: any;
}

const rowData = [
    {
        no: 1,
        type: '로드맵/전략맵',
        active: '사용',
        title: '2024년도 로드맵/전략맵 설문조사',
        publishDate: '2023-12-01',
    },
    {
        no: 2,
        type: '로드맵/전략맵',
        active: '미사용',
        title: '2023년도 로드맵/전략맵 설문조사',
        publishDate: '2023-12-01',
    },
    {
        no: 3,
        type: '로드맵/전략맵',
        active: '미사용',
        title: '2022년도 로드맵/전략맵 설문조사',
        publishDate: '2023-12-01',
    },
    {
        no: 4,
        type: '로드맵/전략맵',
        active: '미사용',
        title: '2021년도 로드맵/전략맵 설문조사',
        publishDate: '2023-12-01',
    },
    {
        no: 5,
        type: '표준구조모델',
        active: '사용',
        title: '2024년도 표준구조모델 설문조사',
        publishDate: '2023-12-01',
    },
    {
        no: 6,
        type: '표준구조모델',
        active: '사용',
        title: '2023년도 표준구조모델 설문조사',
        publishDate: '2022-12-01',
    },
    {
        no: 7,
        type: '표준구조모델',
        active: '미사용',
        title: '2022년도 표준구조모델 설문조사',
        publishDate: '2021-12-01',
    },
    {
        no: 8,
        type: '표준구조모델',
        active: '미사용',
        title: '2021년도 표준구조모델 설문조사',
        publishDate: '2020-12-01',
    },
];


const SurveyManager = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState(rowData.slice(0, pageSize));
    const [hideCols, setHideCols] = useState<any>(['thumbnail', 'date', 'status']);
    const [search, setSearch] = useState('');
    const [showDialog, setShowDialog] = useState(false);
    const [download, setDownload] = useState(false);
    const [viewer, setViewer] = useState(false);
    const [finalapply, setFinalapply] = useState(false);
    const [selectedRow, setSelectedRow] = useState<RoadmapData | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [file, setFile] = useState<any>(null);
    const [selectedStatus, setSelectedStatus] = useState<string>('객관식');
    const [isEdit, setIsEdit] = useState(false);
    const [isChecked, setIsChecked] = useState(false);

    const handleCheckboxChange = () => {
        setIsChecked(!isChecked);
    };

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
    }, [pageSize, search]);

    useEffect(() => {
        const filteredData = rowData.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()));
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData(filteredData.slice(from, to));
    }, [page, pageSize, search]);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const openEditDialog = (row: RoadmapData) => {
        setSelectedDate(row.publishDate)
        setSelectedRow(row);
        setIsEdit(true);
        setShowDialog(true);
    };

    const openAddDialog = () => {
        setSelectedRow(null);
        setSelectedDate(undefined);
        setSelectedStatus('객관식');
        setFile(null);
        setIsEdit(false);
        setShowDialog(true);
    };

    const handleChange = (event) => {
        setSelectedStatus(event.target.value);
    };

    return (
        <>
            <div className="panel mt-6">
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
                                <input
                                    type="text"
                                    className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                    placeholder="검색어 입력"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />

                                <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={recordsData}
                        columns={[
                            { accessor: 'no', title: '번호', width: 50, textAlign: 'center', },
                            { accessor: 'type', title: '구분', width: 150, textAlign: 'center', },
                            { accessor: 'active', title: '활성 여부', width: 150, textAlign: 'center', },
                            {
                                accessor: 'title',
                                title: '설문명',
                                render: (row) => (
                                    <div className="cursor-pointer font-bold text-primary hover:text-blue-700" onClick={() => openEditDialog(row)}>
                                        {row.title}
                                    </div>
                                ),
                                textAlign: 'center',
                            },
                            { accessor: 'publishDate', title: '생성일', textAlign: 'center', },
                            {
                                accessor: 'view',
                                title: '설문문항 입력/수정',
                                width: 200,
                                render: () => (
                                    <button type="button" className="btn btn-success mx-auto" onClick={() => setViewer(true)}>
                                        보기
                                    </button>
                                ),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'download',
                                title: '통계 데이터',
                                width: 150,
                                render: () => (
                                    <button type="button" className="btn btn-primary mx-auto" onClick={() => setDownload(true)}>
                                        다운로드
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
                    <div className="absolute bottom-8 right-5 items-center justify-end">
                        <button type="button" className=" btn btn-primary text-nowrap" onClick={openAddDialog}>
                            <span>등록</span>
                        </button>
                    </div>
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
                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setShowDialog(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                            {isEdit ? '설문조사 상세' : '설문조사 등록'}
                                        </div>
                                        <div className="p-5">
                                            <form>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
                                                        구분
                                                    </label>
                                                    <select className="form-select">
                                                        <option value="">드랍다운</option>
                                                        <option value="선택 1">선택 1</option>
                                                        <option value="선택 2 ">선택 2 </option>
                                                    </select>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        설문명
                                                    </label>
                                                    <input
                                                        id="version"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="텍스트 입력폼"
                                                        value={selectedRow?.title || ''}
                                                    />
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="date" className="w-24 shrink-0 sm:w-32">
                                                        발행일
                                                    </label>
                                                    <Flatpickr
                                                        value={selectedDate}
                                                        options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                        className="form-input"
                                                        onChange={(date) => setSelectedDate(date[0])}
                                                        placeholder="2023.10 자동완성"
                                                    />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
                                                        표출여부
                                                    </label>
                                                    <div className="flex gap-4">
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input type="radio" className="form-radio" name="status" value="사용" checked={selectedStatus === '사용'} onChange={handleChange} />
                                                            <span className="ltr:pl-2 rtl:pr-2">사용</span>
                                                        </label>
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input type="radio" className="form-radio" name="status" value="미사용" checked={selectedStatus === '미사용'} onChange={handleChange} />
                                                            <span className="ltr:pl-2 rtl:pr-2">미사용</span>
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className={`mt-8 flex flex-col items-center sm:flex-row justify-center`}>
                                                    <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                        {isEdit ? '수정' : '등록'}
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                        {isEdit ? '목록' : '취소'}
                                                    </button>
                                                    {isEdit && (
                                                        <button type="button" className="btn btn-outline-danger mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                            삭제
                                                        </button>
                                                    )}
                                                </div>
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <Transition appear show={download} as={Fragment}>
                    <Dialog as="div" open={download} onClose={() => setDownload(false)} className="relative z-50">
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
                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setDownload(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-center text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                            설문조사 통계 데이터 기간 선택
                                        </div>
                                        <div className="p-5">
                                            <form>

                                                <div className="flex mb-4 items-center justify-between gap-4 sm:flex md:gap-4">
                                                    <Flatpickr
                                                        value={selectedDate}
                                                        options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                        className="form-input"
                                                        onChange={(date) => setSelectedDate(date[0])}
                                                        placeholder="2023.10 자동완성"
                                                    />
                                                    <div className='text-2xl font-bold'>~</div>
                                                    <Flatpickr
                                                        value={selectedDate}
                                                        options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                        className="form-input"
                                                        onChange={(date) => setSelectedDate(date[0])}
                                                        placeholder="2023.10 자동완성"
                                                    />
                                                </div>
                                                <div className={`mt-8 flex flex-col items-center sm:flex-row justify-center`}>
                                                    <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setDownload(false)}>
                                                        다운로드
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setDownload(false)}>
                                                        닫기
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <Transition appear show={viewer} as={Fragment}>
                    <Dialog as="div" open={viewer} onClose={() => setShowDialog(false)} className="relative z-50">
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
                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setViewer(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="py-4 text-2xl font-bold text-center ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                            2024년도 로드맵/전략맵 설문조사
                                        </div>
                                        <div className="p-5">
                                            <form className='border-t-2 border-b border-t-black'>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10 mt-4">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        절문 1

                                                    </label>
                                                    <input
                                                        id="version"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="귀하의 소속 조직은 다음 중 어느 유형입니까?"
                                                        value={''}
                                                    />
                                                </div>
                                                <div className="mb-4 flex items-center gap-10 text-nowrap">
                                                    <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
                                                        절문 유형
                                                    </label>
                                                    <div className="flex gap-6">
                                                        {['객관식', '주관식', '만족도'].map((type) => (
                                                            <label key={type} className="inline-flex items-center cursor-pointer gap-2">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="status"
                                                                    value={type}
                                                                    checked={selectedStatus === type}
                                                                    onChange={handleChange}
                                                                />
                                                                <span>{type}</span>
                                                            </label>
                                                        ))}
                                                    </div>
                                                    <label htmlFor="satisfaction" className="w-24 shrink-0 sm:w-20">
                                                        만족도 수준
                                                    </label>
                                                    <select id="satisfaction" className="form-select">
                                                        {[10, 20, 30].map((value) => (
                                                            <option key={value} value={value}>
                                                                {value}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        답변1
                                                    </label>
                                                    <div className='flex flex-col w-full gap-4'>
                                                        <input
                                                            id="version"
                                                            type="text"
                                                            className="form-input"
                                                            placeholder="공기업/국책(정부출연) 연구기관"
                                                            value={''}
                                                        />
                                                        <input
                                                            id="version"
                                                            type="text"
                                                            className="form-input"
                                                            placeholder="정부부처"
                                                            value={''}
                                                        />
                                                        <input
                                                            id="version"
                                                            type="text"
                                                            className="form-input"
                                                            placeholder="일반 기업체(대기업, 중소기업)"
                                                            value={''}
                                                        />
                                                        <input
                                                            id="version"
                                                            type="text"
                                                            className="form-input"
                                                            placeholder="대학교"
                                                            value={''}
                                                        />
                                                        <button className='flex text-xl w-8 h-8 text-white bg-primary rounded-md items-center justify-center pointer-events-none'>+</button>
                                                        <label htmlFor="agree" className="flex items-center gap-2">
                                                            <input
                                                                type="checkbox"
                                                                id="agree"
                                                                className="form-checkbox"
                                                                onChange={handleCheckboxChange}
                                                            />
                                                            <span>기타 답변 (텍스트 자유 입력) 추가</span>
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        복수 선택 여부
                                                    </label>
                                                    <label htmlFor="agree" className="flex items-start gap-2">
                                                        <input
                                                            type="checkbox"
                                                            id="agree"
                                                            className="form-checkbox"
                                                            checked={!isChecked}
                                                            onChange={handleCheckboxChange}
                                                        />
                                                        <span>복수 선택 가능</span>
                                                    </label>
                                                </div>


                                            </form>
                                            <form className='border-t-2 border-b border-t-black mt-6'>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10 mt-4">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        절문 1

                                                    </label>
                                                    <input
                                                        id="version"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="귀하의 소속 조직은 다음 중 어느 유형입니까?"
                                                        value={''}
                                                    />
                                                </div>
                                                <div className="mb-4 flex items-center gap-10 text-nowrap">
                                                    <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
                                                        절문 유형
                                                    </label>
                                                    <div className="flex gap-6">
                                                        {['객관식', '주관식', '만족도'].map((type) => (
                                                            <label key={type} className="inline-flex items-center cursor-pointer gap-2">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="status"
                                                                    value={type}
                                                                    checked={selectedStatus === type}
                                                                    onChange={handleChange}
                                                                />
                                                                <span>{type}</span>
                                                            </label>
                                                        ))}
                                                    </div>
                                                    <label htmlFor="satisfaction" className="w-24 shrink-0 sm:w-20">
                                                        만족도 수준
                                                    </label>
                                                    <select id="satisfaction" className="form-select">
                                                        {[10, 20, 30].map((value) => (
                                                            <option key={value} value={value}>
                                                                {value}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        답변1
                                                    </label>
                                                    <div className='flex flex-col w-full gap-4'>
                                                        <input
                                                            id="version"
                                                            type="text"
                                                            className="form-input"
                                                            placeholder="공기업/국책(정부출연) 연구기관"
                                                            value={''}
                                                        />
                                                        <input
                                                            id="version"
                                                            type="text"
                                                            className="form-input"
                                                            placeholder="정부부처"
                                                            value={''}
                                                        />
                                                        <input
                                                            id="version"
                                                            type="text"
                                                            className="form-input"
                                                            placeholder="일반 기업체(대기업, 중소기업)"
                                                            value={''}
                                                        />
                                                        <input
                                                            id="version"
                                                            type="text"
                                                            className="form-input"
                                                            placeholder="대학교"
                                                            value={''}
                                                        />
                                                        <button className='flex text-xl w-8 h-8 text-white bg-primary rounded-md items-center justify-center pointer-events-none'>+</button>
                                                        <label htmlFor="agree" className="flex items-center gap-2">
                                                            <input
                                                                type="checkbox"
                                                                id="agree"
                                                                className="form-checkbox"
                                                                onChange={handleCheckboxChange}
                                                            />
                                                            <span>기타 답변 (텍스트 자유 입력) 추가</span>
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        복수 선택 여부
                                                    </label>
                                                    <label htmlFor="agree" className="flex items-start gap-2">
                                                        <input
                                                            type="checkbox"
                                                            id="agree"
                                                            className="form-checkbox"
                                                            checked={!isChecked}
                                                            onChange={handleCheckboxChange}
                                                        />
                                                        <span>복수 선택 가능</span>
                                                    </label>
                                                </div>


                                            </form>
                                            <form className='border-t-2 border-b border-t-black mt-6'>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10 mt-4">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        절문 3
                                                    </label>
                                                    <input
                                                        id="version"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="로드맵/전략맵/표준구조모델 관련 자유의견(개선방안)이 있으시다면 작성부탁드립니다."
                                                        value={''}
                                                    />
                                                </div>
                                                <div className="mb-4 flex items-center gap-10 text-nowrap">
                                                    <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
                                                        절문 유형
                                                    </label>
                                                    <div className="flex gap-6">
                                                        {['객관식', '주관식', '만족도'].map((type) => (
                                                            <label key={type} className="inline-flex items-center cursor-pointer gap-2">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="status"
                                                                    value={type}
                                                                    checked={selectedStatus === type}
                                                                    onChange={handleChange}
                                                                />
                                                                <span>{type}</span>
                                                            </label>
                                                        ))}
                                                    </div>
                                                    <label htmlFor="satisfaction" className="w-24 shrink-0 sm:w-20">
                                                        만족도 수준
                                                    </label>
                                                    <select id="satisfaction" className="form-select">
                                                        {[10, 20, 30].map((value) => (
                                                            <option key={value} value={value}>
                                                                {value}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        필수 응답 여부
                                                    </label>
                                                    <label htmlFor="agree" className="flex items-start gap-2">
                                                        <input
                                                            type="checkbox"
                                                            id="agree"
                                                            className="form-checkbox"
                                                            checked={isChecked}
                                                            onChange={handleCheckboxChange}
                                                        />
                                                        <span>필수응답</span>
                                                    </label>
                                                </div>


                                            </form>
                                            <form className='border-t-2 border-b border-t-black mt-6'>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10 mt-4">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        절문 4
                                                    </label>
                                                    <input
                                                        id="version"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="로드맵/전략맵/표준구조모델 서비스의 만족도를 1~10중 선택해 주세요."
                                                        value={''}
                                                    />
                                                </div>
                                                <div className="mb-4 flex items-center gap-10 text-nowrap">
                                                    <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
                                                        절문 유형
                                                    </label>
                                                    <div className="flex gap-6">
                                                        {['객관식', '주관식', '만족도'].map((type) => (
                                                            <label key={type} className="inline-flex items-center cursor-pointer gap-2">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="status"
                                                                    value={type}
                                                                    checked={selectedStatus === type}
                                                                    onChange={handleChange}
                                                                />
                                                                <span>{type}</span>
                                                            </label>
                                                        ))}
                                                    </div>
                                                    <label htmlFor="satisfaction" className="w-24 shrink-0 sm:w-20">
                                                        만족도 수준
                                                    </label>
                                                    <select id="satisfaction" className="form-select">
                                                        {[10, 20, 30].map((value) => (
                                                            <option key={value} value={value}>
                                                                {value}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </form>
                                            <form className='border-t-2 border-b border-t-black mt-6'>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10 mt-4">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        안내 문구
                                                    </label>
                                                    <textarea
                                                        value={'본 설문조사 결과는 로드맵/전략맵/표준구조모델 활용도 파악을 위한 기초자료로만 활용할 예정이오니,번거로우시더라도 응답해 주시면 감사하겠습니다.'}
                                                        rows={4}
                                                        cols={50}
                                                        className='w-full border p-2'
                                                    />
                                                </div>
                                            </form>
                                            <div className={`mt-8 flex flex-col items-center sm:flex-row justify-center`}>
                                                <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setViewer(false)}>
                                                    질문추가
                                                </button>
                                                <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setFinalapply(true)}>
                                                    최종적용
                                                </button>
                                                <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setViewer(false)}>
                                                    미리보기
                                                </button>

                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                                <Transition appear show={finalapply} as={Fragment}>
                                    <Dialog as="div" open={finalapply} onClose={() => setFinalapply(false)} className="relative z-50">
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
                                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                                        <button
                                                            type="button"
                                                            onClick={() => setFinalapply(false)}
                                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                        >
                                                            <IconX />
                                                        </button>
                                                        <div className="py-4 text-center text-xl font-bold ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                                            설문을 저장하시겠습니까?
                                                        </div>
                                                        <div className={`flex flex-col items-center sm:flex-row justify-center`}>
                                                            <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setFinalapply(false)}>
                                                                확인
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setFinalapply(false)}>
                                                                취소
                                                            </button>
                                                        </div>

                                                    </Dialog.Panel>
                                                </Transition.Child>
                                            </div>
                                        </div>
                                    </Dialog>
                                </Transition>
                            </div>
                        </div >
                    </Dialog >
                </Transition >
            </div >

        </>
    );
};

export default SurveyManager;
