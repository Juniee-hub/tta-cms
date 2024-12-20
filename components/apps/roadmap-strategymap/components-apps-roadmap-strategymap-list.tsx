'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { RoadmapsDetails, RoadmapsList } from '@/types/icts/types';
import { PaginationRequest, RoadmapsDetailsRequest, RoadmapsRequest } from '@/types/parameters';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import Image from 'next/image';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';

interface RoadmapData {
    id: string;
    thumbnail: string;
    version: string;
    title: string;
    date: string;
    status: string;
    downloadUrl?: string;
}

const rowData: RoadmapData[] = [
    {
        id: '1',
        thumbnail: '/assets/images/itc1.png',
        version: 'Ver. 2024',
        title: 'ICT 표준화 전략 Ver.2024',
        date: '2023.12',
        status: '받행',
    },
    {
        id: '2',
        thumbnail: '/assets/images/itc2.png',
        version: 'Ver. 2023',
        title: 'ICT 표준화 전략 Ver.2023',
        date: '2022.12',
        status: '받행',
    },
    {
        id: '3',
        thumbnail: '/assets/images/itc3.png',
        version: 'Ver. 2022',
        title: 'ICT 표준화 전략 Ver.2022',
        date: '2021.12',
        status: '받행',
    },
    {
        id: '4',
        thumbnail: '/assets/images/itc4.png',
        version: 'Ver. 2021',
        title: 'ICT 표준화 전략 Ver.2021',
        date: '2020.12',
        status: '받행',
    },
];

const detailRowData: DetailData[] = [
    {
        id: '15',
        number: '15',
        version: '2024',
        title: '[전략보고서] AI반도체',
        date: '2023.10',
        department: 'TTA',
        hits: 424,
        hasPdf: true,
        hasReport: true,
    },
    {
        id: '14',
        number: '14',
        version: '2024',
        title: '[통권] ICT 표준화 전략 Ver.2024',
        date: '2023.10',
        department: 'TTA',
        hits: 1536,
        hasPdf: true,
        hasReport: true,
    },
    {
        id: '13',
        number: '13',
        version: '2024',
        title: '[요약보고서] ICT 표준화 전략 Ver.2024 요약보고서',
        date: '2023.10',
        department: 'TTA',
        hits: 1203,
        hasPdf: true,
        hasReport: true,
    },
    {
        id: '12',
        number: '12',
        version: '2024',
        title: '[전략맵] 방송미디어',
        date: '2023.10',
        department: 'TTA',
        hits: 252,
        hasPdf: true,
        hasReport: true,
    },
    {
        id: '11',
        number: '11',
        version: '2024',
        title: '[전략맵] 블록체인',
        date: '2023.10',
        department: 'TTA',
        hits: 238,
        hasPdf: true,
        hasReport: true,
    },
    {
        id: '10',
        number: '10',
        version: '2024',
        title: '[전략맵] 클라우드컴퓨팅',
        date: '2023.10',
        department: 'TTA',
        hits: 248,
        hasPdf: true,
        hasReport: true,
    },
    {
        id: '9',
        number: '9',
        version: '2024',
        title: '[전략맵] 사물인터넷',
        date: '2023.10',
        department: 'TTA',
        hits: 284,
        hasPdf: true,
        hasReport: true,
    },
    {
        id: '8',
        number: '8',
        version: '2024',
        title: '[전략맵] 전파자원·환경',
        date: '2023.10',
        department: 'TTA',
        hits: 191,
        hasPdf: true,
        hasReport: true,
    },
    {
        id: '7',
        number: '7',
        version: '2024',
        title: '[전략맵] 지능형네트워크',
        date: '2023.10',
        department: 'TTA',
        hits: 307,
        hasPdf: true,
        hasReport: true,
    },
    {
        id: '6',
        number: '6',
        version: '2024',
        title: '[로드맵] 양자정보통신',
        date: '2023.10',
        department: 'TTA',
        hits: 236,
        hasPdf: true,
        hasReport: true,
    },
];

interface DetailData {
    id: string;
    number: string;
    version: string;
    title: string;
    date: string;
    department: string;
    hits: number;
    hasPdf: boolean;
    hasReport: boolean;
}

interface SelectedRow {
    masterId: number;
    masterCategory: number;
    masterCategoryNameKr: string;
    version: number;
    title: string;
    publishedDate: string;
    fileApi: string;
}

const RoadmapStrategyMapList = () => {
    const { getRoadmaps, getDetails } = useApiPortals();
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [loading, setLoading] = useState(false);
    const [showDetailView, setShowDetailView] = useState(false);
    const [detailRecords, setDetailRecords] = useState<RoadmapsDetails['content']>([]);
    const [detailPage, setDetailPage] = useState(1);
    const [detailPageSize, setDetailPageSize] = useState(10);

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [records, setRecords] = useState<RoadmapsList['content']>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [hideCols, setHideCols] = useState<string[]>(['thumbnail', 'date', 'status']);
    const [search, setSearch] = useState('');
    const [showDialog, setShowDialog] = useState(false);
    const [selectedRow, setSelectedRow] = useState<SelectedRow | null>(null);
    const [showDialogDetail, setShowDialogDetail] = useState(false);
    const [selectedRowDetail, setSelectedRowDetail] = useState<DetailData | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [file, setFile] = useState<any>(null);
    const [selectedStatus, setSelectedStatus] = useState<string>('받행');
    const [isEdit, setIsEdit] = useState(false);
    const [isOpenPDF, setIsOpenPDF] = useState(false);
    const [isEditDetail, setIsEditDetail] = useState(false);

    const cols = [
        { accessor: 'thumbnail', title: '이미지' },
        { accessor: 'version', title: 'Ver.' },
        { accessor: 'title', title: '제목' },
        { accessor: 'date', title: '발행일' },
        { accessor: 'edit', title: '수정' },
    ];

    const defaultData = {
        masterId: 2,
        masterCategory: 23,
        masterCategoryNameKr: 'N',
        version: '',
        title: '',
        publishedDate: 1,
        fileApi: ['', '', ''],
    };

    const [formData, setFormData] = useState<BannerRequestDTO>(defaultData);

    const fetchRoadmaps = async () => {
        setLoading(true);
        try {
            const paginationData: PaginationRequest = {
                page: 0, // API uses 0-based indexing
                size: 1,
                sort: ['publishedDate,desc'],
            };

            const searchData: RoadmapsRequest = {
                masterCategory: 23, // Default category
                searchType: 'title',
                keyword: '',
            };

            const response = await getRoadmaps(paginationData, searchData);
            setRecords(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRoadmaps();
    }, [page, pageSize, search]);

    // Update initializeFormData when opening edit dialog
    const openEditDialogDetail = (row: DetailData) => {
        setSelectedRowDetail(row);
        setSelectedDate(new Date(row.date));
        setIsEditDetail(true);
        // Initialize form data with existing values
        setFormData({
            version: row.version,
            title: row.title,
            date: row.date,
            department: row.department,
        });
        setShowDialogDetail(true);
    };

    // Clear form data when opening add dialog
    const openAddDialogDetail = () => {
        setSelectedRowDetail(null);
        setSelectedDate(undefined);
        setFile(null);
        setIsEditDetail(false);
        // Reset form data
        setFormData({
            version: '2024',
            title: '',
            date: '',
            department: '',
        });
        setShowDialogDetail(true);
    };

    // Handle form input changes
    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize, search]);

    useEffect(() => {
        const filteredData = rowData.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()));
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
    }, [page, pageSize, search]);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const openEditDialog = async (row: RoadmapsList['content'][0]) => {
        setLoading(true);
        try {
            setSelectedRow({
                masterId: row.masterId,
                masterCategory: row.masterCategory,
                masterCategoryNameKr: row.masterCategoryNameKr,
                version: row.version,
                title: row.title,
                publishedDate: row.publishedDate,
                fileApi: row.fileApi,
            });
            setSelectedDate(new Date(row.publishedDate));
            // setSelectedStatus(response.activeFlag === 'Y' ? '받행' : '미받행');
            setIsEdit(true);
            setShowDialog(true);
        } catch (error) {
            console.error('Error fetching roadmap:', error);
        } finally {
            setLoading(false);
        }
    };

    const openAddDialog = () => {
        setSelectedRow(null);
        setSelectedDate(undefined);
        setSelectedStatus('받행');
        setFile(null);
        setIsEdit(false);
        setShowDialog(true);
    };

    const handleFileChange = (e) => {
        const uploadedFile = e.target.files[0];
        if (uploadedFile) {
            setFile(uploadedFile);
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleRemoveFile = () => {
        setFile(null);
    };

    const handleChange = (event) => {
        setSelectedStatus(event.target.value);
    };

    const handleTitleClick = async (row: RoadmapsList['content'][0]) => {
        setLoading(true);
        try {
            const paginationData: PaginationRequest = {
                page: 0,
                size: 10,
                sort: ['publishedDate,desc'],
            };

            const searchData: RoadmapsDetailsRequest = {
                masterId: row.masterId,
                searchType: 'title',
                keyword: '',
            };

            const response = await getDetails(paginationData, searchData);
            setDetailRecords(response.content);
            setShowDetailView(true);
        } catch (error) {
            console.error('Error fetching details:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleBack = () => {
        setShowDetailView(false);
    };

    const handleDownloadClick = (url: string) => {
        console.log(url);
        const link = document.createElement('a');
        link.href = url;
        link.download = `example.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <>
            {!showDetailView ? (
                <div className="panel mt-6">
                    <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                        <div className="flex items-center ">
                            <button type="button" className=" btn btn-primary text-nowrap" onClick={() => openAddDialog()}>
                                <span>등록</span>
                            </button>
                        </div>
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
                            records={records}
                            columns={[
                                {
                                    accessor: 'fileApi',
                                    title: '이미지',
                                    width: 120,
                                    render: ({ fileApi, title }) => (
                                        <div className="flex items-center justify-center py-2">
                                            <div className="relative h-[120px] w-[90px] overflow-hidden rounded-md">
                                                <Image src={fileApi} alt={title} fill className="object-cover transition-transform duration-300 hover:scale-105" sizes="90px" priority />
                                            </div>
                                        </div>
                                    ),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'version',
                                    title: 'Ver.',
                                    width: 120,
                                    textAlign: 'center',
                                    render: ({ version }) => `Ver. ${version}`,
                                },
                                {
                                    accessor: 'title',
                                    title: '제목',
                                    render: (row) => (
                                        <div className="cursor-pointer font-bold text-primary hover:text-blue-700" onClick={() => handleTitleClick(row)}>
                                            {row.title}
                                        </div>
                                    ),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'publishedDate',
                                    title: '발행일',
                                    render: ({ publishedDate }) =>
                                        new Date(publishedDate).toLocaleDateString('ko-KR', {
                                            year: 'numeric',
                                            month: '2-digit',
                                            day: '2-digit',
                                        }),
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'edit',
                                    title: '수정',
                                    render: (row) => (
                                        <button type="button" className="btn btn-success mx-auto" onClick={() => openEditDialog(row)}>
                                            수정
                                        </button>
                                    ),
                                    textAlign: 'center',
                                },
                            ]}
                            totalRecords={totalRecords}
                            recordsPerPage={pageSize}
                            page={page}
                            onPageChange={setPage}
                            minHeight={200}
                            paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                        />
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
                                                {isEdit ? '로드맵/전략맵 상위 수정' : '활용맵 상위 등록'}
                                            </div>
                                            <div className="p-5">
                                                <form>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0" htmlFor="version">
                                                            Ver.
                                                        </label>
                                                        <input id="version" type="text" className="form-input" value={isEdit ? selectedRow?.version : formData.version} disabled />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="date" className="w-24 shrink-0">
                                                            발행일
                                                        </label>
                                                        <Flatpickr
                                                            value={selectedDate}
                                                            options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                            className="form-input"
                                                            onChange={(date) => setSelectedDate(date[0])}
                                                            placeholder="2024-10-20"
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="attachment" className="w-24 shrink-0">
                                                            대표이미지
                                                        </label>
                                                        <div className="flex grow flex-col">
                                                            <div className="mb-2 flex">
                                                                <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                                                                    파일선택
                                                                </button>
                                                                <input ref={fileInputRef} id="fileInput" type="file" accept=".png, .jpg" onChange={handleFileChange} className="hidden" />
                                                                <input
                                                                    type="text"
                                                                    id="attachment"
                                                                    placeholder="No file selected"
                                                                    value={file ? file.name : ''}
                                                                    readOnly
                                                                    className={`form-input rounded-l-none ${file && 'rounded-none'}`}
                                                                />
                                                                <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                                    파일삭제
                                                                </button>
                                                            </div>
                                                            {isEdit && (
                                                                <div className="items-center justify-between gap-5 text-xs text-red-600 sm:flex md:gap-10">
                                                                    * 첨부파일을 다시 올릴 경우, 신규 파일로 대체됩니다
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="activate" className="w-24 shrink-0">
                                                            정책
                                                        </label>
                                                        <select className="form-select">
                                                            <option value="">정책 선택</option>
                                                            <option value="선택 1">선택 1</option>
                                                            <option value="선택 2 ">선택 2 </option>
                                                        </select>
                                                    </div>
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="activate" className="w-24 shrink-0">
                                                            발행여부
                                                        </label>
                                                        <div className="flex gap-4">
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input type="radio" className="form-radio" name="status" value="받행" checked={selectedStatus === '받행'} onChange={handleChange} />
                                                                <span className="ltr:pl-2 rtl:pr-2">받행</span>
                                                            </label>
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input type="radio" className="form-radio" name="status" value="미받행" checked={selectedStatus === '미받행'} onChange={handleChange} />
                                                                <span className="ltr:pl-2 rtl:pr-2">미받행</span>
                                                            </label>
                                                        </div>
                                                    </div>

                                                    <div className={`mt-8 flex items-center   ${isEdit ? 'justify-center' : 'justify-end'}`}>
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                            {isEdit ? '수정' : '등록'}
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark ltr:ml-3 rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                            {isEdit ? '목록' : '취소'}
                                                        </button>
                                                        {isEdit && (
                                                            <button type="button" className="btn btn-outline-danger ltr:ml-3 rtl:mr-3" onClick={() => setShowDialog(false)}>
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
                </div>
            ) : (
                <div className="panel mt-6">
                    <div className="mb-5 flex items-center">
                        <button type="button" className=" btn btn-outline-dark text-nowrap" onClick={() => handleBack()}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-arrow-left-short" viewBox="0 0 16 16">
                                <path
                                    fill-rule="evenodd"
                                    d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5"
                                />
                            </svg>
                            <span>이전으로</span>
                        </button>
                    </div>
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

                    <DataTable
                        records={detailRecords}
                        columns={[
                            {
                                accessor: 'detailId',
                                title: 'NO',
                                textAlign: 'center',
                            },
                            {
                                accessor: 'ver',
                                title: 'Ver.',
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: '제목',
                                render: (row) => (
                                    <div className="cursor-pointer text-primary hover:text-blue-600" onClick={() => openEditDialogDetail(row)}>
                                        {row.title}
                                    </div>
                                ),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'publishedDate',
                                title: '발행일',
                                textAlign: 'center',
                                render: ({ publishedDate }) =>
                                    new Date(publishedDate).toLocaleDateString('ko-KR', {
                                        year: 'numeric',
                                        month: '2-digit',
                                    }),
                            },
                            {
                                accessor: 'writer',
                                title: '저자',
                                textAlign: 'center',
                            },
                            {
                                accessor: 'downloadCount',
                                title: '다운수',
                                textAlign: 'center',
                                render: ({ downloadCount }) => (downloadCount || 0).toLocaleString(),
                            },
                            {
                                accessor: 'fileViewerApi',
                                title: 'PDF보기',
                                render: ({ fileViewerApi }) => (
                                    <div className="flex justify-center">
                                        {fileViewerApi && (
                                            <button onClick={() => setIsOpenPDF(true)}>
                                                <IconPdf />
                                            </button>
                                        )}
                                    </div>
                                ),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'fileDownloadApi',
                                title: '파일',
                                render: ({ fileDownloadApi }) => (
                                    <div className="flex cursor-pointer justify-center" onClick={() => handleDownloadClick(fileDownloadApi)}>
                                        {fileDownloadApi && <IconPdf />}
                                    </div>
                                ),
                                textAlign: 'center',
                            },
                        ]}
                    />
                    <div className="absolute bottom-7 right-5 items-center justify-end">
                        <button type="button" className=" btn btn-primary text-nowrap" onClick={openAddDialogDetail}>
                            <span>등록</span>
                        </button>
                    </div>
                    <Transition appear show={isOpenPDF} as={Fragment}>
                        <Dialog as="div" className="relative z-50" onClose={() => setIsOpenPDF(false)}>
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0"
                                enterTo="opacity-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100"
                                leaveTo="opacity-0"
                            >
                                <div className="fixed inset-0 bg-black/60" />
                            </Transition.Child>

                            <div className="fixed inset-0 overflow-y-auto">
                                <div className="flex min-h-full items-center justify-center p-4">
                                    <Transition.Child
                                        as={Fragment}
                                        enter="ease-out duration-300"
                                        enterFrom="opacity-0 scale-95"
                                        enterTo="opacity-100 scale-100"
                                        leave="ease-in duration-200"
                                        leaveFrom="opacity-100 scale-100"
                                        leaveTo="opacity-0 scale-95"
                                    >
                                        <Dialog.Panel className="panel w-full max-w-5xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                            <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                                <div className="text-lg font-bold">PDF Viewer</div>
                                                <button onClick={() => setIsOpenPDF(false)} className="text-gray-400 hover:text-gray-800 dark:hover:text-gray-600">
                                                    <IconX className="h-5 w-5" />
                                                </button>
                                            </div>

                                            <div className="p-5">
                                                <div className="h-[80vh] w-full">
                                                    <iframe src="/file_example_1.pdf" className="h-full w-full" title="PDF Document" />
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>

                    <Transition appear show={showDialogDetail} as={Fragment}>
                        <Dialog as="div" open={showDialogDetail} onClose={() => setShowDialogDetail(false)} className="relative z-50">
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
                                                onClick={() => setShowDialogDetail(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                            <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                                {isEditDetail ? '로드맵/전략맵 하위 컨텐츠 상세' : '로드맵/전략맵 하위 컨텐츠 등록'}
                                            </div>
                                            <div className="p-5 sm:p-8">
                                                <form>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                            Ver.
                                                        </label>
                                                        <input
                                                            id="version"
                                                            type="text"
                                                            className="form-input"
                                                            placeholder="2024 자동완성"
                                                            value={selectedRowDetail?.version || ''}
                                                            readOnly={isEditDetail}
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="date" className="w-24 shrink-0 sm:w-32">
                                                            발행일
                                                        </label>
                                                        <Flatpickr
                                                            value={selectedDate}
                                                            options={{ dateFormat: 'Y-m', position: isRtl ? 'auto right' : 'auto left' }}
                                                            className="form-input"
                                                            onChange={(date) => setSelectedDate(date[0])}
                                                            placeholder="2023.10 자동완성"
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32" htmlFor="title">
                                                            제목
                                                        </label>
                                                        <input id="title" type="text" placeholder="제목을 입력하세요" className="form-input" value={formData.title} onChange={handleFormChange} />
                                                    </div>
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
                                                            카테고리
                                                        </label>
                                                        <select className="form-select">
                                                            <option value="">전략보고서</option>
                                                            <option value="선택 1">선택 1</option>
                                                            <option value="선택 2 ">선택 2 </option>
                                                        </select>
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32" htmlFor="department">
                                                            저자
                                                        </label>
                                                        <input
                                                            id="department"
                                                            type="text"
                                                            placeholder="제목을 입력하세요"
                                                            className="form-input"
                                                            value={formData.department}
                                                            onChange={handleFormChange}
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0 sm:w-32" htmlFor="title">
                                                            소속
                                                        </label>
                                                        <input id="version" type="text" placeholder="표준기획단" className="form-input" value={''} />
                                                    </div>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="attachment" className="w-24 shrink-0 sm:w-32">
                                                            대표이미지
                                                        </label>
                                                        <div className="flex grow flex-col">
                                                            <div className="mb-2 flex">
                                                                <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                                                                    파일선택
                                                                </button>
                                                                <input ref={fileInputRef} id="fileInput" type="file" accept=".pdf, .docx" onChange={handleFileChange} className="hidden" />
                                                                <input
                                                                    type="text"
                                                                    id="attachment"
                                                                    placeholder="No file selected"
                                                                    value={file ? file.name : ''}
                                                                    readOnly
                                                                    className={`form-input rounded-l-none ${file && 'rounded-none'}`}
                                                                />
                                                                <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                                    파일삭제
                                                                </button>
                                                            </div>

                                                            <div className="items-center justify-between gap-5 text-xs text-red-600 sm:flex md:gap-10">
                                                                * 첨부파일 용량제한 : 700Mb 이하 &nbsp; &nbsp; * 첨부파일을 다시 올릴 경우, 신규 파일로 대체됩니다
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className={`mt-8 flex flex-col items-center sm:flex-row ${isEditDetail ? 'justify-center' : 'justify-end'}`}>
                                                        <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setShowDialogDetail(false)}>
                                                            {isEditDetail ? '수정' : '등록'}
                                                        </button>
                                                        <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setShowDialogDetail(false)}>
                                                            {isEditDetail ? '목록' : '취소'}
                                                        </button>
                                                        {isEditDetail && (
                                                            <button type="button" className="btn btn-outline-danger mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setShowDialogDetail(false)}>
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
                </div>
            )}
        </>
    );
};

export default RoadmapStrategyMapList;
