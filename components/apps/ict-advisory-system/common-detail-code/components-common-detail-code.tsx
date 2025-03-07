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
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';

interface TableRecord {
    number: string;
    codeId: string;
    upCode: string;
    codeName: string;
    isActive: string;
}

const rowData = [
    { number: '1', codeId: '코드ID', upCode: '상세코드', codeName: '코드이름', isActive: '사용여부' },
    { number: '2', codeId: '코드ID', upCode: '상세코드', codeName: '코드이름', isActive: '사용여부' },
    { number: '3', codeId: '코드ID', upCode: '상세코드', codeName: '코드이름', isActive: '사용여부' },
    { number: '4', codeId: '코드ID', upCode: '상세코드', codeName: '코드이름', isActive: '사용여부' },
    { number: '5', codeId: '코드ID', upCode: '상세코드', codeName: '코드이름', isActive: '사용여부' },
    { number: '6', codeId: '코드ID', upCode: '상세코드', codeName: '코드이름', isActive: '사용여부' },
    { number: '7', codeId: '코드ID', upCode: '상세코드', codeName: '코드이름', isActive: '사용여부' },
    { number: '8', codeId: '코드ID', upCode: '상세코드', codeName: '코드이름', isActive: '사용여부' },
    { number: '9', codeId: '코드ID', upCode: '상세코드', codeName: '코드이름', isActive: '사용여부' },
    { number: '10', codeId: '코드ID', upCode: '상세코드', codeName: '코드이름', isActive: '사용여부' },
];

const CommonDetailCodeListTable = () => {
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
                                <input type="text" className="form-input rounded-md" placeholder="검색어 입력" value={search} onChange={(e) => setSearch(e.target.value)} />

                                <button type="button" className="btn btn-outline-primary text-nowrap rounded-md bg-blue-500 text-white">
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
                                accessor: 'codeId',
                                title: '코드ID',
                                // sortable: true,
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                        {row.codeId as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'upCode',
                                title: '상세코드',
                                // sortable: true,
                            },
                            {
                                accessor: 'codeName',
                                title: '코드이름',
                                // sortable: true,
                            },
                            {
                                accessor: 'isActive',
                                title: '사용여부',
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
                        {/* <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleRegisterClick}>
                            등록
                        </button> */}
                        <CreateFormButton type="button" text="등록" onClick={handleRegisterClick} />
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
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setModal(false);
                                            }}
                                        />
                                        <ModalTitle title={isEditMode ? (isReadOnly ? '세부 사항' : '편집하다') : '추가하다'} />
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
                                            {/* {isEditMode ? (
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
                                            )} */}

                                            <form className="py-10">
                                                {isReadOnly && (
                                                    <>
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                                분류코드명
                                                            </label>
                                                            <input id="programCode" type="text" className="form-input" placeholder="분류코드명 표출" value={formData.programCode} readOnly={true} />
                                                        </div>
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                                코드
                                                            </label>
                                                            <input id="programCode" type="text" className="form-input" placeholder="분류코드명 표출" value={formData.programCode} readOnly={true} />
                                                        </div>
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="programCode" className="w-24 shrink-0 sm:w-32">
                                                                분류코드명
                                                            </label>
                                                            <input id="programCode" type="text" className="form-input" placeholder="분류코드명 표출" value={formData.programCode} readOnly={true} />
                                                        </div>
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-32">
                                                                코드 설명
                                                            </label>
                                                            <textarea
                                                                id="codeDesc"
                                                                className="form-textarea"
                                                                rows={6}
                                                                placeholder="상세코드에 대한 설명 표출"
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
                                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                            {/* <button type="button" className="btn btn-primary text-nowrap text-white" onClick={handleEditClick}>
                                                                수정
                                                            </button>
                                                            <button type="button" className="btn btn-danger text-nowrap text-white">
                                                                삭제
                                                            </button>
                                                            <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                                목록
                                                            </button> */}
                                                            <ListFormButton
                                                                type="button"
                                                                text="목록"
                                                                onClick={() => {
                                                                    setModal(false);
                                                                }}
                                                            />
                                                            <DeleteFormButton type="button" />
                                                            <UpdateFormButton type="button" onClick={handleEditClick} />
                                                        </div>
                                                    </>
                                                )}
                                                {!isReadOnly && (
                                                    <>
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

                                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                            {isEditMode ? (
                                                                isReadOnly ? (
                                                                    <>
                                                                        {/* <button type="button" className="btn btn-primary text-nowrap text-white" onClick={handleEditClick}>
                                                                            수정
                                                                        </button>
                                                                        <button type="button" className="btn btn-danger text-nowrap text-white">
                                                                            삭제
                                                                        </button>
                                                                        <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                                            목록
                                                                        </button> */}
                                                                        <ListFormButton
                                                                            type="button"
                                                                            text="목록"
                                                                            onClick={() => {
                                                                                setModal(false);
                                                                            }}
                                                                        />
                                                                        <DeleteFormButton type="button" />
                                                                        <UpdateFormButton type="button" onClick={handleEditClick} />
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        {/* <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                                            목록
                                                                        </button>
                                                                        <button type="button" className="btn btn-primary text-nowrap text-white">
                                                                            저장
                                                                        </button> */}
                                                                        <ListFormButton
                                                                            type="button"
                                                                            text="목록"
                                                                            onClick={() => {
                                                                                setModal(false);
                                                                            }}
                                                                        />
                                                                        <CreateFormButton type="button" text="저장" />
                                                                    </>
                                                                )
                                                            ) : (
                                                                <>
                                                                    {/* <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                                        목록
                                                                    </button>
                                                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => setIsReadOnly(false)}>
                                                                        저장
                                                                    </button> */}
                                                                    <ListFormButton
                                                                        type="button"
                                                                        text="목록"
                                                                        onClick={() => {
                                                                            setModal(false);
                                                                        }}
                                                                    />
                                                                    <CreateFormButton type="button" text="저장" />
                                                                </>
                                                            )}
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

export default CommonDetailCodeListTable;
