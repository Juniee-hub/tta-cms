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
    number: string;        // 번호
    bannerName: string;    // 상태 
    bannerType: string;    // 발신자
    url: string;  // 수신자
    order: string;     // 제목
    status: string;  // 발송일자
}

const rowData = [
    {
        number: "번호",
        bannerName: "배너명",
        bannerType: "배너타입",
        url: "URL",
        order: "순서",
        status: "상태"
    }, {
        number: "번호",
        bannerName: "배너명",
        bannerType: "배너타입",
        url: "URL",
        order: "순서",
        status: "상태"
    }, {
        number: "번호",
        bannerName: "배너명",
        bannerType: "배너타입",
        url: "URL",
        order: "순서",
        status: "상태"
    }, {
        number: "번호",
        bannerName: "배너명",
        bannerType: "배너타입",
        url: "URL",
        order: "순서",
        status: "상태"
    }, {
        number: "번호",
        bannerName: "배너명",
        bannerType: "배너타입",
        url: "URL",
        order: "순서",
        status: "상태"
    }, {
        number: "번호",
        bannerName: "배너명",
        bannerType: "배너타입",
        url: "URL",
        order: "순서",
        status: "상태"
    }, {
        number: "번호",
        bannerName: "배너명",
        bannerType: "배너타입",
        url: "URL",
        order: "순서",
        status: "상태"
    }, {
        number: "번호",
        bannerName: "배너명",
        bannerType: "배너타입",
        url: "URL",
        order: "순서",
        status: "상태"
    }, {
        number: "번호",
        bannerName: "배너명",
        bannerType: "배너타입",
        url: "URL",
        order: "순서",
        status: "상태"
    }, {
        number: "번호",
        bannerName: "배너명",
        bannerType: "배너타입",
        url: "URL",
        order: "순서",
        status: "상태"
    },
];

const SubbannerManagerListTable = () => {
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

    const [formData, setFormData] = useState({
        company: '',
        position: '',
        isActive: '',
        type: 'fixed',
        fixed: {
            upload: '',
            title: '',
            order: '',
            status: 'O'
        },
        input: {
            bannerType: '',
            title: '',
            image: '',
            registerDate: '',
            approvalDate: '',
            status: 'O'
        }
    });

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

    const handleRowClick = (row) => {
        setIsEditMode(true);
        setFormData({
            company: '(주) 한국전자',
            position: '기술이사',
            isActive: 'Y',
            type: 'fixed',
            fixed: {
                upload: row.bannerName,
                title: row.bannerName,
                order: row.order,
                status: row.status === '사용' ? 'O' : 'X'
            },
            input: {
                bannerType: row.bannerType,
                title: row.bannerName,
                image: '',
                registerDate: new Date().toISOString().split('T')[0],
                approvalDate: new Date().toISOString().split('T')[0],
                status: row.status === '사용' ? 'O' : 'X'
            }
        });
        setModal(true);
    };

    const handleCreate = () => {
        setIsEditMode(false);
        setFormData({
            company: '',
            position: '',
            isActive: '',
            type: 'fixed',
            fixed: {
                upload: '',
                title: '',
                order: '',
                status: 'O'
            },
            input: {
                bannerType: '',
                title: '',
                image: '',
                registerDate: '',
                approvalDate: '',
                status: 'O'
            }
        });
        setModal(true);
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
                                accessor: 'bannerName',
                                title: '배너명',
                                sortable: true,
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                        {row.bannerName as ReactNode}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'bannerType',
                                title: '배너타입',
                                sortable: true,
                            },
                            {
                                accessor: 'url',
                                title: 'URL',
                                sortable: true,
                            },
                            {
                                accessor: 'order',
                                title: '순서',
                                sortable: true,

                            },
                            {
                                accessor: 'status',
                                title: '상태',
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
                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleCreate}>
                        등록
                    </button>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-0 px-20 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setModal(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>

                                        <h1 className="mt-6 text-center text-2xl font-bold">{isEditMode ? '배너 상세' : '배너 등록'}</h1>

                                        <div className="flex flex-col md:flex-row md:items-center mb-4 mt-10">
                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">현 근무처</label>
                                            <input
                                                type="text"
                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                value={formData.company}
                                                readOnly={isEditMode}
                                                placeholder="현 근무처를 입력하세요"
                                            />
                                        </div>

                                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">직위</label>
                                            <input
                                                type="text"
                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                value={formData.position}
                                                readOnly={isEditMode}
                                                placeholder="직위를 입력하세요"
                                            />
                                        </div>

                                        <div className="flex flex-col md:flex-row md:items-center">
                                            <label htmlFor="isActive" className="w-24 shrink-0 sm:w-32">
                                                사용여부
                                            </label>
                                            <select
                                                id="isActive"
                                                className="form-select"
                                                value={formData.isActive}
                                                onChange={(e) => setFormData({ ...formData, isActive: e.target.value })}
                                            >
                                                <option value="">선택하다</option>
                                                <option value="Y">Yes</option>
                                                <option value="N">No</option>
                                            </select>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
                                            {/* Fixed Banner Section */}
                                            <div className="w-full">
                                                <div className="border rounded p-3 md:p-4">
                                                    <h3 className="text-base md:text-lg font-bold mb-3 md:mb-4">고정</h3>
                                                    <div className="space-y-3 md:space-y-4">
                                                        <div className="flex flex-col md:flex-row md:items-center">
                                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">업로드</label>
                                                            <input
                                                                type="text"
                                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                                value={formData.fixed.upload}
                                                                placeholder="이미지 배너 파일 업로드 및 선택"
                                                            />
                                                        </div>

                                                        <div className="flex flex-col md:flex-row md:items-center">
                                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">타이틀</label>
                                                            <input
                                                                type="text"
                                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                                value={formData.fixed.title}
                                                                placeholder="배너 제목 입력"
                                                            />
                                                        </div>

                                                        <div className="flex flex-col md:flex-row md:items-center">
                                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">순서</label>
                                                            <input
                                                                type="text"
                                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                                value={formData.fixed.order}
                                                                placeholder="슬라이드에서 표출순서를 입력"
                                                            />
                                                        </div>

                                                        <div className="mb-4 items-center justify-start sm:flex">
                                                            <label className="w-24 shrink-0 sm:w-32">상태</label>
                                                            <div className="flex gap-4">
                                                                <label className="inline-flex cursor-pointer">
                                                                    <input
                                                                        type="radio"
                                                                        className="form-radio"
                                                                        name="fixedStatus"
                                                                        value="O"
                                                                        checked={formData.fixed.status === 'O'}
                                                                        onChange={(e) => setFormData({
                                                                            ...formData,
                                                                            fixed: { ...formData.fixed, status: e.target.value }
                                                                        })}
                                                                    />
                                                                    <span className="ml-2">사용</span>
                                                                </label>
                                                                <label className="inline-flex cursor-pointer">
                                                                    <input
                                                                        type="radio"
                                                                        className="form-radio"
                                                                        name="fixedStatus"
                                                                        value="X"
                                                                        checked={formData.fixed.status === 'X'}
                                                                        onChange={(e) => setFormData({
                                                                            ...formData,
                                                                            fixed: { ...formData.fixed, status: e.target.value }
                                                                        })}
                                                                    />
                                                                    <span className="ml-2">미사용</span>
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Input Banner Section */}
                                            <div className="w-full">
                                                <div className="border rounded p-3 md:p-4">
                                                    <h3 className="text-base md:text-lg font-bold mb-3 md:mb-4">입력</h3>
                                                    <div className="space-y-3 md:space-y-4">
                                                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                                                            <label className="w-24 shrink-0 sm:w-32">배너타입 선택</label>
                                                            <select
                                                                className="form-select"
                                                                value={formData.input.bannerType}
                                                                onChange={(e) => setFormData({
                                                                    ...formData,
                                                                    input: { ...formData.input, bannerType: e.target.value }
                                                                })}
                                                            >
                                                                <option value="">드랍다운</option>
                                                                <option value="type1">배터타입 1</option>
                                                                <option value="type2">배터타입 2</option>
                                                            </select>
                                                        </div>

                                                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">타이틀</label>
                                                            <input
                                                                type="text"
                                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                                value={formData.input.title}
                                                                placeholder="배너 제목 입력 (입력폼)"
                                                            />
                                                        </div>

                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label className="w-24 shrink-0 sm:w-20">이미지</label>
                                                            <textarea
                                                                className="form-textarea"
                                                                rows={6}
                                                                value={formData.input.image}
                                                                placeholder="배너타입에 따라 프리셋이 존재함"
                                                            />
                                                        </div>

                                                        <div className="flex flex-col md:flex-row md:items-center">
                                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">타이틀</label>
                                                            <input
                                                                type="text"
                                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                                value={formData.input.registerDate}
                                                                placeholder="배너 제목 입력 (입력폼)"
                                                                readOnly
                                                            />
                                                        </div>

                                                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                                                            <label className="w-full md:w-32 font-medium mb-1 md:mb-0">순서</label>
                                                            <input
                                                                type="text"
                                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                                value={formData.input.approvalDate}
                                                                placeholder="슬라이드에서 표출순서를 입력"
                                                                readOnly
                                                            />
                                                        </div>

                                                        <div className="mb-4 items-center justify-start sm:flex">
                                                            <label className="w-24 shrink-0 sm:w-32">상태</label>
                                                            <div className="flex gap-4">
                                                                <label className="inline-flex cursor-pointer">
                                                                    <input
                                                                        type="radio"
                                                                        className="form-radio"
                                                                        name="inputStatus"
                                                                        value="O"
                                                                        checked={formData.input.status === 'O'}
                                                                        onChange={(e) => setFormData({
                                                                            ...formData,
                                                                            input: { ...formData.input, status: e.target.value }
                                                                        })}
                                                                    />
                                                                    <span className="ml-2">사용</span>
                                                                </label>
                                                                <label className="inline-flex cursor-pointer">
                                                                    <input
                                                                        type="radio"
                                                                        className="form-radio"
                                                                        name="inputStatus"
                                                                        value="X"
                                                                        checked={formData.input.status === 'X'}
                                                                        onChange={(e) => setFormData({
                                                                            ...formData,
                                                                            input: { ...formData.input, status: e.target.value }
                                                                        })}
                                                                    />
                                                                    <span className="ml-2">미사용</span>
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-4 flex items-center justify-center gap-2 mt-4">
                                            {isEditMode ? (
                                                <>
                                                    <button type="button" className="btn btn-primary text-white">수정</button>
                                                    <button type="button" className="btn btn-danger text-white">삭제</button>
                                                </>
                                            ) : (
                                                <button type="button" className="btn btn-primary text-white">등록</button>
                                            )}
                                            <button
                                                type="button"
                                                className="btn btn-success text-white"
                                                onClick={() => setModal(false)}
                                            >
                                                목록
                                            </button>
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

export default SubbannerManagerListTable;
