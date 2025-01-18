'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

// interface TableRecord {
//     id: number;
//     number: string;
//     datasubject: string;
//     datasubjectname: string;
//     handlerinformationid: string;
//     handlerinformationname: string;
//     workperformed: string;
//     purpose: string;
//     accesslocation: string;
//     accessdatetime: string;
// }

const rowData = [
    {
        id: 1,
        number: '413',
        datasubject: 'yjyjoo99',
        datasubjectname: '',
        handlerinformationid: 'ykhan',
        handlerinformationname: '한윤경',
        workperformed: '수정',
        purpose: '회원정보변경조회',
        accesslocation: '10.10.11.86',
        accessdatetime: '2024-08~~~',
    },
    {
        id: 1,
        number: '413',
        datasubject: 'yjyjoo99',
        datasubjectname: '',
        handlerinformationid: 'ykhan',
        handlerinformationname: '한윤경',
        workperformed: '수정',
        purpose: '회원정보변경조회',
        accesslocation: '10.10.11.86',
        accessdatetime: '2024-08~~~',
    }, {
        id: 1,
        number: '413',
        datasubject: 'yjyjoo99',
        datasubjectname: '',
        handlerinformationid: 'ykhan',
        handlerinformationname: '한윤경',
        workperformed: '수정',
        purpose: '비밀번호 변경',
        accesslocation: '10.10.11.86',
        accessdatetime: '2024-08~~~',
    }, {
        id: 1,
        number: '413',
        datasubject: 'yjyjoo99',
        datasubjectname: '',
        handlerinformationid: 'ykhan',
        handlerinformationname: '한윤경',
        workperformed: '수정',
        purpose: '회원정보변경조회',
        accesslocation: '10.10.11.86',
        accessdatetime: '2024-08~~~',
    }, {
        id: 1,
        number: '413',
        datasubject: 'yjyjoo99',
        datasubjectname: '',
        handlerinformationid: 'ykhan',
        handlerinformationname: '한윤경',
        workperformed: '수정',
        purpose: '회원정보변경조회',
        accesslocation: '10.10.11.86',
        accessdatetime: '2024-08~~~',
    }, {
        id: 1,
        number: '413',
        datasubject: 'yjyjoo99',
        datasubjectname: '',
        handlerinformationid: 'ykhan',
        handlerinformationname: '한윤경',
        workperformed: '수정',
        purpose: '회원정보변경조회',
        accesslocation: '10.10.11.86',
        accessdatetime: '2024-08~~~',
    }, {
        id: 1,
        number: '413',
        datasubject: 'yjyjoo99',
        datasubjectname: '',
        handlerinformationid: 'ykhan',
        handlerinformationname: '한윤경',
        workperformed: '수정',
        purpose: '회원정보변경조회',
        accesslocation: '10.10.11.86',
        accessdatetime: '2024-08~~~',
    }, {
        id: 1,
        number: '413',
        datasubject: 'yjyjoo99',
        datasubjectname: '',
        handlerinformationid: 'ykhan',
        handlerinformationname: '한윤경',
        workperformed: '수정',
        purpose: '회원정보변경조회',
        accesslocation: '10.10.11.86',
        accessdatetime: '2024-08~~~',
    }, {
        id: 1,
        number: '413',
        datasubject: 'yjyjoo99',
        datasubjectname: '',
        handlerinformationid: 'ykhan',
        handlerinformationname: '한윤경',
        workperformed: '수정',
        purpose: '비밀번호 변경',
        accesslocation: '10.10.11.86',
        accessdatetime: '2024-08~~~',
    }, {
        id: 1,
        number: '413',
        datasubject: 'yjyjoo99',
        datasubjectname: '',
        handlerinformationid: 'ykhan',
        handlerinformationname: '한윤경',
        workperformed: '수정',
        purpose: '회원정보변경조회',
        accesslocation: '10.10.11.86',
        accessdatetime: '2024-08~~~',
    }, {
        id: 1,
        number: '413',
        datasubject: 'yjyjoo99',
        datasubjectname: '',
        handlerinformationid: 'ykhan',
        handlerinformationname: '한윤경',
        workperformed: '수정',
        purpose: '비밀번호 변경',
        accesslocation: '10.10.11.86',
        accessdatetime: '2024-08~~~',
    }, {
        id: 1,
        number: '413',
        datasubject: 'yjyjoo99',
        datasubjectname: '',
        handlerinformationid: 'ykhan',
        handlerinformationname: '한윤경',
        workperformed: '수정',
        purpose: '비밀번호 변경',
        accesslocation: '10.10.11.86',
        accessdatetime: '2024-08~~~',
    },
];

const PersonalInfoAccessHistoryTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    // const [recordsData, setRecordsData] = useState(initialRecords);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);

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

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    // useEffect(() => {
    //     const from = (page - 1) * pageSize;
    //     const to = from + pageSize;
    //     setRecordsData([...initialRecords.slice(from, to)]);
    // }, [page, pageSize, initialRecords]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    return (
        <>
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
                                            <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">10페이지</span>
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
                            <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                    btnClassName="flex items-center justify-between border font-semibold border-gray-300 dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark shadow-sm hover:bg-gray-200 dark:hover:bg-[#233c5e] transition-all"
                                    button={
                                        <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                            <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">타이틀</span>
                                            <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                        </div>
                                    }
                                >
                                    <ul className="!min-w-[140px] bg-white dark:bg-[#1b2e4b] border border-gray-300 dark:border-[#253b5c] rounded-md shadow-lg py-1 text-gray-700 dark:text-white-dark">
                                        {[
                                            '등록',
                                            '수정',
                                            '삭제',
                                            '열람',
                                            '로그인',
                                            '이동',
                                            '복사',
                                            '영구삭제',
                                            '복원',
                                        ].map((item, index) => (
                                            <li
                                                key={index}
                                                className="flex flex-col"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    console.log(`${item} 선택됨`);
                                                }}
                                            >
                                                <div className="flex items-center px-4 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-[#233c5e] rounded-md transition-all">
                                                    <span>{item}</span>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </Dropdown>
                            </div>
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
                    <div className="datatables">
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            records={rowData}
                            columns={[
                                {
                                    accessor: 'number',
                                    title: '번호',
                                    sortable: true,
                                },
                                {
                                    accessor: 'datasubject',
                                    title: '정보주체',
                                    sortable: true,
                                },
                                {
                                    accessor: 'datasubjectname',
                                    title: '정보주체 이름',
                                    sortable: true,
                                },
                                {
                                    accessor: 'handlerinformationid',
                                    title: '취급자정보 ID',
                                    sortable: true,
                                },
                                {
                                    accessor: 'handlerinformationname',
                                    title: '취급자정보 이름',
                                    sortable: true,
                                },
                                {
                                    accessor: 'workperformed',
                                    title: '수행업무',
                                    sortable: true,
                                },
                                {
                                    accessor: 'purpose',
                                    title: '목적',
                                    sortable: true,

                                },
                                {
                                    accessor: 'accesslocation',
                                    title: '접속지',
                                    sortable: true,
                                },
                                {
                                    accessor: 'accessdatetime',
                                    title: '접속일시',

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
                </>
            </div>

        </>
    );
};

export default PersonalInfoAccessHistoryTable;
