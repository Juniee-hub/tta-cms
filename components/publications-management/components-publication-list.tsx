'use client';

import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { PublicationsRequest } from '@/types/parameters';
import { Publication, PublicationDeleteRequestDTO, PublicationRequestDTO, PublicationUpdateRequestDTO, PublicationUpdateRequestDTO } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from 'flatpickr/dist/l10n/ko.js';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import IconPdf from '../icon/icon-pdf';
import IconLoader from '../icon/icon-process';
import { Korean } from "flatpickr/dist/l10n/ko.js";
import FileAttachmentForm from '../common/form/FileAttachmentForm';
import IconX from '../icon/icon-x';
import { ButtonFilter } from '../common/search/button-filter';
import SearchFilter from '../common/search/search-form';
import { TextFilter } from '../common/search/text-filter';
import { MainBannerFormType, MainBannerUpdateFormType, MainBannerUpdateFormSchema, MainBannerFormSchema } from '@/types/apps/mainbannerManager/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import CheckModal from '../common/modal/check-modal';
import { CreatePublicationType, UpdatePublicationType, UpdatePublicationSchema, CreatePublicationSchema } from '@/types/publications-management/schema';
import { FormField } from '../common/form/FormField';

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
];

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'writer', title: '저자' },
    { accessor: 'summary', title: '요약' },
];

const defaultFilters = {
    searchType: '',
    keyword: '',
    category: '',
};

let fixedFilters = defaultFilters;

const ComponentsPublicationList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultData: PublicationUpdateRequestDTO = {
        publicationId: 0,
        category: 1,
        year: parseInt(new Date().toISOString().slice(0, 4), 10),
        publishedDate: new Date().toISOString().slice(0, 7),
        title: '',
        writer: '',
        department: '',
        summary: '',
        deleteFileIds: [],
    };

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [search, setSearch] = useState('');
    // show/hide
    const [formData, setFormData] = useState<PublicationUpdateRequestDTO>(defaultData);
    const [addContactModal, setAddContactModal] = useState<any>(false);
    const [editmode, setEditmode] = useState(false);

    const { toast } = useToast();
    const [files, setFiles] = useState<any>([]);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);
    const [loading, setLoading] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreatePublicationType | UpdatePublicationType>({
        resolver: zodResolver(editmode ? (UpdatePublicationSchema as any) : (CreatePublicationSchema as any)),
        defaultValues: defaultData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(async (data) => {
        if (editmode) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    });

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
            setPublications(response.content);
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
            // setFormData(response);
            setFormData((prevParams: any) => ({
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
        setFormData(defaultData);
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
            category: category_list.find((item) => item.title === formData.category)?.accessor,
            year: formData.year,
            publishedDate: formData.publishedDate,
            title: formData.title,
            writer: formData.writer,
            department: formData.department,
            summary: formData.summary,
        };

        try {
            // setLoading(true);
            await postCreatePublication(files, requestData);
            setFormData(defaultData);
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
            publicationId: formData.publicationId,
            category: category_list.find((item) => item.title === formData.category)?.accessor,
            year: formData.year,
            publishedDate: formData.publishedDate,
            title: formData.title,
            writer: formData.writer,
            department: formData.department,
            summary: formData.summary,
            deleteFileIds: deleteFileIds,
        };
        // setLoading(true);

        try {
            await postUpdatePublication(files, requestData);
            setEditmode(false);
            setFormData(defaultData);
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
            publicationId: formData.publicationId,
        };
        // setLoading(true);

        try {
            await postDeletePublication(requestData);
            setEditmode(false);
            setFormData(defaultData);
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
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <ButtonFilter
                        label="검색 조건"
                        value={filters.category}
                        options={category_list.filter((item) => !item.hidden).map((item) => ({ label: item.title, value: item.accessor }))}
                        onChange={(value) => {
                            setFilters({ ...filters, category: value });
                            fixedFilters.category = value;
                        }}
                        onChangeComplete={() => fetchPublications(page)}
                    />

                    <ButtonFilter
                        label="배너그룹"
                        value={filters.searchType}
                        options={cols.map((col) => ({ label: col.title, value: col.accessor }))}
                        onChange={(value) => {
                            setFilters({ ...filters, searchType: value });
                            fixedFilters.searchType = value;
                        }}
                        onChangeComplete={() => fetchPublications(page)}
                    />

                    <TextFilter label="검색 조건" value={filters.keyword} onChange={(value) => setFilters({ ...filters, keyword: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>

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
                                textAlign: 'center',
                            },
                            {
                                accessor: 'category',
                                title: '구분',
                                width: 75,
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

                <Transition appear show={addContactModal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={addContactModal}
                        onClose={() => {
                            setAddContactModal(false);
                            setFormData(defaultData);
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
                                                setFormData(defaultData);
                                            }}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                            {editmode ? ' ICT표준화 동향정보 상세' : ' ICT표준화 동향정보 등록'}
                                        </div>
                                        <div className="p-5">
                                            <form onSubmit={onSubmit}>
                                                <FormField.Select
                                                    label="구분"
                                                    name="type"
                                                    options={[
                                                        { label: '캐러셀', value: 'carousel' },
                                                        { label: '배너', value: 'banner' },
                                                    ]}
                                                    value={formData.type}
                                                    onChange={(value) => {
                                                        setFormData((prev) => ({ ...prev, type: value }));
                                                        setValue('type', value);
                                                    }}
                                                    error={errors.type?.message}
                                                    required
                                                    placeholder="배너그룹 선택"
                                                />
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="category" className="w-24 shrink-0">
                                                        구분
                                                    </label>
                                                    <select
                                                        id="category"
                                                        className="form-select"
                                                        value={formData.category || ''}
                                                        onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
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
                                                        //     editmode && formData.publishedDate ? formData.publishedDate : new Date().toISOString().slice(0, 7) // Format current date as "YYYY-MM"
                                                        // }
                                                        // value={
                                                        //     editmode && formData.publishedDate ? formData.publishedDate : new Date().toISOString().slice(0, 7) // Format current date as "YYYY-MM"
                                                        // }
                                                        value={
                                                            formData.publishedDate ? formData.publishedDate : new Date().toISOString().slice(0, 7) // Format current date as "YYYY-MM"
                                                        }
                                                        options={{
                                                            dateFormat: 'Y-m',
                                                            position: isRtl ? 'auto right' : 'auto left',
                                                            defaultDate: new Date(),
                                                            locale: Korean,
                                                            disableMobile: true,
                                                            onReady: function (selectedDates, dateStr, instance) {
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
                                                            // handleSelectDate('publishedDate', formattedDate);
                                                            setFormData((prev) => ({ ...prev, publishedDate: formattedDate }));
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
                                                        // defaultValue={editmode ? formData.title : ''}
                                                        // value={editmode ? formData.title : ''}
                                                        value={formData.title || ''}
                                                        onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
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
                                                        // defaultValue={editmode ? formData.writer : ''}
                                                        // value={editmode ? formData.writer : ''}
                                                        value={formData.writer || ''}
                                                        onChange={(e) => setFormData((prev) => ({ ...prev, writer: e.target.value }))}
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
                                                        // defaultValue={editmode ? formData.department : ''}
                                                        value={formData.department || ''}
                                                        onChange={(e) => setFormData((prev) => ({ ...prev, department: e.target.value }))}
                                                    />
                                                </div>
                                                <FileAttachmentForm
                                                    files={files}
                                                    setFiles={setFiles}
                                                    activeDeleteFile={activeDeleteFile}
                                                    setActiveDeleteFile={setActiveDeleteFile}
                                                    handleSetFileDeleteIds={handleSetFileDeleteIds}
                                                />
                                                <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0" htmlFor="desc">
                                                        요약 (키워드)
                                                    </label>
                                                    <textarea
                                                        id="summary"
                                                        rows={3}
                                                        className="form-textarea min-h-[130px] resize-none"
                                                        placeholder="요약(키워드)를 입력해주세요"
                                                        // defaultValue={editmode ? formData.summary : ''}
                                                        // value={editmode ? formData.summary : ''}
                                                        value={formData.summary || ''}
                                                        onChange={(e) => setFormData((prev) => ({ ...prev, summary: e.target.value }))}
                                                    ></textarea>
                                                </div>
                                                <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                    {editmode ? (
                                                        <div className="flex items-center gap-2">
                                                            <button type="button" className="btn btn-primary" onClick={() => setModalCheck(true)}>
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

                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreatePublication} type="create" />

                {/* 수정 확인 모달 */}
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdatePublication} type="update" />

                {/* 삭제 확인 모달 */}
                <CheckModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={() => {
                        // if (selectedBannerId) {
                        //     handleDeleteBanner(selectedBannerId);
                        //     setSelectedBannerId(null);
                        //     setIsDeleteModalOpen(false);
                        // }
                    }}
                    type="delete"
                />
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
