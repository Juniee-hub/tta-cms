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
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from "flatpickr/dist/l10n/ko.js";
import { DEXT5Editor } from 'dext5editor-react';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetBannersRequestDTO } from '@/types/advisorySystem/parameters';
import { Banners } from '@/types/advisorySystem/types';


const SubbannerManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<Banners[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [modal, setModal] = useState(false);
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

    const {postGetBanners, postCreateBanner} = useApiAdvisorySystem();

    // 필터 상태 추가
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState({
        title: '',
        url: '',
    });

    const resetFilters = () => {
        setFilters({
            title: '',
            url: '',
        });
        setPage(1);
        getBanners();
    };

    const handleSearch = () => {
        setPage(1);
        getBanners();
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const getBanners = async () => {
        const request: GetBannersRequestDTO = {
            title: filters.title,
            url: filters.url,
        };

        try {
            const response = await postGetBanners(request, page-1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getBanners();
    }, [page]);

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
                <div className="mb-5">
                    <div className="flex flex-wrap gap-4">
                        <button
                            type="button"
                            className="btn btn-outline-primary"
                            onClick={() => setShowFilters(!showFilters)}
                        >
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
                                            value={filters.title}
                                            onChange={(e) => setFilters({ ...filters, title: e.target.value })}
                                            onKeyPress={handleKeyPress}
                                            placeholder="제목 검색어 입력"
                                        />
                                    </div>

                                    <div className="flex items-center">
                                        <label className="w-32 text-sm font-medium">URL</label>
                                        <input
                                            type="text"
                                            className="form-input flex-1"
                                            value={filters.url}
                                            onChange={(e) => setFilters({ ...filters, url: e.target.value })}
                                            onKeyPress={handleKeyPress}
                                            placeholder="URL 검색어 입력"
                                        />
                                    </div>

                                    <div className="flex justify-end gap-2 mt-4">
                                        <button
                                            type="button"
                                            className="btn btn-outline-danger"
                                            onClick={resetFilters}
                                        >
                                            초기화
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={handleSearch}
                                        >
                                            검색
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={recordsData}
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '번호',
                                textAlign: 'center',
                                // sortable: true,
                            },
                            {
                                accessor: 'title',
                                title: '배너명',
                                textAlign: 'center',
                                // sortable: true,
                                render: (row) => (
                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                        {row.title as ReactNode}
                                    </div>
                                ),
                            },
                            // {
                            //     accessor: 'bannerType',
                            //     title: '배너타입',
                            //     textAlign: 'center',
                            //     // sortable: true,
                            // },
                            {
                                accessor: 'url',
                                title: 'URL',
                                textAlign: 'center',
                                // sortable: true,
                            },
                            {
                                accessor: 'displayOrder',
                                title: '순서',
                                textAlign: 'center',
                                // sortable: true,

                            },
                            {
                                accessor: 'activeFlag',
                                title: '표시 여부',
                                textAlign: 'center',
                                // sortable: true,
                            },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={setPage}
                        minHeight={250}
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-3xl overflow-hidden rounded-lg border-0 p-0 px-4 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={() => setModal(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>

                                        <h1 className="mt-6 text-center text-2xl font-bold">
                                            {isEditMode ? '배너 상세' : '배너 등록'}
                                        </h1>

                                        <div className="flex flex-col gap-4 p-4 md:p-6">
                                            <div className="flex flex-col gap-4">
                                                <div className="flex flex-col md:flex-row md:items-center">
                                                    <label className="w-32 font-medium mb-1 md:mb-0">배너명</label>
                                                    <input
                                                        type="text"
                                                        className="form-input flex-1"
                                                        value={formData.title}
                                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                        placeholder="배너명을 입력하세요"
                                                    />
                                                </div>

                                                <div className="flex flex-col md:flex-row md:items-center">
                                                    <label className="w-32 font-medium mb-1 md:mb-0">링크 URL</label>
                                                    <input
                                                        type="text"
                                                        className="form-input flex-1"
                                                        value={formData.url}
                                                        onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                                        placeholder="링크 URL을 입력하세요"
                                                    />
                                                </div>

                                                <div className="flex flex-col gap-4">
                                                    <div className="flex flex-col md:flex-row md:items-center">
                                                        <label className="w-32 font-medium mb-1 md:mb-0">배너구분</label>
                                                        <select
                                                            className="form-select flex-1"
                                                            value={formData.isActive}
                                                            onChange={(e) => setFormData({ ...formData, isActive: e.target.value })}
                                                        >
                                                            <option value="">선택</option>
                                                            <option value="fixed">고정 방식</option>
                                                            <option value="input">입력 방식</option>
                                                        </select>
                                                    </div>

                                                    {formData.isActive === 'fixed' && (
                                                        <div className="flex flex-col gap-4">
                                                            <div className="flex flex-col md:flex-row md:items-center">
                                                                <label className="w-32 font-medium mb-1 md:mb-0">업로드</label>
                                                                <input
                                                                    type="text"
                                                                    className="form-input flex-1"
                                                                    value={formData.fixed.upload}
                                                                    placeholder="이미지 배너 파일 업로드 및 선택"
                                                                />
                                                            </div>

                                                            <div className="flex flex-col md:flex-row md:items-center">
                                                                <label className="w-32 font-medium mb-1 md:mb-0">순서</label>
                                                                <input
                                                                    type="text"
                                                                    className="form-input flex-1"
                                                                    value={formData.fixed.order}
                                                                    placeholder="슬라이드에서 표출순서를 입력"
                                                                />
                                                            </div>

                                                            <div className="flex flex-col md:flex-row md:items-center">
                                                                <label className="w-32 font-medium mb-1 md:mb-0">상태</label>
                                                                <div className="flex gap-4 flex-1">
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
                                                    )}

                                                    {formData.isActive === 'input' && (
                                                        <div className="flex flex-col gap-4">
                                                            <div className="flex flex-col md:flex-row md:items-center">
                                                                <label className="w-32 font-medium mb-1 md:mb-0">배너타입 선택</label>
                                                                <select
                                                                    className="form-select flex-1"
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

                                                            <div className="flex flex-col md:flex-row md:items-center">
                                                                <label className="w-32 font-medium mb-1 md:mb-0">이미지</label>
                                                                <textarea
                                                                    className="form-textarea flex-1"
                                                                    rows={6}
                                                                    value={formData.input.image}
                                                                    placeholder="배너타입에 따라 프리셋이 존재함"
                                                                />
                                                            </div>

                                                            <div className="flex flex-col md:flex-row md:items-center">
                                                                <label className="w-32 font-medium mb-1 md:mb-0">상태</label>
                                                                <div className="flex gap-4 flex-1">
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
                                                    )}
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
