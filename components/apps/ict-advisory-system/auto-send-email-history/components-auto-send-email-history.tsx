'use client';

import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import DataTableWrapper from '@/components/common/datatable/data-table';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { DeleteFormButton, ListFormButton } from '@/components/common/button/form';
import { EditButton, DeleteButton, UnderlineButton } from '@/components/common/datatable/button';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetAutoSendingMailRequestDTO, GetAutoSendingMailsRequestDTO } from '@/types/advisorySystem/parameters';
import { AutoSendingMails, GetAutoSendingMailResponse } from '@/types/advisorySystem/types';
import CheckModal from '@/components/common/modal/check-modal';
import LoadingDialog from '@/components/common/form/Loading';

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

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deleteMail, setDeleteMail] = useState<AutoSendingMails | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'statusNm',
            title: '상태',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'sender',
            title: '발신자',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep">
                    {row.sender}
                </div>
            )
        },
        {
            accessor: 'receiver',
            title: '수신자',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep">
                    {row.receiver}
                </div>
            )
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            width: 350,
            textAlign: 'left',
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep">
                    {row.title}
                </div>
            ),
        },
        {
            accessor: 'sendDate',
            title: '발송일자',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="text-center">
                    {`${row.sendDate?.split('T')[0] || ''}`}
                </div>
            ),
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        text="삭제"
                        onClick={() => {
                            setDeleteMail(row);
                            setIsDeleteModalOpen(true);
                        }}
                    />
                    <EditButton text="내역 확인" onClick={() => handleClickDetail(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<AutoSendingMails>[];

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
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchAutoSendingMails();
    }, []);
    
    const fetchAutoSendingMailDetail = async (receiverId: number) => {
        let reqDTO: GetAutoSendingMailRequestDTO = {
            receiverId: receiverId,
        };

        try {
            const response = await postGetAutoSendingMail(reqDTO);
            setMailDetail(response);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const deleteAutoSendingMail = async (receiverId: number) => {
        let reqDTO: GetAutoSendingMailRequestDTO = {
            receiverId: receiverId,
        };

        try {
            const response = await postDeleteAutoMail(reqDTO);
        } catch (error) {
            console.log('Error:', error);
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
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        if (deleteMail) {
            await deleteAutoSendingMail(deleteMail.receiverId);
            await fetchAutoSendingMails();
        }
        
        setDeleteMail(null);
        setIsLoading(false);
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
        <div className="panel mt-0">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <TextFilter label="제목" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />

                    <TextFilter label="이메일 주소" value={filters.email} onChange={(value) => setFilters({ ...filters, email: value })} placeholder="이메일 주소 검색어 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>

                <DataTableWrapper columns={columns} data={mailsList} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />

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
                                        <div className="w-full overflow-x-auto">
                                            <table className="w-full table-fixed border">
                                                <colgroup>
                                                    <col style={{ width: 100, minWidth: 100 }} />
                                                    <col style={{ width: 160, minWidth: 160 }} />
                                                    <col style={{ width: 'auto', minWidth: 450 }} />
                                                </colgroup>
                                                <tbody>
                                                    <tr>
                                                        <th rowSpan={6} className="border-r bg-gray-100 px-4 text-center">
                                                            내역
                                                        </th>
                                                        <th className="border-r bg-gray-100 px-4 text-left">발신자</th>
                                                        <td>{mailDetail?.sender || '-'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">수신자</th>
                                                        <td>{mailDetail?.receiver || '-'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">제목</th>
                                                        <td>{mailDetail?.title || '-'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">발송 결과</th>
                                                        <td>{mailDetail?.statusNm || '-'}</td>
                                                    </tr>
                                                    <tr>
                                                        <th className="border-r bg-gray-100 px-4 text-left">XML 메일 보기</th>
                                                        <td>-</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                        <div className="mt-6 flex items-center justify-end gap-2">
                                            <ListFormButton type="button" text="목록" onClick={() => handleCloseDetail()} />
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteMail} type="delete" />
                <LoadingDialog isLoading={isLoading} />
            </>
        </div>
    );
};

export default AutoSendEmailHistoryListTable;
