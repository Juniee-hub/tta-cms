'use client';
import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { EditButton, DeleteButton, UnderlineButton } from '@/components/common/datatable/button';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import IconDownload from '@/components/icon/icon-download';
import { useApiPortals } from '@/services/icts';
import { CreateCmsRoadmapDetailSchema, CreateCmsRoadmapDetailType, UpdateCmsRoadmapDetailSchema, UpdateCmsRoadmapDetailType } from '@/types/apps/roadmap-strategymap/detail/schema';
import { CodeIdResponse, RoadmapsDetails } from '@/types/icts/types';
import { RoadmapDetailsCreateDTORequest } from '@/types/parameters';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { Fragment, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { DataTableColumn } from 'mantine-datatable';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';
import { PreviouslyButton } from '@/components/common/button/form';
import { IconSelector } from '@/components/common/icon/icon-selector';
import LoadingDialog from '@/components/common/form/Loading';
import { PdfViewer } from '@/components/common/PDFViewer/PdfViewer';
import { useDownloadController, DownloadManager } from '@/components/common/download/download-controller';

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
    fileName: string | null;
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
    const [isOpenPDF, setIsOpenPDF] = useState(false);
    const [selectedPdfId, setSelectedPdfId] = useState<number>(0);
    const [file, setFile] = useState<File[]>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [downloadingFileName, setDownloadingFileName] = useState<string>('');
    const [downloadProgress, setDownloadProgress] = useState(0);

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
    const [isLoading, setIsLoading] = useState(false);

    // API Hooks
    const { 
        getDetailsRoadmaps, 
        getDetailRoadmap, 
        getRoadmapCodedId, 
        postCreateRoadmapsDetails, 
        postUpdateRoadmapsDetails, 
        postDeleteRoadmapsDetails, 
        RoadmpaPDFViewer, 
        RoadmpaPDFDownload 
    } = useApiPortals();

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

    const {
        downloads,
        isDownloadManagerOpen,
        setIsDownloadManagerOpen,
        addDownload,
        updateDownloadProgress,
        completeDownload,
        cancelDownload,
        setDownloadError,
        removeDownload,
        clearCompletedDownloads,
    } = useDownloadController();

    const onSubmit = handleSubmit((data) => {
        if (isDeleteModalOpen) {
            setIsDeleteModalOpen(true);
        } else if (isEditDetail) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    }, (error) => {
        console.log(error);
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormDataDetails((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleSetCloseModal = () => {
        setShowDialogDetail(false);
        setTimeout(() => {
            resetFormData();
        }, 200);
    };

    const resetFormData = () => {
        setFile([]);
        setIsEditDetail(false);
        setFormDataDetails(defaultFormDataDetails);
        reset(defaultFormDataDetails);
        setValue('file', []);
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
            console.log('Error fetching details:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchDetailRoadmaps(pageDetail);
    }, []);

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
            console.log('Error fetching roadmaps:', error);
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
            console.log('Error fetching roadmaps:', error);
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
        setIsEditDetail(true);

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

            if (response.fileName) {
                setFile([{ name: response.fileName, fileId: 1}] as any[]); // default fileId: formdata만들때 처리용
            }
            
            reset({
                masterId: masterId,
                title: response.title ?? '',
                subCodeId: response.subCodeId,
                writer: response.writer ?? '',
                department: response.department ?? '',
                file: [],
            });

            setSelectedDate(new Date(response.publishedDate || new Date()));
            setValue('subCodeId', response.subCodeId);
            
            setShowDialogDetail(true);
        } catch (error) {
            console.log('Error fetching details:', error);
        }
    };

    const handleRegisterClickDetail = () => {
        setIsEditDetail(false);
        setFile([]);
        setValue('file', []);
        reset(defaultFormDataDetails);
        setFormDataDetails({
            ...defaultFormDataDetails,
            version: Number(params.id.split('-')[1]) || 0,
            fileName: null,
        });
        setSelectedDate(undefined);
        setShowDialogDetail(true);
    };

    const handleBack = () => {
        window.location.href = '/apps/roadmap-strategymap';
    };

    const handleDownloadClick = async (row: RoadmapsDetails) => {
        let downloadId: number = 0;
        let filename: string = row.fileName || '';
        try {
            const { downloadId: id, controller } = addDownload(row.detailId, filename);
            downloadId = id;

            const response = await RoadmpaPDFDownload(
                row.detailId, 
                (progress) => updateDownloadProgress(downloadId, progress),
                controller.signal
            );

            const blob = new Blob([response.data], { type: 'application/pdf' });
            if (!filename) {
                filename = response.filename || 'download.pdf';
            }
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = filename;
            
            document.body.appendChild(link);
            link.click();
            
            completeDownload(downloadId);

            setTimeout(() => {
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
            }, 100);
        } catch (error) {
            if (error instanceof Error && error.name === 'AbortError') {
                console.log('Download cancelled');
            } else {
                console.log('PDF 다운로드 오류:', error);
                if (downloadId) {
                    setDownloadError(downloadId);
                }
            }
        }
    };

    const handlePDFView = async (detailId: number) => {
        try {
            setIsOpenPDF(true);
            setSelectedPdfId(detailId);
        } catch (error) {
            console.log('PDF 보기 오류:', error);
        }
    };

    const handleDeleteRoadmapsDetail = async () => {
        setIsDeleteModalOpen(false);
        if (!detailIdDel) return;
        setIsLoading(true);

        try {
            await postDeleteRoadmapsDetails({ detailId: detailIdDel });
            await fetchDetailRoadmaps(pageDetail);
        } catch (error) {
            console.log('Error deleting detail:', error);
        }

        handleSetCloseModal();
        setIsLoading(false);
    };

    const handleCreateDetail = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const reqDTO: RoadmapDetailsCreateDTORequest = formDataDetails;
        try {
            if (file) {
                console.log('reqDTO', reqDTO);
                await postCreateRoadmapsDetails(file, reqDTO);
                await fetchDetailRoadmaps(pageDetail);
            } else {
                console.log('File is not defined');
            }
        } catch (error) {
            console.log('Error creating detail:', error);
        }

        handleSetCloseModal();
        setIsLoading(false);
    };

    const handleEditRoadmapsDetail = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        const reqDTO = {
            detailId: formDataDetails.detailId,
            title: formDataDetails.title,
            writer: formDataDetails.writer,
            department: formDataDetails.department,
            subCodeId: formDataDetails.subCodeId,
        };

        try {
            if (file) {
                await postUpdateRoadmapsDetails(file, reqDTO);
                await fetchDetailRoadmaps(pageDetail);
            } else {
                console.log('File is not defined');
            }
        } catch (error) {
            console.log('Error updating detail:', error);
        }

        handleSetCloseModal();
        setIsLoading(false);
    };


    const handleRemoveFile = () => {
        setFile([]);
        setFormDataDetails((prev) => ({
            ...prev,
            fileName: null,
        }));
        setValue('file', []);
    };

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };

        if (pageDetail === 1) {
            fetchDetailRoadmaps(pageDetail);
        } else {
            setPageDetail(1);
        }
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

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'version',
            title: '버전',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: '제목',
            width: 350,
            textAlign: 'center',
            render: ({ title }) => (
                <div className="whitespace-pre-wrap break-keep text-left">
                    {title}
                </div>
            ),
        },
        {
            accessor: 'publishedDate',
            title: '발행일',
            width: 150,
            textAlign: 'center',
            render: ({ publishedDate }) => new Date(publishedDate).toISOString().slice(0, 7), // 'YYYY-MM' 형식
        },
        {
            accessor: 'writer',
            title: '저자',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'downloadCount',
            title: '다운수',
            width: 100,
            textAlign: 'center',
            render: ({ downloadCount }) => (downloadCount || 0).toLocaleString(),
        },
        {
            accessor: 'pdfViewer',
            title: 'PDF보기',
            width: 100,
            render: ({ detailId, fileName }) => (
                <div className="flex justify-center">
                    <button onClick={() => handlePDFView(detailId)}>
                        <IconSelector filename={`${fileName}.pdf`} height={25} width={25}/>
                    </button>
                </div>
            ),
            textAlign: 'center',
        },
        {
            accessor: 'pdfDownload',
            title: '파일 다운로드',
            width: 150,
            render: (row) => (
                <div className="flex cursor-pointer justify-center">
                    {row.detailId && row.fileDownloadApi && (
                        <div onClick={() => handleDownloadClick(row)}>
                            <IconDownload />
                        </div>
                    )}
                </div>
            ),
            textAlign: 'center',
        },
        {
            accessor: 'action',
            title: '관리',
            width: 150,
            render: (row: RoadmapsDetails) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        onClick={() => {
                            setDetailIdDel(row.detailId);
                            setIsDeleteModalOpen(true);
                        }}
                        text='삭제'
                    />
                    <EditButton
                        onClick={() => {
                            handleEditClickDetail(row);
                            }} 
                        text='수정'
                    />
                </div>
            ),
            textAlign: 'center',
        },
    ] as DataTableColumn<RoadmapsDetails>[];

    return (
        <>
            <div className="panel mt-0">
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}
                    additionalComponent={
                        <div className="flex items-center gap-2">
                            <PreviouslyButton text="이전으로" onClick={handleBack} />
                            <RegisterButton onClick={handleRegisterClickDetail} />
                        </div>
                    }
                >
                    <SearchConditionFilter
                        label="검색 조건"
                        searchType={filters.searchType}
                        keyword={filters.keyword}
                        options={cols}
                        onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                        onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <DataTableWrapper data={detailRecords} columns={columns} totalRecords={totalRecords} page={pageDetail} pageSize={pageSizeDetail} onPageChange={setPageDetail} />

                <PdfViewer
                    open={isOpenPDF}
                    onOpenChange={setIsOpenPDF}
                    fileId={selectedPdfId}
                    API_Function={RoadmpaPDFViewer}
                />

                <Transition appear show={showDialogDetail} as={Fragment}>
                    <Dialog
                        as="div"
                        open={showDialogDetail}
                        onClose={handleSetCloseModal}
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
                                    <Dialog.Panel className="panel w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalTitle title={isEditDetail ? '로드맵/전략맵 하위 컨텐츠 수정' : '로드맵/전략맵 하위 컨텐츠 등록'} />
                                        
                                        <ModalCloseButton handleCloseModal={handleSetCloseModal} />
                                        
                                        <div className="">
                                            <form onSubmit={onSubmit}>
                                                
                                                <FormField.Input
                                                    label="버전"
                                                    id="version"
                                                    value={isEditDetail ? formDataDetails.version : new Date().getFullYear() + 1}
                                                    required
                                                    readOnly
                                                    count={false}
                                                />
                                                
                                                <FormField.Input
                                                    label="발행일"
                                                    id="publishedDate"
                                                    value={new Date(formDataDetails.publishedDate).toISOString().split('T')[0]}
                                                    required
                                                    readOnly
                                                    count={false}
                                                />

                                                <FormField.Input
                                                    label="제목"
                                                    id="title"
                                                    type="text"
                                                    // placeholder="제목"
                                                    maxLength={200}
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
                                                            subCodeId: Number(value),
                                                            subCodeNameKr: subCodeList.find((code) => code.codeId === Number(value))?.codeKrName || '',
                                                        }));
                                                        setValue('subCodeId', Number(value));
                                                    }}
                                                    error={errors.subCodeId?.message}
                                                    // placeholder="카테고리 선택"
                                                    required
                                                />

                                                <FormField.Input
                                                    label="저자"
                                                    id="writer"
                                                    type="text"
                                                    maxLength={200}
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
                                                    maxLength={200}
                                                    value={formDataDetails.department}
                                                    onChange={(e) => {
                                                        handleInputChange(e);
                                                        setValue('department', e.target.value);
                                                    }}
                                                    error={errors.department?.message}
                                                    required
                                                />
                                                    
                                                <FormField.FileAttachmentForm
                                                    label="PDF파일"
                                                    files={file}
                                                    setFiles={setFile}
                                                    activeDeleteFile={activeDeleteFile}
                                                    setActiveDeleteFile={setActiveDeleteFile}
                                                    handleSetFileDeleteIds={handleRemoveFile}
                                                    required={true}
                                                    onlyOneFile={true}
                                                    accept=".pdf"
                                                    setValue={setValue}
                                                    setValueParameterName="file"
                                                    register={register}
                                                    error={errors.file?.message}
                                                />

                                                <div className="mt-4 flex justify-end gap-2">
                                                    <ListFormButton type="button" onClick={handleSetCloseModal} text={isEditDetail ? '목록' : '취소'} />
                                                    {isEditDetail ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit"/>}
                                                    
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

                <LoadingDialog 
                    isLoading={isLoading} 
                    downloadProgress={downloadProgress}
                />

                <DownloadManager
                    downloads={downloads}
                    isOpen={isDownloadManagerOpen}
                    onToggle={() => setIsDownloadManagerOpen(!isDownloadManagerOpen)}
                    onCancel={cancelDownload}
                    onRemove={removeDownload}
                    onClearCompleted={clearCompletedDownloads}
                />
            </div>
        </>
    );
};

export default RoadmapStrategyMapDetail;
