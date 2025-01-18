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

const AdvisoryCaseManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(8);
    const totalRecords = 100; // Total number of records
    const totalPages = Math.ceil(totalRecords / pageSize);
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [selectedCard, setSelectedCard] = useState<number | null>(null);
    const [isAnswerEditing, setIsAnswerEditing] = useState(false);
    const allCards = Array.from({ length: totalRecords }, (_, i) => i + 1);
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);

    const [formData, setFormData] = useState({
        name: '',
        date: '',
        title: '',
        image: '',
    });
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

    const getCurrentPageCards = () => {
        const startIndex = (currentPage - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        return allCards.slice(startIndex, endIndex);
    };

    const nextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    const prevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const goToFirstPage = () => setCurrentPage(1);
    const goToLastPage = () => setCurrentPage(totalPages);
    const goToPage = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const getPageNumbers = (): number[] => {
        const pages: number[] = [];
        const maxPagesToShow = 3;
        let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
        const endPage = Math.min(startPage + maxPagesToShow - 1, totalPages);

        if (endPage - startPage + 1 < maxPagesToShow) {
            startPage = Math.max(1, endPage - maxPagesToShow + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }
        return pages;
    };

    const cols = [
        { accessor: 'number', title: '번호' },
        { accessor: 'name', title: '성명' },
        { accessor: 'id', title: '아이디' },
        { accessor: 'department_name', title: '부서명' },
        { accessor: 'contact', title: '연락처' },
        { accessor: 'selected', title: '선택' },
    ];

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        {/* Dropdown */}
                        <div className="dropdown">
                            <Dropdown
                                placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                button={
                                    <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                        <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">타이틀</span>
                                        <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                    </div>
                                }
                            >
                                <ul className="!min-w-[140px]">
                                    {cols.map((col, i) => (
                                        <li
                                            key={i}
                                            className="flex flex-col"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                            }}
                                        >
                                            <div className="flex items-center px-4 py-1">
                                                <label className="mb-0 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={!hideCols.includes(col.accessor)}
                                                        className="form-checkbox"
                                                        defaultValue={col.accessor}
                                                        onChange={(event) => {
                                                            setHideCols(event.target.value);
                                                            showHideColumns(col.accessor, event.target.checked);
                                                        }}
                                                    />
                                                    <span>{col.title}</span>
                                                </label>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </Dropdown>
                        </div>

                        <div className="w-full">
                            <div className="flex">
                                <input type="text" className="form-input ltr:rounded-r-none rtl:rounded-l-none" placeholder="검색어 입력" value={search} onChange={(e) => setSearch(e.target.value)} />
                                <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">
                    {getCurrentPageCards().map((num) => (
                        <Card key={num} className="cursor-pointer border border-gray-200" onClick={() => handleCardClick(num)}>
                            <div className="border-b border-gray-200">
                                <div className="px-2 py-1 text-sm">표출순서 {String(num).padStart(2, '0')}</div>
                            </div>
                            <div className="p-3">
                                <div className="space-y-1">
                                    <div className="border-b border-gray-200 py-1">
                                        <span className="text-sm">업체명</span>
                                    </div>
                                    <div className="border-b border-gray-200 py-1">
                                        <span className="text-sm">제목</span>
                                    </div>
                                    <div className="border-b border-gray-200 py-1">
                                        <span className="text-sm">본아</span>
                                    </div>
                                </div>
                                <div className="mt-4 flex h-32 items-center justify-center bg-gray-50">
                                    <span className="text-gray-400">이미지</span>
                                </div>
                            </div>
                        </Card>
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
                            <li className="hidden sm:block">
                                <button
                                    type="button"
                                    onClick={goToFirstPage}
                                    disabled={currentPage === 1}
                                    className="flex justify-center rounded bg-white-light p-2 font-semibold text-dark transition hover:bg-primary hover:text-white disabled:opacity-50 dark:bg-[#191e3a] dark:text-white-light dark:hover:bg-primary"
                                >
                                    <IconCaretsDown className="rotate-90 rtl:-rotate-90" />
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={prevPage}
                                    disabled={currentPage === 1}
                                    className="flex justify-center rounded bg-white-light p-2 font-semibold text-dark transition hover:bg-primary hover:text-white disabled:opacity-50 dark:bg-[#191e3a] dark:text-white-light dark:hover:bg-primary"
                                >
                                    <IconCaretDown className="h-5 w-5 rotate-90 rtl:-rotate-90" />
                                </button>
                            </li>
                            {getPageNumbers().map((pageNum) => (
                                <li key={pageNum}>
                                    <button
                                        type="button"
                                        onClick={() => goToPage(pageNum)}
                                        className={`flex justify-center rounded px-3.5 py-2 font-semibold transition ${
                                            pageNum === currentPage
                                                ? 'bg-primary text-white dark:bg-primary dark:text-white-light'
                                                : 'bg-white-light text-dark hover:bg-primary hover:text-white dark:bg-[#191e3a] dark:text-white-light dark:hover:bg-primary'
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
                                    disabled={currentPage === totalPages}
                                    className="flex justify-center rounded bg-white-light p-2 font-semibold text-dark transition hover:bg-primary hover:text-white disabled:opacity-50 dark:bg-[#191e3a] dark:text-white-light dark:hover:bg-primary"
                                >
                                    <IconCaretDown className="h-5 w-5 -rotate-90 rtl:rotate-90" />
                                </button>
                            </li>
                            <li className="hidden sm:block">
                                <button
                                    type="button"
                                    onClick={goToLastPage}
                                    disabled={currentPage === totalPages}
                                    className="flex justify-center rounded bg-white-light p-2 font-semibold text-dark transition hover:bg-primary hover:text-white disabled:opacity-50 dark:bg-[#191e3a] dark:text-white-light dark:hover:bg-primary"
                                >
                                    <IconCaretsDown className="-rotate-90 rtl:rotate-90" />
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
