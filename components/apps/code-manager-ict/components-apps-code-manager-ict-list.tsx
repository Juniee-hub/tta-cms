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

const CodeManagerICT = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState(rowData.slice(0, pageSize));
    const [search, setSearch] = useState('');
    const [showDialog, setShowDialog] = useState(false);
    const [selectedRow, setSelectedRow] = useState<Data | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [isEdit, setIsEdit] = useState(false);
    const [modalDel, setModalDel] = useState(false);
    const [handler2, setHandler2] = useState(items1);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [checkboxes, setCheckboxes] = useState({
        '로드맵/전략맵': false,
        활용맵: false,
    });

    const [formData, setFormData] = useState({
        policyName: '',
    });

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleCheckboxChangeDropdown = (option) => {
        setCheckboxes((prev) => ({
            ...prev,
            [option]: !prev[option],
        }));
    };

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

    const openEditDialog = (row: Data) => {
        setSelectedRow(row);
        setFormData({
            ...formData,
            policyName: row.policyName,
        });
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

    const handleCategoryChange = (id, newValue) => {
        setHandler2((prev) => prev.map((item) => (item.id === id ? { ...item, category: newValue } : item)));
    };

    const handleAddRow = () => {
        const newRow = {
            id: Date.now(),
            orderIndex: handler2.length + 1,
            category: '',
            isActive: false,
        };

        setHandler2((prev) => [...prev, newRow]);
    };

    const handleDelete = (id) => {
        setHandler2((prev) => prev.filter((item) => item.id !== id));
        setModalDel(false);
        setDeleteId(null);
    };

    const handleSearch = () => {
        fixedFilters = {
            activeFlag: filters.activeFlag,
            category: filters.category,
            surveyName: filters.surveyName,
        };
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
                        className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} px-4 py-2 rounded-lg flex items-center gap-2`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                        </svg>
                        {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                    </button>

                    {showFilters && (
                        <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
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

                                <div className="flex justify-end gap-2 mt-4">
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger"
                                        onClick={resetFilters}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={handleSearch}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                                accessor: 'id', 
                                title: '번호',
                                width: 75,
                                textAlign: 'center' 
                            },
                            { 
                                accessor: 'category', 
                                title: '버전',
                                width: 100,
                                textAlign: 'center' 
                            },
                            {
                                accessor: '정책명',
                                title: '정책명',
                                width: 250,
                                render: (row) => (
                                    <div className="cursor-pointer font-bold text-primary hover:text-blue-700" onClick={() => openEditDialog(row)}>
                                        {row.policyName}
                                    </div>
                                ),
                                textAlign: 'center',
                            },
                            { 
                                accessor: 'createdDate', 
                                title: '생성일',
                                width: 75,
                                textAlign: 'center' 
                            },
                        ]}
                        totalRecords={rowData.length}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={(p) => setPage(p)}
                        minHeight={250}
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
                                                        <option value="">구분</option>
                                                        <option value="로드맵/전략맵">로드맵/전략맵</option>
                                                        <option value="활용맵 ">활용맵</option>
                                                    </select>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        정책명
                                                    </label>
                                                    <input id="policyName" type="text" className="form-input" placeholder="텍스트 입력폼" value={formData.policyName} onChange={handleInputChange} />
                                                </div>

                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        생성일
                                                    </label>
                                                    <input
                                                        id="createdDate"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="텍스트 입력폼"
                                                        value={isEdit ? selectedRow?.createdDate : '2023.12.01.'}
                                                        disabled
                                                    />
                                                </div>
                                            </form>
                                        </div>
                                        <div className="mx-auto w-full p-6">
                                            <h1 className="text-2xl font-bold">하위 카테고리</h1>
                                            <div className="mb-2 flex justify-end">
                                                <button className="btn btn-primary" onClick={handleAddRow}>
                                                    추가
                                                </button>
                                            </div>
                                            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
                                                <table className="w-full border-collapse">
                                                    <thead>
                                                        <tr className="text-nowrap bg-slate-50">
                                                            <th className="w-16 border-b border-slate-200 p-3 text-sm font-semibold text-slate-900">번경</th>
                                                            <th className="w-16 border-b border-slate-200 p-3 text-sm font-semibold text-slate-900">순서</th>
                                                            <th className="border-b border-slate-200 p-3 text-sm font-semibold text-slate-900">카테고리명</th>
                                                            {isEdit && <th className="border-b border-slate-200 p-3 text-sm font-semibold text-slate-900">사용여부</th>}
                                                            <th className="w-24 border-b border-slate-200 p-3 text-sm font-semibold text-slate-900">삭제</th>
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
                                                                <td className="text-nowrap border-b border-slate-200 p-3 text-center text-sm text-slate-600">
                                                                    <input
                                                                        type="text"
                                                                        value={item.category}
                                                                        onChange={(e) => handleCategoryChange(item.id, e.target.value)}
                                                                        className="form-input w-full rounded border border-gray-300 p-1"
                                                                    />
                                                                </td>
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
                                                                    <button
                                                                        className="btn btn-danger text-nowrap"
                                                                        onClick={() => {
                                                                            setModalDel(true);
                                                                            setDeleteId(item.id);
                                                                        }}
                                                                    >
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
                <Transition appear show={modalDel} as={Fragment}>
                    <Dialog as="div" open={modalDel} onClose={() => setModalDel(false)}>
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
                                            onClick={() => setModalDel(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">삭제 확인</div>
                                        <div className="p-5">
                                            <p>이 항목을 삭제하시겠습니까?</p>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-outline-danger" onClick={() => setModalDel(false)}>
                                                    취소
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-primary ltr:ml-4 rtl:mr-4"
                                                    onClick={() => {
                                                        handleDelete(deleteId);
                                                    }}
                                                >
                                                    확인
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
