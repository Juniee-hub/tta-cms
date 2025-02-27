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
    number: string;
    classification: string;
    codeId: string;
    codeName: string;
    isActive: string;
}

const rowData = [
    { number: '번호', classification: '분류명', codeId: '코드ID', codeName: '코드이름', isActive: '사용여부' },
    { number: '번호', classification: '분류명', codeId: '코드ID', codeName: '코드이름', isActive: '사용여부' },
    { number: '번호', classification: '분류명', codeId: '코드ID', codeName: '코드이름', isActive: '사용여부' },
    { number: '번호', classification: '분류명', codeId: '코드ID', codeName: '코드이름', isActive: '사용여부' },
    { number: '번호', classification: '분류명', codeId: '코드ID', codeName: '코드이름', isActive: '사용여부' },
    { number: '번호', classification: '분류명', codeId: '코드ID', codeName: '코드이름', isActive: '사용여부' },
    { number: '번호', classification: '분류명', codeId: '코드ID', codeName: '코드이름', isActive: '사용여부' },
    { number: '번호', classification: '분류명', codeId: '코드ID', codeName: '코드이름', isActive: '사용여부' },
    { number: '번호', classification: '분류명', codeId: '코드ID', codeName: '코드이름', isActive: '사용여부' },
    { number: '번호', classification: '분류명', codeId: '코드ID', codeName: '코드이름', isActive: '사용여부' },
];

const defaultFilters = {
    activeFlag: '',
    category: '',
    surveyName: '',
};

const activeflags = [
    { accessor: '', title: '전체' },
    { accessor: 'Y', title: '활성' },
    { accessor: 'N', title: '비활성' },
];

// 고정 필터 추가
let fixedFilters = defaultFilters;

const SystemAdminListTable = () => {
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
    const [selectedCompany, setSelectedCompany] = useState<TableRecord | null>(null);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isReadOnly, setIsReadOnly] = useState(true);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const [formData, setFormData] = useState({
        programCode: '',
        codeId: '',
        codeName: '',
        codeDesc: '',
        isActive: '',
    });

    const handleRegisterClick = () => {
        setSelectedCompany(null);
        setIsEditMode(false);
        setIsReadOnly(false);
        setFormData({
            programCode: '',
            codeId: '',
            codeName: '',
            codeDesc: '',
            isActive: '',
        });
        setModal(true);
    };

    const handleRowClick = (rowData) => {
        setSelectedCompany(rowData);
        setIsEditMode(true);
        setIsReadOnly(true);
        setFormData({
            programCode: '분류코드명 표출',
            codeId: rowData.codeId || '',
            codeName: rowData.codeName || '',
            codeDesc: '',
            isActive: rowData.isActive || '',
        });
        setModal(true);
    };

    const handleEditClick = () => {
        setIsReadOnly(false);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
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

    const handleSearch = () => {
        fixedFilters = {
            activeFlag: filters.activeFlag,
            category: filters.category,
            surveyName: filters.surveyName,
        };

        if (page === 1) {
            // fetchData
        } else {
            setPage(1);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
    };

    useEffect(() => {
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [resetfilters]);

    return (
        <>
            <div className="panel mt-6">
                <div className="mb-4 flex flex-wrap gap-4">
                    <button
                        type="button"
                        className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} flex items-center gap-2 rounded-lg px-4 py-2`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                            />
                        </svg>
                        {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                    </button>

                    {showFilters && (
                        <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">제목</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.surveyName}
                                        onChange={(e) => setFilters({ ...filters, surveyName: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="검색어 입력"
                                    />
                                </div>

                                <div className="mt-4 flex justify-end gap-2">
                                    <button type="button" className="btn btn-outline-danger" onClick={resetFilters}>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button type="button" className="btn btn-primary" onClick={handleSearch}>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                        records={recordsData}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'number',
                                title: '번호',
                                width: 50,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'classification',
                                title: '성명',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'codeId',
                                title: '아이디',
                                width: 100,
                                textAlign: 'center',
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                        {row.codeId as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'codeName',
                                title: '부서명',
                                width: 100,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'isActive',
                                title: '연락처',
                                width: 100,
                                textAlign: 'center',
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => setModal(false)}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <>
                                            {isEditMode ? (
                                                isReadOnly ? (
                                                    <>
                                                        <h1 className="mt-6 text-center text-2xl font-bold">세부 사항</h1>
                                                    </>
                                                ) : (
                                                    <>
                                                        <h1 className="mt-6 text-center text-2xl font-bold">편집하다</h1>
                                                    </>
                                                )
                                            ) : (
                                                <>
                                                    <h1 className="mt-6 text-center text-2xl font-bold">추가하다</h1>
                                                </>
                                            )}

                                            <form className="py-10">
                                                {isReadOnly && (
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                            분류코드명
                                                        </label>
                                                        <input id="programCode" type="text" className="form-input" placeholder="분류코드명 표출" value={formData.programCode} readOnly={true} />
                                                    </div>
                                                )}
                                                {!isReadOnly && (
                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="isActive" className="w-24 shrink-0 sm:w-32">
                                                            분류코드
                                                        </label>
                                                        <select id="isActive" className="form-select" value={formData.isActive} onChange={handleInputChange} disabled={isReadOnly}>
                                                            <option value="">선택하다</option>
                                                            <option value="Y">전자정부 프레임워크</option>
                                                            <option value="N">공통서비스</option>
                                                        </select>
                                                    </div>
                                                )}
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="codeId" className="w-24 shrink-0 sm:w-32">
                                                        코드ID
                                                    </label>
                                                    <input
                                                        id="codeId"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="코드아이디 표출"
                                                        value={formData.codeId}
                                                        onChange={handleInputChange}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="codeName" className="w-24 shrink-0 sm:w-32">
                                                        코드명
                                                    </label>
                                                    <input
                                                        id="codeName"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="코드이름 표출"
                                                        value={formData.codeName}
                                                        onChange={handleInputChange}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-32">
                                                        코드ID 설명
                                                    </label>
                                                    <textarea
                                                        id="codeDesc"
                                                        className="form-textarea"
                                                        rows={6}
                                                        placeholder="코드에 대한 설명 표출"
                                                        value={formData.codeDesc}
                                                        onChange={handleInputChange}
                                                        readOnly={isReadOnly}
                                                    />
                                                </div>

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="isActive" className="w-24 shrink-0 sm:w-32">
                                                        사용여부
                                                    </label>
                                                    <select id="isActive" className="form-select" value={formData.isActive} onChange={handleInputChange} disabled={isReadOnly}>
                                                        <option value="">선택하다</option>
                                                        <option value="Y">Yes</option>
                                                        <option value="N">No</option>
                                                    </select>
                                                </div>

                                                <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                    {isEditMode ? (
                                                        isReadOnly ? (
                                                            <>
                                                                <button type="button" className="btn btn-primary text-nowrap text-white" onClick={handleEditClick}>
                                                                    수정
                                                                </button>
                                                                <button type="button" className="btn btn-danger text-nowrap text-white">
                                                                    삭제
                                                                </button>
                                                                <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                                    목록
                                                                </button>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                                    목록
                                                                </button>
                                                                <button type="button" className="btn btn-primary text-nowrap text-white">
                                                                    저장
                                                                </button>
                                                            </>
                                                        )
                                                    ) : (
                                                        <>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                                목록
                                                            </button>
                                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => setIsReadOnly(false)}>
                                                                저장
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </form>
                                        </>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
        </>
    );
};

export default SystemAdminListTable;
