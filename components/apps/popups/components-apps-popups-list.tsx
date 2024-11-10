'use client';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import Link from 'next/link';
import IconPlus from '@/components/icon/icon-plus';

const rowData = [
    {
        id: 1,
        title: '표준화포털 테스트용',
        priority: '1',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 2,
        title: '표준화포털 테스트용',
        priority: '2',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 3,
        title: '표준화포털 테스트용',
        priority: '3',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 4,
        title: '표준화포털 테스트용',
        priority: '4',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 5,
        title: '표준화포털 테스트용',
        priority: '5',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 6,
        title: '표준화포털 테스트용',
        priority: '6',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 7,
        title: '표준화포털 테스트용',
        priority: '7',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 8,
        title: '표준화포털 테스트용',
        priority: '8',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 9,
        title: '표준화포털 테스트용',
        priority: '9',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 10,
        title: '표준화포털 테스트용',
        priority: '10',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 11,
        title: '표준화포털 테스트용',
        priority: '11',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 12,
        title: '표준화포털 테스트용',
        priority: '12',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 13,
        title: '표준화포털 테스트용',
        priority: '13',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 14,
        title: '표준화포털 테스트용',
        priority: '14',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 15,
        title: '1111',
        priority: '15',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 16,
        title: '1122',
        priority: '16',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 17,
        title: '표준화포털 테스트용',
        priority: '17',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 18,
        title: '표준화포털 테스트용',
        priority: '18',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 19,
        title: '표준화포털 테스트용',
        priority: '19',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'X',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
    {
        id: 20,
        title: '표준화포털 테스트용',
        priority: '20',
        display_period: '2024.07.10 ~ 2024.12.31',
        status: 'O',
        registration_date: '2024.07.10',
        last_modified_date: '2024.07.21',
    },
];

const PopUpsListTable = () => {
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
    const [showDetailContent, setShowDetailContent] = useState(false);

    const [formData, setFormData] = useState({
        priority: '',
        title: '',
        registrationDate: '',
        registeredBy: '',
        lastModifiedDate: '',
        lastModifiedBy: '',
        displayPeriodStart: '',
        displayPeriodEnd: '',
        displayAgain: '사용',
        imageFileName: '',
        imageUploadPath: '',
    });

    const formatDate = (date: any) => {
        if (date) {
            const dt = new Date(date);
            const month = dt.getMonth() + 1 < 10 ? '0' + (dt.getMonth() + 1) : dt.getMonth() + 1;
            const day = dt.getDate() < 10 ? '0' + dt.getDate() : dt.getDate();
            return day + '/' + month + '/' + dt.getFullYear();
        }
        return '';
    };

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const cols = [
        { accessor: 'title', title: '우선순위' },
        { accessor: 'priority', title: '우선순위' },
        { accessor: 'display_period', title: '표출기간' },
        { accessor: 'status', title: '활성화 여부' },
        { accessor: 'registration_date', title: '등록일' },
        { accessor: 'last_modified_date', title: '마지막 수정일' },
        { accessor: 'edit', title: '수정' },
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
        setInitialRecords(() => {
            return rowData.filter((item) => {
                return (
                    item.id.toString().includes(search.toLowerCase()) ||
                    item.title.toLowerCase().includes(search.toLowerCase()) ||
                    item.priority.toLowerCase().includes(search.toLowerCase()) ||
                    item.display_period.toLowerCase().includes(search.toLowerCase()) ||
                    item.status.toLowerCase().includes(search.toLowerCase()) ||
                    item.registration_date.toString().toLowerCase().includes(search.toLowerCase()) ||
                    item.last_modified_date.toLowerCase().includes(search.toLowerCase())
                );
            });
        });
    }, [search]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleRegisterClick = () => {
        setFormData({
            priority: '',
            title: '',
            registrationDate: '',
            registeredBy: '',
            lastModifiedDate: '',
            lastModifiedBy: '',
            displayPeriodStart: '',
            displayPeriodEnd: '',
            displayAgain: '사용',
            imageFileName: '',
            imageUploadPath: '',
        });
        setShowDetailContent(true);
    };

    const handleEditClick = (record) => {
        setFormData({
            priority: record.priority,
            title: record.title,
            registrationDate: record.registration_date,
            registeredBy: '관리자',
            lastModifiedDate: record.last_modified_date,
            lastModifiedBy: '관리자',
            displayPeriodStart: record.display_period_start,
            displayPeriodEnd: record.display_period_end,
            displayAgain: '사용',
            imageFileName: '파일이름.jpg',
            imageUploadPath: '업로드경로/파일이름.jpg',
        });
        setShowDetailContent(true);
    };

    const handleListClick = () => {
        setShowDetailContent(false);
    };

    return (

        <div className="panel mt-6">
            {!showDetailContent ? (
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

                                    <button type="button" className="btn btn-outline-primary bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none text-nowrap">
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-4 flex items-center justify-end">
                        <button onClick={handleRegisterClick} className="mt-4 px-4 py-2 flex gap-2 border rounded-md bg-blue-600 text-white">
                            <IconPlus />
                            <span>등록</span>
                        </button>
                    </div>
                    <div className="datatables">
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            records={recordsData}
                            columns={[
                                {
                                    accessor: 'title',
                                    title: '우선순위',
                                    sortable: true,
                                    hidden: hideCols.includes('title'),
                                    // textAlign: 'center',
                                },
                                {
                                    accessor: 'priority',
                                    title: '우선순위',
                                    sortable: true,
                                    hidden: hideCols.includes('priority'),
                                    // textAlign: 'center',
                                },
                                {
                                    accessor: 'display_period',
                                    title: '표출기간',
                                    sortable: true,
                                    hidden: hideCols.includes('display_period'),
                                    // textAlign: 'center',
                                },
                                {
                                    accessor: 'status',
                                    title: '활성화 여부',
                                    sortable: true,
                                    hidden: hideCols.includes('status'),
                                    // textAlign: 'center',
                                },
                                {
                                    accessor: 'registration_date',
                                    title: '등록일',
                                    sortable: true,
                                    hidden: hideCols.includes('registration_date'),
                                    // textAlign: 'center',
                                },
                                {
                                    accessor: 'last_modified_date',
                                    title: '마지막 수정일',
                                    sortable: true,
                                    hidden: hideCols.includes('last_modified_date'),
                                    // textAlign: 'center',
                                },
                                {
                                    accessor: 'edit',
                                    title: '수정',
                                    render: (record) => (
                                        <div className="flex h-8 w-12 items-center justify-center rounded-md bg-green-500 shadow-md transition-colors duration-200 hover:bg-green-600">
                                            <button
                                                onClick={() => handleEditClick(record)}
                                                className="font-semibold text-white"
                                            >
                                                수정
                                            </button>
                                        </div>
                                    ),
                                },
                            ]}
                            highlightOnHover
                            totalRecords={initialRecords.length}
                            recordsPerPage={pageSize}
                            page={page}
                            onPageChange={(p) => setPage(p)}
                            onRecordsPerPageChange={setPageSize}
                            sortStatus={sortStatus}
                            onSortStatusChange={setSortStatus}
                            recordsPerPageOptions={[10, 20, 30, 50, 100]}
                            minHeight={200}
                        />
                    </div>
                </>
            ) : (
                <div className="mx-auto p-6 bg-white">
                    <div className="grid grid-cols-5 gap-y-4 gap-x-2">
                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">표출 우선순위</div>
                        <input
                            type="text"
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                            placeholder="우선순위를 입력하세요"
                            className="col-span-4 border border-gray-300 rounded px-2 py-1 focus:outline-none"
                        />

                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">타이틀</div>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="타이틀을 입력하세요"
                            className="col-span-4 border border-gray-300 rounded px-2 py-1 focus:outline-none"
                        />

                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">등록일</div>
                        <input
                            type="text"
                            name="registrationDate"
                            value={formData.registrationDate}
                            readOnly
                            placeholder="등록일이 자동으로 표시됩니다"
                            className="col-span-4 border border-gray-300 rounded px-2 py-1 focus:outline-none bg-gray-100"
                        />

                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">등록자</div>
                        <input
                            type="text"
                            name="registeredBy"
                            value={formData.registeredBy}
                            readOnly
                            placeholder="등록자가 자동으로 표시됩니다"
                            className="col-span-4 border border-gray-300 rounded px-2 py-1 focus:outline-none bg-gray-100"
                        />

                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">마지막 수정일</div>
                        <input
                            type="text"
                            name="lastModifiedDate"
                            value={formData.lastModifiedDate}
                            readOnly
                            placeholder="마지막 수정일이 자동으로 표시됩니다"
                            className="col-span-4 border border-gray-300 rounded px-2 py-1 focus:outline-none bg-gray-100"
                        />

                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">마지막 수정자</div>
                        <input
                            type="text"
                            name="lastModifiedBy"
                            value={formData.lastModifiedBy}
                            readOnly
                            placeholder="마지막 수정자가 자동으로 표시됩니다"
                            className="col-span-4 border border-gray-300 rounded px-2 py-1 focus:outline-none bg-gray-100"
                        />

                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">이미지</div>
                        <div className="col-span-4 bg-blue-700 text-white p-4 rounded flex flex-col items-center text-center text-sm">
                            <p>“표출형 팝업 관리 기능</p>
                            <p>테스트용 팝업 입니다.”</p>
                            <p>이 영역에 팝업이 출력됩니다.</p>
                        </div>

                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">이미지 업로드</div>
                        <div className="col-span-4 flex items-center gap-2">
                            <input
                                type="text"
                                name="imageFileName"
                                value={formData.imageFileName}
                                readOnly
                                placeholder="파일 이름이 자동으로 표시됩니다"
                                className="flex-grow border border-gray-300 rounded px-2 py-1 focus:outline-none bg-gray-100"
                            />
                            <button className="bg-red-500 text-white px-4 py-1 rounded">파일선택</button>
                        </div>

                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">저장경로</div>
                        <input
                            type="text"
                            name="imageUploadPath"
                            value={formData.imageUploadPath}
                            readOnly
                            placeholder="파일 경로가 자동으로 표시됩니다"
                            className="col-span-4 border border-gray-300 rounded px-2 py-1 focus:outline-none bg-gray-100"
                        />

                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">표출기간</div>
                        <div className="col-span-4 flex items-center gap-2">
                            <input
                                type="date"
                                name="displayPeriodStart"
                                value={formData.displayPeriodStart}
                                onChange={handleChange}
                                className="border border-gray-300 rounded px-2 py-1 focus:outline-none"
                            />
                            <span>~</span>
                            <input
                                type="date"
                                name="displayPeriodEnd"
                                value={formData.displayPeriodEnd}
                                onChange={handleChange}
                                className="border border-gray-300 rounded px-2 py-1 focus:outline-none"
                            />
                        </div>

                        <div className="bg-gray-100 p-2 font-semibold flex items-center justify-center text-center border-r">다시표시 여부</div>
                        <div className="col-span-4 flex items-center space-x-4">
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    name="displayAgain"
                                    value="사용"
                                    checked={formData.displayAgain === '사용'}
                                    onChange={handleChange}
                                    className="form-radio"
                                />
                                <span className="ml-2">사용</span>
                            </label>
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    name="displayAgain"
                                    value="미사용"
                                    checked={formData.displayAgain === '미사용'}
                                    onChange={handleChange}
                                    className="form-radio"
                                />
                                <span className="ml-2">미사용</span>
                            </label>
                        </div>
                    </div>

                    <div className="flex justify-end mt-6 space-x-4">
                        <button className="px-4 py-2 border border-gray-300 rounded" onClick={handleListClick}>목록</button>
                        <button className="px-4 py-2 bg-blue-500 text-white rounded" onClick={handleListClick}>등록</button>
                    </div>
                </div>

            )}
        </div>

    );
};

export default PopUpsListTable;
