'use client';

import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';
import { toast, useToast } from '@/hooks/use-toast';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { FAQs } from '@/types/advisorySystem/types';
import { bo } from '@fullcalendar/core/internal-common';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { Korean } from "flatpickr/dist/l10n/ko.js";

const cols = [{ accessor: 'title', title: '제목' }];

const defaultFormData = {
    boardId: 0,
    title: '',
    content: '',
    creator: '',
    updater: '',
    createdDate: '',
    updatedDate: '',
};

const FAQListTable = () => {
    const { toast } = useToast();
    const { postGetFAQs, postCreateFAQs, postUpdateFAQs, postDeleteFAQs, postGetFAQ } = useApiAdvisorySystem();
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<FAQs[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [search, setSearch] = useState('');
    const [modal, setModal] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [formData, setFormData] = useState(defaultFormData);
    const [showFilters, setShowFilters] = useState(true);
    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState({
        keyword: '',
    });

    const defaultFilters = {
        keyword: '',
    };

    let fixedFilters = {
        keyword: '',
    };

    const fetchFAQsdata = async () => {

        let reqDTO = {
            title: fixedFilters.keyword,
        };

        try {
            const response = await postGetFAQs(reqDTO, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching FAQs:', error);
        }
    };

    const fetchFAQdata = async (rowData: FAQs) => {

        const reqDTO = {
            boardId: rowData.boardId,
        };

        try {
            const response = await postGetFAQ(reqDTO);
            setFormData(response);
        } catch (error) {
            setFormData(defaultFormData);
            console.error('Error fetching FAQ:', error);
        }
    };

    useEffect(() => {
        fetchFAQsdata();
    }, [page, pageSize]);

    const handleRegisterClick = () => {
        setIsEditMode(false);
        setModal(true);
        setFormData(defaultFormData);
        setSelectedDate(new Date());
    };

    const handleRowClick = (rowData: FAQs) => {
        fetchFAQdata(rowData);
        setIsEditMode(true);
        setModal(true);
        setFormData(defaultFormData);
        setSelectedDate(new Date(rowData.createdDate));
    };

    const handleCreateFAQs = async () => {
        const request = {
            title: formData.title,
            content: formData.content,
        };

        try {
            await postCreateFAQs(request);
            fetchFAQsdata();
            setModal(false);
            toast({
                title: 'FAQs 등록이 완료되었습니다.',
            });
        } catch (error) {
            toast({
                title: '등록 중 오류가 발생했습니다.',
            });
            console.error(error);
        }
    };

    const handleUpdateFAQs = async () => {
        const request = {
            boardId: formData.boardId,
            title: formData.title,
            content: formData.content,
        };

        try {
            await postUpdateFAQs(request);
            fetchFAQsdata();
            setModal(false);
            toast({
                title: 'FAQs 수정이 완료되었습니다.',
            });
        } catch (error) {
            toast({
                title: '수정 중 오류가 발생했습니다.',
            });
            console.error(error);
        }
    };

    const handleDeleteFAQs = async () => {
        const request = {
            boardId: formData.boardId,
            title: formData.title,
            content: formData.content,
        };

        try {
            await postDeleteFAQs(request);
            fetchFAQsdata();
            setModal(false);
            toast({
                title: 'FAQs 삭제가 완료되었습니다.',
            });
        } catch (error) {
            toast({
                title: '삭제 중 오류가 발생했습니다.',
            });
            console.error(error);
        }
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    const handleSearch = () => {
        fixedFilters = {
            keyword: filters.keyword,
        };

        setPage(1);
        fetchFAQsdata();
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        setPage(1);
    };

    return (
        <div className="panel mt-6">
            <>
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
                        <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">제목</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.keyword}
                                        onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="제목 검색어 입력"
                                    />
                                </div>

                                <div className="flex justify-end gap-2 mt-4">
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger"
                                        onClick={resetFilters}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={handleSearch}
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
                <div className="datatables">
                    <DataTable<FAQs>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={recordsData}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '순번',
                                width: 50,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: '제목',
                                width: 200,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="cursor-pointer text-left text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                        {row.title as ReactNode}
                                    </div>
                                ),
                            },
                            { 
                                accessor: 'createdDate', 
                                title: '작성일', 
                                width: 75,
                                textAlign: 'center',
                                render: (row) => row.createdDate?.split('T')[0].split(' ')[0]
                            },
                            {
                                accessor: 'viewCount',
                                title: '조회수',
                                width: 50,
                                textAlign: 'center',
                            },
                            // {
                            //     accessor: 'attachment',
                            //     title: '첨부파일',
                            //     width: 75,
                            //     textAlign: 'center',
                            //     render: (row) => {
                            //         return row.files && row.files.length > 0 ? (
                            //             <IconPdf className="!mx-auto" />
                            //         ) : null;
                            //     },
                            // },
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
                            }
                        })}
                    />
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleRegisterClick}>
                            등록
                        </button>
                    </div>
                </div>

                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={() => setModal(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setModal(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <>
                                                <h1 className="mt-6 text-center text-2xl font-bold">{isEditMode ? `세부 사항` : '추가하다'}</h1>
                                            </>
                                            <form className="py-10">
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32">제목</label>
                                                    <input
                                                        type="text"
                                                        name="title"
                                                        className="form-input"
                                                        value={formData.title}
                                                        placeholder="FAQ 질문 입력 (입력폼)"
                                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32">작성자</label>
                                                    <input
                                                        type="text"
                                                        name="updater"
                                                        className="form-input bg-gray-200"
                                                        value={formData.updater}
                                                        placeholder="관리자"
                                                        onChange={(e) => setFormData({ ...formData, updater: e.target.value })}
                                                        disabled={true}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32">등록일</label>
                                                    <Flatpickr
                                                        value={selectedDate}
                                                        options={{
                                                            dateFormat: 'Y-m-d',
                                                            position: 'auto left',
                                                            defaultDate: new Date(),
                                                            locale: Korean,
                                                            onReady: function (selectedDates, dateStr, instance) {
                                                                instance.monthElements.forEach((month) => {
                                                                    month.style.order = '2';
                                                                });
                                                                instance.yearElements.forEach((year) => {
                                                                    year.style.order = '1';
                                                                });
                                                            },
                                                        }}
                                                        className="form-input w-40"
                                                        onChange={(date) => setSelectedDate(date[0])}
                                                        placeholder="등록일"
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32">내용</label>
                                                    <textarea
                                                        name="content"
                                                        className="form-textarea"
                                                        rows={10}
                                                        placeholder="공지 직접입력 시 사용, 웹 에디터"
                                                        value={formData.content || ''}
                                                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                                    />
                                                </div>

                                                {/* <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-primary text-nowrap text-white">
                                                        첨부파일 업로드
                                                    </button>
                                                </div> */}
                                                <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                    <button type="button" className="btn btn-primary text-nowrap" onClick={isEditMode ? handleUpdateFAQs : handleCreateFAQs}>
                                                        {isEditMode ? `수정` : '등록'}
                                                    </button>
                                                    <button type="button" className="btn btn-danger text-nowrap text-white" onClick={handleDeleteFAQs}>
                                                        삭제
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                        목록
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

export default FAQListTable;
