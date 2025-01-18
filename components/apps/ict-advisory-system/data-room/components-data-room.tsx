'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Tab, TabGroup, TabList, TabPanel, TabPanels, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

interface TableRecord {
    number: string;
    category: string;
    title: string;
    datePublication: string;
    attachment: string;
}

const rowData = [
    {
        number: "번호",
        category: "분류",
        title: "제목",
        datePublication: "발행일",
        attachment: "첨부파일",
    },
    {
        number: "번호",
        category: "분류",
        title: "제목",
        datePublication: "발행일",
        attachment: "첨부파일",
    }, {
        number: "번호",
        category: "분류",
        title: "제목",
        datePublication: "발행일",
        attachment: "첨부파일",
    }, {
        number: "번호",
        category: "분류",
        title: "제목",
        datePublication: "발행일",
        attachment: "첨부파일",
    }, {
        number: "번호",
        category: "분류",
        title: "제목",
        datePublication: "발행일",
        attachment: "첨부파일",
    }, {
        number: "번호",
        category: "분류",
        title: "제목",
        datePublication: "발행일",
        attachment: "첨부파일",
    }, {
        number: "번호",
        category: "분류",
        title: "제목",
        datePublication: "발행일",
        attachment: "첨부파일",
    }, {
        number: "번호",
        category: "분류",
        title: "제목",
        datePublication: "발행일",
        attachment: "첨부파일",
    },
];

const menuTabs = [
    {
        label: '신청표준인포그래픽내용',
    },
    {
        label: '표준동영상',
    },
    {
        label: '표준해설서',
    },
    {
        label: '간행물',
    },
    {
        label: '활용맵',
    },
    {
        label: '전략맵',
    },
];

const DataRoomListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [selectedCompany, setSelectedCompany] = useState<TableRecord | null>(null);
    const [modal, setModal] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [activeTab, setActiveTab] = useState(0);
    console.log(activeTab, "hehee")
    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const cols = [
        { accessor: 'turn', title: '순번' },
        { accessor: 'title', title: '제목' },
        { accessor: 'modificationDate', title: '수정일' },
        { accessor: 'registrationDate', title: '등록일' },
    ];

    const handleRowClick = (row: TableRecord) => {
        setSelectedCompany(row);
        setIsEditing(false);
        setModal2(true);
    };

    const handleCreateClick = () => {
        setSelectedCompany(null);
        setIsEditing(true);
        setModal2(true);
    };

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
        <>
            <div className="panel mt-6">
                <>
                    {(activeTab === 0 || activeTab === 1) && (
                        <>
                            <h1 className='text-base text-red-500 mb-4'>*선택된 탭의 세부분류가 선택지로 표출</h1>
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
                                            <input type="text" className="form-input ltr:rounded-r-none rtl:rounded-l-none" placeholder="검색어 입력" value={search} onChange={(e) => setSearch(e.target.value)} />

                                            <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                                검색
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                    <TabGroup className="panel" onChange={(index) => setActiveTab(index)}>
                        <div className="overflow-x-auto">
                            <TabList className="mt-3 flex flex-nowrap border-b border-white-light dark:border-[#191e3a]">
                                {menuTabs.map((item, i) => (
                                    <Tab as={Fragment} key={`tab-ict-${i}`}>
                                        {({ selected }) => (
                                            <button
                                                className={`${selected ? '!border-white-light !border-b-white text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''} 
                                        -mb-[1px] block whitespace-nowrap border border-transparent p-2 text-sm hover:text-primary dark:hover:border-b-black sm:p-3 sm:text-base`}
                                            >
                                                {item.label}
                                            </button>
                                        )}
                                    </Tab>
                                ))}
                            </TabList>
                        </div>
                        <TabPanels>
                            <TabPanel>
                                <div className="datatables">
                                    <DataTable
                                        className="table-hover whitespace-nowrap"
                                        records={recordsData}
                                        columns={[
                                            {
                                                accessor: 'number',
                                                title: '번호',
                                                sortable: true,
                                            },
                                            {
                                                accessor: 'category',
                                                title: '제목',
                                                sortable: true,
                                            },
                                            {
                                                accessor: 'title',
                                                title: '구분',
                                                sortable: true,
                                                render: (row) => (
                                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                                        {row.title}
                                                    </div>
                                                ),
                                            },
                                            {
                                                accessor: 'datePublication',
                                                title: '순번',
                                                sortable: true,
                                            },
                                            {
                                                accessor: 'attachment',
                                                title: '반려여부',
                                                sortable: true,
                                            },
                                        ]}
                                    />
                                </div>
                                <div className="mb-4 flex items-center justify-between gap-2 mt-6">
                                    <h1 className='text-base text-red-500'>*표준맵, 표준동영상은 위와 동일 형식</h1>
                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={handleCreateClick}>
                                        등록
                                    </button>
                                </div>
                            </TabPanel>
                            <TabPanel>
                                <div className="datatables">
                                    <DataTable
                                        className="table-hover whitespace-nowrap"
                                        records={recordsData}
                                        columns={[
                                            {
                                                accessor: 'number',
                                                title: '번호',
                                                sortable: true,
                                            },
                                            {
                                                accessor: 'category',
                                                title: '제목',
                                                sortable: true,
                                            },
                                            {
                                                accessor: 'title',
                                                title: '구분',
                                                sortable: true,
                                            },
                                            {
                                                accessor: 'datePublication',
                                                title: '순번',
                                                sortable: true,
                                            },
                                            {
                                                accessor: 'attachment',
                                                title: '반려여부',
                                                sortable: true,
                                            },
                                        ]}
                                    />
                                </div>
                                <div className="mb-4 flex items-center justify-between gap-2 mt-6">
                                    <h1 className='text-base text-red-500'>*표준맵, 표준동영상은 위와 동일 형식</h1>
                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={handleCreateClick}>
                                        등록
                                    </button>
                                </div>
                            </TabPanel>
                            <TabPanel>
                                <form className="py-4">
                                    <>

                                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                                            <label className="w-full md:w-20 font-medium mb-1 md:mb-0">링크</label>
                                            <input
                                                type="text"
                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                placeholder="시작일, 종료일 데이트피커"
                                                value={'https://www.tta.or.kr/tta/publicationNewsList.do?key=93&rep=1&searchKindNum=D'}
                                            />
                                        </div>


                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                            <button type="button" className="btn btn-primary text-nowrap text-white">
                                                적용
                                            </button>
                                        </div>
                                    </>
                                </form>
                            </TabPanel>
                        </TabPanels>
                    </TabGroup>

                </>
            </div>

            <>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-2xl overflow-hidden rounded-lg border-0 p-0 px-4 md:px-10 lg:px-36 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setModal2(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <form className="py-10">
                                            <>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <div className='flex gap-10'>
                                                        <div className="w-24 shrink-0 sm:w-20 flex items-center  font-bold">
                                                            구분
                                                        </div>
                                                        <select id="isActive" className="form-select w-40 " >
                                                            <option value="">드랍다운</option>
                                                            <option value="Y">Yes</option>
                                                            <option value="N">No</option>
                                                        </select>
                                                        <div className="w-24 shrink-0 sm:w-20 flex items-center font-bold">
                                                            세부구분
                                                        </div>
                                                        <select id="isActive" className="form-select w-40" >
                                                            <option value="">드랍다운</option>
                                                            <option value="Y">Yes</option>
                                                            <option value="N">No</option>
                                                        </select>
                                                        <div className="w-24 shrink-0 sm:w-20 flex items-center font-bold">
                                                            발행일
                                                        </div>
                                                        <div className="w-24 shrink-0 sm:w-24 flex items-center font-bold">
                                                            발행일 지정
                                                        </div>
                                                        <select id="isActive" className="form-select w-40" >
                                                            <option value="">연도</option>
                                                            <option value="Y">Yes</option>
                                                            <option value="N">No</option>
                                                        </select>
                                                        <select id="isActive" className="form-select w-40" >
                                                            <option value="">월</option>
                                                            <option value="Y">Yes</option>
                                                            <option value="N">No</option>
                                                        </select>
                                                    </div>
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <div className="w-24 shrink-0 sm:w-20 flex items-center font-bold">
                                                        구분
                                                    </div>
                                                    <select id="isActive" className="form-select w-40" >
                                                        <option value="">드랍다운</option>
                                                        <option value="Y">Yes</option>
                                                        <option value="N">No</option>
                                                    </select>
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-20">
                                                        제목
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" placeholder="제목 입력(입력폼)" value={selectedCompany?.title} readOnly={true} />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-20">
                                                        내용
                                                    </label>
                                                    <textarea
                                                        id="codeDesc"
                                                        className="form-textarea"
                                                        rows={10}
                                                        placeholder="내용(웹에디터)"
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-20">
                                                        첨부파일
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" placeholder="파일 업로드" readOnly={true} />
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-20">
                                                        이미지등록
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" placeholder="파일 업로드" readOnly={true} />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-20">
                                                        URL
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input max-w-[30.25rem]" placeholder="URL 입력" readOnly={true} />
                                                    <div className="gap-5 sm:flex md:gap-10">
                                                        <div className="w-24 shrink-0 sm:w-20 flex items-center font-bold text-nowrap">
                                                            다운로드여부
                                                        </div>
                                                        <select id="isActive" className="form-select w-40" >
                                                            <option value="">드랍다운</option>
                                                            <option value="Y">Yes</option>
                                                            <option value="N">No</option>
                                                        </select>
                                                    </div>
                                                </div>

                                                <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                    <button type="button" className="btn btn-outline-dark text-nowrap">
                                                        취소
                                                    </button>
                                                    <button type="button" className="btn btn-primary text-nowrap" onClick={() => setModal2(false)}>
                                                        등록
                                                    </button>
                                                </div>
                                            </>
                                        </form>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </>
        </>
    );
};

export default DataRoomListTable;
