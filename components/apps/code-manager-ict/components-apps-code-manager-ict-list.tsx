'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { ReactSortable } from 'react-sortablejs';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
interface Data {
    id: number;
    category: string;
    policyName: string;
    createdDate: string;
}

const rowData = [
    {
        id: 1,
        category: '로드맵/전략맵',
        policyName: '2024년도 로드맵/전략맵',
        createdDate: '2023-12-01',
    },
    {
        id: 2,
        category: '로드맵/전략맵',
        policyName: '2023년도 로드맵/전략맵',
        createdDate: '2022-12-01',
    },
    {
        id: 3,
        category: '로드맵/전략맵',
        policyName: '2022년도 로드맵/전략맵',
        createdDate: '2021-12-01',
    },
    {
        id: 4,
        category: '로드맵/전략맵',
        policyName: '2021년도 로드맵/전략맵',
        createdDate: '2020-12-01',
    },
    {
        id: 5,
        category: '활용맵',
        policyName: '2024년도 활용맵',
        createdDate: '2023-12-01',
    },
    {
        id: 6,
        category: '활용맵',
        policyName: '2023년도 활용맵',
        createdDate: '2022-12-01',
    },
    {
        id: 7,
        category: '활용맵',
        policyName: '2022년도 활용맵',
        createdDate: '2021-12-01',
    },
    {
        id: 8,
        category: '활용맵',
        policyName: '2021년도 활용맵',
        createdDate: '2020-12-01',
    },
];

interface CategoryItem {
    id: number;
    orderIndex: number;
    category: string;
    isActive: boolean;
}

const items1: CategoryItem[] = [
    { id: 1, orderIndex: 1, category: '카테고리명을 입력해주세요', isActive: true },
    { id: 2, orderIndex: 2, category: '카테고리명을 입력해주세요', isActive: false },
    { id: 3, orderIndex: 3, category: '카테고리명을 입력해주세요', isActive: true },
];

const CodeManagerICT = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState(rowData.slice(0, pageSize));
    const [hideCols, setHideCols] = useState<any>(['thumbnail', 'date', 'status']);
    const [search, setSearch] = useState('');
    const [showDialog, setShowDialog] = useState(false);
    const [selectedRow, setSelectedRow] = useState<Data | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [isEdit, setIsEdit] = useState(false);
    const [modaldel, setModalDel] = useState(false);
    const [handler2, setHandler2] = useState(items1);

    const cols = [
        { accessor: 'id', title: '번호' },
        { accessor: 'category', title: '구분' },
        { accessor: 'policyName', title: '정책명' },
        { accessor: 'createdDate', title: '생성일' },
    ];

    useEffect(() => {
        if (isEdit && !selectedDate) {
            setSelectedDate(new Date());
        }
    }, [isEdit]);

    useEffect(() => {
        setPage(1);
    }, [pageSize, search]);

    useEffect(() => {
        const filteredData = rowData.filter((item) => item.policyName.toLowerCase().includes(search.toLowerCase()));
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData(filteredData.slice(from, to));
    }, [page, pageSize, search]);

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const openEditDialog = (row: Data) => {
        setSelectedRow(row);
        setIsEdit(true);
        setShowDialog(true);
    };

    const openAddDialog = () => {
        setSelectedRow(null);
        setSelectedDate(undefined);
        setIsEdit(false);
        setShowDialog(true);
    };

    const handleCheckboxChange = (id) => {
        setHandler2(handler2.map((item) => (item.id === id ? { ...item, isActive: !item.isActive } : item)));
    };

    return (
        <>
            <div className="panel mt-6">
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
                        records={recordsData}
                        columns={[
                            { accessor: 'id', title: '번호', textAlign: 'center', },
                            { accessor: 'category', title: '버전', textAlign: 'center' },
                            {
                                accessor: '정책명',
                                title: '정책명',
                                render: (row) => (
                                    <div className="cursor-pointer font-bold text-primary hover:text-blue-700" onClick={() => openEditDialog(row)}>
                                        {row.policyName}
                                    </div>
                                ), textAlign: 'center'
                            },
                            { accessor: 'createdDate', title: '생성일', textAlign: 'center' },
                        ]}
                        totalRecords={rowData.length}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={(p) => setPage(p)}
                        minHeight={200}
                        paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                    />
                    <div className="absolute bottom-8 right-5 items-center justify-end">
                        <button type="button" className=" btn btn-primary text-nowrap" onClick={openAddDialog}>
                            <span>등록</span>
                        </button>
                    </div>
                </div>
                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog as="div" open={showDialog} onClose={() => setShowDialog(false)} className="relative z-50">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <div className="fixed inset-0 bg-[black]/60" />
                        </Transition.Child>

                        <div className="fixed inset-0 overflow-y-auto">
                            <div className="flex min-h-full items-center justify-center px-4 py-8">
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setShowDialog(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">정책명</div>
                                        <div className="p-5 sm:p-8">
                                            <form>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="activate" className="w-24 shrink-0 sm:w-32">
                                                        구분
                                                    </label>
                                                    <select className="form-select">
                                                        <option value="">드랍다운</option>
                                                        <option value="선택 1">선택 1</option>
                                                        <option value="선택 2 ">선택 2 </option>
                                                    </select>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        정책명
                                                    </label>
                                                    <input id="policyName" type="text" className="form-input" placeholder="텍스트 입력폼" value={selectedRow?.policyName || ''} readOnly={isEdit} />
                                                </div>

                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="date" className="w-24 shrink-0 sm:w-32">
                                                        생성일
                                                    </label>
                                                    <Flatpickr
                                                        value={selectedDate}
                                                        options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                        className="form-input"
                                                        onChange={(date) => setSelectedDate(date[0])}
                                                        placeholder="상위뎁스(자동완성)"
                                                    />
                                                </div>
                                            </form>
                                        </div>
                                        <div className="mx-auto w-full p-6">
                                            <h1 className="mb-2 text-2xl font-bold">하위 카테고리</h1>
                                            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
                                                <table className="w-full border-collapse">
                                                    <thead>
                                                        <tr className="text-nowrap bg-slate-50">
                                                            <th className="w-16 border-b border-slate-200 p-3 text-sm font-semibold text-slate-900">번경</th>
                                                            <th className="w-16 border-b border-slate-200 p-3 text-sm font-semibold text-slate-900">순서</th>
                                                            <th className="border-b border-slate-200 p-3 text-sm font-semibold text-slate-900">카테고리명</th>
                                                            {isEdit && <th className="border-b border-slate-200 p-3 text-sm font-semibold text-slate-900">사용여부</th>}
                                                            <th className="w-24 border-b border-slate-200 p-3 text-sm font-semibold text-slate-900">추가</th>
                                                        </tr>
                                                    </thead>
                                                    <ReactSortable
                                                        tag="tbody"
                                                        list={handler2}
                                                        setList={setHandler2}
                                                        animation={200}
                                                        handle=".handle"
                                                        dragClass="opacity-70"
                                                        forceFallback={true}
                                                        group="handler"
                                                        ghostClass="gu-transit"
                                                    >
                                                        {handler2.map((item) => (
                                                            <tr key={item.id} className="bg-white transition-colors duration-200 hover:bg-slate-50">
                                                                <td className="border-b border-slate-200 p-3 text-center">
                                                                    <button className="handle cursor-move rounded p-1 transition-colors duration-200 hover:bg-slate-100">⋮⋮</button>
                                                                </td>
                                                                <td className="border-b border-slate-200 p-3 text-center text-sm text-slate-600">{item.orderIndex}</td>
                                                                <td className="text-nowrap border-b  border-slate-200 p-3 text-center text-sm text-slate-600">{item.category}</td>
                                                                {isEdit && (
                                                                    <td className="border-b border-slate-200 p-3 text-center">
                                                                        <input
                                                                            type="checkbox"
                                                                            checked={item.isActive}
                                                                            onChange={() => handleCheckboxChange(item.id)}
                                                                            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                                                        />
                                                                    </td>
                                                                )}
                                                                <td className="border-b border-slate-200 p-3 text-center">
                                                                    <button className="btn btn-danger text-nowrap" onClick={() => setModalDel(true)}>
                                                                        제거
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </ReactSortable>
                                                </table>
                                            </div>
                                            <div className={`mt-8 flex flex-col items-center justify-center sm:flex-row`}>
                                                <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                    {isEdit ? '수정' : '등록'}
                                                </button>
                                                <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                    {isEdit ? '목록' : '취소'}
                                                </button>
                                                {isEdit && (
                                                    <button type="button" className="btn btn-outline-danger mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                        삭제
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <Transition appear show={modaldel} as={Fragment}>
                    <Dialog as="div" open={modaldel} onClose={() => setModalDel(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setModalDel(false);
                                                setShowDialog(true);
                                            }}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">Confirm Delete</div>
                                        <div className="p-5">
                                            <p>Do you want delete item?</p>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-danger"
                                                    onClick={() => {
                                                        setModalDel(false);
                                                        setShowDialog(true);
                                                    }}
                                                >
                                                    Cancel
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-primary ltr:ml-4 rtl:mr-4"
                                                    onClick={() => {
                                                        setModalDel(false);
                                                        setShowDialog(true);
                                                    }}
                                                >
                                                    OK
                                                </button>
                                            </div>
                                        </div>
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

export default CodeManagerICT;
