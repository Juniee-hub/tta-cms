'use client';

import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import IconDownload from '@/components/icon/icon-download';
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
import { DataTableColumn } from 'mantine-datatable';
import { useRouter } from 'next/navigation';
import { Fragment, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';
import { EditButton, DeleteButton, UnderlineButton } from '@/components/common/datatable/button';
import { PreviouslyButton } from '@/components/common/button/form';
import { IconSelector } from '@/components/common/icon/icon-selector';
import LoadingDialog from '@/components/common/form/Loading';
import { PdfViewer } from '@/components/common/PDFViewer/PdfViewer';
import { useDownloadController, DownloadManager } from '@/components/common/download/download-controller';
import { format } from 'date-fns';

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
    const [selectedPdfId, setSelectedPdfId] = useState<number>(0);
    const [isOpenPDF, setIsOpenPDF] = useState(false);
    const [isEditDetail, setIsEditDetail] = useState(false);
    const [file, setFile] = useState<File[]>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);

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

    const [mainCodeList, setMainCodeList] = useState<CodeIdResponse>([]);
    const [subCodeList, setSubCodeList] = useState<CodeIdResponse>([]);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);
    const [detailIdDel, setDetailIdDel] = useState<number>();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [downloadProgress, setDownloadProgress] = useState(0);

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
        setDetailFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const fetchDetails = async (page: number, searchType = searchtype, keyword = search) => {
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
            console.log('Error fetching details:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchDetails(page);
    }, []);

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
            console.log('Error fetching roadmaps:', error);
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
            console.log('Error fetching roadmaps:', error);
        }
    };

    useEffect(() => {
        fetchDetails(page);
    }, [page]);

    useEffect(() => {
        fetchData();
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
        router.push('/apps/utilization-map');
    };

    const handleRemoveFile = () => {
        setFile([]);
        setDetailFormData((prev) => ({
            ...prev,
            fileName: null,
        }));
        setValue('file', []);
    };

    const openEditDialogDetail = async (row: any) => {
        setDetailFormData(defaultDetailFormData);
        try {
            const data = await getDetailUtilizationmaps({ detailId: row.detailId });

            setDetailFormData((prev) => ({
                ...prev,
                ...data,
            }));

            if (data.fileName) {
                setFile([{ name: data.fileName, fileId: 1}] as any[]); // default fileId: formdata만들때 처리용
            }

            reset({
                ...data,
                masterId: masterId,
                title: data.title ?? '',
                subCodeId: data.subCodeId,
                writer: data.writer ?? '',
                department: data.department ?? '',
                file: [],
            });

            setIsEditDetail(true);
            setShowDialogDetail(true);
            setValue('subCodeId', data.subCodeId);
        } catch (error) {
            console.log('Error fetching details:', error);
        }
    };

    const handleRegisterClickDetail = () => {
        setFile([]);
        setValue('file', []);
        reset(defaultDetailFormData);
        setDetailFormData({
            ...defaultDetailFormData,
            version: Number(params.id.split('-')[1]) || 0,
            fileName: null,
        });
        setIsEditDetail(false);
        setShowDialogDetail(true);
    };

    const handleCreateDetailsUtilizationmaps = async () => {
        
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const reqDTO = {
            masterId: masterId,
            title: detailFormData.title,
            subCodeId: detailFormData.subCodeId,
            writer: detailFormData.writer,
            department: detailFormData.department,
        };

        try {
            await postCreateDetailUtilizationmaps(file, reqDTO);
            await fetchDetails(page);
        } catch (error) {
            console.log('Error creating details:', error);
        }

        handleCloseModal();
        setIsLoading(false);
    };

    const handleUpdateDetailsUtilizationmaps = async () => {

        setIsUpdateModalOpen(false);
        setIsLoading(true);

        const reqDTO = {
            detailId: detailFormData.detailId,
            title: detailFormData.title,
            writer: detailFormData.writer,
            department: detailFormData.department,
            subCodeId: detailFormData.subCodeId,
        };

        try {
            await postUpdateDetailUtilizationmaps(file, reqDTO);
            await fetchDetails(page);
        } catch (error) {
            console.log('Error updating details:', error);
        }

        handleCloseModal();
        setIsLoading(false);
    };

    const handleDeleteDetailsUtilizationmaps = async () => {
        setIsDeleteModalOpen(false);
        if (!detailIdDel) return;
        setIsLoading(true);

        try {
            await deleteDetailsUtilizationmaps({ detailId: detailIdDel });
            await fetchDetails(page);
        } catch (error) {
            console.log('Error deleting details:', error);
        }

        handleCloseModal();
        setIsLoading(false);
    };

    const handleDownloadClick = async (row: UtilizationmapsDetails) => {
        let downloadId: number = 0;
        let filename: string = row.fileName || '';
        try {
            const { downloadId: id, controller } = addDownload(row.detailId, filename);
            downloadId = id;

            const response = await UtilizationPDFDownload(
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
            setSelectedPdfId(detailId);
            setIsOpenPDF(true);
        } catch (error) {
            console.log('PDF 보기 오류:', error);
        }
    };

    const handleCloseModal = () => {
        setShowDialogDetail(false);
        setTimeout(() => {
            handleResetForm();
            setFile([]);
        }, 200);
    };

    const handleResetForm = () => {
        setDetailFormData(defaultDetailFormData);
        setFile([]);
        setValue('file', []);
        reset(defaultDetailFormData);
        setIsEditDetail(false);
    };

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };

        if (page === 1) {
            fetchDetails(page);
        } else {
            setPage(1);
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
            render: ({ version }) => `${version}`,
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
            render: ({ publishedDate }) => <div className="text-center">{format(new Date(publishedDate), 'yyyy-MM-dd')}</div>,
        },
        {
            accessor: 'writer',
            title: '저자',
            width: 150,
            textAlign: 'center',
            render: ({ writer }) => <div className="text-center">{writer}</div>,
        },
        {
            accessor: 'downloadCount',
            title: '다운로드 횟수',
            width: 200,
            textAlign: 'center',
            render: ({ downloadCount }) => <div className="text-center">{downloadCount}</div>,
        },
        {
            accessor: 'pdf',
            title: 'PDF 보기',
            width: 100,
            textAlign: 'center',
            render: ({ detailId, fileName }) => (
                <div className="flex justify-center">
                    <button onClick={() => handlePDFView(detailId)}>
                        <IconSelector filename={`${fileName}.pdf`} height={25} width={25}/>
                    </button>
                </div>
            ),
        },
        {
            accessor: 'pdfDownload',
            title: '파일 다운로드',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex cursor-pointer justify-center">
                    {row.detailId && row.fileDownloadApi && (
                        <div onClick={() => handleDownloadClick(row)}>
                            <IconDownload />
                        </div>
                    )}
                </div>
            ),
        },
        {
            accessor: 'action',
            title: '관리',
            width: 150,
            render: (row: any) => (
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
                            openEditDialogDetail(row);
                            }} 
                        text='수정'
                    />
                </div>
            ),
            textAlign: 'center',
        },
    ] as DataTableColumn<UtilizationmapsDetails>[];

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

                <DataTableWrapper data={utilizationmapsDetails} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

                <PdfViewer
                    open={isOpenPDF}
                    onOpenChange={setIsOpenPDF}
                    fileId={selectedPdfId}
                    API_Function={UtilizationPDFViewer}
                />

                <Transition appear show={showDialogDetail} as={Fragment}>
                    <Dialog
                        as="div"
                        open={showDialogDetail}
                        onClose={handleCloseModal}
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

                                        <ModalCloseButton handleCloseModal={handleCloseModal} />

                                        <ModalTitle title={isEditDetail ? '활용맵 하위 컨텐츠 수정' : '활용맵 하위 컨텐츠 등록'} />

                                        <form onSubmit={onSubmit}>
                                            <FormField.Input
                                                label="버전"
                                                id="version"
                                                value={detailFormData.version}
                                                required
                                                readOnly
                                                count={false}
                                            />

                                            {/* <FormField.Input
                                                label="발행일"
                                                id="publishedDate"
                                                value={utilizationmapsData.publishedDate ? detailFormData.publishedDate.split('T')[0] : ''}
                                                required
                                                readOnly={true}
                                                count={false}
                                            /> */}

                                            <FormField.Select
                                                label="카테고리"
                                                name="subCodeId"
                                                options={subCodeList.map((code) => ({
                                                    label: code.codeKrName,
                                                    value: code.codeId,
                                                }))}
                                                value={detailFormData.subCodeId}
                                                onChange={(value) => {
                                                    setDetailFormData((prev) => ({
                                                        ...prev,
                                                        subCodeId: Number(value),
                                                        subCodeNameKr: subCodeList.find((code) => code.codeId === Number(value))?.codeKrName || '',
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
                                                maxLength={200}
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
                                                <ListFormButton type="button" 
                                                    onClick={handleCloseModal}
                                                    text={isEditDetail ? '목록' : '취소'}
                                                />
                                                {isEditDetail ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" />}
                                            </div>
                                        </form>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreateDetailsUtilizationmaps} type="create" />
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateDetailsUtilizationmaps} type="update" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteDetailsUtilizationmaps} type="delete" />

                <LoadingDialog isLoading={isLoading} downloadProgress={downloadProgress} />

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

export default UtilizationMapDetail;
