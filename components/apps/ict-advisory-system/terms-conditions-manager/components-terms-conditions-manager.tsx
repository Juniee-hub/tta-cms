'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

interface TableRecord {
    number: string;
    termsName: string;
    termsContents: string;
    registrationDate: string;
}

const rowData = [
    {
        number: "번호",
        termsName: "이용약관명",
        termsContents: "이용약관내용",
        registrationDate: "등록일자",
    },
    {
        number: "번호",
        termsName: "이용약관명",
        termsContents: "이용약관내용",
        registrationDate: "등록일자",
    }, {
        number: "번호",
        termsName: "이용약관명",
        termsContents: "이용약관내용",
        registrationDate: "등록일자",
    }, {
        number: "번호",
        termsName: "이용약관명",
        termsContents: "이용약관내용",
        registrationDate: "등록일자",
    }, {
        number: "번호",
        termsName: "이용약관명",
        termsContents: "이용약관내용",
        registrationDate: "등록일자",
    }, {
        number: "번호",
        termsName: "이용약관명",
        termsContents: "이용약관내용",
        registrationDate: "등록일자",
    }, {
        number: "번호",
        termsName: "이용약관명",
        termsContents: "이용약관내용",
        registrationDate: "등록일자",
    }, {
        number: "번호",
        termsName: "이용약관명",
        termsContents: "이용약관내용",
        registrationDate: "등록일자",
    }, {
        number: "번호",
        termsName: "이용약관명",
        termsContents: "이용약관내용",
        registrationDate: "등록일자",
    },
];

const TermsConditionsManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'number'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'no',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal, setModal] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState<TableRecord | null>(null);
    const [isReadOnly, setIsReadOnly] = useState(true);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const handleRegisterClick = () => {
        setSelectedCompany(null);
        setIsReadOnly(false);
        setModal(true);
    };

    const handleRowClick = (rowData) => {
        setSelectedCompany(rowData);
        setIsReadOnly(true);
        setModal(true);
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

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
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
                                <input
                                    type="text"
                                    className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                    placeholder="검색어 입력"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />

                                <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={recordsData}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'number',
                                title: '번호',
                                 // sortable: true,
                            },
                            {
                                accessor: 'termsName',
                                title: '이용약관명',
                                 // sortable: true,
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                        {row.termsName as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'termsContents',
                                title: '이용약관내용',
                                 // sortable: true,
                            },
                            {
                                accessor: 'registrationDate',
                                title: '등록일자',
                                 // sortable: true,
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
                                            <> {isReadOnly ? (
                                                <h1 className="mt-6 text-center text-2xl font-bold">세부 사항</h1>
                                            ) : (
                                                <h1 className="mt-6 text-center text-2xl font-bold">추가하다</h1>
                                            )}
                                            </>
                                            <form className="py-10">
                                                {isReadOnly && (
                                                    <>
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                                등록일
                                                            </label>
                                                            <input id="programCode" type="text" className="form-input" value={selectedCompany?.termsName} placeholder="등록일자 표출" readOnly={true} />
                                                        </div>
                                                        <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-32">
                                                                이용약관내용
                                                            </label>
                                                            <textarea
                                                                id="codeDesc"
                                                                className="form-textarea "
                                                                rows={20}
                                                                placeholder="약관 전문 입력 (텍스트 박스)"
                                                                readOnly={isReadOnly}
                                                            />
                                                        </div>
                                                        <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap text-white" >
                                                                수정
                                                            </button>
                                                            <button type="button" className="btn btn-danger text-nowrap text-white" onClick={() => setModal(false)}>
                                                                삭제
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap">
                                                                목록
                                                            </button>
                                                        </div>
                                                    </>
                                                )}
                                                {!isReadOnly && (
                                                    <>
                                                        <div className="mb-4 items-center gap-2 sm:flex md:gap-10">
                                                            <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                                이용약관명
                                                            </label>
                                                            <input id="programCode" type="text" className="form-input" placeholder="FAQ 질문 입력 (입력폼)" readOnly={true} />
                                                        </div>
                                                        <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-32">
                                                                이용약관내용
                                                            </label>
                                                            <textarea
                                                                id="codeDesc"
                                                                className="form-textarea "
                                                                rows={20}
                                                                placeholder="공지 직접입력 시 사용, 웹 에디터"
                                                                readOnly={isReadOnly}
                                                            />
                                                        </div>
                                                        <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => setModal(false)}>
                                                                목록
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                                저장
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

export default TermsConditionsManagerListTable;
