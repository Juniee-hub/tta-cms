'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconCaretsDown from '@/components/icon/icon-carets-down';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import { Card } from '@mantine/core';
import { Fragment, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { CaseManagement, GetCaseResponse } from '@/types/advisorySystem/types';
import { el } from '@fullcalendar/core/internal-common';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from "flatpickr/dist/l10n/ko.js";
import { DEXT5Editor } from 'dext5editor-react';
import { UpdateCaseRequestDTO } from '@/types/advisorySystem/parameters';



const defaultFormData: (GetCaseResponse & UpdateCaseRequestDTO) = {
    caseId: 0,
    compName: '',
    title: '',
    cnsutYear: 0,
    content: '',
    fileName: '',
    filePath: '',
    createdDate: new Date().toISOString(),
    updatedDate: '',
    cates: [],
    caseCateReqDTOList: [],
};

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'compName', title: '업체명' },
    { accessor: 'content', title: '내용' },
    { accessor: 'cnsutYear', title: '자문 진행 연도' },
];

const defaultFilters = {
    title: '',
    compName: '',
    content: '',
    cnsutYear: '',
};

const AdvisoryCaseManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [pageSize, setPageSize] = useState(8);
    const [totalRecords, setTotalRecords] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [selectedCard, setSelectedCard] = useState<number>(0);
    const [modal, setModal] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [caseManagementData, setCaseManagementData] = useState<CaseManagement[]>([]);
    const [imageUrls, setImageUrls] = useState<{ [key: string]: string }>({});

    const { postGetCaseManagement, postUpdateCaseOrder, getImage, 
        postGetCase, postCreateCase, postUpdateCase, postDeleteCase } = useApiAdvisorySystem();

    const [searchtype, setSearchType] = useState('');

    const [formData, setFormData] = useState(defaultFormData);

    const [isEdit, setIsEdit] = useState(false);

    const [file, setFile] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    // 미리보기 상태 추가
    const [previewModal, setPreviewModal] = useState(false);

    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const fetchCaseManagement = async (page: number) => {
        const request = {
            title: filters.title,
            compName: filters.compName,
            content: filters.content,
            cnsutYear: filters.cnsutYear,
        };

        const response = await postGetCaseManagement(request, page-1, pageSize);
        setCaseManagementData(response.content || []);
        setTotalRecords(response.totalElements);
        setTotalPages(Math.max(1, response.totalPages));
    };


    const updateDisplayOrder = async (caseId: number, newOrder: number) => {
        const request = {
            caseId: caseId,
            displayOrder: newOrder
        };
        const response = await postUpdateCaseOrder(request);
    
        fetchCaseManagement(page);
    };

    useEffect(() => {
        fetchCaseManagement(page);
    }, [page]);

    // 이미지 URL을 가져오는 함수
    const loadImage = async (filePath: string) => {
        try {
            const imageBlob = await getImage(filePath);
            const imageUrl = URL.createObjectURL(imageBlob);
            setImageUrls(prev => ({
                ...prev,
                [filePath]: imageUrl
            }));
        } catch (error) {
            console.error('이미지 로딩 실패:', error);
        }
    };

    // 컴포넌트가 언마운트될 때 URL 정리
    useEffect(() => {
        return () => {
            Object.values(imageUrls).forEach(url => URL.revokeObjectURL(url));
        };
    }, []);

    // 케이스 데이터가 변경될 때마다 이미지 로드
    useEffect(() => {
        caseManagementData.forEach(caseItem => {
            if (caseItem.filePath && !imageUrls[caseItem.filePath]) {
                loadImage(caseItem.filePath);
            }
        });
    }, [caseManagementData]);


    const getCase = async (caseId: number) => {
        const request = {
            caseId: caseId
        };
        const response = await postGetCase(request);
        // setCaseData(response);
        setFormData(response as GetCaseResponse & UpdateCaseRequestDTO);
    };

    const createCase = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request = {
            compName: formData.compName,
            createdDate: formData.createdDate,
            cnsutYear: formData.cnsutYear,
            title: formData.title,
            content: formData.content,
            caseCateReqDTOList: formData.cates.map(cate => cate.cate)
        };
        try {
            const response = await postCreateCase(file, request);
            fetchCaseManagement(page);
        } catch (error) {
            console.error('케이스 등록 실패:', error);
        }
    };

    const updateCase = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request = {
            caseId: formData.caseId,
            compName: formData.compName,
            title: formData.title,
            content: formData.content,
            cnsutYear: formData.cnsutYear,
            createdDate: formData.updatedDate,
            caseCateReqDTOList: formData.cates.map(cate => cate.cate)
        };

        try {
            const response = await postUpdateCase(file, request);
            fetchCaseManagement(page);
        } catch (error) {
            console.error('케이스 수정 실패:', error);
        }
    };

    const deleteCase = async (caseId: number) => {
        const request = {
            caseId: caseId
        };
        const response = await postDeleteCase(request);
    };

    const handleCardClick = (cardNum: number) => {
        setIsEdit(true);
        setSelectedCard(cardNum);
        getCase(cardNum);
        setIsDialogOpen(true);
    };

    const handleEditClick = () => {
        setIsDialogOpen(false);
        setIsEdit(true);
        setModal(true);
    };

    const handleDeleteClick = () => {
        deleteCase(selectedCard);
        fetchCaseManagement(page);
    };

    const closeDialog = () => {
        setIsDialogOpen(false);
        handleResetData();
    };

    const handleRegisterClick = () => {
        setFormData(defaultFormData);
        setIsEdit(false);
        setModal(true);
        setSelectedCard(0);
    };

    const handleCreateClick = () => {
        createCase();
        setModal(false);
        setSelectedCard(0);
        setFormData(defaultFormData);
    };

    const handleUpdateClick = () => {
        setModal(false);
        updateCase();
        setSelectedCard(0);
        setFormData(defaultFormData);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const uploadedFile = e.target.files?.[0];
        if (uploadedFile) {
            setFile(uploadedFile);
            setFormData(prev => ({
                ...prev,
                fileName: uploadedFile.name,
                filePath: '' // 새 파일이 업로드되면 기존 filePath는 초기화
            }));
        }
    };

    const handleResetData = () => {
        setFormData(defaultFormData);
        setFile(null);
        setSelectedCard(0);
    };

    const nextPage = () => {
        if (page < totalPages) {
            setPage(page + 1);
        }
    };

    const prevPage = () => {
        if (page > 1) {
            setPage(page - 1);
        }
    };

    const goToFirstPage = () => setPage(1);
    const goToLastPage = () => setPage(totalPages);
    const goToPage = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setPage(page);
        }
    };

    const getPageNumbers = (): number[] => {
        const pages: number[] = [];
        const maxPagesToShow = 5;
        const halfMaxPages = Math.floor(maxPagesToShow / 2);
        
        // 검색 결과가 없을 때도 최소 1페이지 표시
        const effectiveTotalPages = Math.max(1, totalPages);
        
        let startPage = Math.max(1, page - halfMaxPages);
        let endPage = Math.min(startPage + maxPagesToShow - 1, effectiveTotalPages);
        
        // endPage가 최대값에 도달하면 startPage를 조정
        if (endPage === effectiveTotalPages) {
            startPage = Math.max(1, endPage - maxPagesToShow + 1);
        }
        
        // startPage가 1이면 endPage를 조정
        if (startPage === 1) {
            endPage = Math.min(maxPagesToShow, effectiveTotalPages);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }
        
        return pages;
    };

    // useEffect(() => {
    //     let previousContent = '';
    //     // Function to capture value on changes
    //     const handleValueChange = () => {
    //         const content = (window as any).DEXT5?.getBodyValue('content');
    //         if (content !== previousContent) {
    //             previousContent = content; // Update the previous content
    //             setFormData((prev) => ({ ...prev, content }));
    //         }
    //     };

    //     // Add a periodic check to simulate `onChange`
    //     const interval = setInterval(() => {
    //         handleValueChange();
    //     }, 500);

    //     return () => clearInterval(interval); // Clean up on unmount
    // }, []);

    return (
        <div className="panel mt-6">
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
                    <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-md">
                        <div className="p-6 space-y-6">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">제목</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.title}
                                        onChange={(e) => setFilters({ ...filters, title: e.target.value })}
                                        placeholder="제목 입력"
                                        onKeyPress={(e) => {
                                            if (e.key === 'Enter') {
                                                setPage(1);
                                                fetchCaseManagement(1);
                                            }
                                        }}
                                    />
                                </div>
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">업체명</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.compName}
                                        onChange={(e) => setFilters({ ...filters, compName: e.target.value })}
                                        placeholder="업체명 입력"
                                        onKeyPress={(e) => {
                                            if (e.key === 'Enter') {
                                                setPage(1);
                                                fetchCaseManagement(1);
                                            }
                                        }}
                                    />
                                </div>
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">내용</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.content}
                                        onChange={(e) => setFilters({ ...filters, content: e.target.value })}
                                        placeholder="내용 입력"
                                        onKeyPress={(e) => {
                                            if (e.key === 'Enter') {
                                                setPage(1);
                                                fetchCaseManagement(1);
                                            }
                                        }}
                                    />
                                </div>
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">자문 진행 연도</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.cnsutYear}
                                        onChange={(e) => setFilters({ ...filters, cnsutYear: e.target.value })}
                                        placeholder="연도 입력 (예: 2024)"
                                        onKeyPress={(e) => {
                                            if (e.key === 'Enter') {
                                                setPage(1);
                                                fetchCaseManagement(1);
                                            }
                                        }}
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    className="btn btn-outline-danger px-6 py-2 rounded-lg flex items-center gap-2"
                                    onClick={() => {
                                        setFilters(defaultFilters);
                                        setPage(1);
                                        fetchCaseManagement(1);
                                    }}
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                    초기화
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-primary px-6 py-2 rounded-lg flex items-center gap-2"
                                    onClick={() => {
                                        setPage(1);
                                        fetchCaseManagement(1);
                                    }}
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

            <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">
                {caseManagementData.map((caseItem) => (
                    <div key={caseItem.caseId} className="border border-gray-200 rounded-md shadow-sm p-4 bg-white">
                        {/* 표출순서 */}
                        <div className="flex items-center justify-between border-b pb-2 mb-4">
                            <span className="text-sm font-medium text-gray-700 ml-3">표출순서</span>
                            <input
                                type="number"
                                className="w-16 text-center border border-gray-300 rounded-md focus:ring focus:ring-blue-300"
                                value={caseItem.displayOrder}
                                onChange={(e) => {
                                    e.stopPropagation();
                                    const newOrder = parseInt(e.target.value, 10);
                                    if (!isNaN(newOrder)) {
                                        setCaseManagementData(prevData =>
                                            prevData.map(item =>
                                                item.caseId === caseItem.caseId
                                                    ? { ...item, displayOrder: newOrder }
                                                    : item
                                            )
                                        );
                                    }
                                }}
                            />
                            <button
                                type="button"
                                className="w-16 text-center text-white border border-gray-300 rounded-md focus:ring focus:ring-blue-300 bg-blue-600"
                                onClick={() => updateDisplayOrder(caseItem.caseId, caseItem.displayOrder)}
                            >
                                수정
                            </button>
                        </div>

                        {/* 카드 내용 */}
                        <div 
                            className="cursor-pointer flex flex-col h-[calc(100%-60px)]"
                            onClick={() => handleCardClick(caseItem.caseId)}
                        >
                            <div className="flex-1 overflow-hidden">
                                <table className="w-full text-sm">
                                    <tbody>
                                        <tr>
                                            <td className="font-medium w-20 py-2 align-top">업체명</td>
                                            <td>
                                                <div className="text-gray-700 line-clamp-1">
                                                    {caseItem.compName}
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="font-medium w-20 py-2 align-top">제목</td>
                                            <td>
                                                <div
                                                    dangerouslySetInnerHTML={{ __html: caseItem.title }}
                                                    className="text-gray-700 font-medium line-clamp-2"
                                                />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="font-medium w-20 py-2 align-top">내용</td>
                                            <td>
                                                <div className="text-gray-700">
                                                    {caseItem.content && (
                                                        <>
                                                            {(() => {
                                                                const tempDiv = document.createElement('div');
                                                                tempDiv.innerHTML = caseItem.content;
                                                                const hasImages = tempDiv.querySelector('img') !== null;
                                                                
                                                                if (hasImages) {
                                                                    // 이미지가 있는 경우
                                                                    const firstImg = tempDiv.querySelector('img');
                                                                    const imgSrc = firstImg?.getAttribute('src')?.replace(
                                                                        /^\/api\/v1\/cnsut\/web-editor\/image/,
                                                                        `${process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL}/api/v1/cnsut/web-editor/image`
                                                                    );
                                                                    
                                                                    return (
                                                                        <>
                                                                            <div className="mb-2">
                                                                                <img 
                                                                                    src={imgSrc} 
                                                                                    alt="IMG" 
                                                                                    className="max-h-32 object-contain"
                                                                                />
                                                                            </div>
                                                                            <div className="text-blue-600 text-sm mt-1 cursor-pointer">
                                                                                ...더보기...
                                                                            </div>
                                                                        </>
                                                                    );
                                                                } else {
                                                                    // 이미지가 없는 경우
                                                                    return (
                                                                        <div
                                                                            className="text-gray-700 line-clamp-3 max-h-24 overflow-hidden"
                                                                            style={{ 
                                                                                display: '-webkit-box',
                                                                                WebkitBoxOrient: 'vertical',
                                                                                WebkitLineClamp: 3
                                                                            }}
                                                                        >
                                                                            {tempDiv.textContent || ''}
                                                                        </div>
                                                                    );
                                                                }
                                                            })()}
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            {/* 이미지 */}
                            <div className="mt-4 h-32 flex items-center justify-center bg-gray-50 border border-gray-200 rounded-md">
                                {caseItem.filePath ? (
                                    <img
                                        src={imageUrls[caseItem.filePath]}
                                        alt={caseItem.fileName || "이미지"}
                                        className="h-full w-full object-contain"
                                    />
                                ) : (
                                    <span className="text-sm text-gray-400">이미지가 없습니다</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mb-4 flex items-center justify-end gap-2 px-4">
                <button type="button" className="btn btn-primary text-nowrap text-white" onClick={handleRegisterClick}>
                    등록
                </button>
            </div>

            <div className="mb-5">
                <div className="flex w-full flex-col justify-center">
                    <ul className="m-auto mb-4 inline-flex flex-wrap items-center justify-center gap-1 px-2">
                        <li>
                            <button
                                type="button"
                                onClick={goToFirstPage}
                                disabled={page === 1}
                                className="flex justify-center rounded bg-white p-2 font-semibold text-black border border-gray-200 transition hover:bg-gray-100 disabled:opacity-50"
                            >
                                <IconCaretsDown className="rotate-90 rtl:-rotate-90" />
                            </button>
                        </li>
                        <li>
                            <button
                                type="button"
                                onClick={prevPage}
                                disabled={page === 1}
                                className="flex justify-center rounded bg-white p-2 font-semibold text-black border border-gray-200 transition hover:bg-gray-100 disabled:opacity-50"
                            >
                                <IconCaretDown className="h-5 w-5 rotate-90 rtl:-rotate-90" />
                            </button>
                        </li>
                        
                        {getPageNumbers().map((pageNum) => (
                            <li key={pageNum}>
                                <button
                                    type="button"
                                    onClick={() => goToPage(pageNum)}
                                    className={`flex justify-center rounded px-3.5 py-2 font-semibold transition border ${
                                        pageNum === page
                                            ? 'bg-primary text-white border-primary'
                                            : 'bg-white text-black border-gray-200 hover:bg-gray-100'
                                    }`}
                                >
                                    {pageNum}
                                </button>
                            </li>
                        ))}

                        <li>
                            <button
                                type="button"
                                onClick={nextPage}
                                disabled={page === totalPages}
                                className="flex justify-center rounded bg-white p-2 font-semibold text-black border border-gray-200 transition hover:bg-gray-100 disabled:opacity-50"
                            >
                                <IconCaretDown className="h-5 w-5 -rotate-90 rtl:rotate-90" />
                            </button>
                        </li>
                        <li className="hidden sm:block">
                            <button
                                type="button"
                                onClick={goToLastPage}
                                disabled={page === totalPages}
                                className="flex justify-center rounded bg-white p-2 font-semibold text-black border border-gray-200 transition hover:bg-gray-100 disabled:opacity-50"
                            >
                                <IconCaretsDown className="-rotate-90 rtl:rotate-90 text-black" />
                            </button>
                        </li>
                    </ul>
                </div>
            </div>

            <Transition appear show={isDialogOpen} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={closeDialog}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/30" />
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
                                <Dialog.Panel className="w-full max-w-screen-xl transform overflow-hidden rounded-lg bg-white p-4 shadow-xl transition-all sm:p-8 lg:p-14">
                                    <button
                                        type="button"
                                        onClick={closeDialog}
                                        className="absolute right-2 top-2 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 sm:right-4 sm:top-4"
                                    >
                                        <IconX />
                                    </button>
                                    <>
                                        <div className="mb-6">
                                            <div className="mb-4 flex flex-col sm:flex-row">
                                                <label className="mb-2 w-full text-center text-sm sm:mb-0 sm:w-24 flex items-center justify-center">
                                                    제목
                                                    {/* <span className="text-red-500 ml-1">*</span> */}
                                                </label>
                                                <div className="flex-1">
                                                    <input 
                                                        type="text" 
                                                        className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none" 
                                                        placeholder="자문 사례 제목이 없습니다." 
                                                        value={formData?.title.replace(/<[^>]*>?/g, ' ') ?? ''}
                                                        disabled={true}
                                                        // required
                                                        // onChange={(e) => setCaseData(prev => ({ ...prev!, title: e.target.value }))}
                                                    />
                                                    {/* {!caseData?.title && (
                                                        <p className="mt-1 text-sm text-red-500">필수 입력 항목입니다</p>
                                                    )} */}
                                                </div>
                                            </div>

                                            <div className="mb-4 flex flex-col sm:flex-row">
                                                <label className="mb-2 w-full text-center text-sm sm:mb-0 sm:w-24 flex items-center justify-center">
                                                    자문 연도
                                                    {/* <span className="text-red-500 ml-1">*</span> */}
                                                </label>
                                                <div className="w-full sm:w-44">
                                                    <input 
                                                        type="text" 
                                                        className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none" 
                                                        placeholder="자문 연도가 없습니다." 
                                                        value={formData?.cnsutYear ?? ''}
                                                        disabled={true}
                                                        // required
                                                        // onChange={(e) => setCaseData(prev => ({ ...prev!, cnsutYear: parseInt(e.target.value, 0) }))}
                                                    />
                                                    {/* {!caseData?.cnsutYear && (
                                                        <p className="mt-1 text-sm text-red-500">필수 입력 항목입니다</p>
                                                    )} */}
                                                </div>
                                            </div>

                                            <div className="flex flex-col sm:flex-row">
                                                <label className="mb-2 w-full text-center text-sm sm:mb-0 sm:w-24 flex items-center justify-center">
                                                    자문 사례
                                                    {/* <span className="text-red-500 ml-1">*</span> */}
                                                </label>
                                                <div className="flex-1">
                                                    <div 
                                                        className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none" 
                                                        style={{ minHeight: '12rem' }}
                                                        dangerouslySetInnerHTML={{ 
                                                            __html: formData?.content.replace(
                                                                /src="\/api\/v1\/cnsut\/web-editor\/image/g, 
                                                                `src="${process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL}/api/v1/cnsut/web-editor/image`
                                                            ) 
                                                        }}
    
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row">
                                            <button type="button" className="btn btn-primary border-green-500 bg-green-500 w-full text-nowrap text-white sm:w-auto" onClick={closeDialog}>
                                                목록
                                            </button>
                                            <button type="button" className="btn btn-primary bg-blue-600 w-full text-nowrap text-white sm:w-auto" onClick={handleEditClick}>
                                                수정
                                            </button>
                                            <button type="button" className="btn btn-primary border-red-500 bg-red-500 w-full text-nowrap text-white sm:w-auto" onClick={handleDeleteClick}>
                                                삭제
                                            </button>
                                        </div>
                                    </>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={() => { setModal(false); handleResetData(); }}>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark md:px-10 lg:px-20">
                                    <button
                                        type="button"
                                        onClick={() => { setModal(false); handleResetData(); }}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <>
                                        <h1 className="mt-6 text-center text-2xl font-bold">
                                            {isEdit ? '자문사례 수정' : '자문사례 등록'}
                                        </h1>
                                        <form className="py-10">
                                            
                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="companyName" className="w-24 shrink-0 sm:w-28">
                                                    기업명
                                                    <span className="text-red-500 ml-1">*</span>
                                                </label>
                                                <div className="flex-1">
                                                    <input 
                                                        id="companyName" 
                                                        type="text" 
                                                        className="form-input w-full" 
                                                        value={formData.compName} 
                                                        onChange={(e) => setFormData(prev => ({ ...prev, compName: e.target.value }))}
                                                        required 
                                                    />
                                                    {!formData.compName && (
                                                        <p className="mt-1 text-sm text-red-500">필수 입력 항목입니다</p>
                                                    )}
                                                </div>
                                                <label htmlFor="registrationDate" className="w-24 shrink-0 sm:w-20">
                                                    등록일
                                                    <span className="text-red-500 ml-1">*</span>
                                                </label>
                                                <div className="flex-1">
                                                    <Flatpickr
                                                        value={isEdit ? formData.updatedDate : formData.createdDate}
                                                        options={{ 
                                                            dateFormat: 'Y-m-d', 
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
                                                    
                                                        onChange={(date) => setFormData(prev => ({ ...prev, 'createdDate': date[0].toISOString() }))}
                                                        className="form-input w-full pr-10"
                                                        placeholder="2024.10.10"
                                                    />
                                                    {((isEdit && !formData.updatedDate) || (!isEdit && !formData.createdDate)) && (
                                                        <p className="mt-1 text-sm text-red-500">필수 입력 항목입니다</p>
                                                    )}
                                                </div>
                                            </div>
                                            
                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="version" className="w-24 shrink-0 sm:w-28">
                                                    사례연도
                                                    <span className="text-red-500 ml-1">*</span>
                                                </label>
                                                <div className="flex-1">
                                                    <select 
                                                        id="version" 
                                                        className="form-select w-full" 
                                                        value={formData.cnsutYear.toString() || ''}
                                                        onChange={(e) => setFormData(prev => ({ ...prev, cnsutYear: parseInt(e.target.value, 10) }))}
                                                        required
                                                    >
                                                        <option value="" hidden={true}>선택</option>
                                                        <option value="2025">2025</option>
                                                        <option value="2024">2024</option>
                                                        <option value="2023">2023</option>
                                                        <option value="2022">2022</option>
                                                        <option value="2021">2021</option>
                                                        <option value="2020">2020</option>
                                                        <option value="2019">2019</option>
                                                        <option value="2018">2018</option>
                                                        <option value="2017">2017</option>
                                                        <option value="2016">2016</option>
                                                    </select>
                                                    {!formData.cnsutYear && (
                                                        <p className="mt-1 text-sm text-red-500">필수 입력 항목입니다</p>
                                                    )}
                                                </div>

                                                <label htmlFor="viewType" className="w-24 shrink-0 sm:w-20">
                                                    구분
                                                    <span className="text-red-500 ml-1">*</span>
                                                </label>
                                                <div className="flex-1">
                                                    <div className="flex gap-12">
                                                        <label className="inline-flex items-center">
                                                            <input 
                                                                type="checkbox" 
                                                                name="standardApplication" 
                                                                className="form-checkbox" 
                                                                checked={formData.cates.some(cate => cate.cate === 347)}
                                                                onChange={(e) => setFormData(prev => ({
                                                                    ...prev,
                                                                    cates: e.target.checked
                                                                        ? [...prev.cates, { cate: 347, cateNm: '표준적용' }]
                                                                        : prev.cates.filter(cate => cate.cate !== 347)
                                                                }))}
                                                                required 
                                                            />
                                                            <span className="text-sl text-nowrap ml-1">표준적용</span>
                                                        </label>
                                                        <label className="inline-flex items-center">
                                                            <input 
                                                                type="checkbox" 
                                                                name="standardDevelopment" 
                                                                className="form-checkbox" 
                                                                checked={formData.cates.some(cate => cate.cate === 348)}
                                                                onChange={(e) => setFormData(prev => ({
                                                                    ...prev,
                                                                    cates: e.target.checked
                                                                        ? [...prev.cates, { cate: 348, cateNm: '표준개발' }]
                                                                        : prev.cates.filter(cate => cate.cate !== 348)
                                                                }))}
                                                                required 
                                                            />
                                                            <span className="text-sl text-nowrap ml-1">표준개발</span>
                                                        </label>
                                                        <label className="inline-flex items-center">
                                                            <input 
                                                                type="checkbox" 
                                                                name="trendAnalysis" 
                                                                className="form-checkbox" 
                                                                checked={formData.cates.some(cate => cate.cate === 349)}
                                                                onChange={(e) => setFormData(prev => ({
                                                                    ...prev,
                                                                    cates: e.target.checked
                                                                        ? [...prev.cates, { cate: 349, cateNm: '동향파악' }]
                                                                        : prev.cates.filter(cate => cate.cate !== 349)
                                                                }))}
                                                                required 
                                                            />
                                                            <span className="text-sl text-nowrap ml-1">동향파악</span>
                                                        </label>
                                                    </div>
                                                    {!formData.cates.length && (
                                                        <p className="mt-1 text-sm text-red-500">필수 입력 항목입니다</p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                <label htmlFor="title" className="w-24 shrink-0 sm:w-28">
                                                    제목
                                                    <span className="text-red-500 ml-1">*</span>
                                                </label>
                                                <div className="flex-1">
                                                    <input 
                                                        id="title" 
                                                        type="text" 
                                                        className="form-input w-full" 
                                                        value={formData.title} 
                                                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                                        required 
                                                    />
                                                    {!formData.title && (
                                                        <p className="mt-1 text-sm text-red-500">필수 입력 항목입니다</p>
                                                    )}
                                                </div>
                                                <label htmlFor="image" className="w-24 shrink-0 sm:w-20">
                                                    이미지
                                                    <span className="text-red-500 ml-1">*</span>
                                                </label>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2">
                                                        {formData.fileName ? (
                                                            <div className="flex flex-1 items-center gap-2">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-primary"
                                                                    onClick={() => fileInputRef.current?.click()}
                                                                >
                                                                    파일 변경
                                                                </button>
                                                                <input
                                                                    type="text"
                                                                    className="form-input flex-1"
                                                                    value={formData.fileName}
                                                                    readOnly
                                                                    placeholder="이미지 파일 업로드 및 선택"
                                                                />
                                                                <input
                                                                    type="file"
                                                                    id="image"
                                                                    ref={fileInputRef}
                                                                    className="hidden"
                                                                    accept="image/*"
                                                                    onChange={handleFileChange}
                                                                />
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-danger"
                                                                    onClick={() => {
                                                                        setFormData(prev => ({ ...prev, fileName: '', filePath: '' }));
                                                                        setFile(null);
                                                                        if (fileInputRef.current) {
                                                                            fileInputRef.current.value = '';
                                                                        }
                                                                    }}
                                                                >
                                                                    삭제
                                                                </button>
                                                            </div>
                                                        ) : (
                                                            <div className="flex flex-1 items-center gap-2">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-primary"
                                                                    onClick={() => fileInputRef.current?.click()}
                                                                >
                                                                    파일 선택
                                                                </button>
                                                                <input
                                                                    type="text"
                                                                    className="form-input flex-1"
                                                                    value={file?.name || ''}
                                                                    readOnly
                                                                    placeholder="이미지 파일 업로드 및 선택"
                                                                />
                                                                <input
                                                                    type="file"
                                                                    id="image"
                                                                    ref={fileInputRef}
                                                                    className="hidden"
                                                                    accept="image/*"
                                                                    onChange={handleFileChange}
                                                                />
                                                                {file && (
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-danger"
                                                                        onClick={() => {
                                                                            setFormData(prev => ({ ...prev, fileName: '', filePath: '' }));
                                                                            setFile(null);
                                                                            if (fileInputRef.current) {
                                                                                fileInputRef.current.value = '';
                                                                            }
                                                                        }}
                                                                    >
                                                                        삭제
                                                                    </button>
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                    {!formData.fileName && !file && (
                                                        <p className="mt-1 text-sm text-red-500">필수 입력 항목입니다</p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="mb-4 gap-5 sm:flex md:gap-10 w-full">
                                                <label htmlFor="noticeDetail" className="w-24 shrink-0 sm:w-28">
                                                    본문 입력
                                                    <span className="text-red-500 ml-1">*</span>
                                                </label>
                                                <div className="flex-1 bg-white p-2">
                                                    <DEXT5Editor 
                                                        id="content" 
                                                        initData={formData.content}
                                                        config={{
                                                            HandlerUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL + '/api/v1/cnsut/web-editor',
                                                            ImageBaseUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL,
                                                        }}
                                                    />
                                                    {!formData.content && (
                                                        <p className="mt-1 text-sm text-red-500">필수 입력 항목입니다</p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="mt-8 flex items-center justify-center gap-2">
                                                <button
                                                    type="button"
                                                    className="btn btn-primary border-sky-500 bg-sky-500 text-nowrap"
                                                    onClick={() => {
                                                        setPreviewModal(true);
                                                    }}
                                                >
                                                    미리보기
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-primary text-nowrap"
                                                    onClick={isEdit ? handleUpdateClick : handleCreateClick}
                                                >
                                                    {isEdit ? '수정' : '등록'}
                                                </button>
                                                <button
                                                    type="button"   
                                                    className="btn btn-danger"
                                                    onClick={() => {
                                                        setModal(false);
                                                    }}
                                                >
                                                    취소
                                                </button>
                                            </div>
                                        </form>
                                    </>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <Transition appear show={previewModal} as={Fragment}>
                <Dialog as="div" className="relative z-[999]" onClose={() => setPreviewModal(false)}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/30" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-screen items-center justify-center p-4">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-lg bg-white p-6 shadow-xl transition-all">
                                    <div className="border border-gray-200 rounded-md shadow-sm p-4">
                                        <table className="w-full text-sm text-left text-gray-700">
                                            <tbody>

                                                <tr>
                                                    <td className="font-medium w-1/5 text-center">업체명:</td>
                                                    <td>
                                                        <div className="text-gray-700 break-words whitespace-pre-wrap">
                                                            {formData.compName}
                                                        </div>
                                                    </td>
                                                </tr>

                                                <tr>
                                                    <td className="font-medium w-1/5 text-center">제목:</td>
                                                    <td>
                                                        <div className="text-gray-700 break-words whitespace-pre-wrap">
                                                            {formData.title}
                                                        </div>
                                                    </td>
                                                </tr>

                                                <tr>
                                                    <td className="font-medium w-1/5 text-center">내용:</td>
                                                    <td>
                                                        <div
                                                            dangerouslySetInnerHTML={{ __html: formData.content }}
                                                            className="text-gray-700 break-words whitespace-pre-wrap"
                                                        />
                                                    </td>
                                                </tr>

                                            </tbody>
                                        </table>

                                        <div className="mt-4 h-32 flex items-center justify-center bg-gray-50 border border-gray-200 rounded-md">
                                            {file ? (
                                                <img
                                                    src={URL.createObjectURL(file)}
                                                    alt="미리보기"
                                                    className="h-full w-full object-contain"
                                                />
                                            ) : formData.filePath ? (
                                                <img
                                                    src={imageUrls[formData.filePath]}
                                                    alt={formData.fileName}
                                                    className="h-full w-full object-contain"
                                                />
                                            ) : (
                                                <span className="text-sm text-gray-400">이미지가 없습니다</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="mt-4 flex justify-center">
                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={() => setPreviewModal(false)}
                                        >
                                            닫기
                                        </button>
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
    );
};

export default AdvisoryCaseManagerListTable;
