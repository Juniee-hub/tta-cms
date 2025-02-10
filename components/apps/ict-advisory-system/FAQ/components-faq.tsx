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

const cols = [{ accessor: 'title', title: '제목' }];

const FAQListTable = () => {
    const { toast } = useToast();
    const { postGetFAQs, postCreateFAQs, postUpdateFAQs, postDeleteFAQs } = useApiAdvisorySystem();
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
    const [formData, setFormData] = useState({
        boardId: 0,
        title: '',
        writer: '',
        createdDate: '',
        content: '',
    });
    const fetchFAQsdata = async (searchType: string = searchtype, keyword: string = search) => {
        let reqDTO = {
            title: '',
        };
        if (!keyword) {
            keyword = '';
            searchType = '';
        }

        try {
            reqDTO[searchType] = keyword;

            const response = await postGetFAQs(reqDTO, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching FAQs:', error);
        }
    };

    useEffect(() => {
        fetchFAQsdata();
    }, [page, pageSize]);

    const handleRegisterClick = () => {
        setIsEditMode(false);
        setModal(true);
        setFormData({ boardId: 0, title: '', writer: 'TTA', createdDate: '', content: '' });
        setSelectedDate(new Date());
    };

    const handleRowClick = (rowData: FAQs) => {
        setIsEditMode(true);
        setModal(true);
        setFormData({ boardId: rowData.boardId, title: rowData.title, writer: 'TTA', createdDate: rowData.createdDate, content: rowData.content || '' });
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

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        <div className="w-full">
                            <div className="flex">
                                <input
                                    type="text"
                                    className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                    placeholder="검색어 입력"
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        fetchFAQsdata(searchtype, e.target.value);
                                    }}
                                />

                                <button
                                    type="button"
                                    className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                    onClick={() => {
                                        setPage(1);
                                        fetchFAQsdata(searchtype, search);
                                    }}
                                >
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-primary text-nowrap  text-white">
                        질문목록 다운로드
                    </button>
                </div>
                <div className="datatables">
                    <DataTable<FAQs>
                        className="table-hover whitespace-nowrap"
                        records={recordsData}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '순번',
                                width: 75,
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
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'attachment',
                                title: '첨부파일',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => {
                                    return row.files && row.files.length > 0 ? (
                                        <IconPdf className="!mx-auto" />
                                    ) : null;
                                },
                            },
                        ]}
                        highlightOnHover
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={(p) => setPage(p)}
                        onRecordsPerPageChange={setPageSize}
                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                        minHeight={200}
                        withTableBorder={true}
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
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
                                                        name="writer"
                                                        className="form-input"
                                                        value={formData.writer}
                                                        placeholder="관리자"
                                                        onChange={(e) => setFormData({ ...formData, writer: e.target.value })}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32">등록일</label>
                                                    <Flatpickr
                                                        value={selectedDate}
                                                        options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                        className="form-input w-40"
                                                        onChange={(date) => setSelectedDate(date[0])}
                                                        placeholder="시작일"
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

                                                <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-primary text-nowrap text-white">
                                                        첨부파일 업로드
                                                    </button>
                                                </div>
                                                <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                    <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                        목록
                                                    </button>
                                                    <button type="button" className="btn btn-danger text-nowrap text-white" onClick={handleDeleteFAQs}>
                                                        취소
                                                    </button>
                                                    <button type="button" className="btn btn-primary text-nowrap" onClick={isEditMode ? handleUpdateFAQs : handleCreateFAQs}>
                                                        {isEditMode ? `수정` : '등록'}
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

export default FAQListTable;
