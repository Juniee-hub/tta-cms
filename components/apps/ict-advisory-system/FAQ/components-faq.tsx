'use client';

import IconX from '@/components/icon/icon-x';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { GetQnAsRequest } from '@/types/advisorySystem/parameters';
import { FAQs } from '@/types/advisorySystem/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

interface TableRecord {
    no: string;
    title: string;
    attachment: string;
    createdDate: string;
    views: string;
}

// const rowData = [
//     {
//         no: 'No',
//         title: '제목',
//         attachment: '첨부파일',
//         createdDate: '작성일',
//         views: '조회수',
//     },
//     {
//         no: 'No',
//         title: '제목',
//         attachment: '첨부파일',
//         createdDate: '작성일',
//         views: '조회수',
//     },
//     {
//         no: 'No',
//         title: '제목',
//         attachment: '첨부파일',
//         createdDate: '작성일',
//         views: '조회수',
//     },
//     {
//         no: 'No',
//         title: '제목',
//         attachment: '첨부파일',
//         createdDate: '작성일',
//         views: '조회수',
//     },
//     {
//         no: 'No',
//         title: '제목',
//         attachment: '첨부파일',
//         createdDate: '작성일',
//         views: '조회수',
//     },
//     {
//         no: 'No',
//         title: '제목',
//         attachment: '첨부파일',
//         createdDate: '작성일',
//         views: '조회수',
//     },
//     {
//         no: 'No',
//         title: '제목',
//         attachment: '첨부파일',
//         createdDate: '작성일',
//         views: '조회수',
//     },
//     {
//         no: 'No',
//         title: '제목',
//         attachment: '첨부파일',
//         createdDate: '작성일',
//         views: '조회수',
//     },
//     {
//         no: 'No',
//         title: '제목',
//         attachment: '첨부파일',
//         createdDate: '작성일',
//         views: '조회수',
//     },
//     {
//         no: 'No',
//         title: '제목',
//         attachment: '첨부파일',
//         createdDate: '작성일',
//         views: '조회수',
//     },
// ];

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'name', title: '성명' },
    { accessor: 'id', title: '아이디' },
    { accessor: 'department_name', title: '부서명' },
    { accessor: 'contact', title: '연락처' },
    { accessor: 'selected', title: '선택' },
];

const FAQListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<FAQs[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [search, setSearch] = useState('');
    const [modal, setModal] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState<FAQs | null>(null);
    const [isReadOnly, setIsReadOnly] = useState(true);
    const { postGetFAQs } = useApiAdvisorySystem();
    const [isEditMode, setIsEditMode] = useState(false);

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
        setSelectedCompany(null);
        setIsReadOnly(false);
        setModal(true);
    };

    const handleRowClick = (rowData: FAQs) => {
        setSelectedCompany(rowData);
        setIsEditMode(false);
        setModal(true);
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    // useEffect(() => {
    //     const from = (page - 1) * pageSize;
    //     const to = from + pageSize;
    //     setRecordsData([...initialRecords.slice(from, to)]);
    // }, [page, pageSize, initialRecords]);

    // useEffect(() => {
    //     const data = sortBy(initialRecords, sortStatus.columnAccessor);
    //     setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
    //     setPage(1);
    // }, [sortStatus]);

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
                        columns={[
                            {
                                accessor: 'boardId',
                                title: 'No',
                                sortable: true,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: '제목',
                                 // sortable: true,
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                        {row.title as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'attachment',
                                title: '첨부파일',
                                sortable: true,
                                textAlign: 'center',
                            },
                            { accessor: 'createdDate', title: '작성일', textAlign: 'center', render: (row) => row.createdDate?.split('T')[0].split(' ')[0] },
                            {
                                accessor: 'viewCount',
                                title: '조회수',
                                sortable: true,
                                textAlign: 'center',
                            },
                        ]}
                        highlightOnHover
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={(p) => setPage(p)}
                        onRecordsPerPageChange={setPageSize}
                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                        // sortStatus={sortStatus}
                        // onSortStatusChange={setSortStatus}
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
                                            <> {isReadOnly ? <h1 className="mt-6 text-center text-2xl font-bold">세부 사항</h1> : <h1 className="mt-6 text-center text-2xl font-bold">추가하다</h1>}</>
                                            <form className="py-10">
                                                {isReadOnly && (
                                                    <>
                                                        <div className="mb-4 items-center gap-2 sm:flex md:gap-10">
                                                            <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                                제목
                                                            </label>
                                                            <input
                                                                id="programCode"
                                                                type="text"
                                                                className="form-input"
                                                                value={selectedCompany?.title}
                                                                placeholder="FAQ 질문 입력 (입력폼)"
                                                                readOnly={true}
                                                            />
                                                        </div>
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                                작성자
                                                            </label>
                                                            <input id="programCode" type="text" className="form-input" value={selectedCompany?.createdDate} placeholder="관리자" readOnly={true} />
                                                        </div>
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                                등록일
                                                            </label>
                                                            <input id="programCode" type="text" className="form-input" value={'등록일자 표출'} placeholder="등록일자 표출" readOnly={true} />
                                                        </div>
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-32">
                                                                내용
                                                            </label>
                                                            <textarea id="codeDesc" className="form-textarea " rows={20} placeholder="공지 직접입력 시 사용, 웹 에디터" readOnly={isReadOnly} />
                                                        </div>
                                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap text-white">
                                                                첨부파일 업로드
                                                            </button>
                                                        </div>
                                                        <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap text-white">
                                                                목록
                                                            </button>
                                                            <button type="button" className="btn btn-danger text-nowrap text-white" onClick={() => setModal(false)}>
                                                                취소
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                등록
                                                            </button>
                                                        </div>
                                                    </>
                                                )}
                                                {!isReadOnly && (
                                                    <>
                                                        <div className="mb-4 items-center gap-2 sm:flex md:gap-10">
                                                            <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                                제목
                                                            </label>
                                                            <input
                                                                id="programCode"
                                                                type="text"
                                                                className="form-input"
                                                                value={selectedCompany?.title}
                                                                placeholder="FAQ 질문 입력 (입력폼)"
                                                                readOnly={true}
                                                            />
                                                        </div>
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                                작성자
                                                            </label>
                                                            <input id="programCode" type="text" className="form-input" value={selectedCompany?.createdDate} placeholder="관리자" readOnly={true} />
                                                        </div>
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                                등록일
                                                            </label>
                                                            <input id="programCode" type="text" className="form-input" placeholder="등록일자 표출" readOnly={true} />
                                                        </div>
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-32">
                                                                내용
                                                            </label>
                                                            <textarea id="codeDesc" className="form-textarea " rows={20} placeholder="공지 직접입력 시 사용, 웹 에디터" readOnly={isReadOnly} />
                                                        </div>
                                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap text-white">
                                                                첨부파일 업로드
                                                            </button>
                                                        </div>
                                                        <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap text-white">
                                                                목록
                                                            </button>
                                                            <button type="button" className="btn btn-danger text-nowrap text-white" onClick={() => setModal(false)}>
                                                                취소
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                수정
                                                            </button>
                                                        </div>
                                                    </>
                                                )}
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
