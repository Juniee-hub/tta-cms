'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { PublicationsRequest } from '@/types/parameters';
import { Publication, PublicationUpdateRequestDTO, PublicationDeleteRequestDTO, PublicationRequestDTO } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import IconPdf from '../icon/icon-pdf';
import IconX from '../icon/icon-x';
import { useToast } from '@/hooks/use-toast';
import IconLoader from '../icon/icon-process';
import { Korean } from "flatpickr/dist/l10n/ko.js";

const category_list = [
    { accessor: '', title: '전체', hidden: true },
    { accessor: '47', title: '동향조사', hidden: false },
    { accessor: '48', title: '주간동향', hidden: false },
    { accessor: '49', title: '주간정보', hidden: false },
    { accessor: '50', title: '월간기사', hidden: false },
    { accessor: '51', title: '월간정보', hidden: false },
    { accessor: '52', title: '단신정보', hidden: false },
    { accessor: '53', title: '이슈보고', hidden: false },
    { accessor: '54', title: '월간동향', hidden: false },
]

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'writer', title: '저자' },
    { accessor: 'summary', title: '요약' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    category: '',
}

let fixedFilters = defaultFilters;

const ComponentsPublicationList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultParams = {
        mainSection: 34,
        subSection: 39,
        category: null,
        year: new Date().toISOString().slice(0, 4),
        publishedDate: new Date().toISOString().slice(0, 7),
        title: '',
        writer: '',
        department: '',
        summary: '',
    };

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [search, setSearch] = useState('');
    // show/hide
    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [addContactModal, setAddContactModal] = useState<any>(false);
    const [editmode, setEditmode] = useState(false);

    const { toast } = useToast();
    const [files, setFiles] = useState<any>([]);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);
    const [loading, setLoading] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);


    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const handleUploadClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];

        if (selectedFile) {
            setFiles([...files, selectedFile]);
            setActiveDeleteFile(true);
        }
    };

    const handleRemoveFile = () => {
        setFiles((prevFiles) => {
            const updatedFiles = [...prevFiles];
            updatedFiles.pop(); // Remove the last file
            return updatedFiles;
        });
        setActiveDeleteFile(false);
    };

    const handleSetFileDeleteIds = (fileId: number) => {
        setDeleteFileIds([...deleteFileIds, fileId]);
        setFiles((prevFiles) => prevFiles.filter((file: any) => file.fileId !== fileId));
    };

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const { postGetPublications, postCreatePublication, postPublicationDetail, postUpdatePublication, postDeletePublication } = useApiPortals();
    const [publications, setPublications] = useState<Publication[]>([]);
    const [checkmodal, setModalCheck] = useState(false);
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);

    const fetchPublications = async (page: number, searchType = searchtype, keyword = search) => {
        setDeleteMode(false);
        setCreateMode(false);
        setEditmode(false);

        const requestData: PublicationsRequest = {
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            mainSection: 34,
            subSection: 39,
            category: fixedFilters.category === '' ? '' : parseInt(fixedFilters.category),
        };

        try {
            const response = await postGetPublications(requestData, page - 1, pageSize);
            const sortedResponse = response.content.map((data, index) => ({
                ...data,
                order: response.totalElements - (page - 1) * pageSize - index,
            }));
            setPublications(sortedResponse);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching publications:', error);
        }
    };

    // useEffect(() => {
    //     setPage(1);
    //     fetchPublications(1, searchtype, search);
    // }, [searchtype, search]);

    const handlePublicationDetail = async (record: Publication) => {
        setAddContactModal(true);
        setEditmode(true);
        setFiles(record.files);
        try {
            const response = await postPublicationDetail({ publicationId: record.publicationId });
            // setParams(response);
            setParams((prevParams: any) => ({
                ...prevParams,
                ...Object.fromEntries(Object.entries(response).map(([key, value]) => [key, value === null ? undefined : value])),
            }));
        } catch (error) {
            console.error('Error fetching publication detail:', error);
        }
    };

    const openAddPublication = () => {
        setEditmode(false);
        setCreateMode(true);
        setAddContactModal(true);
        setFiles([]);
        setParams(defaultParams);
    };

    const handleCreatePublication = async () => {
        setModalCheck(false);
        setAddContactModal(false);
        setDeleteMode(false);
        setCreateMode(false);
        setEditmode(false);

        const requestData: PublicationRequestDTO = {
            mainSection: 34,
            subSection: 39,
            category: category_list.find(item => item.title === params.category)?.accessor,
            year: params.year,
            publishedDate: params.publishedDate,
            title: params.title,
            writer: params.writer,
            department: params.department,
            summary: params.summary,
        };

        try {
            // setLoading(true);
            await postCreatePublication(files, requestData);
            setParams(defaultParams);
            setFiles([]);
            fetchPublications(page);
            setLoading(false);
            toast({
                title: 'Create Success',
            });
        } catch (error) {
            console.error('Error creating banner:', error);
        }
    };
    const handleUpdatePublication = async () => {
        setModalCheck(false);
        setAddContactModal(false);
        setDeleteMode(false);
        setCreateMode(false);
        setEditmode(false);

        const requestData: PublicationUpdateRequestDTO = {
            publicationId: params.publicationId,
            category: category_list.find(item => item.title === params.category)?.accessor,
            year: params.year,
            publishedDate: params.publishedDate,
            title: params.title,
            writer: params.writer,
            department: params.department,
            summary: params.summary,
            deleteFileIds: deleteFileIds,
        };
        // setLoading(true);

        try {
            await postUpdatePublication(files, requestData);
            setEditmode(false);
            setParams(defaultParams);
            setFiles([]);
            setDeleteFileIds([]);
            fetchPublications(page);
            setLoading(false);
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.error('Error updating publication:', error);
        }
    };

    const handleDeletePublication = async () => {
        setModalCheck(false);
        setAddContactModal(false);
        setDeleteMode(false);
        setCreateMode(false);
        setEditmode(false);

        const requestData: PublicationDeleteRequestDTO = {
            publicationId: params.publicationId,
        };
        // setLoading(true);

        try {
            await postDeletePublication(requestData);
            setEditmode(false);
            setParams(defaultParams);
            setFiles([]);
            setDeleteFileIds([]);
            fetchPublications(page);
            setLoading(false);
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.error('Error updating publication:', error);
        }
    };


    useEffect(() => {
        fetchPublications(page);
    }, [page]);

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };
        fetchPublications(page);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        fetchPublications(page);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchPublications(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-4 flex flex-wrap gap-4">
                    <button
                        type="button"
                        className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} px-4 py-2 rounded-lg flex items-center gap-2`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                        </svg>
                        {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                    </button>

                    {showFilters && (
                        <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">검색 조건</label>
                                    <select
                                        className="form-select h-10 w-full rounded-md border border-white-light px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                        value={filters.category}
                                        onChange={(e) => {
                                            setPage(1);
                                            setFilters({ ...filters, category: e.target.value });
                                            fixedFilters.category = e.target.value;
                                            fetchPublications(1);
                                        }}
                                    >
                                        {category_list.map((col, i) => (
                                            <option key={i} value={col.accessor}>
                                                {col.title}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">검색 조건</label>
                                    <select
                                        className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                        value={filters.searchType}
                                        onChange={(e) => setFilters({ ...filters, searchType: e.target.value })}
                                    >
                                        {cols.map((col, i) => (
                                            <option key={i} value={col.accessor}>
                                                {col.title}
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        type="text"
                                        className="form-input flex-1 ml-2 h-10"
                                        value={filters.keyword}
                                        onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="검색어 입력"
                                    />
                                </div>

                                <div className="flex justify-end gap-2 mt-4">
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger"
                                        onClick={resetFilters}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={handleSearch}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="mb-4 text-right">
                    <button type="button" className="btn btn-primary inline-block" onClick={openAddPublication}>
                        등록
                    </button>
                </div>

                <div className="datatables">
                    <DataTable<Publication>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={publications}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '순번',
                                width: 75,
                                hidden: hideCols.includes('rowNum'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'category',
                                title: '구분',
                                width: 75,
                                hidden: hideCols.includes('category'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: <div style={{ textAlign: 'center' }}>제목</div>,
                                width: 250,
                                textAlign: 'left',
                                render: (record: Publication) => (
                                    <button
                                        className="text-primary underline"
                                        onClick={() => {
                                            handlePublicationDetail(record);
                                        }}
                                    >
                                        {record.title}
                                    </button>
                                ),
                            },
                            {
                                accessor: 'publishedDate',
                                title: '발행일',
                                width: 100,
                                hidden: hideCols.includes('publishedDate'),
                                textAlign: 'center',
                                render: (row) => row.publishedDate?.split('T')[0].split(' ')[0],
                            },
                            {
                                accessor: 'writer',
                                title: '저자',
                                width: 75,
                                hidden: hideCols.includes('writer'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'summary',
                                title: '첨부파일',
                                width: 75,
                                render: () => <IconPdf className="!mx-auto" />,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'downloadCount',
                                title: 'PDF 다운로드 수',
                                width: 100,
                                hidden: hideCols.includes('downloadCount'),
                                textAlign: 'center',
                            },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={setPage}
                        minHeight={250}
                        paginationWithEdges
                        paginationActiveBackgroundColor="blue"
                        getPaginationControlProps={(control) => ({
                            onClick: () => {
                                if (control === 'first') setPage(1);
                                else if (control === 'last') setPage(Math.ceil(totalRecords / pageSize));
                                else if (control === 'previous') setPage(page - 1);
                                else if (control === 'next') setPage(page + 1);
                            }
                        })}
                    />
                </div>

                <Transition appear show={addContactModal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={addContactModal}
                        onClose={() => {
                            setAddContactModal(false);
                            setParams(defaultParams);
                        }}
                        className="relative z-50"
                    >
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
                                            onClick={() => {
                                                setAddContactModal(false);
                                                setParams(defaultParams);
                                            }}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                            {editmode ? ' ICT표준화 동향정보 상세' : ' ICT표준화 동향정보 등록'}
                                        </div>
                                        <div className="p-5">
                                            <form>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="category" className="w-24 shrink-0">
                                                        구분
                                                    </label>
                                                    <select
                                                        id="category"
                                                        className="form-select"
                                                        value={params.category || ''}
                                                        onChange={(e) => setParams((prev) => ({ ...prev, category: e.target.value }))}
                                                    >
                                                        {category_list.map((col, i) => (
                                                            <option key={i} value={col.title} hidden={col.hidden}>
                                                                {col.title}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0" htmlFor="dateExport">
                                                        발행일
                                                    </label>
                                                    <Flatpickr
                                                        id="publishedDate"
                                                        // defaultValue={
                                                        //     editmode && params.publishedDate ? params.publishedDate : new Date().toISOString().slice(0, 7) // Format current date as "YYYY-MM"
                                                        // }
                                                        // value={
                                                        //     editmode && params.publishedDate ? params.publishedDate : new Date().toISOString().slice(0, 7) // Format current date as "YYYY-MM"
                                                        // }
                                                        value={
                                                            params.publishedDate ? params.publishedDate : new Date().toISOString().slice(0, 7) // Format current date as "YYYY-MM"
                                                        }
                                                        options={{ 
                                                            dateFormat: 'Y-m', 
                                                            position: isRtl ? 'auto right' : 'auto left',
                                                            defaultDate: new Date(),
                                                            locale: Korean,
                                                            disableMobile: true,
                                                            onReady: function(selectedDates, dateStr, instance) {
                                                                instance.monthElements.forEach(month => {
                                                                    month.style.order = '2';
                                                                });
                                                                instance.yearElements.forEach(year => {
                                                                    year.style.order = '1';
                                                                });
                                                            },
                                                        }}
                                                        className="form-input"
                                                        onChange={(dates) => {
                                                            const formattedDate = dates.length > 0 ? dates[0].toISOString().slice(0, 7) : ''; // Format as "YYYY-MM"
                                                            // handleSelectDate('publishedDate', formattedDate);
                                                            setParams((prev) => ({ ...prev, publishedDate: formattedDate }));
                                                        }}
                                                    />
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="title" className="w-24 shrink-0">
                                                        제목
                                                    </label>
                                                    <input
                                                        id="title"
                                                        type="text"
                                                        placeholder="제목을 입력해주세요"
                                                        className="form-input"
                                                        // defaultValue={editmode ? params.title : ''}
                                                        // value={editmode ? params.title : ''}
                                                        value={params.title || ''}
                                                        onChange={(e) => setParams((prev) => ({ ...prev, title: e.target.value }))}
                                                    />
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="writer" className="w-24 shrink-0">
                                                        저자
                                                    </label>
                                                    <input
                                                        id="writer"
                                                        type="text"
                                                        placeholder="작성자를 입력해 주세요"
                                                        className="form-input"
                                                        // defaultValue={editmode ? params.writer : ''}
                                                        // value={editmode ? params.writer : ''}
                                                        value={params.writer || ''}
                                                        onChange={(e) => setParams((prev) => ({ ...prev, writer: e.target.value }))}
                                                    />
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="department" className="w-24 shrink-0">
                                                        소속
                                                    </label>
                                                    <input
                                                        id="department"
                                                        type="text"
                                                        placeholder="소속을 입력해주세요"
                                                        className="form-input"
                                                        // defaultValue={editmode ? params.department : ''}
                                                        value={params.department || ''}
                                                        onChange={(e) => setParams((prev) => ({ ...prev, department: e.target.value }))}
                                                    />
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="attachment" className="w-24 shrink-0">
                                                        첨부파일
                                                    </label>
                                                    <div className="flex grow">
                                                        <button type="button" className="btn btn-info shrink-0 rounded-md" onClick={handleUploadClick}>
                                                            파일선택
                                                        </button>
                                                        <input ref={fileInputRef} id="fileInput" type="file" accept=".pdf, .docx" onChange={handleFileChange} className="hidden" />
                                                        <input
                                                            type="text"
                                                            id="attachment"
                                                            placeholder="선택된 파일이 없습니다."
                                                            value={files.length > 0 ? files.map((file: any) => file.fileName || file.name).join(', ') : ''}
                                                            readOnly
                                                            className={`form-input rounded-md ${files.length > 0 && 'rounded-none'}`}
                                                        />

                                                        {activeDeleteFile && (
                                                            <button type="button" className="btn btn-danger shrink-0 rounded-md" onClick={handleRemoveFile}>
                                                                파일삭제
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="mb-4 items-center gap-5 text-sm sm:flex md:gap-10">
                                                    <div className="w-24 shrink-0"></div>
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        {files.length > 0 &&
                                                            files.map((file: any, index: number) => (
                                                                <div key={index} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-2 py-1">
                                                                    <IconPdf className="!h-5 !w-5" />
                                                                    <span>{file.fileName || file.name}</span>
                                                                    {file.fileId && (
                                                                        <button type="button" onClick={() => handleSetFileDeleteIds(file.fileId)}>
                                                                            <IconX />
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            ))}
                                                    </div>
                                                </div>
                                                <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0" htmlFor="desc">
                                                        요약 (키워드)
                                                    </label>
                                                    <textarea
                                                        id="summary"
                                                        rows={3}
                                                        className="form-textarea min-h-[130px] resize-none"
                                                        placeholder="요약(키워드)를 입력해주세요"
                                                        // defaultValue={editmode ? params.summary : ''}
                                                        // value={editmode ? params.summary : ''}
                                                        value={params.summary || ''}
                                                        onChange={(e) => setParams((prev) => ({ ...prev, summary: e.target.value }))}
                                                    ></textarea>
                                                </div>
                                                <div className={`flex items-center justify-end mt-8 gap-2`}>
                                                    {editmode ? (
                                                        <div className="flex items-center gap-2">
                                                            <button type="button" className="btn btn-primary" onClick={() => setModalCheck(true)}>
                                                                수정
                                                            </button>
                                                            <button type="button" className="btn btn-danger" onClick={() => {
                                                                setDeleteMode(true);
                                                                setModalCheck(true);
                                                            }}>
                                                                삭제
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <div className="flex items-center gap-2">
                                                            <button
                                                                type="button"
                                                                className={`btn btn-primary ${loading ? 'pointer-events-none cursor-not-allowed opacity-50' : ''}`}
                                                                onClick={() => {
                                                                    setModalCheck(true);
                                                                    setEditmode(false);
                                                                }}
                                                            >
                                                                {loading && <IconLoader />}
                                                                {loading ? '등록중...' : '등록'}
                                                            </button>
                                                        </div>
                                                    )}
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setAddContactModal(false)}>
                                                        목록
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

                <Transition appear show={checkmodal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={checkmodal}
                        onClose={() => {
                            setModalCheck(false);
                        }}
                    >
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setModalCheck(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="mt-2 bg-[#fbfbfb] py-4 text-center text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                            {deletemode && '삭제 요청 확인'}
                                            {createmode && '등록 요청 확인'}
                                            {!deletemode && editmode && '수정 요청 확인'}
                                        </div>
                                        <div className="p-5">
                                            {deletemode && <p className="text-center">삭제를 진행하시겠습니까?</p>}
                                            {createmode && <p className="text-center">등록을 진행하시겠습니까?</p>}
                                            {!deletemode && editmode && <p className="text-center">수정을 진행하시겠습니까?</p>}
                                            <div className="mt-8 flex items-center justify-end">
                                                <button
                                                    type="button"
                                                    className="btn btn-primary ltr:ml-4 rtl:mr-4"
                                                    onClick={() => {
                                                        setModalCheck(false);
                                                        if (deletemode) {
                                                            handleDeletePublication();
                                                        } else if (createmode) {
                                                            handleCreatePublication();
                                                        } else if (editmode) {
                                                            handleUpdatePublication();
                                                        }
                                                    }}
                                                >
                                                    확인
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-danger ltr:ml-2 rtl:mr-2"
                                                    onClick={() => {
                                                        setModalCheck(false);
                                                    }}
                                                >
                                                    취소
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </>
            
            <style jsx>{`
                :global(.flatpickr-current-month) {
                    display: flex !important;
                    flex-direction: row !important;
                    align-items: center !important;
                    gap: 8px !important;
                }
                
                :global(.flatpickr-current-month .cur-month) {
                    order: 2 !important;
                }
                
                :global(.flatpickr-current-month .numInputWrapper) {
                    order: 1 !important;
                }
            `}</style>

        </div>
    );
};

export default ComponentsPublicationList;
