'use client';

import { FormField } from '@/components/common/form/FormField';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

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
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <TextFilter
                        label="제목"
                        value={filters.surveyName}
                        onChange={(value) => setFilters({ ...filters, surveyName: value })}
                        placeholder="성명 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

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
                        <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={handleRegisterClick}>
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
                                        <ModalCloseButton handleCloseModal={() => setModal(false)} />
                                        <ModalTitle title={isEditMode ? (isReadOnly ? '공통코드 수정' : '공통코드 저장') : '공통코드 저장'} />
                                        {/* <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => setModal(false)}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div> */}
                                        <>
                                            <div className="px-4 pt-4">
                                                {/* {isEditMode ? (
                                                    isReadOnly ? (
                                                        <>
                                                            <h1 className="mb-4 text-center text-2xl font-bold">세부 사항</h1>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <h1 className="mb-4 text-center text-2xl font-bold">편집하다</h1>
                                                        </>
                                                    )
                                                ) : (
                                                    <>
                                                        <h1 className="mb-4 text-center text-2xl font-bold">추가하다</h1>
                                                    </>
                                                )} */}

                                                <form>
                                                    {isReadOnly && (
                                                        <FormField.Input label="분류코드명" id="policyName" value={formData.programCode} maxLength={100} placeholder="분류코드명 표출" readOnly />
                                                    )}
                                                    {!isReadOnly && (
                                                        <FormField.Select
                                                            label="분류코드"
                                                            name="type"
                                                            options={[
                                                                { label: '전자정부 프레임워크', value: 'Y' },
                                                                { label: '공통서비스', value: 'N' },
                                                            ]}
                                                            value={formData.isActive}
                                                            onChange={handleInputChange}
                                                        />
                                                    )}
                                                    <FormField.Input
                                                        label="코드ID"
                                                        id="codeId"
                                                        value={formData.codeId}
                                                        maxLength={100}
                                                        placeholder="코드아이디 표출"
                                                        onChange={handleInputChange}
                                                        readOnly={isReadOnly}
                                                    />

                                                    <FormField.Input
                                                        label="코드명"
                                                        id="codeName"
                                                        value={formData.codeName}
                                                        maxLength={100}
                                                        placeholder="코드아이디 표출"
                                                        onChange={handleInputChange}
                                                        readOnly={isReadOnly}
                                                    />
                                                    <FormField.TextArea
                                                        label="코드ID 설명"
                                                        id="codeDesc"
                                                        value={formData.codeDesc}
                                                        maxLength={300}
                                                        placeholder="코드에 대한 설명 표출"
                                                        onChange={handleInputChange}
                                                        readOnly={isReadOnly}
                                                    />
                                                    <FormField.Select
                                                        label="사용여부"
                                                        name="type"
                                                        options={[
                                                            { label: 'Yes', value: 'Y' },
                                                            { label: 'No', value: 'N' },
                                                        ]}
                                                        value={formData.isActive}
                                                        onChange={handleInputChange}
                                                        disabled={isReadOnly}
                                                    />

                                                    <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                        {isEditMode ? (
                                                            isReadOnly ? (
                                                                <>
                                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={handleEditClick}>
                                                                        수정
                                                                    </button>
                                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-delete">
                                                                        삭제
                                                                    </button>
                                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => setModal(false)}>
                                                                        목록
                                                                    </button>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-primary">
                                                                        저장
                                                                    </button>
                                                                    <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => setModal(false)}>
                                                                        목록
                                                                    </button>
                                                                </>
                                                            )
                                                        ) : (
                                                            <>
                                                                <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => setIsReadOnly(false)}>
                                                                    저장
                                                                </button>
                                                                <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={() => setModal(false)}>
                                                                    목록
                                                                </button>
                                                            </>
                                                        )}
                                                    </div>
                                                </form>
                                            </div>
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
