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
    siteCodeId: 1,
    siteNameEng: '',
    title: '',
    content: '',
    activeFlag: 'Y',
    displayOrder: '',
    createdDate: '',
    updatedDate: '',
    creator: '',
    updater: '',
};

const TermsManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [showEditForm, setShowEditForm] = useState(false);
    const [selectedRow, setSelectedRow] = useState<PrivacyResponse>();
    const [modal3, setModal3] = useState(false);
    const [privacys, setPrivacys] = useState<PrivacyPolicy[]>([]);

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

    const fetchPrivacys = async () => {
        const requestData: PrivacysRequest = {
            siteCodeId: 1,
            searchType: 'title',
            keyword: '',
        };

        try {
            const response = await postGetPrivacys(requestData);
            setPrivacys(response.content);
            console.log('Fetched Privacy Policies:', response.content);
            console.log('Pagination Info:', response.pageable);
        } catch (error) {
            console.error('Error fetching privacy policies:', error);
        }
    };

    useEffect(() => {
        fetchPrivacys();
    }, []);

    const cols = [
        { accessor: 'turn', title: '순번' },
        { accessor: 'title', title: '제목' },
        { accessor: 'modificationDate', title: '수정일' },
        { accessor: 'registrationDate', title: '등록일' },
    ];

    useEffect(() => {
        let previousContent = '';
        // Function to capture value on changes
        const handleValueChange = () => {
            const content = (window as any).DEXT5?.getBodyValue('my-editor');
            if (content !== previousContent) {
                previousContent = content; // Update the previous content
                // console.log({ content });
                setFormData((prev) => ({ ...prev, content }));
            }
        };

        // Add a periodic check to simulate `onChange`
        const interval = setInterval(() => {
            handleValueChange();
        }, 500);

        return () => clearInterval(interval); // Clean up on unmount
    }, []);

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
                <div className="mb-4 flex items-center justify-end gap-2">
                    <button className="btn btn-primary gap-2" onClick={openCreateModal}>
                        <IconPlus />
                        등록
                    </button>
                </div>
                <div className="datatables">
                    <DataTable<PrivacyPolicy>
                        className="table-hover whitespace-nowrap"
                        records={privacys}
                        columns={[
                            {
                                accessor: 'displayOrder',
                                title: '순번',
                                sortable: true,
                                hidden: hideCols.includes('displayOrder'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: '제목',
                                sortable: true,
                                hidden: hideCols.includes('title'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'updatedDate',
                                title: '수정일',
                                sortable: true,
                                hidden: hideCols.includes('updatedDate'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'createdDate',
                                title: '등록일',
                                sortable: true,
                                hidden: hideCols.includes('createdDate'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'edit',
                                title: '수정',
                                sortable: true,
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
                        highlightOnHover
                        minHeight={200}
                        withTableBorder={true}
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
                                                            type="text"
                                                            name="displayOrder"
                                                            value={formData.displayOrder || ''}
                                                            className="p-1r h-8 w-full rounded border ps-2 focus:outline-none"
                                                            placeholder="표출 우선순위"
                                                            onChange={(e) => setFormData((prev) => ({ ...prev, displayOrder: e.target.value }))}
                                                        />
                                                    </div>

                                                    {showEditForm ? (
                                                        <>
                                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">등록일</div>
                                                            <div className="col-span-4 bg-white p-2">
                                                                <input
                                                                    type="text"
                                                                    name="displayPeriod"
                                                                    defaultValue={formData.createdDate}
                                                                    className="h-8 w-full rounded border p-1 ps-2 focus:outline-none"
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
                                                                    className="h-8 w-full rounded border p-1 ps-2 focus:outline-none"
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
                                                                    defaultValue={formData.updatedDate}
                                                                    className="h-8 w-full rounded border p-1 ps-2 focus:outline-none"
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
                                                                    className="h-8 w-full rounded border p-1 ps-2 focus:outline-none"
                                                                    placeholder="김표준 (단순표출)"
                                                                    readOnly
                                                                />
                                                            </div>
                                                        </>
                                                    ) : null}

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
                                                        <DEXT5Editor id="my-editor" initData={formData.content} />
                                                    </div>
                                                </div>

                                                <div className={`mt-8 flex items-center justify-end`}>
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                        목록
                                                    </button>
                                                    {showEditForm ? (
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={handleUpdatePrivacy}>
                                                            수정
                                                        </button>
                                                    ) : (
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={handleCreatePrivacy}>
                                                            등록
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
                </div>
            </>
        </div>
    );
};

export default TermsManagerListTable;
