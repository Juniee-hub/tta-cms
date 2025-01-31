'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconCaretsDown from '@/components/icon/icon-carets-down';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import { Card } from '@mantine/core';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { CaseManagement } from '@/types/advisorySystem/types';
import { el } from '@fullcalendar/core/internal-common';

const AdvisoryCaseManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [pageSize, setPageSize] = useState(8);
    // const totalRecords = 100; // Total number of records
    // const totalPages = Math.ceil(totalRecords / pageSize);
    const [totalRecords, setTotalRecords] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [selectedCard, setSelectedCard] = useState<number | null>(null);
    const [isAnswerEditing, setIsAnswerEditing] = useState(false);
    // const allCards = Array.from({ length: totalRecords }, (_, i) => i + 1);
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [caseManagementData, setCaseManagementData] = useState<CaseManagement[]>([]);
    const [imageUrls, setImageUrls] = useState<{ [key: string]: string }>({});

    const { postGetCaseManagement, postUpdateCaseOrder, getImage } = useApiAdvisorySystem();

    const [searchtype, setSearchType] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        date: '',
        title: '',
        image: '',
    });


    const fetchCaseManagement = async (page: number, searchtype: string = '', search: string = '') => {
        const request = {
            cnsutYear: searchtype === 'cnsutYear' ? search : '',
            title: searchtype === 'title' ? search : '',
            compName: searchtype === 'compName' ? search : '',
            content: searchtype === 'content' ? search : '',
        };

        const response = await postGetCaseManagement(request, page-1, pageSize);

        console.log(response.content);
        setCaseManagementData(response.content || []); // API 응답 구조에 따라 조정 필요
        setTotalRecords(response.totalElements);
        setTotalPages(response.totalPages);
    };


    const updateDisplayOrder = async (caseId: number, newOrder: number) => {
        const request = {
            caseId: caseId,
            displayOrder: newOrder
        };
        const response = await postUpdateCaseOrder(request);
    
        fetchCaseManagement(page, searchtype, search);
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

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const handleCardClick = (cardNum: number) => {
        setSelectedCard(cardNum);
        setIsDialogOpen(true);
    };

    const closeDialog = () => {
        setIsDialogOpen(false);
        setSelectedCard(null);
        setFormData({
            name: '',
            date: '',
            title: '',
            image: '',
        });
    };

    const handleEditClick = (num) => {
        setIsAnswerEditing(true);
        setSelectedCard(null);
        setFormData({
            name: `표출순서`,
            date: '등록일자 표출',
            title: '표출 제목 설정 (입력폼)',
            image: '파일 업로드',
        });
    };

    // const getCurrentPageCards = () => {
    //     const startIndex = (page - 1) * pageSize;
    //     const endIndex = startIndex + pageSize;
    //     return allCards.slice(startIndex, endIndex);
    // };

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
        const maxPagesToShow = 5; // 한 번에 보여줄 페이지 수를 5개로 변경
        
        // 현재 페이지를 중심으로 시작 페이지 계산
        let startPage = Math.max(1, Math.floor((page - 1) / maxPagesToShow) * maxPagesToShow + 1);
        let endPage = Math.min(startPage + maxPagesToShow - 1, totalPages);

        // 시작 페이지부터 끝 페이지까지 배열 생성
        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }
        
        return pages;
    };

    const cols = [
        { accessor: 'title', title: '제목' },
        { accessor: 'compName', title: '업체명' },
        { accessor: 'content', title: '내용' },
        { accessor: 'cnsutYear', title: '자문 진행 연도' },
    ];

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    return (
        <div className="panel mt-6">
            <>
            <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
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
                                        fetchCaseManagement(page, searchtype, search);
                                    }
                                }}
                            />
                            <button 
                                type="button" 
                                className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                onClick={() => { setPage(1); fetchCaseManagement(page, searchtype, search); }}
                            >
                                검색
                            </button>
                        </div>
                    </div>
                </div>



                <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">
                    {caseManagementData.map((caseItem) => (
                        <div key={caseItem.caseId} className="border border-gray-200 rounded-md shadow-sm p-4 bg-white">
                            {/* 표출순서 */}
                            <div className="flex items-center justify-between border-b pb-2 mb-4">
                                <span className="text-sm font-medium text-gray-700">표출순서:</span>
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
                                    className="w-16 text-center text-white border border-gray-300 rounded-md focus:ring focus:ring-blue-300 ml-2 bg-blue-600"
                                    onClick={() => updateDisplayOrder(caseItem.caseId, caseItem.displayOrder)}
                                >
                                    수정
                                </button>
                            </div>

                            {/* 카드 내용 */}
                            <table className="w-full text-sm text-left text-gray-700">
                                <tbody>
                                    {/* 업체명 */}
                                    <tr>
                                        <td className="font-medium w-1/3">업체명:</td>
                                        <td>
                                            <div className="text-gray-700 break-words whitespace-pre-wrap">
                                                {caseItem.compName}
                                            </div>
                                        </td>
                                    </tr>
                                    {/* 제목 */}
                                    <tr>
                                        <td className="font-medium w-1/3">제목:</td>
                                        <td>
                                            <div
                                                dangerouslySetInnerHTML={{ __html: caseItem.title }}
                                                className="text-gray-700 font-medium break-words whitespace-pre-wrap"
                                            />
                                        </td>
                                    </tr>
                                    {/* 내용 */}
                                    <tr>
                                        <td className="font-medium w-1/3">내용:</td>
                                        <td>
                                            <div
                                                // dangerouslySetInnerHTML={{ __html: caseItem.content }}
                                                dangerouslySetInnerHTML={{ __html: '' }}
                                                className="text-gray-700 font-medium break-words whitespace-pre-wrap"
                                            />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>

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
                    ))}
                </div>




                <div className="mb-4 flex items-center justify-end gap-2 px-4">
                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => setIsAnswerEditing(true)}>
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
                    <IconCaretsDown className="-rotate-90 rtl:rotate-90" style={{ fill: '#000000' }} />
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
                                                    <label className="mb-2 w-full text-sm sm:mb-0 sm:w-24">제목</label>
                                                    <input type="text" className="flex-1 rounded border border-gray-300 px-3 py-2 focus:outline-none" placeholder="지문사례 제목" />
                                                </div>

                                                <div className="mb-4 flex flex-col sm:flex-row">
                                                    <label className="mb-2 w-full text-sm sm:mb-0 sm:w-24">자문방법</label>
                                                    <input type="text" className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none sm:w-44" placeholder="자문방법" />
                                                </div>

                                                <div className="flex flex-col sm:flex-row">
                                                    <label className="mb-2 w-full text-sm sm:mb-0 sm:w-24">자문사례</label>
                                                    <textarea className="flex-1 rounded border border-gray-300 px-3 py-2 focus:outline-none" rows={12} placeholder="자문사례 본문" />
                                                </div>
                                            </div>
                                            <div className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row">
                                                <button type="button" className="btn btn-primary w-full text-nowrap sm:w-auto" onClick={closeDialog}>
                                                    목록
                                                </button>
                                                <button type="button" className="btn btn-primary w-full text-nowrap text-white sm:w-auto" onClick={handleEditClick}>
                                                    수정
                                                </button>
                                                <button type="button" className="btn btn-primary w-full text-nowrap text-white sm:w-auto" onClick={closeDialog}>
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

                <Transition appear show={isAnswerEditing} as={Fragment}>
                    <Dialog as="div" open={isAnswerEditing} onClose={() => setIsAnswerEditing(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-8 text-black dark:text-white-dark md:px-10 lg:px-20">
                                        <button
                                            type="button"
                                            onClick={() => setIsAnswerEditing(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <h1 className="mt-6 text-center text-2xl font-bold">추가하다</h1>
                                            <form className="py-10">
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-28">
                                                        기업명
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" value={formData.name} readOnly={true} />
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-20">
                                                        등록일
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" value={formData.date} readOnly={true} />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-28">
                                                        버전
                                                    </label>
                                                    <select id="version" className="form-select">
                                                        <option value="">드랍다운</option>
                                                        <option value="선택 1">선택 1</option>
                                                        <option value="선택 2">선택 2</option>
                                                    </select>
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-24">
                                                        보기 (입력형)
                                                    </label>

                                                    <label className="inline-flex items-center">
                                                        <input type="checkbox" name="duplicateResponse" className="form-checkbox" defaultChecked />
                                                        <span className="ml-2 text-nowrap">표준적용</span>
                                                    </label>
                                                    <label className="inline-flex items-center">
                                                        <input type="checkbox" name="duplicateResponse" className="form-checkbox" />
                                                        <span className="ml-2 text-nowrap">표준개발</span>
                                                    </label>
                                                    <label className="inline-flex items-center">
                                                        <input type="checkbox" name="duplicateResponse" className="form-checkbox" />
                                                        <span className="ml-2 text-nowrap">동향파악</span>
                                                    </label>
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-28">
                                                        기업명
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" value={formData.title} readOnly={true} />
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-20">
                                                        등록일
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" value={formData.image} readOnly={true} />
                                                </div>
                                                <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-28">
                                                        공지사항 상세
                                                    </label>
                                                    <textarea id="codeDesc" className="form-textarea" rows={10} placeholder="공지사항 상세내용 표출" />
                                                </div>

                                                <div className="mt-8 flex items-center justify-center gap-2">
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary text-nowrap"
                                                        onClick={() => {
                                                            setIsAnswerEditing(false);
                                                        }}
                                                    >
                                                        미리보기
                                                    </button>
                                                    <button
                                                        type="button"   
                                                        className="btn btn-primary text-nowrap text-white"
                                                        onClick={() => {
                                                            setIsAnswerEditing(false);
                                                        }}
                                                    >
                                                        취소
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary text-nowrap text-white"
                                                        onClick={() => {
                                                            setIsAnswerEditing(false);
                                                        }}
                                                    >
                                                        저장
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
            </>
        </div>
    );
};

export default AdvisoryCaseManagerListTable;
