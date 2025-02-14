'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPlus from '@/components/icon/icon-plus';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { PrivacyRequest, PrivacysRequest } from '@/types/parameters';
import { PrivacyPolicy, PrivacyResponse } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DEXT5Editor } from 'dext5editor-react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import 'react-quill/dist/quill.snow.css';
import { useSelector } from 'react-redux';

const rowData = [
    { turn: 2, title: '개인정보 수집 및 이용 동의', modificationDate: '2024.10.10', registrationDate: '2024.07.21' },
    { turn: 1, title: '개인정보 활용 동의', modificationDate: '2024.10.10', registrationDate: '2024.07.21' },
];

const defaultValue = {
    privacyPolicyId: 0,
    siteCodeId: 2,
    siteNameEng: '',
    title: '',
    content: '',
    activeFlag: 'Y',
    displayOrder: 0,
    createdDate: '',
    updatedDate: '',
    creator: '',
    updater: '',
};

const defaultFilters = {
    title: '',
}

// 필터에 검색어 입력만하고, 페이지 변경 시 문제가 생김 --> 고정 필터 추가
let fixedFilters = defaultFilters;

const TermsManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const cols = [
        // { accessor: 'turn', title: '순번' },
        { accessor: 'title', title: '제목' },
        // { accessor: 'modificationDate', title: '수정일' },
        // { accessor: 'registrationDate', title: '등록일' },
    ];
    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [showEditForm, setShowEditForm] = useState(false);
    const [selectedRow, setSelectedRow] = useState<PrivacyResponse>();
    const [modal3, setModal3] = useState(false);
    const [privacys, setPrivacys] = useState<PrivacyPolicy[]>([]);
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const [formData, setFormData] = useState(defaultValue);

    const { postGetPrivacys, postGetPrivacy, postUpdatePrivacy, postCreatePrivacy } = useApiPortals();

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
        };

        setPage(1);
        fetchPrivacys(searchtype, filters.title);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        setPage(1);
    };

    const fetchPrivacys = async (searchType = searchtype, keyword = search, currentPage = page) => {
        if (keyword === null) {
            setSearchType(null);
        }

        const requestData: PrivacysRequest = {
            siteCodeId: 2,
            searchType: searchType,
            keyword: keyword,
        };

        try {
            const response = await postGetPrivacys(requestData, currentPage - 1, pageSize);

            setPrivacys(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching privacy policies:', error);
        }
    };

    useEffect(() => {
        if (resetfilters) {
            fetchPrivacys(searchtype, search, page);
            setResetfilters(false);
        } else {
            fetchPrivacys(searchtype, search, page);
        }
    }, [page, resetfilters]);

    const handleRowClick = async (privacyPolicyId: number) => {
        const requestData: PrivacyRequest = {
            privacyPolicyId,
        };

        try {
            const response = await postGetPrivacy(requestData);
            console.log('Fetched Privacy Policy:', response);
            setFormData(response);
            setModal3(true);
            setShowEditForm(true);
        } catch (error) {
            console.error('Error fetching privacy policy:', error);
        }
    };

    const openCreateModal = () => {
        setModal3(true);
        setShowEditForm(false);
        setFormData(defaultValue);
    };

    const handleCreatePrivacy = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const requestData = {
            siteCodeId: formData.siteCodeId,
            title: formData.title,
            content: formData.content,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
        };

        try {
            const response = await postCreatePrivacy(requestData);
            console.log('Created Privacy Policy:', response);
            setModal3(false);
            setFormData(defaultValue);
            fetchPrivacys();
        } catch (error) {
            console.error('Error creating privacy policy:', error);
        }
    };

    const handleUpdatePrivacy = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const requestData = {
            privacyPolicyId: formData.privacyPolicyId,
            title: formData.title,
            content: formData.content,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
        };

        try {
            const response = await postUpdatePrivacy(requestData);
            console.log('Updated Privacy Policy:', response);
            setModal3(false);
            setFormData(defaultValue);
            fetchPrivacys();
        } catch (error) {
            console.error('Error updating privacy policy:', error);
        }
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
        setInitialRecords(() => {
            return rowData.filter((item) => {
                return (
                    item.turn.toString().includes(search.toLowerCase()) ||
                    item.title.toLowerCase().includes(search.toLowerCase()) ||
                    item.modificationDate.toLowerCase().includes(search.toLowerCase()) ||
                    item.registrationDate.toLowerCase().includes(search.toLowerCase())
                );
            });
        });
    }, [search]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
    }, [sortStatus]);

    return (
        <div className="panel mt-6">
            <>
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
                                    <label className="w-32 text-sm font-medium">타이틀</label>
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        value={filters.title}
                                        onChange={(e) => setFilters({ ...filters, title: e.target.value })}
                                        onKeyPress={handleKeyPress}
                                        placeholder="타이틀 검색어 입력"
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

                <div className="mb-4 flex items-center justify-end gap-2">
                    <button className="btn btn-primary gap-2" onClick={openCreateModal}>
                        <IconPlus />
                        등록
                    </button>
                </div>
                <div className="datatables">
                    <DataTable<PrivacyPolicy>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={privacys}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '순번',
                                width: 100,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: <div style={{ textAlign: 'center' }}>제목</div>,
                                width: 300,
                                hidden: hideCols.includes('title'),
                                textAlign: 'left',
                                render: (record: PrivacyPolicy) => (
                                    <div className="break-words whitespace-normal text-left">
                                        {record.title}
                                    </div>
                                ),
                            },
                            {
                                accessor: 'createdDate',
                                title: '등록일',
                                width: 100,
                                hidden: hideCols.includes('createdDate'),
                                textAlign: 'center',
                                render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
                            },
                            {
                                accessor: 'updatedDate',
                                title: '수정일',
                                width: 100,
                                hidden: hideCols.includes('updatedDate'),
                                textAlign: 'center',
                                render: (row) => row.updatedDate?.split('T')[0].split(' ')[0],
                            },
                            {
                                accessor: 'edit',
                                title: '수정',
                                width: 100,
                                hidden: hideCols.includes('edit'),
                                textAlign: 'center',
                                render: (record: PrivacyPolicy) => (
                                    <div className="flex justify-center">
                                        <button onClick={() => handleRowClick(record.privacyPolicyId)} type="button" className="btn btn-success">
                                            수정
                                        </button>
                                    </div>
                                ),
                            },
                        ]}
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={setPage}
                        minHeight={250}
                        paginationWithEdges
                        paginationActiveBackgroundColor="blue"
                        getPaginationControlProps={(control) => ({
                            onClick: () => {
                                if (control === 'first') setPage(1);
                                else if (control === 'last') setPage(Math.ceil(totalRecords / pageSize));
                                else if (control === 'previous') setPage(page - 1);
                                else if (control === 'next') setPage(page + 1);
                            }
                        })}
                    />

                    <Transition appear show={modal3} as={Fragment}>
                        <Dialog
                            as="div"
                            open={modal3}
                            onClose={() => {
                                setModal3(false);
                                setFormData(defaultValue);
                            }}
                        >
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                            <div>
                                                <div className="grid grid-cols-5 gap-px bg-gray-200">
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">표출 우선순위</div>
                                                    <div className="col-span-4 bg-white p-2">
                                                        <input
                                                            type="number"
                                                            name="displayOrder"
                                                            value={formData.displayOrder || ''}
                                                            className="p-1r h-8 w-full rounded border ps-2 focus:outline-none"
                                                            placeholder="표출 우선순위"
                                                            onChange={(e) => setFormData((prev) => ({ ...prev, displayOrder: Number(e.target.value) }))}
                                                        />
                                                    </div>

                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">타이틀</div>
                                                    <div className="col-span-4 bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="category"
                                                            defaultValue={showEditForm ? formData.title : ''}
                                                            className="p-1r h-8 w-full rounded border ps-2 focus:outline-none"
                                                            placeholder="개인정보 수집 및 이용 동의"
                                                            onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                                                        />
                                                    </div>

                                                    {showEditForm ? (
                                                        <>
                                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">등록일</div>
                                                            <div className="col-span-4 bg-white p-2">
                                                                <input
                                                                    type="text"
                                                                    name="displayPeriod"
                                                                    defaultValue={formData.createdDate?.split('T')[0].split(' ')[0]}
                                                                    className="h-8 w-full rounded border p-1 ps-2 focus:outline-none bg-gray-100"
                                                                    placeholder="2024. 07. 21 (단순표출)"
                                                                    readOnly
                                                                />
                                                            </div>
                                                        </>
                                                    ) : null}

                                                    {showEditForm ? (
                                                        <>
                                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">등록자</div>
                                                            <div className="col-span-4 bg-white p-2">
                                                                <input
                                                                    type="text"
                                                                    name="displayPeriod"
                                                                    defaultValue={formData.creator}
                                                                    className="h-8 w-full rounded border p-1 ps-2 focus:outline-none bg-gray-100"
                                                                    placeholder="김표준 (단순표출)"
                                                                    readOnly
                                                                />
                                                            </div>
                                                        </>
                                                    ) : null}

                                                    {showEditForm ? (
                                                        <>
                                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">마지막 수정일</div>
                                                            <div className="col-span-4 bg-white p-2">
                                                                <input
                                                                    type="text"
                                                                    name="displayPeriod"
                                                                    defaultValue={formData.updatedDate?.split('T')[0].split(' ')[0]}
                                                                    className="h-8 w-full rounded border p-1 ps-2 focus:outline-none bg-gray-100"
                                                                    placeholder="2024. 10. 10 (단순표출)"
                                                                    readOnly
                                                                />
                                                            </div>
                                                        </>
                                                    ) : null}

                                                    {showEditForm ? (
                                                        <>
                                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">마지막 수정자</div>
                                                            <div className="col-span-4 bg-white p-2">
                                                                <input
                                                                    type="text"
                                                                    name="displayPeriod"
                                                                    defaultValue={formData.updater}
                                                                    className="h-8 w-full rounded border p-1 ps-2 focus:outline-none bg-gray-100"
                                                                    placeholder="김표준 (단순표출)"
                                                                    readOnly
                                                                />
                                                            </div>
                                                        </>
                                                    ) : null}

                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">표출여부</div>
                                                    <div className="col-span-4 flex items-center border-b border-r bg-white p-2">
                                                        <label className="ml-2 mr-4">
                                                            <input
                                                                type="radio"
                                                                name="showFlag"
                                                                defaultValue={formData.activeFlag}
                                                                checked={formData.activeFlag === 'Y'}
                                                                onChange={() => setFormData((prev) => ({ ...prev, activeFlag: 'Y' }))}
                                                            />
                                                            표출함
                                                        </label>
                                                        <label>
                                                            <input
                                                                type="radio"
                                                                name="showFlag"
                                                                defaultValue={formData.activeFlag}
                                                                checked={formData.activeFlag === 'N'}
                                                                onChange={() => setFormData((prev) => ({ ...prev, activeFlag: 'N' }))}
                                                            />{' '}
                                                            표출안함
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">내용</div>
                                                    <div className="col-span-4 bg-white p-2">
                                                        <DEXT5Editor 
                                                            id="content" 
                                                            initData={formData.content} 
                                                            onEditorLoaded={(editor) => {
                                                                if (formData.content) {
                                                                    editor.setBodyValue(formData.content);
                                                                }
                                                            }}
                                                            config={{
                                                                HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/portal/web-editor',
                                                                ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
                                                            }}
                                                        />
                                                    </div>
                                                </div>

                                                <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                    {showEditForm ? (
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={handleUpdatePrivacy}>
                                                            수정
                                                        </button>
                                                    ) : (
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={handleCreatePrivacy}>
                                                            등록
                                                        </button>
                                                    )}
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                        목록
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
        </div>
    );
};

export default TermsManagerListTable;
