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
    number: string;        // 번호
    title: string;        // 제목 
    division: string;     // 구분
    order: string;        // 순번
    processingStatus: string; // 반려여부
    registrationDate: string; // 등록일
}

const rowData = [
    {
        number: "4",
        title: "자원절차",
        division: "TTA ICT 표준활용석",
        order: "3",
        processingStatus: "반려",
        registrationDate: "2016-08-29"
    },
    {
        number: "3",
        title: "자문사업소개",
        division: "TTA ICT 표준활용석",
        order: "2",
        processingStatus: "반려",
        registrationDate: "2016-08-28"
    },
    {
        number: "2",
        title: "ICT표준활용석식",
        division: "TTA ICT 표준활용석",
        order: "1",
        processingStatus: "반려",
        registrationDate: "2016-08-28"
    },
    {
        number: "1",
        title: "애인-영상1",
        division: "매인영면 동영상",
        order: "1",
        processingStatus: "반려",
        registrationDate: "2016-11-08"
    }
];

const MainManagerListTable = () => {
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

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const [formData, setFormData] = useState({
        title: '',
        division: '',
        processingStatus: '',
        attachment: '',
    });

    const [errors, setErrors] = useState({
        title: '',
        division: '',
        processingStatus: '',
        attachment: ''
    });

    const cols = [
        { accessor: 'turn', title: '순번' },
        { accessor: 'title', title: '제목' },
        { accessor: 'modificationDate', title: '수정일' },
        { accessor: 'registrationDate', title: '등록일' },
    ];

    const handleRowClick = (row: TableRecord) => {
        setSelectedCompany(row);
        setFormData({
            title: row.title || '',
            division: row.division || '',
            processingStatus: row.processingStatus || '',
            attachment: 'ban_03.gif'
        });
        setIsEditing(false);
        setModal2(true);
    };

    const handleCreateClick = () => {
        // Reset form data
        setFormData({
            title: '',
            division: '',
            processingStatus: '',
            attachment: ''
        });
        // Reset errors
        setErrors({
            title: '',
            division: '',
            processingStatus: '',
            attachment: ''
        });
        // Set editing mode to true since it's a new entry
        setIsEditing(true);
        // Show modal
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
                                    <input type="text" className="form-input rounded-md" placeholder="검색어 입력" value={search} onChange={(e) => setSearch(e.target.value)} />

                                    <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white rounded-md">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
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
                                    accessor: 'title',
                                    title: '제목',
                                     // sortable: true,
                                    render: (row) => (
                                        <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                            {row.title}
                                        </div>
                                    ),
                                },
                                {
                                    accessor: 'division',
                                    title: '구분',
                                     // sortable: true,
                                },
                                {
                                    accessor: 'order',
                                    title: '순번',
                                     // sortable: true,
                                },
                                {
                                    accessor: 'processingStatus',
                                    title: '반려여부',
                                     // sortable: true,
                                },
                                {
                                    accessor: 'registrationDate',
                                    title: '등록일',
                                     // sortable: true,
                                }
                            ]}
                        />
                    </div>
                    <div className="mb-4 flex items-center justify-end gap-2 mt-6">
                        <button type="button" className="btn btn-primary text-nowrap text-white" onClick={handleCreateClick}>
                            등록
                        </button>
                    </div>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-4 md:px-10 lg:px-36 text-black dark:text-white-dark">
                                        <div className="flex justify-between items-center py-3 border-b px-5">
                                            <h5 className="text-lg font-semibold">
                                                {selectedCompany ? (isEditing ? "수정하기" : "상세 보기") : "새로 만들기"}
                                            </h5>
                                            <button
                                                type="button"
                                                onClick={() => setModal2(false)}
                                                className="text-gray-400 hover:text-gray-800 dark:hover:text-gray-600"
                                            >
                                                <IconX className="w-6 h-6" />
                                            </button>
                                        </div>

                                        <div className="p-5">
                                            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                                                <div className="mb-5">
                                                    <label className="mb-2 block font-semibold">
                                                        제목
                                                        <span className="text-red-500 ltr:ml-1 rtl:mr-1">*</span>
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className={`form-input ${errors.title ? 'border-red-500' : ''}`}
                                                        placeholder="제목을 입력하세요"
                                                        value={formData.title}
                                                        onChange={(e) => {
                                                            setFormData({ ...formData, title: e.target.value });
                                                            setErrors({ ...errors, title: '' });
                                                        }}
                                                        readOnly={!isEditing}
                                                    />
                                                    {errors.title && <div className="text-red-500 mt-1 text-sm">{errors.title}</div>}
                                                </div>

                                                <div className="mb-5">
                                                    <label className="mb-2 block font-semibold">
                                                        구분
                                                        <span className="text-red-500 ltr:ml-1 rtl:mr-1">*</span>
                                                    </label>
                                                    {isEditing ? (
                                                        <>
                                                            <select
                                                                className={`form-select ${errors.division ? 'border-red-500' : ''}`}
                                                                value={formData.division}
                                                                onChange={(e) => {
                                                                    setFormData({ ...formData, division: e.target.value });
                                                                    setErrors({ ...errors, division: '' });
                                                                }}
                                                            >
                                                                <option value="">구분을 선택하세요</option>
                                                                <option value="매인영면 TTA ICT표 활용 영상">매인영면 TTA ICT표 활용 영상</option>
                                                                <option value="TTA ICT 표준활용석">TTA ICT 표준활용석</option>
                                                                <option value="ICT표준활용석식">ICT표준활용석식</option>
                                                            </select>
                                                            <label className="mb-2 block mt-6">
                                                                <span className="text-black">반려여부</span>
                                                                <span className="text-red-500">*</span>
                                                            </label>
                                                            <select
                                                                className={`form-select w-full ${errors.division ? 'border-red-500' : ''}`}
                                                                value={formData.division}
                                                                onChange={(e) => {
                                                                    setFormData({ ...formData, division: e.target.value });
                                                                    setErrors({ ...errors, division: '' });
                                                                }}
                                                            >
                                                                <option value="">구분을 선택하세요</option>
                                                                <option value="매인영면 TTA ICT표 활용 영상">매인영면 TTA ICT표 활용 영상</option>
                                                                <option value="자문사업소개">자문사업소개</option>
                                                                <option value="ICT표준활용석식">ICT표준활용석식</option>
                                                            </select>
                                                        </>
                                                    ) : (
                                                        <input
                                                            type="text"
                                                            className="form-input bg-gray-100"
                                                            value={formData.division}
                                                            readOnly
                                                        />
                                                    )}
                                                    {errors.division && <div className="text-red-500 mt-1 text-sm">{errors.division}</div>}
                                                </div>

                                                <div className="mb-5">
                                                    <label className="mb-2 block font-semibold">
                                                        반려여부
                                                        <span className="text-red-500 ltr:ml-1 rtl:mr-1">*</span>
                                                    </label>
                                                    {isEditing ? (
                                                        <input
                                                            type="text"
                                                            className={`form-input w-full ${errors.attachment ? 'border-red-500' : ''}`}
                                                            value={formData.attachment}
                                                            onChange={(e) => {
                                                                setFormData({ ...formData, attachment: e.target.value });
                                                                setErrors({ ...errors, attachment: '' });
                                                            }}
                                                            readOnly={!isEditing}
                                                            placeholder="제목을 입력하세요"
                                                        />
                                                    ) : (
                                                        <input
                                                            type="text"
                                                            className="form-input bg-gray-100"
                                                            value={formData.processingStatus}
                                                            readOnly
                                                        />
                                                    )}
                                                    {errors.processingStatus && <div className="text-red-500 mt-1 text-sm">{errors.processingStatus}</div>}
                                                </div>

                                                <div className="mb-5">
                                                    <label className="mb-2 block font-semibold">
                                                        등록된파일
                                                    </label>
                                                    <div className="flex gap-2">
                                                        <input
                                                            type="text"
                                                            className="form-input flex-1"
                                                            value={formData.attachment}
                                                            readOnly
                                                            placeholder={isEditing ? '파일을 선택하세요' : ''}
                                                        />
                                                        {isEditing && (
                                                            <label className="btn btn-primary px-4 cursor-pointer">
                                                                파일 선택
                                                                <input
                                                                    type="file"
                                                                    className="hidden"
                                                                    onChange={(e) => {
                                                                        if (e.target.files?.[0]) {
                                                                            setFormData({ ...formData, attachment: e.target.files[0].name });
                                                                        }
                                                                    }}
                                                                    accept=".pdf,.doc,.docx,.hwp,.xls,.xlsx"
                                                                />
                                                            </label>
                                                        )}
                                                        {!isEditing && formData.attachment && (
                                                            <button type="button" className="btn btn-outline-primary px-4">
                                                                파일보기
                                                            </button>
                                                        )}
                                                    </div>
                                                    {isEditing && (
                                                        <div className="mt-2 text-xs text-gray-500">
                                                            <p>최대 파일 크기: 2GB</p>
                                                            <p>허용 파일 형식: PDF, DOC, DOCX, HWP, XLS, XLSX</p>
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="flex justify-center gap-2 pt-8 border-t mt-10">
                                                    {isEditing ? (
                                                        <>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-danger px-4"
                                                                onClick={() => {
                                                                    if (selectedCompany) {
                                                                        setIsEditing(false);
                                                                        setFormData({
                                                                            title: selectedCompany.title || '',
                                                                            division: selectedCompany.division || '',
                                                                            processingStatus: selectedCompany.processingStatus || '',
                                                                            attachment: ''
                                                                        });
                                                                    } else {
                                                                        setModal2(false);
                                                                    }
                                                                    setErrors({ title: '', division: '', processingStatus: '', attachment: '' });
                                                                }}
                                                            >
                                                                {selectedCompany ? '수정취소' : '취소'}
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-primary px-4"
                                                                onClick={() => {
                                                                    const newErrors = {
                                                                        title: !formData.title ? '제목을 입력하세요' : '',
                                                                        division: !formData.division ? '구분을 선택하세요' : '',
                                                                        processingStatus: !formData.processingStatus ? '상태를 선택하세요' : '',
                                                                        attachment: ''
                                                                    };

                                                                    if (Object.values(newErrors).some(error => error)) {
                                                                        setErrors(newErrors);
                                                                        return;
                                                                    }
                                                                    if (selectedCompany) {
                                                                        setIsEditing(false);
                                                                    } else {
                                                                        setModal2(false);
                                                                    }
                                                                }}
                                                            >
                                                                {selectedCompany ? '확인' : '저장'}
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-danger px-4"
                                                                onClick={() => setModal2(false)}
                                                            >
                                                                취소
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-primary px-4"
                                                                onClick={() => setIsEditing(true)}
                                                            >
                                                                수정
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-danger px-4"
                                                                onClick={() => {
                                                                    if (window.confirm('정말 삭제하시겠습니까?')) {
                                                                        setModal2(false);
                                                                    }
                                                                }}
                                                            >
                                                                삭제
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </form>
                                        </div>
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

export default MainManagerListTable;
