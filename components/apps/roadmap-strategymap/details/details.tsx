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
import { CreateCmsRoadmapDetailSchema, CreateCmsRoadmapDetailType, UpdateCmsRoadmapDetailSchema, UpdateCmsRoadmapDetailType } from '@/types/apps/roadmap-strategymap/detail/schema';
import { CodeIdResponse, RoadmapsDetails } from '@/types/icts/types';
import { RoadmapDetailsCreateDTORequest } from '@/types/parameters';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

// Types
interface RoadmapsDetailsDTO {
    masterId: number;
    version?: number;
    detailId: number;
    publishedDate: string;
    title: string;
    subCodeId: number;
    subCodeNameKr: string;
    writer: string;
    department: string;
    fileName: string;
}

interface RoadmapsDetailsRequest {
    masterId: number;
    searchType: string;
    keyword: string;
}

interface RoadmapsDetailRequest {
    detailId: number;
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

const RoadmapStrategyMapDetail = ({ params }: { params: { id: string } }) => {
    // Redux
    // const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // States
    const [pageDetail, setPageDetail] = useState(1);
    const [pageSizeDetail, setPageSizeDetail] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [detailRecords, setDetailRecords] = useState<RoadmapsDetails[]>([]);
    const [totalpage, setTotalpage] = useState<number>(0);
    const [searchDetail, setSearchDetail] = useState('');
    const [searchtypeDetail, setSearchTypeDetail] = useState('title');
    const [showDialogDetail, setShowDialogDetail] = useState(false);
    const [isEditDetail, setIsEditDetail] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [file, setFile] = useState<File | null | undefined>(undefined);
    const [isOpenPDF, setIsOpenPDF] = useState(false);
    const [selectedPdfUrl, setSelectedPdfUrl] = useState('');

    // Refs
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const masterId = parseInt(params.id.split('-')[0]);

    // Form Data
    const defaultFormDataDetails: RoadmapsDetailsDTO & { version: number } = {
        masterId: masterId,
        version: 0,
        detailId: 0,
        publishedDate: new Date().toISOString(),
        title: '',
        subCodeId: 0,
        subCodeNameKr: '',
        writer: '',
        department: '',
        fileName: '',
    };

    const [formDataDetails, setFormDataDetails] = useState(defaultFormDataDetails);
    const [mainCodeList, setMainCodeList] = useState<CodeIdResponse>([]);
    const [subCodeList, setSubCodeList] = useState<CodeIdResponse>([]);
    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const [detailIdDel, setDetailIdDel] = useState<number>();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    // API Hooks
    const { getDetailsRoadmaps, getDetailRoadmap, getRoadmapCodedId, postCreateRoadmapsDetails, postUpdateRoadmapsDetails, postDeleteRoadmapsDetails, RoadmpaPDFViewer, RoadmpaPDFDownload } =
        useApiPortals();

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
        register,
    } = useForm<CreateCmsRoadmapDetailType | UpdateCmsRoadmapDetailType>({
        resolver: zodResolver(isEditDetail ? (UpdateCmsRoadmapDetailSchema as any) : (CreateCmsRoadmapDetailSchema as any)),
        defaultValues: defaultFormDataDetails,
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
        setFormDataDetails((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    // Functions
    const fetchDetailRoadmaps = async (page: number, searchType = searchtypeDetail, keyword = searchDetail) => {
        setDetailRecords([]);

        if (keyword === null) {
            setSearchTypeDetail('');
        }

        const requestData: RoadmapsDetailsRequest = {
            masterId: masterId,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const response = await getDetailsRoadmaps(requestData, page - 1, pageSizeDetail);
            const sortedResponse = response.content.map((data, index) => ({
                ...data,
                order: response.totalElements - (page - 1) * pageSizeDetail - index,
            }));

            setDetailRecords(sortedResponse);
            setTotalRecords(response.totalElements);
            setTotalpage(response.totalPages);
        } catch (error) {
            console.error('Error fetching details:', error);
        }
    };

    useEffect(() => {
        fetchDetailRoadmaps(pageDetail);
    }, [pageDetail]);

    const fetchMainCodeList = async () => {
        const requestData = {
            upCodeId: 155,
        };

        try {
            const data = await getRoadmapCodedId(requestData);
            setMainCodeList(data);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        }
    };

    useEffect(() => {
        fetchMainCodeList();
    }, []);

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
            const data = await getRoadmapCodedId(requestData);
            setSubCodeList(data);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        }
    };

    useEffect(() => {
        if (formDataDetails.version) {
            fetchSubCodeList(formDataDetails.version);
        } else {
            setSubCodeList([]);
        }
    }, [formDataDetails.version]);

    // Event Handlers
    const handleEditClickDetail = async (record: RoadmapsDetails) => {
        setFormDataDetails(defaultFormDataDetails);

        const requestData: RoadmapsDetailRequest = {
            detailId: record.detailId,
        };

        try {
            const response = await getDetailRoadmap(requestData);

            const filteredResponse = Object.fromEntries(Object.entries(response).filter(([key, value]) => value !== null && value !== undefined));

            setFormDataDetails((prev) => ({
                ...prev,
                ...filteredResponse,
            }));
            reset({
                masterId: masterId,
                title: response.title ?? '',
                subCodeId: response.subCodeId,
                writer: response.writer ?? '',
                department: response.department ?? '',
                file: null,
            });

            setSelectedDate(new Date(response.publishedDate || new Date()));

            setIsEditDetail(true);
            setShowDialogDetail(true);
            setValue('subCodeId', response.subCodeId);
            setValue('file', response.fileName ? response.fileName : null, { shouldValidate: true });
        } catch (error) {
            console.error('Error fetching details:', error);
        }
    };

    const handleRegisterClickDetail = () => {
        setFile(undefined);
        setValue('file', undefined);
        reset(defaultFormDataDetails);
        setFormDataDetails((prev) => ({
            ...prev,
            version: Number(params.id.split('-')[1]) || 0,
        }));
        setSelectedDate(undefined);
        setIsEditDetail(false);
        setShowDialogDetail(true);
    };

    const handleBack = () => {
        window.location.href = '/apps/roadmap-strategymap';
    };

    const handleDownloadClick = async (detailId: number) => {
        try {
            const response = await RoadmpaPDFDownload(detailId);

            let filename = 'download.pdf';

            try {
                const detailInfo = await getDetailRoadmap({ detailId: detailId });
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
            const response = await RoadmpaPDFViewer(detailId);
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            setSelectedPdfUrl(url);
            setIsOpenPDF(true);
        } catch (error) {
            console.error('PDF 보기 오류:', error);
        }
    };

    const handleDeleteRoadmapsDetail = async () => {
        if (!detailIdDel) return;
        try {
            await postDeleteRoadmapsDetails({ detailId: detailIdDel });
            setIsDeleteModalOpen(false);
            setShowDialogDetail(false);
        } catch (error) {
            console.error('Error deleting detail:', error);
            setShowDialogDetail(false);
        }
    };

    const handleCreateDetail = async () => {
        const reqDTO: RoadmapDetailsCreateDTORequest = formDataDetails;
        try {
            if (file) {
                const response = await postCreateRoadmapsDetails(file, reqDTO);
            } else {
                console.error('File is not defined');
            }
            await fetchDetailRoadmaps(pageDetail);
            setShowDialogDetail(false);
            setIsCreateModalOpen(false);
        } catch (error) {
            console.error('Error creating detail:', error);
            setShowDialogDetail(false);
        }
    };

    const handleEditRoadmapsDetail = async () => {
        const reqDTO = {
            detailId: formDataDetails.detailId,
            title: formDataDetails.title,
            writer: formDataDetails.writer,
            department: formDataDetails.department,
            subCodeId: formDataDetails.subCodeId,
        };

        try {
            if (file) {
                const response = await postUpdateRoadmapsDetails(file, reqDTO);
            } else {
                console.error('File is not defined');
            }
            setShowDialogDetail(false);
            fetchDetailRoadmaps(pageDetail);
            setIsUpdateModalOpen(false);
        } catch (error) {
            console.error('Error updating detail:', error);
            setShowDialogDetail(false);
        }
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
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    useEffect(() => {
        fetchDetailRoadmaps(pageDetail);
    }, [pageDetail]);

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };
        fetchDetailRoadmaps(pageDetail);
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
        fetchDetailRoadmaps(pageDetail);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchDetailRoadmaps(pageDetail);
            setResetfilters(false);
        }
    }, [resetfilters]);

    return (
        <>
            <div className="panel mt-6">
                <div className="mb-5 flex items-center">
                    <button
                        type="button"
                        className=" btn btn-outline-dark text-nowrap"
                        onClick={() => {
                            handleBack();
                        }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-arrow-left-short" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5" />
                        </svg>
                        <span>이전으로</span>
                    </button>
                </div>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <ButtonFilter
                        label="배너그룹"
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
                            fetchDetailRoadmaps(pageDetail);
                        }}
                    />
                    <TextFilter label="제목" value={filters.keyword} onChange={(value) => setFilters({ ...filters, keyword: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>
                <RegisterButton onClick={handleRegisterClickDetail} />

                <DataTable<RoadmapsDetails>
                    className="table-hover whitespace-nowrap"
                    withTableBorder={true}
                    withColumnBorders
                    striped
                    highlightOnHover
                    records={detailRecords}
                    noRecordsText="등록된 데이터가 없습니다."
                    columns={[
                        {
                            accessor: 'rowNum',
                            title: 'NO',
                            width: 120,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'version',
                            title: '버전',
                            width: 120,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'title',
                            title: <div style={{ textAlign: 'center' }}>제목</div>,
                            width: 400,
                            render: (row: RoadmapsDetails) => (
                                <div
                                    className="cursor-pointer whitespace-normal break-words text-primary hover:text-blue-600"
                                    onClick={() => {
                                        handleEditClickDetail(row);
                                        setDetailIdDel(row.detailId);
                                    }}
                                >
                                    {row.title}
                                </div>
                            ),
                            textAlign: 'left',
                        },
                        {
                            accessor: 'publishedDate',
                            title: '발행일',
                            width: 120,
                            textAlign: 'center',
                            render: ({ publishedDate }) => new Date(publishedDate).toISOString().slice(0, 7), // 'YYYY-MM' 형식
                        },
                        {
                            accessor: 'writer',
                            title: '저자',
                            width: 120,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'downloadCount',
                            title: '다운수',
                            width: 120,
                            textAlign: 'center',
                            render: ({ downloadCount }) => (downloadCount || 0).toLocaleString(),
                        },
                        {
                            accessor: 'detailId',
                            title: 'PDF보기',
                            width: 120,
                            render: ({ detailId }) => (
                                <div className="flex justify-center">
                                    <button onClick={() => handlePDFView(detailId)}>
                                        <IconPdf />
                                    </button>
                                </div>
                            ),
                            textAlign: 'center',
                        },
                        {
                            accessor: 'detailId',
                            title: '파일',
                            width: 120,
                            render: ({ detailId }) => (
                                <div className="flex cursor-pointer justify-center" onClick={() => handleDownloadClick(detailId)}>
                                    <IconPdf />
                                </div>
                            ),
                            textAlign: 'center',
                        },
                    ]}
                    totalRecords={totalRecords}
                    recordsPerPage={pageSizeDetail}
                    page={pageDetail}
                    onPageChange={setPageDetail}
                    minHeight={250}
                    paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 [${pageDetail}/${totalpage}]`}
                    paginationWithEdges
                    paginationActiveBackgroundColor="blue"
                    getPaginationControlProps={(control) => ({
                        onClick: () => {
                            if (control === 'first') setPageDetail(1);
                            else if (control === 'last') setPageDetail(Math.ceil(totalRecords / pageSizeDetail));
                            else if (control === 'previous') setPageDetail(pageDetail - 1);
                            else if (control === 'next') setPageDetail(pageDetail + 1);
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
                                                <iframe src={selectedPdfUrl} width="100% " height="100%" style={{ border: 'none' }} title="PDF Viewer" />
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
                            setFormDataDetails(defaultFormDataDetails);
                            setFile(null);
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
                                                setFormDataDetails(defaultFormDataDetails);
                                                setFile(null);
                                            }}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                            {isEditDetail ? '로드맵/전략맵 하위 컨텐츠 상세' : '로드맵/전략맵 하위 컨텐츠 등록'}
                                        </div>
                                        <div className="p-5 sm:p-8">
                                            <form onSubmit={onSubmit}>
                                                <FormField.Input label="버전" id="version" value={isEditDetail ? formDataDetails.version : new Date().getFullYear() + 1} required readOnly />
                                                <FormField.Input label="발행일" id="publishedDate" value={new Date(formDataDetails.publishedDate).toISOString().split('T')[0]} required readOnly />

                                                <FormField.Input
                                                    label="제목"
                                                    id="title"
                                                    type="text"
                                                    placeholder="제목"
                                                    maxLength={300}
                                                    value={formDataDetails.title}
                                                    onChange={(e) => {
                                                        handleInputChange(e);
                                                        setValue('title', e.target.value);
                                                    }}
                                                    error={errors.title?.message}
                                                    required
                                                />
                                                <FormField.Select
                                                    label="카테고리"
                                                    name="subCodeId"
                                                    options={subCodeList.map((code) => ({
                                                        label: code.codeKrName,
                                                        value: code.codeId,
                                                    }))}
                                                    value={formDataDetails.subCodeId}
                                                    onChange={(value) => {
                                                        setFormDataDetails((prev) => ({
                                                            ...prev,
                                                            mainCodeId: Number(value),
                                                        }));
                                                        setValue('subCodeId', Number(value));
                                                    }}
                                                    error={errors.subCodeId?.message}
                                                    placeholder="카테고리 선택"
                                                    required
                                                />

                                                <FormField.Input
                                                    label="저자"
                                                    id="writer"
                                                    type="text"
                                                    placeholder="TTA"
                                                    maxLength={100}
                                                    value={formDataDetails.writer}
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
                                                    placeholder="표준기획단"
                                                    maxLength={100}
                                                    value={formDataDetails.department}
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
                                                                    value={file ? file.name : formDataDetails?.fileName || '선택된 파일이 없습니다.'}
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
                                                                        setFormDataDetails((prev) => ({
                                                                            ...prev,
                                                                            fileName: '',
                                                                        }));
                                                                        if (isEditDetail) {
                                                                            setFormDataDetails((prev) => ({
                                                                                ...prev,
                                                                                fileName: '',
                                                                            }));
                                                                        } else {
                                                                            setFormDataDetails((prev) => ({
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

                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreateDetail} type="create" />
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleEditRoadmapsDetail} type="update" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteRoadmapsDetail} type="delete" />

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
        </>
    );
};

export default RoadmapStrategyMapDetail;
