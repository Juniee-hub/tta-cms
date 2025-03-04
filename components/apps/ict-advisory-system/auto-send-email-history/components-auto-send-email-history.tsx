'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment, ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetAutoSendingMailsResponse, AutoSendingMails, GetAutoSendingMailResponse } from '@/types/advisorySystem/types';
import { GetAutoSendingMailsRequestDTO, GetAutoSendingMailRequestDTO } from '@/types/advisorySystem/parameters';
import IconPdf from '@/components/icon/icon-pdf';
import { FormField } from '@/components/common/form/FormField';
import IconFile from '@/components/icon/icon-file';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';

const defaultFilters = {
    title: '',
    email: '',
};

let fixedFilters = defaultFilters;

const AutoSendEmailHistoryListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [mailsList, setMailsList] = useState<AutoSendingMails[]>([]);
    const [selectedMails, setSelectedMails] = useState<AutoSendingMails>({} as AutoSendingMails);
    const [mailDetail, setMailDetail] = useState<GetAutoSendingMailResponse>({} as GetAutoSendingMailResponse);

    // show/hide
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'no',
        direction: 'asc',
    });

    const [modal, setModal] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const { postGetAutoSendingMails, postGetAutoSendingMail, postDeleteAutoMail } = useApiAdvisorySystem();

    const fetchAutoSendingMails = async () => {
        let reqDTO: GetAutoSendingMailsRequestDTO = {
            title: fixedFilters.title,
            email: fixedFilters.email,
        };

        try {
            const response = await postGetAutoSendingMails(reqDTO, page - 1, pageSize);
            setMailsList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchAutoSendingMailDetail = async (receiverId: number) => {
        let reqDTO: GetAutoSendingMailRequestDTO = {
            receiverId: receiverId,
        };

        try {
            const response = await postGetAutoSendingMail(reqDTO);
            setMailDetail(response);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const deleteAutoSendingMail = async (receiverId: number) => {
        let reqDTO: GetAutoSendingMailRequestDTO = {
            receiverId: receiverId,
        };

        try {
            const response = await postDeleteAutoMail(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleClickDetail = async (rowData: AutoSendingMails) => {
        await fetchAutoSendingMailDetail(rowData.receiverId);
        setSelectedMails(rowData);
        setModal(true);
    };

    const handleCloseDetail = async () => {
        setSelectedMails({} as AutoSendingMails);
        setMailDetail({} as GetAutoSendingMailResponse);
        setModal(false);
    };

    const handleDeleteMail = async () => {
        await deleteAutoSendingMail(selectedMails.receiverId);
        await fetchAutoSendingMails();
        handleCloseDetail();
    };

    const handleMailsSearch = () => {
        fixedFilters = filters;
        setPage(1);
        fetchAutoSendingMails();
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleMailsSearch();
        }
    };

    useEffect(() => {
        fetchAutoSendingMails();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
            email: filters.email,
        };

        if (page === 1) {
            fetchAutoSendingMails();
        } else {
            setPage(1);
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setPage(1);
        fetchAutoSendingMails();
    };

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <TextFilter label="제목" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} placeholder="제목 입력" onKeyPress={handleKeyPress} />

                    <TextFilter label=" 이메일 주소" value={filters.email} onChange={(value) => setFilters({ ...filters, email: value })} placeholder="이메일 주소 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>

                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={mailsList}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '번호',
                                width: 50,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'statusNm',
                                title: '상태',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'sender',
                                title: '발신자',
                                width: 100,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'receiver',
                                title: '수신자',
                                width: 100,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: '제목',
                                width: 200,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="cursor-pointer text-left text-blue-600 hover:text-blue-800" onClick={() => handleClickDetail(row)}>
                                        {row.title as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'sendDate',
                                title: '발송일자',
                                width: 75,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="text-center">
                                        {/* {`${row.sendDate?.split('T')[0]} ${row.sendDate?.split('T')[1].split('.')[0]}`} */}
                                        {`${row.sendDate?.split('T')[0]}`}
                                    </div>
                                ),
                            },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={setPage}
                        minHeight={250}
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
                                        <ModalCloseButton handleCloseModal={handleCloseDetail} />
                                        <ModalTitle title="발송메일 내역" />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => handleCloseDetail()}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <>
                                            {/* <h1 className="mt-6 text-center text-2xl font-bold">세부 사항</h1> */}

                                            <form className="py-10">
                                                <>
                                                    <div className="mb-4 items-center gap-2 sm:flex md:gap-10">
                                                        <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                            발신인
                                                        </label>
                                                        <input id="sender" type="text" className="form-input" value={mailDetail?.sender} placeholder="" readOnly={true} />
                                                    </div>
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                            수신인
                                                        </label>
                                                        <input id="receiver" type="text" className="form-input" value={mailDetail?.receiver} placeholder="관리자" readOnly={true} />
                                                    </div>
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                            제목
                                                        </label>
                                                        <input id="title" type="text" className="form-input" value={mailDetail?.title} placeholder="등록일자 표출" readOnly={true} />
                                                    </div>
                                                    <div className="mb-4 items-center gap-2 sm:flex md:gap-10">
                                                        <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                            발송결과
                                                        </label>
                                                        <input id="statusNm" type="text" className="form-input" value={mailDetail?.statusNm} placeholder="" readOnly={true} />
                                                    </div>
                                                    <div className="mb-4 items-center gap-2 sm:flex md:gap-10">
                                                        <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                            XML 메일 보기
                                                        </label>
                                                        <input type="text" className="form-input" value="" placeholder="" readOnly={true} />
                                                    </div>
                                                    <div className="mb-4 items-center gap-2 sm:flex md:gap-10">
                                                        <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                            첨부파일
                                                        </label>
                                                        <div className="w-full flex-1">
                                                            {mailDetail.mailFileInfoList?.length > 0 ? (
                                                                <div className="flex flex-wrap gap-3">
                                                                    {mailDetail.mailFileInfoList.map((mailFile, index) => (
                                                                        <div
                                                                            key={index}
                                                                            className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 hover:bg-gray-100"
                                                                        >
                                                                            <IconFile className="h-5 w-5 text-red-500" />
                                                                            <span className="text-sm text-gray-700">{mailFile.fileName}</span>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <div className="text-sm text-gray-500">첨부된 파일이 없습니다.</div>
                                                            )}
                                                        </div>
                                                    </div>
                                            <div className="px-4 pt-4">
                                                <h1 className="mb-4 text-center text-2xl font-bold">세부 사항</h1>
                                                <form>
                                                    <>
                                                        <FormField.Input label="발신인" id="title" value={mailDetail?.sender} maxLength={100} readOnly />
                                                        <FormField.Input label="수신인" id="receiver" value={mailDetail?.receiver} maxLength={100} readOnly />

                                                        <FormField.Input label="제목" id="title" value={mailDetail?.title} maxLength={100} readOnly />

                                                        <FormField.Input label="발송결과" id="statusNm" value={mailDetail?.statusNm} maxLength={100} readOnly />

                                                        <FormField.Input label=" XML 메일 보기" id="statusNm" value={''} maxLength={100} readOnly />

                                                        <div className="mb-4 items-center gap-4 sm:flex">
                                                            <label htmlFor="programCode" className="w-[6.25rem] shrink-0">
                                                                첨부파일
                                                            </label>
                                                            <div className="w-full flex-1">
                                                                {mailDetail.mailFileInfoList?.length > 0 ? (
                                                                    <div className="flex flex-wrap gap-3">
                                                                        {mailDetail.mailFileInfoList.map((mailFile, index) => (
                                                                            <div
                                                                                key={index}
                                                                                className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 hover:bg-gray-100"
                                                                            >
                                                                                <IconFile className="h-5 w-5 text-red-500" />
                                                                                <span className="text-sm text-gray-700">{mailFile.fileName}</span>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <div className="text-sm text-gray-500">첨부된 파일이 없습니다.</div>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="mt-6 flex items-center justify-center gap-2">
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-delete" onClick={() => handleDeleteMail()}>
                                                                삭제
                                                            </button>
                                                            <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => handleCloseDetail()}>
                                                                목록
                                                            </button>
                                                        </div>
                                                    </>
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
        </div>
    );
};

export default AutoSendEmailHistoryListTable;
