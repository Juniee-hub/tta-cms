'use client';

import { useEffect, useState, useRef, Fragment } from 'react';
import { useRouter } from 'next/navigation';
import { useApiPortals } from '@/services/icts';
import { UtilizationmapsDetails, UtilizationmapDetailResponse } from '@/types/icts/types';
import { DataTable } from 'mantine-datatable';
import { Dialog, Transition } from '@headlessui/react';
import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import 'flatpickr/dist/flatpickr.css';
import { RoadmapsDetailsRequest, UtilizationmapRequest } from '@/types/parameters';

const UtilizationMapDetail = ({ params }: { params: { id: string } }) => {
    const router = useRouter();
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const { postUtilizationmap, getDetailsUtilizationmaps, getDetailUtilizationmaps, deleteDetailsUtilizationmaps, 
        postCreateDetailUtilizationmaps, postUpdateDetailUtilizationmaps, UtilizationPDFViewer, UtilizationPDFDownload } = useApiPortals();
    const [utilizationmapsDetails, setUtilizationmapsDetails] = useState<UtilizationmapsDetails[]>([]);
    const [utilizationmapsDetail, setUtilizationmapsDetail] = useState<UtilizationmapDetailResponse>({} as UtilizationmapDetailResponse);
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
    const masterId = parseInt(params.id);

    const [utilizationmapsData, setUtilizationmapsData] = useState({
        masterId: 0,
        version: 0,
        publishedDate: "",
        title: "",
        mainCodeId: 0,
        mainCodeNameKr: "",
        activeFlag: ""
    });

    const defaultDetailFormData = {
        title: "",
        subCodeId: 0,
        writer: "",
        department: "",
        publishedDate: new Date(),
        masterId: masterId,
        detailId: 0
    }
    const [detailFormData, setDetailFormData] = useState(defaultDetailFormData);

    const cols = [
        { accessor: 'title', title: '제목' },
        { accessor: 'writer', title: '저자' },
    ];
    
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [checkmodal, setModalCheck] = useState(false);
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);

    const categories = [
        { id: 251, name: "12대 융합 서비스 분야" },
        { id: 253, name: "D.N.A. 생태계 강화" },
        { id: 254, name: "SOC 디지털화" },
        { id: 255, name: "비대면 인프라 고도화" },
        { id: 256, name: "초연결 신산업 육성" },
        { id: 257, name: "D.N.A. 생태계 강화" },
        { id: 258, name: "SOC 디지털화" },
        { id: 259, name: "비대면 산업 육성·교육 디지털 전환" },
        { id: 260, name: "SW·AI/빅승·콘텐츠/차세대보안 분야" },
        { id: 261, name: "미래통신/전파 디바이스 분야" },
        { id: 262, name: "블록체인·융합 분야" },
        { id: 263, name: "6대 전략분야 및 20대 중점기술" },
        { id: 264, name: "SW·컴퓨팅/빅승·콘텐츠 분야" },
        { id: 265, name: "미래통신·전파/디바이스 분야" },
        { id: 266, name: "블록체인·융합/차세대보안" },
        { id: 267, name: "10대 전략분야 및 22대 중점기술 분야" },
        { id: 268, name: "SW/기반SW·컴퓨팅/융합서비스/ICT디바이스 분야" },
        { id: 269, name: "융합서비스/ICT디바이스/정보보호 분야" },
        { id: 270, name: "미동통신/전파·위성/네트워크/방송·스마트미디어/디지털" },
        { id: 271, name: "10대 전략분야 및 30대 중점기술" },
        { id: 272, name: "네트워크/정보보호" },
        { id: 273, name: "디지털콘텐츠/SW/기반SW·컴퓨팅 분야" },
        { id: 274, name: "방송·스마트미디어 분야" },
        { id: 275, name: "융합서비스/ICT디바이스 분야" },
        { id: 276, name: "미동통신/전파·위성 분야" },
        { id: 277, name: "네트워크 분야" },
        { id: 278, name: "디지털콘텐츠, SW, 기반SW/컴퓨팅 분야" },
        { id: 279, name: "방송/스마트미디어 분야" },
        { id: 280, name: "융합서비스 분야" },
        { id: 281, name: "이동통신, 전파/위성 분야" },
        { id: 282, name: "정보보호 분야" }
      ];

    const fetchDetails = async (page: number, searchType = searchtype, keyword = search) => {
        setDeleteMode(false);
        setCreateMode(false);
        if (keyword === null) {
            setSearchType('');
        }

        const requestData: RoadmapsDetailsRequest = {
            masterId: masterId,
            searchType: searchType,
            keyword: keyword,
        };

        try {
            const response = await getDetailsUtilizationmaps(requestData, page - 1, pageSize);
            const sortedResponse = response.content
                .map((data, index) => ({
                    ...data,
                    order: response.totalElements - ((page - 1) * pageSize) - index // 역순으로 매기기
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
    
    useEffect(() => {
        fetchDetails(page);
    }, [page]);
    
    useEffect(() => {
        fetchData();
    }, []);
    
    useEffect(() => {
        console.log('모달 체크 상태 변경:', checkmodal);
    }, [checkmodal]);
    

    const fetchDetail = async (detailId: number) => {
        try {
            const data = await getDetailUtilizationmaps({
                detailId: detailId,
            });
            setUtilizationmapsDetail(data);
        } catch (error) {
            console.error('Error fetching details:', error);
        }
    };
    
    const handleBack = () => {
        router.back();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const uploadedFile = e.target.files?.[0];
        if (uploadedFile) {
            setFile(uploadedFile);
            if (isEditDetail) {
                setUtilizationmapsDetail(prev => ({
                    ...prev,
                    fileName: uploadedFile.name
                }));
            }
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();

    };

    const handleRemoveFile = () => {
        setFile(null);
        if (isEditDetail) {
            setUtilizationmapsDetail((prev) => ({
                ...prev,
                fileName: null,
            }));
        }
    };

    const openEditDialogDetail = (row: any) => {
        fetchDetail(row.detailId);
        // setSelectedDate(new Date(row.publishedDate || new Date()));
        setIsEditDetail(true);
        setShowDialogDetail(true);
    };

    const openAddDialogDetail = () => {
        setCreateMode(true);
        setDetailFormData(defaultDetailFormData);
        // setSelectedDate(undefined);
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
                detailId: utilizationmapsDetail.detailId,
                title: utilizationmapsDetail.title,
                subCodeId: utilizationmapsDetail.subCodeId,
                writer: utilizationmapsDetail.writer,
                department: utilizationmapsDetail.department
            });

            await fetchDetails(page);
        } catch (error) {
            console.error('Error updating details:', error);
        }

        setShowDialogDetail(false);
    };

    const handleDeleteDetailsUtilizationmaps = async (id: number) => {
        setIsEditDetail(false);
        setDeleteMode(false);
        setCreateMode(false);
        setFile(null);
        setModalCheck(false);

        try {
            await deleteDetailsUtilizationmaps({ detailId: id });
            await fetchDetails(page);
        } catch (error) {
            console.error('Error deleting details:', error);
        }
        setShowDialogDetail(false);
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
            const response = await UtilizationPDFViewer(detailId);
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            setSelectedPdfUrl(url);
            setIsOpenPDF(true);
        } catch (error) {
            console.error('PDF 보기 오류:', error);
        }
    };

    return (
        <>
            <div className="panel mt-6">
                <div className="mb-5 flex items-center">
                    <button type="button" className=" btn btn-outline-dark text-nowrap" onClick={() => handleBack()}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-arrow-left-short" viewBox="0 0 16 16">
                            <path
                                fillRule="evenodd"
                                d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5"
                            />
                        </svg>
                        <span>이전으로</span>
                    </button>
                </div>

                <div className="flex justify-end items-center mb-5">
                    <div className="flex items-center gap-2">
                        <select
                            className="form-select border border-white-light dark:border-[#253b5c] rounded-md w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                            value={searchtype}
                            onChange={(e) => setSearchType(e.target.value)}
                        >
                            {cols.map((col, i) => (
                                <option key={i} value={col.accessor}>
                                    {col.title}
                                </option>
                            ))}
                        </select>

                        <div className="flex w-full">
                            <input 
                                type="text" 
                                className="form-input ltr:rounded-r-none rtl:rounded-l-none w-full" 
                                placeholder="검색어 입력" 
                                value={search} 
                                onChange={(e) => setSearch(e.target.value)} 
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        setPage(1);
                                        fetchDetails(page, searchtype, search);
                                    }
                                }}
                            />
                            <button 
                                type="button" 
                                className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                onClick={() => { setPage(1); fetchDetails(page, searchtype, search); }}
                            >
                                검색
                            </button>
                        </div>
                    </div>
                </div>

                <DataTable
                    className="table-hover whitespace-nowrap"
                    records={utilizationmapsDetails}
                    columns={[
                        {
                            accessor: 'order',
                            title: 'NO',
                            width: '5%',
                            textAlign: 'center',
                            render: ({ order }) => <div className="text-center">{order}</div>,
                        },
                        {
                            accessor: 'version',
                            title: 'Ver.',
                            width: '10%',
                            textAlign: 'center',
                            render: ({ version }) => <div className="text-center">{version}</div>,
                        },
                        {
                            accessor: 'title',
                            title: '제목',
                            textAlign: 'center',
                            width: '50%',
                            render: (row: any) => (
                                <div className="cursor-pointer text-primary hover:text-blue-600" onClick={() => openEditDialogDetail(row)}>
                                    {row.title}
                                </div>
                            ),
                        },
                        {
                            accessor: 'publishedDate',
                            title: '발행일',
                            width: '20%',
                            textAlign: 'center',
                            render: ({ publishedDate }) => (
                                <div className="text-center">
                                    {new Date(publishedDate).toLocaleDateString('ko-KR', {
                                        year: 'numeric',
                                        month: '2-digit',
                                        day: '2-digit',
                                    })}
                                </div>
                            ),
                        },
                        {
                            accessor: 'writer',
                            title: '저자',
                            width: '10%',
                            textAlign: 'center',
                            render: ({ writer }) => <div className="text-center">{writer}</div>,
                        },
                        {
                            accessor: 'downloadCount',
                            title: '다운수',
                            width: '10%',
                            textAlign: 'center',
                            render: ({ downloadCount }) => <div className="text-center">{downloadCount}</div>,
                        },
                        {
                            accessor: 'pdf',
                            title: 'PDF보기',
                            width: 100,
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
                            width: 100,
                            textAlign: 'center',
                            render: (row) => (
                                <div className="flex cursor-pointer justify-center">
                                    {row.detailId && row.fileDownloadApi &&(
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
                />

                <div className="absolute bottom-8 right-5 items-center justify-end">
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
                                                {selectedPdfUrl ? (
                                                    <iframe 
                                                        src={selectedPdfUrl} 
                                                        width="100% "
                                                        height="100%"
                                                        style={{ border: "none" }}
                                                        title="PDF Viewer"
                                                    />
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
                                            {isEditDetail ? '활용맵 하위 컨텐츠 상세' : '활용맵 하위 컨텐츠 등록'}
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
                                                        value={utilizationmapsData.version}
                                                        readOnly 
                                                    />
                                                </div>

                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="date" className="w-24 shrink-0 sm:w-32">
                                                        발행일
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-input"
                                                        value={new Date(utilizationmapsData.publishedDate).toLocaleDateString('ko-KR', {
                                                            year: 'numeric',
                                                            month: '2-digit', 
                                                            day: '2-digit'
                                                        })}
                                                        readOnly
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
                                                        카테고리
                                                    </label>
                                                    <select
                                                        className="form-select"
                                                        value={isEditDetail ? utilizationmapsDetail.subCodeId : detailFormData.subCodeId}
                                                        onChange={(e) => {
                                                            if (isEditDetail) {
                                                                setUtilizationmapsDetail(prev => ({
                                                                    ...prev,
                                                                    subCodeId: parseInt(e.target.value)
                                                                }));
                                                            } else {
                                                                setDetailFormData(prev => ({
                                                                    ...prev,
                                                                    subCodeId: parseInt(e.target.value)
                                                                }));
                                                            }
                                                        }}
                                                    >
                                                        <option value="">카테고리를 선택해주세요.</option>
                                                        {categories.map((category) => (
                                                            <option key={category.id} value={category.id} selected={category.id === utilizationmapsDetail.subCodeId}>
                                                                {category.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                                
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="title">
                                                        제목
                                                    </label>
                                                    <input
                                                        id="title"
                                                        type="text"
                                                        placeholder="제목을 입력하세요."
                                                        className="form-input"
                                                        value={isEditDetail ? utilizationmapsDetail.title : detailFormData.title}
                                                        onChange={(e) => {
                                                            if (isEditDetail) {
                                                                setUtilizationmapsDetail(prev => ({
                                                                    ...prev,
                                                                    title: e.target.value
                                                                }));
                                                            } else {
                                                                setDetailFormData(prev => ({
                                                                    ...prev,
                                                                    title: e.target.value
                                                                }));
                                                            }
                                                        }}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="author">
                                                        저자
                                                    </label>
                                                    <input 
                                                        id="writer" 
                                                        type="text" 
                                                        placeholder="저자를 입력하세요." 
                                                        className="form-input" 
                                                        value={isEditDetail ? utilizationmapsDetail.writer : detailFormData.writer}
                                                        onChange={(e) => {
                                                            if (isEditDetail) {
                                                                setUtilizationmapsDetail(prev => ({
                                                                    ...prev,
                                                                    writer: e.target.value
                                                                }));
                                                            } else {
                                                                setDetailFormData(prev => ({
                                                                    ...prev,
                                                                    writer: e.target.value
                                                                }));
                                                            }
                                                    }} />
                                                </div>

                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="department">
                                                        소속
                                                    </label>
                                                    <input
                                                        id="department" 
                                                        type="text"
                                                        placeholder="소속을 입력하세요."
                                                        className="form-input"
                                                        value={isEditDetail ? utilizationmapsDetail.department : detailFormData.department}
                                                        onChange={(e) => {
                                                            if (isEditDetail) {
                                                                setUtilizationmapsDetail(prev => ({
                                                                    ...prev,
                                                                    department: e.target.value
                                                                }));
                                                            } else {
                                                                setDetailFormData(prev => ({
                                                                    ...prev,
                                                                    department: e.target.value
                                                                }));
                                                            }
                                                        }}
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
                                                                value={isEditDetail ? (utilizationmapsDetail.fileName || 'No file selected') : (file ? file.name : 'No file selected')}
                                                                className={`form-input rounded-l-none ${file && 'rounded-none'}`}
                                                                readOnly
                                                            />
                                                            {(utilizationmapsDetail.fileName || file) && (
                                                                <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                                    파일삭제
                                                                </button>
                                                            )}
                                                        </div>
                                                        <div className="items-center justify-between gap-5 text-xs text-red-600 sm:flex md:gap-10">* 첨부파일 용량제한 : 700Mb 이하</div>
                                                    </div>
                                                </div>

                                                <div className={`mt-8 flex flex-col items-center sm:flex-row ${isEditDetail ? 'justify-center' : 'justify-end'}`}>
                                                    {isEditDetail ? (
                                                        <button 
                                                            type="button" 
                                                            className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" 
                                                            onClick={() => setModalCheck(true)}
                                                        >
                                                            수정
                                                        </button>
                                                    ) : (
                                                        <button 
                                                            type="button" 
                                                            className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" 
                                                            onClick={() => setModalCheck(true)}
                                                        >
                                                            등록
                                                        </button>
                                                    )}
                                                    <button 
                                                        type="button" 
                                                        className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" 
                                                        onClick={() => setShowDialogDetail(false)}
                                                    >
                                                        {isEditDetail ? '목록' : '취소'}
                                                    </button>
                                                    {isEditDetail && (
                                                        <button
                                                            type="button"
                                                            className="btn btn-outline-danger mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3"
                                                            onClick={() => {
                                                                setDeleteMode(true);
                                                                setModalCheck(true);
                                                            }}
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

                <Transition appear show={checkmodal} as={Fragment}>
                    <Dialog as="div" open={checkmodal} onClose={() => { setModalCheck(false); }}>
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
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5 text-center mt-2">
                                            {getModalTitle()}
                                        </div>
                                        <div className="p-5">
                                            <p className="text-center">
                                                {getModalMessage()}
                                            </p>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => {
                                                    if (deletemode) {
                                                        handleDeleteDetailsUtilizationmaps(utilizationmapsDetail.detailId);
                                                    } else if (createmode) {
                                                        handleCreateDetailsUtilizationmaps();
                                                    } else if (isEditDetail) {
                                                        handleUpdateDetailsUtilizationmaps();
                                                    }
                                                    
                                                    setModalCheck(false);
                                                }}>
                                                    확인
                                                </button>
                                                <button type="button" className="btn btn-outline-danger ltr:ml-2 rtl:mr-2" onClick={() => setModalCheck(false)}>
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
        </>
    );
};

export default UtilizationMapDetail;