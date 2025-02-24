'use client';

import { FileAttachmentButton } from '@/components/common/button/file';
import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import { ButtonFilter } from '@/components/common/search/button-filter';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import {
    CreateCmsUtilizationmapDetailSchema,
    CreateCmsUtilizationmapDetailType,
    UpdateCmsUtilizationmapDetailSchema,
    UpdateCmsUtilizationmapDetailType,
} from '@/types/apps/utilization-map/detail/schema';
import { CodeIdResponse, UtilizationmapDetailResponse, UtilizationmapsDetails } from '@/types/icts/types';
import { RoadmapsDetailsRequest, UtilizationmapRequest } from '@/types/parameters';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { useRouter } from 'next/navigation';
import { Fragment, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';

interface DetailFormData extends UtilizationmapDetailResponse {
    masterId: number;
    fileViewerApi: string;
    fileDownloadApi: string;
}

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'writer', title: '저자' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    category: '',
};

let fixedFilters = defaultFilters;

const UtilizationMapDetail = ({ params }: { params: { id: string } }) => {
    const router = useRouter();
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const {
        postUtilizationmap,
        getDetailsUtilizationmaps,
        getDetailUtilizationmaps,
        deleteDetailsUtilizationmaps,
        postCreateDetailUtilizationmaps,
        postUpdateDetailUtilizationmaps,
        UtilizationPDFViewer,
        UtilizationPDFDownload,
        getUtilizationmapCodedId,
    } = useApiPortals();
    const [utilizationmapsDetails, setUtilizationmapsDetails] = useState<UtilizationmapsDetails[]>([]);
    const [page, setPage] = useState(1);
    const [pageSize] = useState(10);
    const [search, setSearch] = useState('');
    const [totalRecords, setTotalRecords] = useState(0);
    const [showDialogDetail, setShowDialogDetail] = useState(false);
    const [selectedPdfUrl, setSelectedPdfUrl] = useState<string | null>(null);
    const [isOpenPDF, setIsOpenPDF] = useState(false);
    const [isEditDetail, setIsEditDetail] = useState(false);
    const [file, setFile] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const masterId = parseInt(params.id.split('-')[0]);

    const [utilizationmapsData, setUtilizationmapsData] = useState({
        masterId: 0,
        version: 0,
        publishedDate: '',
        title: '',
        mainCodeId: 0,
        mainCodeNameKr: '',
        activeFlag: '',
    });

    const defaultDetailFormData: DetailFormData = {
        title: '',
        subCodeId: 0,
        writer: '',
        department: '',
        publishedDate: new Date().toISOString(),
        masterId: masterId,
        detailId: 0,
        fileName: '',
        fileViewerApi: '',
        fileDownloadApi: '',
        version: 0,
        subCodeNameKr: '',
    };

    const [detailFormData, setDetailFormData] = useState<DetailFormData>(defaultDetailFormData);

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [checkmodal, setModalCheck] = useState(false);
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);

    const [mainCodeList, setMainCodeList] = useState<CodeIdResponse>([]);
    const [subCodeList, setSubCodeList] = useState<CodeIdResponse>([]);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);
    const [detailIdDel, setDetailIdDel] = useState<number>();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
        register,
    } = useForm<CreateCmsUtilizationmapDetailType | UpdateCmsUtilizationmapDetailType>({
        resolver: zodResolver(isEditDetail ? (UpdateCmsUtilizationmapDetailSchema as any) : (CreateCmsUtilizationmapDetailSchema as any)),
        defaultValues: defaultDetailFormData,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit((data) => {
        if (isDeleteModalOpen) {
            setIsDeleteModalOpen(true);
        } else if (isEditDetail) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setDetailFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const fetchDetails = async (page: number, searchType = searchtype, keyword = search) => {
        setDeleteMode(false);
        setCreateMode(false);
        if (keyword === null) {
            setSearchType('');
        }

        const requestData: RoadmapsDetailsRequest = {
            masterId: masterId,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const response = await getDetailsUtilizationmaps(requestData, page - 1, pageSize);
            const sortedResponse = response.content.map((data, index) => ({
                ...data,
                order: response.totalElements - (page - 1) * pageSize - index, // 역순으로 매기기
            }));

            setUtilizationmapsDetails(sortedResponse);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching details:', error);
        }
    };

    const fetchData = async () => {
        const requestData: UtilizationmapRequest = {
            masterId: masterId,
        };

        const response = await postUtilizationmap(requestData);
        setUtilizationmapsData(response);
    };

    const fetchMainCodeList = async () => {
        const requestData = {
            upCodeId: 238,
        };

        try {
            const data = await getUtilizationmapCodedId(requestData);
            setMainCodeList(data);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        }
    };

    const fetchSubCodeList = async (version: number) => {
        const versionCode = mainCodeList.find((code) => code.codeKrName === String(version))?.codeId;
        if (!versionCode) {
            setSubCodeList([]);
            return;
        }

        const requestData = {
            upCodeId: versionCode,
        };

        try {
            const data = await getUtilizationmapCodedId(requestData);
            setSubCodeList(data);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        }
    };

    useEffect(() => {
        fetchDetails(page);
    }, [page]);

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        fetchMainCodeList();
    }, []);

    useEffect(() => {
        if (detailFormData.version || utilizationmapsDetails.length > 0) {
            fetchSubCodeList(detailFormData.version || utilizationmapsDetails[0].version);
        } else {
            setSubCodeList([]);
        }
    }, [detailFormData.version, utilizationmapsDetails]);

    const handleBack = () => {
        router.back();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

            if (!allowedTypes.includes(selectedFile.type)) {
                alert('PDF 또는 DOCX 파일만 업로드 가능합니다.');
                e.target.value = ''; // Reset file input
                return;
            }

            setFile(selectedFile);
            setValue('file', selectedFile, { shouldValidate: true });
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleRemoveFile = () => {
        setFile(null);
        if (isEditDetail) {
            setDetailFormData((prev) => ({
                ...prev,
                fileName: null,
            }));
        }
    };

    const openEditDialogDetail = async (row: any) => {
        reset(defaultDetailFormData);
        try {
            const data = await getDetailUtilizationmaps({ detailId: row.detailId });

            setDetailFormData({
                ...data,
                masterId: masterId,
            });

            reset({
                ...data,
                masterId: masterId,
            });

            setIsEditDetail(true);
            setShowDialogDetail(true);
            setValue('file', data.fileName ? data.fileName : null, { shouldValidate: true });
        } catch (error) {
            console.error('Error fetching details:', error);
        }
    };

    const handleRegisterClickDetail = () => {
        setDetailFormData(defaultDetailFormData);
        reset(defaultDetailFormData);
        setDetailFormData((prev) => ({
            ...prev,
            version: Number(params.id.split('-')[1]) || 0,
        }));
        setCreateMode(true);
        setFile(null);
        setIsEditDetail(false);
        setShowDialogDetail(true);
    };

    const handleCreateDetailsUtilizationmaps = async () => {
        setIsEditDetail(false);
        setDeleteMode(false);
        setCreateMode(false);
        setFile(null);
        setModalCheck(false);

        try {
            await postCreateDetailUtilizationmaps(file, {
                masterId: masterId,
                title: detailFormData.title,
                subCodeId: detailFormData.subCodeId,
                writer: detailFormData.writer,
                department: detailFormData.department,
            });

            await fetchDetails(page);
        } catch (error) {
            console.error('Error creating details:', error);
        }

        setIsCreateModalOpen(false);
        setShowDialogDetail(false);
    };

    const handleUpdateDetailsUtilizationmaps = async () => {
        setIsEditDetail(false);
        setDeleteMode(false);
        setCreateMode(false);
        setFile(null);
        setModalCheck(false);

        try {
            await postUpdateDetailUtilizationmaps(file, {
                detailId: detailFormData.detailId,
                title: detailFormData.title,
                subCodeId: detailFormData.subCodeId,
                writer: detailFormData.writer,
                department: detailFormData.department,
            });

            await fetchDetails(page);
        } catch (error) {
            console.error('Error updating details:', error);
        }

        setIsUpdateModalOpen(false);
        setShowDialogDetail(false);
    };

    const handleDeleteDetailsUtilizationmaps = async () => {
        if (!detailIdDel) return;
        setIsEditDetail(false);
        setDeleteMode(false);
        setCreateMode(false);
        setFile(null);
        setModalCheck(false);

        try {
            await deleteDetailsUtilizationmaps({ detailId: detailIdDel });
            await fetchDetails(page);
        } catch (error) {
            console.error('Error deleting details:', error);
        }
        setShowDialogDetail(false);
        setIsDeleteModalOpen(false);
    };

    const getModalTitle = () => {
        if (deletemode) return '삭제 요청 확인';
        if (createmode) return '등록 요청 확인';
        if (isEditDetail) return '수정 요청 확인';
    };

    const getModalMessage = () => {
        if (deletemode) return '삭제를 진행하시겠습니까?';
        if (createmode) return '등록을 진행하시겠습니까?';
        if (isEditDetail) return '수정을 진행하시겠습니까?';
    };

    const handleDownloadClick = async (detailId: number) => {
        try {
            const response = await UtilizationPDFDownload(detailId);
            let filename = 'download.pdf';

            try {
                const detailInfo = await getDetailUtilizationmaps({ detailId: detailId });
                if (detailInfo.fileName) {
                    filename = detailInfo.fileName;
                }
            } catch (error) {
                console.error('파일명 가져오기 오류:', error);
            }

            const blob = new Blob([response.data], {
                type: 'application/pdf',
            });

            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = filename;

            document.body.appendChild(link);
            link.click();

            setTimeout(() => {
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
            }, 100);
        } catch (error) {
            console.error('PDF 다운로드 오류:', error);
        }
    };

    const handlePDFView = async (detailId: number) => {
        try {
            const response = await UtilizationPDFViewer(detailId);
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            setSelectedPdfUrl(url);
            setIsOpenPDF(true);
        } catch (error) {
            console.error('PDF 보기 오류:', error);
        }
    };

    const handleResetForm = () => {
        setDetailFormData(defaultDetailFormData);
        setFile(null);
        setIsEditDetail(false);
        setCreateMode(false);
        setDeleteMode(false);
    };

    useEffect(() => {
        fetchDetails(page);
    }, [page]);

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };
        fetchDetails(page);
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
        fetchDetails(page);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchDetails(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    useEffect(() => {
        if (detailFormData.detailId) {
            setValue('detailId', detailFormData.detailId);
        }
    }, [detailFormData.detailId, setValue]);

    return (
        <>
            <div className="panel mt-6">
                <div className="mb-5 flex items-center">
                    <button type="button" className=" btn btn-outline-dark text-nowrap" onClick={() => handleBack()}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-arrow-left-short" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5" />
                        </svg>
                        <span>이전으로</span>
                    </button>
                </div>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <ButtonFilter
                        label="검색 조건"
                        value={filters.searchType}
                        options={[
                            { label: '제목', value: 'title' },
                            { label: '저자', value: 'writer' },
                        ]}
                        onChange={(value) => {
                            setFilters({ ...filters, searchType: value });
                            fixedFilters.searchType = value;
                        }}
                        onChangeComplete={() => {
                            fetchDetails(page);
                        }}
                    />
                    <TextFilter label="제목" value={filters.keyword} onChange={(value) => setFilters({ ...filters, keyword: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>
                <RegisterButton onClick={handleRegisterClickDetail} />

                <DataTable
                    className="table-hover whitespace-nowrap"
                    withTableBorder={true}
                    withColumnBorders
                    striped
                    highlightOnHover
                    records={utilizationmapsDetails}
                    noRecordsText="등록된 데이터가 없습니다."
                    columns={[
                        {
                            accessor: 'rowNum',
                            title: '순번',
                            width: 120,
                            textAlign: 'center',
                            render: ({ rowNum }) => <div className="text-center">{rowNum}</div>,
                        },
                        {
                            accessor: 'version',
                            title: '버전',
                            width: 120,
                            textAlign: 'center',
                            render: ({ version }) => `${version}`,
                        },
                        {
                            accessor: 'title',
                            title: <div style={{ textAlign: 'center' }}>제목</div>,
                            textAlign: 'left',
                            width: 400,
                            render: (row: any) => (
                                <div
                                    className="cursor-pointer whitespace-normal break-words text-primary hover:text-blue-600"
                                    onClick={() => {
                                        openEditDialogDetail(row);
                                        setDetailIdDel(row.detailId);
                                    }}
                                >
                                    {row.title}
                                </div>
                            ),
                        },
                        {
                            accessor: 'publishedDate',
                            title: '발행일',
                            width: 120,
                            textAlign: 'center',
                            render: ({ publishedDate }) => <div className="text-center">{new Date(publishedDate).toISOString().split('T')[0]}</div>,
                        },
                        {
                            accessor: 'writer',
                            title: '저자',
                            width: 120,
                            textAlign: 'center',
                            render: ({ writer }) => <div className="text-center">{writer}</div>,
                        },
                        {
                            accessor: 'downloadCount',
                            title: '다운수',
                            width: 120,
                            textAlign: 'center',
                            render: ({ downloadCount }) => <div className="text-center">{downloadCount}</div>,
                        },
                        {
                            accessor: 'pdf',
                            title: 'PDF보기',
                            width: 120,
                            textAlign: 'center',
                            render: (row) => (
                                <div className="flex justify-center">
                                    {row.detailId && row.fileViewerApi && (
                                        <button onClick={() => handlePDFView(row.detailId)}>
                                            <IconPdf />
                                        </button>
                                    )}
                                </div>
                            ),
                        },
                        {
                            accessor: 'file',
                            title: '파일',
                            width: 120,
                            textAlign: 'center',
                            render: (row) => (
                                <div className="flex cursor-pointer justify-center">
                                    {row.detailId && row.fileDownloadApi && (
                                        <div onClick={() => handleDownloadClick(row.detailId)}>
                                            <IconPdf />
                                        </div>
                                    )}
                                </div>
                            ),
                        },
                    ]}
                    totalRecords={totalRecords}
                    recordsPerPage={pageSize}
                    page={page}
                    onPageChange={(p) => setPage(p)}
                    minHeight={250}
                    paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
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
                                                {selectedPdfUrl ? (
                                                    <iframe src={selectedPdfUrl} width="100% " height="100%" style={{ border: 'none' }} title="PDF Viewer" />
                                                ) : (
                                                    <div className="text-center">No PDF Available</div>
                                                )}
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={showDialogDetail} as={Fragment}>
                    <Dialog
                        as="div"
                        open={showDialogDetail}
                        onClose={() => {
                            setShowDialogDetail(false);
                            handleResetForm();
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
                                                setShowDialogDetail(false);
                                                handleResetForm();
                                            }}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                            {isEditDetail ? '활용맵 하위 컨텐츠 상세' : '활용맵 하위 컨텐츠 등록'}
                                        </div>
                                        <div className="p-5 sm:p-8">
                                            <form onSubmit={onSubmit}>
                                                <FormField.Input label="Ver." id="version" value={utilizationmapsData.version} required readOnly />
                                                <FormField.Input
                                                    label="발행일"
                                                    id="publishedDate"
                                                    value={utilizationmapsData.publishedDate ? new Date(utilizationmapsData.publishedDate).toISOString().split('T')[0] : ''}
                                                    required
                                                    readOnly
                                                />

                                                <FormField.Select
                                                    label="카테고리"
                                                    name="subCodeId"
                                                    options={subCodeList.map((code) => ({
                                                        label: code.codeKrName,
                                                        value: code.codeId,
                                                    }))}
                                                    value={detailFormData.subCodeId}
                                                    onChange={(value) => {
                                                        setUtilizationmapsData((prev) => ({
                                                            ...prev,
                                                            subCodeId: Number(value),
                                                        }));
                                                        setValue('subCodeId', Number(value));
                                                    }}
                                                    error={errors.subCodeId?.message}
                                                    placeholder="카테고리 선택"
                                                    required
                                                />
                                                <FormField.Input
                                                    label="제목"
                                                    id="title"
                                                    type="text"
                                                    placeholder="제목"
                                                    maxLength={300}
                                                    value={detailFormData.title}
                                                    onChange={(e) => {
                                                        handleInputChange(e);
                                                        setValue('title', e.target.value);
                                                    }}
                                                    error={errors.title?.message}
                                                    required
                                                />
                                                <FormField.Input
                                                    label="저자"
                                                    id="writer"
                                                    type="text"
                                                    placeholder="저자"
                                                    maxLength={200}
                                                    value={detailFormData.writer}
                                                    onChange={(e) => {
                                                        handleInputChange(e);
                                                        setValue('writer', e.target.value);
                                                    }}
                                                    error={errors.writer?.message}
                                                    required
                                                />
                                                <FormField.Input
                                                    label="소속"
                                                    id="department"
                                                    type="text"
                                                    placeholder="소속"
                                                    maxLength={200}
                                                    value={detailFormData.department}
                                                    onChange={(e) => {
                                                        handleInputChange(e);
                                                        setValue('department', e.target.value);
                                                    }}
                                                    error={errors.department?.message}
                                                    required
                                                />
                                                <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-start sm:gap-5 md:gap-10">
                                                    <label htmlFor="image" className="w-full shrink-0 pt-2 text-center sm:w-24 sm:text-left">
                                                        대표이미지
                                                        <span className="ml-1 text-red-500">*</span>
                                                    </label>
                                                    <div className="flex grow flex-col gap-2">
                                                        {/* 파일 선택 영역 */}
                                                        <div className="gap flex">
                                                            <div className="flex grow">
                                                                <FileAttachmentButton text="파일선택" onClick={handleUploadClick} />
                                                                <input
                                                                    {...register('file')}
                                                                    ref={(e) => {
                                                                        register('file').ref(e);
                                                                        fileInputRef.current = e;
                                                                    }}
                                                                    type="file"
                                                                    className="hidden"
                                                                    onChange={handleFileChange}
                                                                    accept=".pdf, .docx"
                                                                />
                                                                <input
                                                                    type="text"
                                                                    placeholder="현재 등록된 파일이 없습니다."
                                                                    value={file ? file.name : detailFormData?.fileName || '선택된 파일이 없습니다.'}
                                                                    readOnly
                                                                    className={`form-input rounded-md ${errors.file ? 'border-red-500' : ''}`}
                                                                />
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-danger shrink-0 rounded-md"
                                                                    onClick={() => {
                                                                        handleRemoveFile();
                                                                        if (fileInputRef.current) {
                                                                            fileInputRef.current.value = '';
                                                                        }
                                                                        setDetailFormData((prev) => ({
                                                                            ...prev,
                                                                            fileName: '',
                                                                        }));
                                                                        if (isEditDetail) {
                                                                            setDetailFormData((prev) => ({
                                                                                ...prev,
                                                                                fileName: '',
                                                                            }));
                                                                        } else {
                                                                            setDetailFormData((prev) => ({
                                                                                ...prev,
                                                                                fileName: '',
                                                                            }));
                                                                        }
                                                                    }}
                                                                >
                                                                    파일삭제
                                                                </button>
                                                            </div>
                                                        </div>{' '}
                                                        <div className="items-center justify-between gap-5 text-xs text-red-600 sm:flex md:gap-10">
                                                            * 첨부파일 용량제한 : 700Mb 이하 &nbsp; &nbsp; * 첨부파일을 다시 올릴 경우, 신규 파일로 대체됩니다
                                                        </div>
                                                        {errors.file && <span className="text-sm text-red-500">{errors.file.message}</span>}
                                                    </div>
                                                </div>

                                                <div className="mt-4 flex justify-end gap-2">
                                                    {isEditDetail ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" />}
                                                    <ListFormButton type="button" onClick={() => setShowDialogDetail(false)} text={isEditDetail ? '목록' : '취소'} />
                                                    <DeleteFormButton type="button" onClick={() => setIsDeleteModalOpen(true)} />
                                                </div>
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreateDetailsUtilizationmaps} type="create" />
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateDetailsUtilizationmaps} type="update" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteDetailsUtilizationmaps} type="delete" />
            </div>
        </>
    );
};

export default UtilizationMapDetail;
