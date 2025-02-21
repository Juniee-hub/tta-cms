'use client';

import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { PublicationsRequest } from '@/types/parameters';
import { Publication, PublicationDeleteRequestDTO, PublicationRequestDTO, PublicationUpdateRequestDTO } from '@/types/portals/types';
import { CreatePublicationSchema, UpdatePublicationSchema } from '@/types/publications-management/schema';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from 'flatpickr/dist/l10n/ko.js';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { z } from 'zod';
import FileAttachmentForm from '../../common/form/FileAttachmentForm';
import IconPdf from '../../icon/icon-pdf';
import IconLoader from '../../icon/icon-process';

interface Category {
    accessor: string;
    title: string;
    hidden: boolean;
}

interface Params {
    mainSection: number;
    subSection: number;
    category: string;
    year: string;
    publishedDate: string;
    title: string;
    writer: string;
    department: string;
    summary: string;
}

interface Filters {
    searchType: string;
    keyword: string;
    category: string;
}

interface Column {
    accessor: string;
    title: string;
}

type PublicationProps = {
    category_list: Category[];
    defaultParams: Params;
    defaultFilters: Filters;
    fixedFilters: Filters;
    cols: Column[];
    titleModal: string;
};

const ComponentsPublication = ({ defaultParams, defaultFilters, fixedFilters, category_list, cols, titleModal }: PublicationProps) => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const { postGetPublications, postCreatePublication, postPublicationDetail, postUpdatePublication, postDeletePublication } = useApiPortals();

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);

    // show/hide
    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [modal, setModal] = useState<any>(false);
    const [editmode, setEditmode] = useState(false);

    const { toast } = useToast();
    const [files, setFiles] = useState<any>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);
    const [loading, setLoading] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const [publications, setPublications] = useState<Publication[]>([]);
    const [checkmodal, setModalCheck] = useState(false);
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validateForm = (schema, data) => {
        try {
            schema.parse(data);
            setErrors({});
            return true;
        } catch (err) {
            if (err instanceof z.ZodError) {
                const formattedErrors = err.errors.reduce((acc, e) => {
                    acc[e.path[0]] = e.message;
                    return acc;
                }, {});
                setErrors(formattedErrors);
            }
            return false;
        }
    };

    const fetchPublications = async (page: number) => {
        setDeleteMode(false);
        setCreateMode(false);
        setEditmode(false);

        const requestData: PublicationsRequest = {
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            mainSection: defaultParams.mainSection,
            subSection: defaultParams.subSection,
            category: Number(fixedFilters.category) || '',
        };

        try {
            const response = await postGetPublications(requestData, page - 1, pageSize);
            setPublications(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching publications:', error);
        }
    };

    const onOpenModalCreate = () => {
        setEditmode(false);
        setCreateMode(true);
        setModal(true);
        setParams(defaultParams);
        setErrors({});
        setFiles([]);
    };

    const onCloseModalPublication = () => {
        setModal(false);
        setDeleteFileIds([]);
        setParams(defaultParams);
        setErrors({});
        setFiles([]);
    };

    const openCreateValidModel = () => {
        const paramsPrefix = {
            ...params,
            category: Number(category_list.find((item) => item.title === params.category)?.accessor) || 0,
            year: Number(params.year),
            files,
        };
        const isValid = validateForm(CreatePublicationSchema, paramsPrefix);
        if (!isValid) return;
        setModalCheck(true);
        setEditmode(false);
    };

    const openEditValidModel = () => {
        const paramsPrefix = {
            ...params,
            category: Number(category_list.find((item) => item.title === params.category)?.accessor) || 0,
            year: Number(params.year),
            files,
        };
        const isValid = validateForm(UpdatePublicationSchema, paramsPrefix);
        if (!isValid) return;
        setModalCheck(true);
    };

    const handleCreatePublication = async () => {
        setDeleteMode(false);
        setCreateMode(false);
        setEditmode(false);

        const requestData: PublicationRequestDTO = {
            mainSection: defaultParams.mainSection,
            subSection: defaultParams.subSection,
            category: Number(category_list.find((item) => item.title === params.category)?.accessor),
            year: params.year,
            publishedDate: params.publishedDate,
            title: params.title,
            writer: params.writer,
            department: params.department,
            summary: params.summary,
        };

        try {
            setLoading(true);
            await postCreatePublication(files, requestData);
            setParams(defaultParams);
            setFiles([]);
            fetchPublications(page);
            setLoading(false);
            setModalCheck(false);
            setModal(false);
            toast({
                title: 'Create Success',
            });
        } catch (error) {
            console.error('Error creating banner:', error);
        }
    };

    const handleUpdatePublication = async () => {
        setDeleteMode(false);
        setCreateMode(false);
        setEditmode(false);

        const requestData: PublicationUpdateRequestDTO = {
            publicationId: params.publicationId,
            category: Number(category_list.find((item) => item.title === params.category)?.accessor),
            year: params.year,
            publishedDate: params.publishedDate,
            title: params.title,
            writer: params.writer,
            department: params.department,
            summary: params.summary,
            deleteFileIds: deleteFileIds,
        };

        try {
            setLoading(true);
            await postUpdatePublication(files, requestData);
            setEditmode(false);
            setParams(defaultParams);
            setFiles([]);
            setDeleteFileIds([]);
            fetchPublications(page);
            setLoading(false);
            setModalCheck(false);
            setModal(false);
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.error('Error updating publication:', error);
        }
    };

    const handleDeletePublication = async () => {
        setDeleteMode(false);
        setCreateMode(false);
        setEditmode(false);

        const requestData: PublicationDeleteRequestDTO = {
            publicationId: params.publicationId,
        };

        try {
            setLoading(true);
            await postDeletePublication(requestData);
            setEditmode(false);
            setParams(defaultParams);
            setFiles([]);
            setDeleteFileIds([]);
            fetchPublications(page);
            setLoading(false);
            setModalCheck(false);
            setModal(false);
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.error('Error updating publication:', error);
        }
    };

    const handlePublicationDetail = async (record: Publication) => {
        setModal(true);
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

    const handleSetFileDeleteIds = (fileId: number) => {
        setDeleteFileIds([...deleteFileIds, fileId]);
        setFiles((prevFiles) => prevFiles.filter((file: any) => file.fileId !== fileId));
    };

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
        fetchPublications(page);
    }, [page]);

    useEffect(() => {
        if (resetfilters) {
            fetchPublications(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    return (
        <div className="panel mt-6">
            <div className="mb-4 flex flex-wrap gap-4">
                <button
                    type="button"
                    className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} flex items-center gap-2 rounded-lg px-4 py-2`}
                    onClick={() => setShowFilters(!showFilters)}
                >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                        />
                    </svg>
                    {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                </button>

                {showFilters && (
                    <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                        <div className="flex flex-col gap-4">
                            {category_list.length > 0 && (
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
                            )}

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
                                    className="form-input ml-2 h-10 flex-1"
                                    value={filters.keyword}
                                    onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                    onKeyPress={handleKeyPress}
                                    placeholder="검색어 입력"
                                />
                            </div>

                            <div className="mt-4 flex justify-end gap-2">
                                <button type="button" className="btn btn-outline-danger" onClick={resetFilters}>
                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                    초기화
                                </button>
                                <button type="button" className="btn btn-primary" onClick={handleSearch}>
                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                <button type="button" className="btn btn-primary inline-block" onClick={onOpenModalCreate}>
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
                            textAlign: 'center',
                        },
                        {
                            accessor: 'category',
                            title: '구분',
                            width: 75,
                            textAlign: 'center',
                            hidden: category_list.length === 0,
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
                            textAlign: 'center',
                            render: (row) => row.publishedDate?.split('T')[0].split(' ')[0],
                        },
                        {
                            accessor: 'writer',
                            title: '저자',
                            width: 75,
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
                        },
                    })}
                />
            </div>

            {/* Modal Create,Edit,Delete */}
            <Transition appear show={modal} as={Fragment}>
                <Dialog
                    as="div"
                    open={modal}
                    onClose={() => {
                        return;
                    }}
                    className="relative z-50"
                >
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                    <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                        {editmode ? `${titleModal} 상세` : `${titleModal} 등록`}
                                    </div>
                                    <div className="p-5">
                                        <form>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="category" className="w-24 shrink-0">
                                                    구분
                                                    <span className="ml-1 text-red-500">*</span>
                                                </label>
                                                <div className="flex-1">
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
                                                    {errors && <span className="mt-1 text-sm text-red-500">{errors.category}</span>}
                                                </div>
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="dateExport">
                                                    발행일
                                                    <span className="ml-1 text-red-500">*</span>
                                                </label>
                                                <div className="flex-1">
                                                    <Flatpickr
                                                        id="publishedDate"
                                                        value={
                                                            params.publishedDate ? params.publishedDate : new Date().toISOString().slice(0, 7) // Format current date as "YYYY-MM"
                                                        }
                                                        options={{
                                                            dateFormat: 'Y-m',
                                                            position: isRtl ? 'auto right' : 'auto left',
                                                            defaultDate: new Date(),
                                                            locale: Korean,
                                                            disableMobile: true,
                                                            onReady: function (_, __, instance) {
                                                                // Ignore unused parameters
                                                                instance.monthElements.forEach((month) => {
                                                                    month.style.order = '2';
                                                                });
                                                                instance.yearElements.forEach((year) => {
                                                                    year.style.order = '1';
                                                                });
                                                            },
                                                        }}
                                                        className="form-input"
                                                        onChange={(dates) => {
                                                            const formattedDate = dates.length > 0 ? dates[0].toISOString().slice(0, 7) : ''; // Format as "YYYY-MM"
                                                            setParams((prev) => ({ ...prev, publishedDate: formattedDate }));
                                                        }}
                                                    />
                                                    {errors && <span className="mt-1 text-sm text-red-500">{errors.publishedDate}</span>}
                                                </div>
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="title" className="w-24 shrink-0">
                                                    제목
                                                    <span className="ml-1 text-red-500">*</span>
                                                </label>
                                                <div className="flex-1">
                                                    <input
                                                        id="title"
                                                        type="text"
                                                        placeholder="제목을 입력해주세요"
                                                        className="form-input"
                                                        value={params.title || ''}
                                                        onChange={(e) => setParams((prev) => ({ ...prev, title: e.target.value }))}
                                                    />
                                                    {errors && <span className="mt-1 text-sm text-red-500">{errors.title}</span>}
                                                </div>
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="writer" className="w-24 shrink-0">
                                                    저자
                                                    <span className="ml-1 text-red-500">*</span>
                                                </label>
                                                <div className="flex-1">
                                                    <input
                                                        id="writer"
                                                        type="text"
                                                        placeholder="작성자를 입력해 주세요"
                                                        className="form-input"
                                                        value={params.writer || ''}
                                                        onChange={(e) => setParams((prev) => ({ ...prev, writer: e.target.value }))}
                                                    />
                                                    {errors && <span className="mt-1 text-sm text-red-500">{errors.writer}</span>}
                                                </div>
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="department" className="w-24 shrink-0">
                                                    소속
                                                </label>
                                                <div className="flex-1">
                                                    <input
                                                        id="department"
                                                        type="text"
                                                        placeholder="소속을 입력해주세요"
                                                        className="form-input"
                                                        value={params.department || ''}
                                                        onChange={(e) => setParams((prev) => ({ ...prev, department: e.target.value }))}
                                                    />
                                                    {errors && <span className="mt-1 text-sm text-red-500">{errors.department}</span>}
                                                </div>
                                            </div>
                                            <FileAttachmentForm
                                                files={files}
                                                setFiles={setFiles}
                                                activeDeleteFile={activeDeleteFile}
                                                setActiveDeleteFile={setActiveDeleteFile}
                                                handleSetFileDeleteIds={handleSetFileDeleteIds}
                                                error={errors.files}
                                                required={true}
                                            />
                                            <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="desc">
                                                    요약 (키워드)
                                                </label>
                                                <div className="flex-1">
                                                    <textarea
                                                        id="summary"
                                                        rows={3}
                                                        className="form-textarea min-h-[130px] resize-none"
                                                        placeholder="요약(키워드)를 입력해주세요"
                                                        value={params.summary || ''}
                                                        onChange={(e) => setParams((prev) => ({ ...prev, summary: e.target.value }))}
                                                    ></textarea>
                                                    {errors && <span className="mt-1 text-sm text-red-500">{errors.summary}</span>}
                                                </div>
                                            </div>
                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                {editmode ? (
                                                    <div className="flex items-center gap-2">
                                                        <button type="button" className="btn btn-primary" onClick={openEditValidModel}>
                                                            수정
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-danger"
                                                            onClick={() => {
                                                                setDeleteMode(true);
                                                                setModalCheck(true);
                                                            }}
                                                        >
                                                            삭제
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            type="button"
                                                            className={`btn btn-primary ${loading ? 'pointer-events-none cursor-not-allowed opacity-50' : ''}`}
                                                            onClick={openCreateValidModel}
                                                        >
                                                            {loading && <IconLoader />}
                                                            {loading ? '등록중...' : '등록'}
                                                        </button>
                                                    </div>
                                                )}
                                                <button
                                                    type="button"
                                                    className={`btn btn-outline-dark gap-2 ${loading ? 'pointer-events-none cursor-not-allowed opacity-50' : ''}`}
                                                    onClick={onCloseModalPublication}
                                                >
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

            {/* Modal Validate Confirm */}
            <Transition appear show={checkmodal} as={Fragment}>
                <Dialog
                    as="div"
                    open={checkmodal}
                    onClose={() => {
                        return;
                    }}
                >
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
        </div>
    );
};

export default ComponentsPublication;
