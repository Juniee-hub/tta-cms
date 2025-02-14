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
import { 
    GetAutoSendingMailsResponse,
    AutoSendingMails,
    GetAutoSendingMailResponse,
} from '@/types/advisorySystem/types';
import { 
    GetAutoSendingMailsRequestDTO,
    GetAutoSendingMailRequestDTO
} from '@/types/advisorySystem/parameters';
import IconPdf from '@/components/icon/icon-pdf';


const defaultFilters = {
    title: '',
    email: '',
}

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
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);


    const { 
        postGetAutoSendingMails,
        postGetAutoSendingMail,
        postDeleteAutoMail,
    } = useApiAdvisorySystem();

    const fetchAutoSendingMails = async () => {
        let reqDTO: GetAutoSendingMailsRequestDTO = {
            title: fixedFilters.title,
            email: fixedFilters.email,
        };

        try {
            const response = await postGetAutoSendingMails(reqDTO, page-1, pageSize);
            setMailsList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchAutoSendingMailDetail = async (receiverId:number) => {
        let reqDTO: GetAutoSendingMailRequestDTO = {
            receiverId: receiverId,
        };

        try {
            const response = await postGetAutoSendingMail(reqDTO);
            setMailDetail(response);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const deleteAutoSendingMail = async (receiverId:number) => {
        let reqDTO: GetAutoSendingMailRequestDTO = {
            receiverId: receiverId,
        };

        try {
            const response = await postDeleteAutoMail(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const handleClickDetail = async (rowData:AutoSendingMails) => {
        await fetchAutoSendingMailDetail(rowData.receiverId);
        setSelectedMails(rowData);
        setModal(true);
    }

    const handleCloseDetail = async () => {
        setSelectedMails({} as AutoSendingMails);
        setMailDetail({} as GetAutoSendingMailResponse);
        setModal(false);
    }

    const handleDeleteMail = async () => {
        await deleteAutoSendingMail(selectedMails.receiverId);
        await fetchAutoSendingMails();
        handleCloseDetail();
    }

    const handleMailsSearch = () => {
        fixedFilters = filters;
        setPage(1);
        fetchAutoSendingMails();
    }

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
                                            onKeyPress={handleKeyPress}
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <label className="w-32 text-sm font-medium">수신자 이메일 주소</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={filters.email}
                                            onChange={(e) => setFilters({ ...filters, email: e.target.value })}
                                            placeholder="이메일 주소 입력"
                                            onKeyPress={handleKeyPress}
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3 pt-4">
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger px-6 py-2 rounded-lg flex items-center gap-2"
                                        onClick={() => {
                                            setFilters(defaultFilters);
                                            fixedFilters = defaultFilters;
                                            fetchAutoSendingMails();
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
                                        onClick={handleMailsSearch}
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
                            }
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => handleCloseDetail()}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <>
                                            <h1 className="mt-6 text-center text-2xl font-bold">세부 사항</h1>


                                            <form className="py-10">

                                                <>
                                                    <div className="mb-4 items-center gap-2 sm:flex md:gap-10">
                                                        <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                            발신인
                                                        </label>
                                                        <input 
                                                            id="sender"
                                                            type="text"
                                                            className="form-input"
                                                            value={mailDetail?.sender}
                                                            placeholder=""
                                                            readOnly={true}
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                            수신인
                                                        </label>
                                                        <input 
                                                            id="receiver" 
                                                            type="text" 
                                                            className="form-input" 
                                                            value={mailDetail?.receiver} 
                                                            placeholder="관리자" 
                                                            readOnly={true}
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                            제목
                                                        </label>
                                                        <input
                                                            id="title"
                                                            type="text"
                                                            className="form-input"
                                                            value={mailDetail?.title} 
                                                            placeholder="등록일자 표출" 
                                                            readOnly={true}
                                                        />
                                                    </div>
                                                    <div className="mb-4 items-center gap-2 sm:flex md:gap-10">
                                                        <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                            발송결과
                                                        </label>
                                                        <input 
                                                            id="statusNm" 
                                                            type="text" 
                                                            className="form-input"
                                                            value={mailDetail?.statusNm} 
                                                            placeholder="" 
                                                            readOnly={true} 
                                                        />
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
                                                        <div className="flex-1">
                                                            {mailDetail.mailFileInfoList?.length > 0 ? (
                                                                <div className="flex flex-wrap gap-3">
                                                                    {mailDetail.mailFileInfoList.map((mailFile, index) => (
                                                                        <div 
                                                                            key={index} 
                                                                            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 hover:bg-gray-100 cursor-pointer"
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

                                                    <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                        <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => handleCloseDetail()}>
                                                            목록
                                                        </button>
                                                        <button type="button" className="btn btn-danger text-nowrap" onClick={() => handleDeleteMail()}>
                                                            삭제
                                                        </button>
                                                    </div>
                                                </>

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

export default AutoSendEmailHistoryListTable;
