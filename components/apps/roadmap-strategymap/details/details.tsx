'use client';
import { useEffect, useState, Fragment, useRef } from 'react';
import { useApiPortals } from '@/services/icts';
import { RoadmapsDetails, Roadmaps, CodeIdResponse } from '@/types/icts/types';
import { DataTable } from 'mantine-datatable';
import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';
import { Dialog, Transition } from '@headlessui/react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import 'flatpickr/dist/flatpickr.css';
import { RoadmapDetailsCreateDTORequest } from '@/types/parameters';
import { Korean } from "flatpickr/dist/l10n/ko.js";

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

const RoadmapStrategyMapDetail = ({ params }: { params: { id: string } }) => {
    // Redux
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // States
    const [pageDetail, setPageDetail] = useState(1);
    const [pageSizeDetail, setPageSizeDetail] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [detailRecords, setDetailRecords] = useState<RoadmapsDetails[]>([]);
    const [totalpage, setTotalpage] = useState<number>(0);
    const [searchDetail, setSearchDetail] = useState('');
    const [searchtypeDetail, setSearchTypeDetail] = useState('title');
    const [showDialogDetail, setShowDialogDetail] = useState(false);
    const [selectedRowDetail, setSelectedRowDetail] = useState<RoadmapsDetails | null>(null);
    const [isEditDetail, setIsEditDetail] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [file, setFile] = useState<any>(null);
    const [isOpenPDF, setIsOpenPDF] = useState(false);
    const [checkmodalDetail, setModalDetailCheck] = useState(false);
    const [deletemodeDetail, setDeleteModeDetail] = useState(false);
    const [createmodeDetail, setCreateModeDetail] = useState(false);
    const [selectedPdfUrl, setSelectedPdfUrl] = useState('');

    // Refs
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const masterId = parseInt(params.id);
    // Form Data
    const defaultFormDataDetails: RoadmapsDetailsDTO = {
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
    }

    const [formDataDetails, setFormDataDetails] = useState<RoadmapsDetailsDTO>(defaultFormDataDetails);
    const [mainCodeList, setMainCodeList] = useState<CodeIdResponse>([]);
    const [subCodeList, setSubCodeList] = useState<CodeIdResponse>([]);

    // API Hooks
    const {
        getDetailsRoadmaps,
        getDetailRoadmap,
        getRoadmapCodedId,
        postCreateRoadmapsDetails,
        postUpdateRoadmapsDetails,
        postDeleteRoadmapsDetails,
        RoadmpaPDFViewer,
        RoadmpaPDFDownload,
    } = useApiPortals();

    // Table Columns
    const cols = [
        { accessor: 'title', title: '제목' },
        { accessor: 'version', title: '버전' },
    ];

    // Functions
    const fetchDetailRoadmaps = async (page: number, searchType = searchtypeDetail, keyword = searchDetail) => {
        setModalDetailCheck(false);
        setDeleteModeDetail(false);
        setCreateModeDetail(false);
        setDetailRecords([]);

        if (keyword === null) {
            setSearchTypeDetail('');
        }

        const requestData: RoadmapsDetailsRequest = {
            masterId: masterId,
            searchType: searchType,
            keyword: keyword,
        };

        try {
            const response = await getDetailsRoadmaps(requestData, page - 1, pageSizeDetail);
            const sortedResponse = response.content
                .map((data, index) => ({
                    ...data,
                    order: response.totalElements - ((page - 1) * pageSizeDetail) - index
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

        const versionCode = mainCodeList.find(code => code.codeKrName === String(version))?.codeId;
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
            setFormDataDetails(prev => ({
                ...prev,
                ...Object.fromEntries(
                    Object.entries(response).filter(([key]) => response[key] != null)
                )
            }));
            setSelectedDate(new Date(record.publishedDate));
            setIsEditDetail(true);
            setShowDialogDetail(true);
        } catch (error) {
            console.error('Error fetching details:', error);
        }
    };

    const handleRegisterClickDetail = () => {
        setSelectedRowDetail(null);
        setSelectedDate(undefined);
        setIsEditDetail(false);
        setShowDialogDetail(true);
    };

    const handleFormChangeDetails = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormDataDetails((prev) => ({
            ...prev,
            [id]: value,
        }));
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
                type: 'application/pdf'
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

    const handleDeleteRoadmapsDetail = async (id: number) => {
        try {
            await postDeleteRoadmapsDetails({ detailId: id });
            setShowDialogDetail(false);
        } catch (error) {
            console.error('Error deleting detail:', error);
            setShowDialogDetail(false);
        }
    };

    const handleCreateDetail = async () => {
        const reqDTO: RoadmapDetailsCreateDTORequest = formDataDetails;
        try {
            const response = await postCreateRoadmapsDetails(file, reqDTO);
            await fetchDetailRoadmaps(pageDetail);
            setShowDialogDetail(false);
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
            subCodeId: formDataDetails.subCodeId
        };
        
        try {
            const response = await postUpdateRoadmapsDetails(file, reqDTO);
            setShowDialogDetail(false); 
            fetchDetailRoadmaps(pageDetail);
        } catch (error) {
            console.error('Error updating detail:', error);
            setShowDialogDetail(false);
        }
    };

    const handleConfirmDetailAction = async () => {
        try {
            if (deletemodeDetail) {
                await handleDeleteRoadmapsDetail(formDataDetails.detailId);
            } else if (createmodeDetail) {
                await handleCreateDetail();
            } else {
                await handleEditRoadmapsDetail();
            }
            setShowDialogDetail(false);
            setModalDetailCheck(false);
            setDeleteModeDetail(false);
            setCreateModeDetail(false);
            fetchDetailRoadmaps(pageDetail);
        } catch (error) {
            console.error('Error handling action:', error);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            if (selectedFile.type === 'application/pdf' || selectedFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
                setFile(selectedFile);
            } else {
                alert('PDF 또는 DOCX 파일만 업로드 가능합니다.');
                e.target.value = '';
            }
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

    return (
        <>
            <div className="panel mt-6">
                <div className="mb-5 flex items-center">
                    <button type="button" className=" btn btn-outline-dark text-nowrap" onClick={() => { handleBack() }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-arrow-left-short" viewBox="0 0 16 16">
                            <path
                                fillRule="evenodd"
                                d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5"
                            />
                        </svg>
                        <span>이전으로</span>
                    </button>
                </div>

                <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="text-sm text-gray-600">
                            총 {totalRecords}건 [{pageDetail}/{totalpage}페이지]
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <select
                            className="form-select border border-white-light dark:border-[#253b5c] rounded-md w-[80px] h-10 px-2 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark text-left pl-5"
                            value={pageSizeDetail}
                            onChange={(e) => {
                                setPageSizeDetail(Number(e.target.value));
                                setPageDetail(1);
                                fetchDetailRoadmaps(1, searchtypeDetail, searchDetail);
                            }}
                        >
                            {[10, 20, 30, 40, 50, 100].map((size) => (
                                <option key={size} value={size}>
                                    {size}
                                </option>
                            ))}
                        </select>
                        <select
                            className="form-select border border-white-light dark:border-[#253b5c] rounded-md w-[120px] h-10 px-2 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                            value={searchtypeDetail}
                            onChange={(e) => setSearchTypeDetail(e.target.value)}
                        >
                            {cols.map((col, i) => (
                                <option key={i} value={col.accessor}>
                                    {col.title}
                                </option>
                            ))}
                        </select>

                        <div className="flex">
                            <input 
                                type="text" 
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none" 
                                placeholder="검색어 입력" 
                                value={searchDetail} 
                                onChange={(e) => setSearchDetail(e.target.value)} 
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        setPageDetail(1);
                                        fetchDetailRoadmaps(pageDetail, searchtypeDetail, searchDetail);
                                    }
                                }}
                            />

                            <button 
                                type="button" 
                                className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                onClick={() => { setPageDetail(1); fetchDetailRoadmaps(pageDetail, searchtypeDetail, searchDetail); }}
                            >
                                검색
                            </button>
                        </div>
                    </div>
                </div>

                <DataTable<RoadmapsDetails>
                    className="table-hover whitespace-nowrap"
                    withTableBorder={true}
                    withColumnBorders
                    striped
                    highlightOnHover
                    records={detailRecords}
                    columns={[
                        {
                            accessor: 'rowNum',
                            title: 'NO',
                            textAlign: 'center',
                        },
                        {
                            accessor: 'version',
                            title: 'Ver.',
                            textAlign: 'center',
                        },
                        {
                            accessor: 'title',
                            title: '제목',
                            render: (row: RoadmapsDetails) => (
                                <div
                                    className="cursor-pointer text-primary hover:text-blue-600"
                                    onClick={() => {
                                        handleEditClickDetail(row);
                                    }}
                                >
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
                            accessor: 'detailId',
                            title: 'PDF보기',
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
                />
                <div className="absolute bottom-7 right-5 items-center justify-end">
                    <button
                        type="button"
                        className=" btn btn-primary text-nowrap"
                        onClick={() => {
                            handleRegisterClickDetail();
                        }}
                    >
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
                                                <iframe 
                                                    src={selectedPdfUrl}
                                                    width="100% "
                                                    height="100%"
                                                    style={{ border: "none" }}
                                                    title="PDF Viewer"
                                            />
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={showDialogDetail} as={Fragment}>
                    <Dialog as="div" open={showDialogDetail} onClose={() => {
                        setShowDialogDetail(false);
                        setFormDataDetails(defaultFormDataDetails);
                        setFile(null);
                    }} className="relative z-50">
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
                                            <form>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        Ver.
                                                    </label>
                                                    <input
                                                        id="version"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder={`${new Date().getFullYear() + 1}`}
                                                        value={isEditDetail ? formDataDetails.version : new Date().getFullYear() + 1}
                                                        disabled
                                                    />
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="date" className="w-24 shrink-0 sm:w-32">
                                                        발행일
                                                    </label>
                                                    <Flatpickr
                                                        value={selectedDate || new Date()}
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
                                                        onChange={(date) => setSelectedDate(date[0])}
                                                        placeholder={new Date().toLocaleDateString('ko-KR', {
                                                            year: 'numeric',
                                                            month: '2-digit'
                                                        })}
                                                    />
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="title">
                                                        제목
                                                    </label>
                                                    <input
                                                        id="title"
                                                        type="text"
                                                        placeholder="제목을 입력하세요"
                                                        className="form-input"
                                                        value={formDataDetails.title}
                                                        onChange={handleFormChangeDetails}
                                                    />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
                                                        카테고리
                                                    </label>
                                                    <select 
                                                        className="form-select"
                                                        onChange={(e) => {
                                                            setFormDataDetails(prev => ({
                                                                ...prev,
                                                                subCodeId: Number(e.target.value)
                                                            }))
                                                        }}
                                                        value={formDataDetails.subCodeId}
                                                    >
                                                        <option value="" hidden={true}>카테고리 선택</option>
                                                        {subCodeList.map((code) => (
                                                            <option key={code.codeId} value={code.codeId}>
                                                                {code.codeKrName}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="writer">
                                                        저자
                                                    </label>
                                                    <input
                                                        id="writer"
                                                        type="text"
                                                        placeholder="저자를 입력하세요"
                                                        className="form-input"
                                                        value={formDataDetails.writer}
                                                        onChange={handleFormChangeDetails}
                                                    />
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="department">
                                                        소속
                                                    </label>
                                                    <input 
                                                        id="department" 
                                                        type="text" 
                                                        placeholder="표준기획단" 
                                                        className="form-input" 
                                                        value={formDataDetails.department}
                                                        onChange={handleFormChangeDetails}
                                                    />
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="attachment" className="w-24 shrink-0 sm:w-32">
                                                        첨부파일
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
                                                                value={file ? file.name : formDataDetails.fileName || ''}
                                                                readOnly
                                                                className={`form-input rounded-l-none ${(file || formDataDetails.fileName) && 'rounded-none'}`}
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
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3"
                                                        onClick={() => {
                                                            if (isEditDetail) {
                                                                handleEditRoadmapsDetail();
                                                            } else {
                                                                handleCreateDetail();
                                                            }
                                                            setFormDataDetails(defaultFormDataDetails);
                                                            setFile(null);
                                                        }}
                                                    >
                                                        {isEditDetail ? '수정' : '등록'}
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setShowDialogDetail(false)}>
                                                        {isEditDetail ? '목록' : '취소'}
                                                    </button>
                                                    {isEditDetail && (
                                                        <button
                                                            type="button"
                                                            className="btn btn-outline-danger mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3"
                                                            onClick={() => handleDeleteRoadmapsDetail(formDataDetails.detailId)}
                                                        >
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

                
                <Transition appear show={checkmodalDetail} as={Fragment}>
                    <Dialog as="div" open={checkmodalDetail} onClose={() => { setModalDetailCheck(false); }}>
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
                                            onClick={() => setModalDetailCheck(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5 text-center mt-2">
                                            {deletemodeDetail ? '삭제 요청 확인' : createmodeDetail ? '등록 요청 확인' : '수정 요청 확인'}
                                        </div>
                                        <div className="p-5">
                                            <p className="text-center">{deletemodeDetail ? '삭제를 진행하시겠습니까?' : createmodeDetail ? '등록을 진행하시겠습니까?' : '수정을 진행하시겠습니까?'}</p>
                                            <div className="mt-8 flex items-center justify-center">
                                                <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => {
                                                    if (deletemodeDetail) {
                                                        handleDeleteRoadmapsDetail(masterId);
                                                    } else if (createmodeDetail) {
                                                        handleCreateDetail();
                                                    } else {
                                                        handleEditRoadmapsDetail();
                                                    }
                                                }}>
                                                    확인
                                                </button>
                                                <button type="button" className="btn btn-outline-danger ltr:ml-2 rtl:mr-2" onClick={() => setModalDetailCheck(false)}>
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