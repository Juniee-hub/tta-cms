'use client';

import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable, DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { ReactSortable } from 'react-sortablejs';
import 'flatpickr/dist/flatpickr.css';
import RegisterButton from '@/components/common/datatable/register-button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { FormField } from '@/components/common/form/FormField';
import { EditButton, DeleteButton, UnderlineButton } from '@/components/common/datatable/button';
import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';
import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton, SecondaryFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';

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

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [rowIdDel, setRowIdDel] = useState<number | null>(null);

    const [checkboxes, setCheckboxes] = useState({
        '로드맵/전략맵': false,
        활용맵: false,
    });

    const [formData, setFormData] = useState({
        policyName: '',
    });

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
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

    const handleCloseDialog = () => {

        setIsCreateModalOpen(false);
        setIsUpdateModalOpen(false);
        setIsDeleteModalOpen(false);
        
        setShowDialog(false);
        setTimeout(() => {
            setIsEdit(false);
            setSelectedRow(null);
            setSelectedDate(undefined);
            setFormData({
                policyName: '',
            });
            setHandler2(items1);
        }, 200);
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

    const handleDeleteRow = () => {
        setRowIdDel(null);
        setIsDeleteModalOpen(false);
    };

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
        setPage(1);
    };

    useEffect(() => {
        if (resetfilters) {
            setResetfilters(false);
        }
    }, [resetfilters]);

    const columns = [
        {
            accessor: 'id',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'category',
            title: '버전',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: '정책명',
            title: '정책명',
            // width: 250,
            render: (row) => (
                <UnderlineButton onClick={() => openEditDialog(row)} text={row.policyName} />
                // <div className="cursor-pointer text-primary hover:text-blue-700" onClick={() => openEditDialog(row)}>
                //     {row.policyName}
                // </div>
            ),
            textAlign: 'center',
        },
        {
            accessor: 'createdDate',
            title: '생성일',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row: Data) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        text="삭제"
                        onClick={() => {
                            setRowIdDel(row.id);
                            setIsDeleteModalOpen(true);
                        }}
                    />
                    <EditButton text="수정" onClick={() => openEditDialog(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<Data>[];

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <TextFilter
                        label="정책명"
                        value={filters.surveyName}
                        onChange={(value) => setFilters({ ...filters, surveyName: value })}
                        placeholder="정책명 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <RegisterButton onClick={openAddDialog} />

                <DataTableWrapper data={recordsData} columns={columns} totalRecords={rowData.length} page={page} pageSize={pageSize} onPageChange={setPage} />

                <Transition appear show={showDialog} as={Fragment}>
                    <Dialog as="div" open={showDialog} onClose={handleCloseDialog} className="relative z-50">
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
                                    <Dialog.Panel className="panel w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={handleCloseDialog} />

                                        <ModalTitle title="정책명" />

                                        <form>
                                            <FormField.Select
                                                label="구분"
                                                name="type"
                                                options={[
                                                    { label: '구분', value: '' },
                                                    { label: '로드맵/전략맵', value: 'roadmap' },
                                                    { label: '활용맵', value: 'utilizationmap' },
                                                ]}
                                                placeholder=""
                                                value={''}
                                            />
                                            <FormField.Input label="정책명" id="policyName" value={formData.policyName} maxLength={100} placeholder="텍스트 입력폼" onChange={handleInputChange} />
                                            <FormField.Input
                                                label="생성일"
                                                id="createdDate"
                                                value={isEdit ? selectedRow?.createdDate : '2023.12.01.'}
                                                maxLength={100}
                                                placeholder="텍스트 입력폼"
                                                onChange={handleInputChange}
                                                readOnly
                                            />
                                        </form>

                                        <div className="h-8"></div>
                                        <div className="mx-auto w-full">
                                            <ModalTitle title="하위 카테고리" />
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
                                                                    <input type="text" value={item.category} onChange={(e) => handleCategoryChange(item.id, e.target.value)} className="form-input" />
                                                                </td>
                                                                {isEdit && (
                                                                    <td className="border-b border-slate-200 p-3 text-center">
                                                                        <div className="flex justify-center">
                                                                            <label className="tta-checkbox -mt-2">
                                                                                <input type="checkbox" checked={item.isActive} onChange={() => handleCheckboxChange(item.id)} className="h-4 w-4" />
                                                                                <span className="tta-checkbox--checkmark"></span>
                                                                            </label>
                                                                        </div>
                                                                    </td>
                                                                )}
                                                                <td className="border-b border-slate-200 p-3 text-center">
                                                                    <DeleteButton
                                                                        text="삭제"
                                                                        onClick={() => {
                                                                            setModalDel(true);
                                                                            setDeleteId(item.id);
                                                                        }}
                                                                    />
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </ReactSortable>
                                                </table>
                                            </div>
                                            <div className="mt-4 flex justify-end gap-2">
                                                <ListFormButton type="button" onClick={handleCloseDialog} text={isEdit ? '목록' : '취소'} />
                                                {isEdit ? (
                                                    <UpdateFormButton type="submit" onClick={() => {setIsUpdateModalOpen(true);}} text="수정" />
                                                ) : (
                                                    <CreateFormButton type="submit" onClick={() => {setIsCreateModalOpen(true);}} text="등록" />
                                                )}
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCloseDialog} type="create" />
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleCloseDialog} type="update" />
                <CheckModal isOpen={modalDel} onClose={() => setModalDel(false)} onConfirm={() => handleDelete(deleteId)} type="delete" />
                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteRow} type="delete" />
            </>
        </div>
    );
};

export default CodeManagerICT;
