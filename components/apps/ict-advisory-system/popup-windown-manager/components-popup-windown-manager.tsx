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

interface TableRecord {
    select: string;
    number: string;
    category: string;
    title: string;
    postPeriod: string;
    linkURL: string;
    postStatus: string;

}

const rowData = [
    {
        select: "선택",
        number: "순번",
        category: "분류",
        title: "제목",
        postPeriod: "게시기간",
        linkURL: "링크URL",
        postStatus: "게시상태"
    }, {
        select: "선택",
        number: "순번",
        category: "분류",
        title: "제목",
        postPeriod: "게시기간",
        linkURL: "링크URL",
        postStatus: "게시상태"
    }, {
        select: "선택",
        number: "순번",
        category: "분류",
        title: "제목",
        postPeriod: "게시기간",
        linkURL: "링크URL",
        postStatus: "게시상태"
    }, {
        select: "선택",
        number: "순번",
        category: "분류",
        title: "제목",
        postPeriod: "게시기간",
        linkURL: "링크URL",
        postStatus: "게시상태"
    }, {
        select: "선택",
        number: "순번",
        category: "분류",
        title: "제목",
        postPeriod: "게시기간",
        linkURL: "링크URL",
        postStatus: "게시상태"
    }, {
        select: "선택",
        number: "순번",
        category: "분류",
        title: "제목",
        postPeriod: "게시기간",
        linkURL: "링크URL",
        postStatus: "게시상태"
    }, {
        select: "선택",
        number: "순번",
        category: "분류",
        title: "제목",
        postPeriod: "게시기간",
        linkURL: "링크URL",
        postStatus: "게시상태"
    }, {
        select: "선택",
        number: "순번",
        category: "분류",
        title: "제목",
        postPeriod: "게시기간",
        linkURL: "링크URL",
        postStatus: "게시상태"
    }, {
        select: "선택",
        number: "순번",
        category: "분류",
        title: "제목",
        postPeriod: "게시기간",
        linkURL: "링크URL",
        postStatus: "게시상태"
    }, {
        select: "선택",
        number: "순번",
        category: "분류",
        title: "제목",
        postPeriod: "게시기간",
        linkURL: "링크URL",
        postStatus: "게시상태"
    },
];

const PopupWindownManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'no'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'no',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal, setModal] = useState(false);
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);


    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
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

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    const handleClick = (row) => {
        setIsEditMode(true);
        setModal2(true);
    };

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
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleClick}>
                        미리보기
                    </button>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={rowData}
                        columns={[
                            {
                                accessor: 'select',
                                title: '선택',
                                sortable: true,
                            },
                            {
                                accessor: 'number',
                                title: '순번',
                                sortable: true,
                            },
                            {
                                accessor: 'category',
                                title: '분류',
                                sortable: true,
                            },
                            {
                                accessor: 'title',
                                title: '제목',
                                sortable: true,
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => setModal(true)}>
                                        {row.title as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'postPeriod',
                                title: '게시기간',
                                sortable: true,

                            },
                            {
                                accessor: 'linkURL',
                                title: '링크URL',
                                sortable: true,
                            },
                            {
                                accessor: 'postStatus',
                                title: '게시상태',
                                sortable: true,
                            },
                        ]}
                        highlightOnHover
                        totalRecords={initialRecords.length}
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
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleClick}>
                        등록
                    </button>
                </div>

                <Transition appear show={modal2} as={Fragment}>
                    <Dialog as="div" open={modal2} onClose={() => setModal2(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-0 px-20 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setModal2(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="flex flex-col md:flex-row md:items-center mb-4 mt-10">
                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">팝업창명</label>
                                            <input
                                                type="text"
                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                placeholder="팝업창 이름 입력"
                                            />
                                        </div>

                                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">링크 URL</label>
                                            <input
                                                type="text"
                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                placeholder="팝업창 클릭시 이동할 URL 입력"
                                            />
                                        </div>

                                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">팝업창 위치</label>
                                            <div className='flex gap-4'>
                                                <div className='flex'>
                                                    <div className='flex items-center border px-2 rounded bg-gray-100'>X</div>
                                                    <input
                                                        type="text"
                                                        className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                        placeholder="X px좌표 입력폼"
                                                    />
                                                </div>
                                                <div className='flex'>
                                                    <div className='flex items-center border px-2 rounded bg-gray-100'>Y</div>
                                                    <input
                                                        type="text"
                                                        className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                        placeholder="Y px좌표 입력폼"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">팝업창 크기</label>
                                            <div className='flex gap-4'>
                                                <div className='flex'>
                                                    <div className='flex items-center border px-2 rounded bg-gray-100'>W</div>
                                                    <input
                                                        type="text"
                                                        className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                        placeholder="너비입력폼"
                                                    />
                                                </div>
                                                <div className='flex'>
                                                    <div className='flex items-center border px-2 rounded bg-gray-100'>H</div>
                                                    <input
                                                        type="text"
                                                        className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                        placeholder="높이 입력폼"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">내용</label>
                                            <div className='w-full h-[30rem] flex justify-center items-center border rounded'>공지 직접입력 시 사용, 웹 에디터</div>
                                        </div>

                                        <div className="mb-4 flex items-center justify-center gap-2 mt-4">
                                            <button type="button" className="btn btn-primary text-white" onClick={() => setModal(true)}>미리보기</button>
                                            <button type="button" className="btn btn-primary text-white">취소</button>
                                            <button type="button" className="btn btn-primary text-white">등록</button>

                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-2xl overflow-hidden rounded-lg border-0 p-0 px-20 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setModal(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>

                                        <h1 className="mt-6 text-center text-2xl font-bold mb-10">팝업 미리보기</h1>
                                        <div className='flex flex-col gap-4'>
                                            <div className='flex items-center justify-center border rounded'>팝업제목</div>
                                            <div className='flex items-center justify-center border rounded h-60 mb-10'>팝업내용</div>
                                        </div>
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

export default PopupWindownManagerListTable;
