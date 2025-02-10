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


const AutoSendEmailHistoryListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [mailsList, setMailsList] = useState<GetAutoSendingMailsResponse>([]);
    const [selectedMails, setSelectedMails] = useState<AutoSendingMails|null>(null);
    const [mailDetail, setMailDetail] = useState<GetAutoSendingMailResponse|null>(null);

    // show/hide
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'no',
        direction: 'asc',
    });

    const [modal, setModal] = useState(false);


    const { 
        postGetAutoSendingMails,
        postGetAutoSendingMail,
        postDeleteAutoMail,
    } = useApiAdvisorySystem();

    const cols = [
        { accessor: 'title', title: '제목' },
        { accessor: 'email', title: '성명' },
    ];

    const [search, setSearch] = useState<string>('');
    const [searchType, setSearchType] = useState<string>(cols[0].accessor);

    const fetchAutoSendingMails = async (searchtype:string = searchType, keyword:string = search) => {
        let reqDTO: GetAutoSendingMailsRequestDTO = {
            title: "",
            email: "",
        };

        if (keyword === null) {
            setSearchType(null);
        } else {
            reqDTO[searchtype] = keyword;
        }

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
        setSelectedMails(null);
        setMailDetail(null);
        setModal(false);
    }

    const handleDeleteMail = async () => {
        await deleteAutoSendingMail(selectedMails?.receiverId);
        await fetchAutoSendingMails();
        handleCloseDetail();
    }

    const handleSearch = () => {
        setPage(1);
        setSearch(search);
        fetchAutoSendingMails();
    }

    useEffect(() => {
        fetchAutoSendingMails();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        <select
                            className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                            value={searchType}
                            onChange={(e) => setSearchType(e.target.value)}
                        >
                            {cols.map((col, i) => (
                                <option key={i} value={col.accessor}>
                                    {col.title}
                                </option>
                            ))}
                        </select>

                        <div className="w-full">
                            <div className="flex">
                                <input 
                                    type="text" 
                                    className="form-input ltr:rounded-r-none rtl:rounded-l-none" 
                                    placeholder="검색어 입력" 
                                    value={search} 
                                    onChange={(e) => setSearch(e.target.value)} 
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleSearch();
                                        }
                                    }}
                                />

                                <button 
                                    type="button" 
                                    className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                    onClick={() => {
                                        handleSearch();
                                    }}
                                >
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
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
                        highlightOnHover
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={(p) => setPage(p)}
                        onRecordsPerPageChange={setPageSize}
                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                        sortStatus={sortStatus}
                        onSortStatusChange={setSortStatus}
                        minHeight={200}
                        withTableBorder={true}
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
                                                        {mailDetail?.mailFileInfoList.length > 0 ? (
                                                            mailDetail?.mailFileInfoList.map((mailFile, index) => (
                                                                <input 
                                                                    key={index}
                                                                    id="programCode" 
                                                                    type="text"
                                                                    className="form-input" 
                                                                    value={mailFile.fileName} 
                                                                    placeholder="" 
                                                                    readOnly={true}
                                                                />
                                                            ))
                                                        ) : (
                                                            <input type="text" className="form-input" value="" placeholder="" readOnly={true} />
                                                        )}
                                                    </div>
                                                    <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                        <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => handleCloseDetail()}>
                                                            뒤로
                                                        </button>
                                                        <button type="button" className="btn btn-primary text-nowrap" onClick={() => handleDeleteMail()}>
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
