'use client';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState, Fragment, useRef } from 'react';
import sortBy from 'lodash/sortBy';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPlus from '@/components/icon/icon-plus';
import { Dialog, Transition } from '@headlessui/react';
import Image from 'next/image';
import IconX from '@/components/icon/icon-x';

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
    const [file, setFile] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal3, setModal3] = useState(false);
    const [editmode, setEditmode] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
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
        status: 'O',
    });

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const uploadedFile = e.target.files?.[0];
        if (uploadedFile) {
            setFile(uploadedFile);

            const fileUrl = URL.createObjectURL(uploadedFile);
            setImagePreview(fileUrl);
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleRemoveFile = () => {
        setFile(null);
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
            setImagePreview(null);
        }
    };

    const cols = [
        { accessor: 'title', title: '타이틀' },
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
            status: 'O',
        });
        setModal3(true);
        setEditmode(false);
    };

    const handleEditClick = (record) => {
        setFormData({
            priority: record.priority,
            title: record.title,
            registrationDate: record.registration_date,
            registeredBy: '관리자',
            lastModifiedDate: record.last_modified_date,
            lastModifiedBy: '관리자',
            displayPeriodStart: '2024.10.10',
            displayPeriodEnd: '2024.10.25',
            displayAgain: '사용',
            imageFileName: '파일이름.jpg',
            imageUploadPath: '업로드경로/파일이름.jpg',
            status: 'O',
        });
        setModal3(true);
        setEditmode(true);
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
                <div className="mb-4 flex items-center justify-end">
                    <button onClick={handleRegisterClick} className="mt-4 flex gap-2 rounded-md border bg-blue-600 px-4 py-2 text-white">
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
                                title: '타이틀',
                                sortable: true,
                                hidden: hideCols.includes('title'),
                                textAlign: 'center',
                                // textAlign: 'center',
                            },
                            {
                                accessor: 'priority',
                                title: '우선순위',
                                sortable: true,
                                hidden: hideCols.includes('priority'),
                                textAlign: 'center',
                                // textAlign: 'center',
                            },
                            {
                                accessor: 'display_period',
                                title: '표출기간',
                                sortable: true,
                                hidden: hideCols.includes('display_period'),
                                textAlign: 'center',
                                // textAlign: 'center',
                            },
                            {
                                accessor: 'status',
                                title: '활성화 여부',
                                sortable: true,
                                textAlign: 'center',
                                render: (record) => <span className="font-bold">{record.status as React.ReactNode}</span>,
                            },
                            {
                                accessor: 'registration_date',
                                title: '등록일',
                                sortable: true,
                                hidden: hideCols.includes('registration_date'),
                                textAlign: 'center',
                                // textAlign: 'center',
                            },
                            {
                                accessor: 'last_modified_date',
                                title: '마지막 수정일',
                                sortable: true,
                                hidden: hideCols.includes('last_modified_date'),
                                textAlign: 'center',
                                // textAlign: 'center',
                            },
                            {
                                accessor: 'edit',
                                title: '수정',
                                textAlign: 'center',
                                render: (record) => (
                                    <div className="flex justify-center">
                                        <button onClick={() => handleEditClick(record)} type="button" className="btn btn-success">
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
                    <Transition appear show={modal3} as={Fragment}>
                        <Dialog as="div" open={modal3} onClose={() => setModal3(false)}>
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-7xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                            <div className="p-5">
                                                <form>
                                                    <div className="mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="priority" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            표출 우선순위
                                                        </label>
                                                        <div className="relative w-full">
                                                            <input
                                                                id="priority"
                                                                type="text"
                                                                placeholder="01"
                                                                className="form-input w-full pr-10"
                                                                value={formData.priority}
                                                                onChange={(e) => setFormData((prev) => ({ ...prev, priority: e.target.value }))}
                                                            />
                                                            {formData.priority && (
                                                                <button
                                                                    type="button"
                                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                    onClick={() => setFormData((prev) => ({ ...prev, priority: '' }))}
                                                                >
                                                                    <IconX className="h-4 w-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="title" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            타이틀
                                                        </label>
                                                        <div className="relative w-full">
                                                            <input
                                                                id="title"
                                                                type="text"
                                                                placeholder="팝업 타이틀 01"
                                                                className="form-input w-full pr-10"
                                                                value={formData.title}
                                                                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                                                            />
                                                            {formData.title && (
                                                                <button
                                                                    type="button"
                                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                    onClick={() => setFormData((prev) => ({ ...prev, title: '' }))}
                                                                >
                                                                    <IconX className="h-4 w-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="registrationDate" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            등록일
                                                        </label>
                                                        <div className="relative w-full">
                                                            <input
                                                                id="registrationDate"
                                                                type="text"
                                                                placeholder="2024. 10. 10 (단순표출)"
                                                                className="form-input w-full pr-10"
                                                                value={formData.registrationDate}
                                                                onChange={(e) => setFormData((prev) => ({ ...prev, registrationDate: e.target.value }))}
                                                            />
                                                            {formData.registrationDate && (
                                                                <button
                                                                    type="button"
                                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                    onClick={() => setFormData((prev) => ({ ...prev, registrationDate: '' }))}
                                                                >
                                                                    <IconX className="h-4 w-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="registeredBy" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            등록자
                                                        </label>
                                                        <div className="relative w-full">
                                                            <input
                                                                id="registeredBy"
                                                                type="text"
                                                                placeholder="김표준 (단순표출)"
                                                                className="form-input w-full pr-10"
                                                                value={formData.registeredBy}
                                                                onChange={(e) => setFormData((prev) => ({ ...prev, registeredBy: e.target.value }))}
                                                            />
                                                            {formData.registeredBy && (
                                                                <button
                                                                    type="button"
                                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                    onClick={() => setFormData((prev) => ({ ...prev, registeredBy: '' }))}
                                                                >
                                                                    <IconX className="h-4 w-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="lastModifiedDate" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            마지막 수정일
                                                        </label>
                                                        <div className="relative w-full">
                                                            <input
                                                                id="lastModifiedDate"
                                                                type="text"
                                                                placeholder="2024. 10. 20 (단순표출)"
                                                                className="form-input w-full pr-10"
                                                                value={formData.lastModifiedDate}
                                                                onChange={(e) => setFormData((prev) => ({ ...prev, lastModifiedDate: e.target.value }))}
                                                            />
                                                            {formData.lastModifiedDate && (
                                                                <button
                                                                    type="button"
                                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                    onClick={() => setFormData((prev) => ({ ...prev, lastModifiedDate: '' }))}
                                                                >
                                                                    <IconX className="h-4 w-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="lastModifiedBy" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            마지막 수정자
                                                        </label>
                                                        <div className="relative w-full">
                                                            <input
                                                                id="lastModifiedBy"
                                                                type="text"
                                                                placeholder="김표준 (단순표출)"
                                                                className="form-input w-full pr-10"
                                                                value={formData.lastModifiedBy}
                                                                onChange={(e) => setFormData((prev) => ({ ...prev, lastModifiedBy: e.target.value }))}
                                                            />
                                                            {formData.lastModifiedDate && (
                                                                <button
                                                                    type="button"
                                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                    onClick={() => setFormData((prev) => ({ ...prev, lastModifiedDate: '' }))}
                                                                >
                                                                    <IconX className="h-4 w-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="image" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            이미지
                                                        </label>
                                                        <div className="flex h-72 w-full items-center justify-center border p-4 sm:justify-between sm:pl-4">
                                                            {imagePreview ? (
                                                                <div className="relative h-full w-full">
                                                                    <Image src={imagePreview} alt="Preview" fill className="object-contain" sizes="(max-width: 768px) 100vw, 700px" priority />
                                                                </div>
                                                            ) : (
                                                                <div className="flex h-full w-full items-center justify-center bg-blue-800 p-4 text-center font-bold text-white sm:h-64 sm:w-64">
                                                                    이미지 리뷰
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="attachment" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            첨부파일
                                                        </label>
                                                        <div className="flex w-full">
                                                            <button type="button" className="btn btn-info shrink-0" onClick={handleUploadClick}>
                                                                파일선택
                                                            </button>
                                                            <input ref={fileInputRef} id="fileInput" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                                                            <input type="text" id="attachment" placeholder="No file selected" value={file ? file.name : ''} readOnly className="form-input w-full" />
                                                            {file && (
                                                                <button type="button" className="btn btn-danger shrink-0" onClick={handleRemoveFile}>
                                                                    파일삭제
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="displayPeriod" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            표출기간
                                                        </label>
                                                        <div className="flex w-full items-center">
                                                            <div className="relative w-full sm:w-1/2">
                                                                <input
                                                                    type="text"
                                                                    className="form-input w-full pr-10"
                                                                    placeholder="2024.10.10"
                                                                    value={formData.displayPeriodStart}
                                                                    onChange={(e) => setFormData((prev) => ({ ...prev, displayPeriodStart: e.target.value }))}
                                                                />
                                                                {formData.displayPeriodStart && (
                                                                    <button
                                                                        type="button"
                                                                        className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                        onClick={() => setFormData((prev) => ({ ...prev, displayPeriodStart: '' }))}
                                                                    >
                                                                        <IconX className="h-4 w-4" />
                                                                    </button>
                                                                )}
                                                            </div>
                                                            <span className="mx-2 text-gray-500">~</span>
                                                            <div className="relative w-full sm:w-1/2">
                                                                <input
                                                                    type="text"
                                                                    className="form-input w-full pr-10"
                                                                    placeholder="2024.10.25"
                                                                    value={formData.displayPeriodEnd}
                                                                    onChange={(e) => setFormData((prev) => ({ ...prev, displayPeriodEnd: e.target.value }))}
                                                                />
                                                                {formData.displayPeriodEnd && (
                                                                    <button
                                                                        type="button"
                                                                        className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                                                        onClick={() => setFormData((prev) => ({ ...prev, displayPeriodEnd: '' }))}
                                                                    >
                                                                        <IconX className="h-4 w-4" />
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="status" className="w-full shrink-0 text-center sm:w-28 sm:text-left">
                                                            다시보지 않기
                                                        </label>
                                                        <div className="flex gap-4">
                                                            <label className="inline-flex items-center">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="status"
                                                                    value="O"
                                                                    checked={formData.status === 'O'}
                                                                    onChange={() => setFormData((prev) => ({ ...prev, status: 'O' }))}
                                                                />
                                                                <span className="ml-2">사용</span>
                                                            </label>
                                                            <label className="inline-flex items-center">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="status"
                                                                    value="X"
                                                                    checked={formData.status === 'X'}
                                                                    onChange={() => setFormData((prev) => ({ ...prev, status: 'X' }))}
                                                                />
                                                                <span className="ml-2">미사용</span>
                                                            </label>
                                                        </div>
                                                    </div>

                                                    <div className="mt-8 flex flex-col-reverse items-center justify-end gap-2 sm:flex-row">
                                                        <button type="button" className="btn btn-outline-dark" onClick={() => setModal3(false)}>
                                                            목록
                                                        </button>
                                                        <button type="button" className="btn btn-primary" onClick={() => setModal3(false)}>
                                                            {editmode ? '수정' : '등록'}
                                                        </button>
                                                    </div>
                                                </form>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </div>
            </>
        </div>
    );
};

export default PopUpsListTable;
