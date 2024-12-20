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

type RowData = {
    turn: number;
    title: string;
    modificationDate: string;
    registrationDate_by: string;
    registrationDate: string;
    Last_modified_by: string;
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

    const [formData, setFormData] = useState({
        turn: 0,
        title: '',
        registrationDate: '',
        registrationDate_by: '김표준 (단순표출)',
        modificationDate: '',
        Last_modified_by: '김표준 (단순표출)',
    });

    const { postGetPrivacys, postGetPrivacy } = useApiPortals();

    const fetchPrivacys = async () => {
        const requestData: PrivacysRequest = {
            siteCodeId: 2,
            searchType: 'title',
            keyword: '활용',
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

    const handleRowClick = async (privacyPolicyId: number) => {
        setModal3(true);
        // setSelectedRow(record);
        setShowEditForm(true);
        const requestData: PrivacyRequest = {
            privacyPolicyId,
        };

        try {
            const response = await postGetPrivacy(requestData);
            console.log('Fetched Privacy Policy:', response);
            setSelectedRow(response);
        } catch (error) {
            console.error('Error fetching privacy policy:', error);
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

    const [content, setContent] = useState(
        '제 1 장 총 칙\n\n제 1 조 (목적)\n이 약관은 한국정보통신기술협회가 제공하는 모든 서비스를 이용자가 이용함에 있어 한국정보통신기술협회와 이용자의 권리, 의무 및 책임사항을 정함을 목적으로 합니다.\n\n\n제 2 조 (약관의 효력 및 변경)\n① 이 약관은 한국정보통신기술협회의 서비스화면으로, 이용고객에게 그 내용을 공지함으로써 효력이 발생합니다.\n② 한국정보통신기술협회가 필요하다고 인정하는 경우에 이 약관을 개정할'
    );

    const handleChange = (value) => {
        setContent(value);
    };

    const quillModules = {
        toolbar: [
            [{ header: '1' }, { header: '2' }, { font: [] }],
            [{ size: [] }],
            ['bold', 'italic', 'underline', 'strike', 'blockquote'],
            [{ align: [] }],
            [{ list: 'ordered' }, { list: 'bullet' }],
            [{ color: [] }, { background: [] }],
            ['link', 'image'],
            ['clean'],
        ],
    };

    const quillFormats = ['header', 'font', 'size', 'bold', 'italic', 'underline', 'strike', 'blockquote', 'align', 'list', 'bullet', 'color', 'background', 'link', 'image'];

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
                    <button className="btn btn-primary gap-2" onClick={() => setModal3(true)}>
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
                                accessor: 'privacyPolicyId',
                                title: '순번',
                                sortable: true,
                                hidden: hideCols.includes('privacyPolicyId'),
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
                        <Dialog as="div" open={modal3} onClose={() => setModal3(false)}>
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
                                            {selectedRow && (
                                                <div>
                                                    <div className="grid grid-cols-5 gap-px bg-gray-200">
                                                        <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">표출 우선순위</div>
                                                        <div className="col-span-4 bg-white p-2">
                                                            <input
                                                                type="text"
                                                                name="sitename"
                                                                value={showEditForm ? selectedRow.privacyPolicyId : ''}
                                                                className="p-1r h-8 w-full rounded border ps-2 focus:outline-none"
                                                                placeholder="표출 우선순위"
                                                            />
                                                        </div>
                                                        <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">타이틀</div>
                                                        <div className="col-span-4 bg-white p-2">
                                                            <input
                                                                type="text"
                                                                name="category"
                                                                value={showEditForm ? selectedRow.title : ''}
                                                                className="p-1r h-8 w-full rounded border ps-2 focus:outline-none"
                                                                placeholder="개인정보 수집 및 이용 동의"
                                                            />
                                                        </div>
                                                        <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">등록일</div>
                                                        <div className="col-span-4 bg-white p-2">
                                                            <input
                                                                type="text"
                                                                name="displayPeriod"
                                                                value={showEditForm ? selectedRow.createdDate : ''}
                                                                className="h-8 w-full rounded border p-1 ps-2 focus:outline-none"
                                                                placeholder="2024. 07. 21 (단순표출)"
                                                            />
                                                        </div>

                                                        <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">등록자</div>
                                                        <div className="col-span-4 bg-white p-2">
                                                            <input
                                                                type="text"
                                                                name="displayPeriod"
                                                                value={showEditForm ? selectedRow.creator : ''}
                                                                className="h-8 w-full rounded border p-1 ps-2 focus:outline-none"
                                                                placeholder="김표준 (단순표출)"
                                                            />
                                                        </div>
                                                        <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">마지막 수정일</div>
                                                        <div className="col-span-4 bg-white p-2">
                                                            <input
                                                                type="text"
                                                                name="displayPeriod"
                                                                value={showEditForm ? selectedRow.updatedDate : ''}
                                                                className="h-8 w-full rounded border p-1 ps-2 focus:outline-none"
                                                                placeholder="2024. 10. 10 (단순표출)"
                                                            />
                                                        </div>
                                                        <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">마지막 수정자</div>
                                                        <div className="col-span-4 bg-white p-2">
                                                            <input
                                                                type="text"
                                                                name="displayPeriod"
                                                                value={showEditForm ? selectedRow.updater : ''}
                                                                className="h-8 w-full rounded border p-1 ps-2 focus:outline-none"
                                                                placeholder="김표준 (단순표출)"
                                                            />
                                                        </div>
                                                        <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">이미지</div>
                                                        <div className="col-span-4 bg-white p-2">
                                                            {/* <ReactQuill
                                                                value={showEditForm ? content : ''}
                                                                onChange={handleChange}
                                                                modules={quillModules}
                                                                formats={quillFormats}
                                                                placeholder="내용을 입력하세요..."
                                                                style={{ height: '80%', borderRadius: '8px' }}
                                                            /> */}
                                                            <DEXT5Editor />
                                                        </div>
                                                    </div>
                                                    <div className={`mt-8 flex items-center justify-end`}>
                                                        <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                            목록
                                                        </button>
                                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModal3(false)}>
                                                            수정
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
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
