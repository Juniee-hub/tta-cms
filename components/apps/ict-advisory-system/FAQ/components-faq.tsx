'use client';

import { FormField } from '@/components/common/form/FormField';
import { ButtonFilter } from '@/components/common/search/button-filter';
import { DatePickerFilter } from '@/components/common/search/datepicker-filter';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { TextFilter } from '@/components/common/search/text-filter';
import IconX from '@/components/icon/icon-x';
import { useToast } from '@/hooks/use-toast';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { FAQs } from '@/types/advisorySystem/types';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from 'flatpickr/dist/l10n/ko.js';
import { DataTable } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';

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
    const [showFilters, setShowFilters] = useState(false);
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

        if (page === 1) {
            fetchFAQsdata();
        } else {
            setPage(1);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = { ...defaultFilters };
        setResetfilters(true);
        setPage(1);
        fetchFAQsdata();
    };

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <TextFilter label="제목" value={filters.keyword} onChange={(value) => setFilters({ ...filters, keyword: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>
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
                                title: '번호',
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
                                render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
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
                            },
                        })}
                    />
                    <div className="mb-4 flex items-center justify-end gap-2">
                        <button type="button" className="btn btn-primary text-nowrap text-white" onClick={handleRegisterClick}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={() => setModal(false)} />
                                        <ModalTitle title={isEditMode ? `FAQ 수정` : 'FAQ 등록'} />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => setModal(false)}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <>
                                            <>{/* <h1 className="mt-6 text-center text-2xl font-bold">{isEditMode ? `세부 사항` : '추가하다'}</h1> */}</>
                                            <form className="py-10">
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32">제목</label>
                                                    <input
                                                        type="text"
                                                        name="title"
                                                        className="form-input"
                                                        value={formData.title}
                                                        maxLength={100}
                                                        placeholder="FAQ 질문 입력 (입력폼)"
                                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                        readOnly={isEditMode}
                                                    />
                                                    <FormField.Input
                                                        label="작성자"
                                                        id="updater"
                                                        value={formData.updater}
                                                        maxLength={100}
                                                        placeholder="관리자"
                                                        onChange={(e) => setFormData({ ...formData, updater: e.target.value })}
                                                        readOnly={isEditMode}
                                                    />
                                                    <DatePickerFilter
                                                        label="등록일"
                                                        value={selectedDate ? selectedDate.toISOString() : ''}
                                                        onChange={(dateString) => setSelectedDate(new Date(dateString))}
                                                    />
                                                    <FormField.TextArea
                                                        label="내용"
                                                        id="content"
                                                        value={formData.content || ''}
                                                        maxLength={300}
                                                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                                        placeholder="공지 직접입력 시 사용, 웹 에디터"
                                                    />

                                                    {/* <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-primary text-nowrap text-white">
                                                        첨부파일 업로드
                                                    </button>
                                                </div> */}
                                                    <div className="mt-6 flex items-center justify-center gap-2">
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={isEditMode ? handleUpdateFAQs : handleCreateFAQs}>
                                                            {isEditMode ? `수정` : '등록'}
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-delete" onClick={handleDeleteFAQs}>
                                                            삭제
                                                        </button>
                                                        <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => setModal(false)}>
                                                            목록
                                                        </button>
                                                    </div>
                                                </form>
                                            </div>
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
