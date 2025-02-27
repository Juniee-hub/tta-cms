'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPdf from '@/components/icon/icon-pdf';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import IconX from '../icon/icon-x';
import { useApiPortals } from '@/services/portals';
import { GetBoardsItem } from '@/types/portals/types';
import { CreateBoardRequest, UpdateBoardRequest, DeleteBoardRequest } from '@/types/parameters';
import TableEmpty from '../TableEmpty';
import ComponentsDataRoomRegister from './data-room/components-data-room-register';
import ComponentsDataRoomEdit from './data-room/components-data-room-edit';
import { DataRoomFormType } from '@/types/bulletin-board/schema';
import { useToast } from '@/hooks/use-toast';
import { Korean } from 'flatpickr/dist/l10n/ko.js';

const rowData = [
    { turn: '57', category: '사이트 구분', title: '서브 사이트 선택', dateIssue: '2024.08' },
    { turn: '58', category: '사이트 구분', title: '서브 사이트 선택', dateIssue: '2024.08' },
    { turn: '59', category: '사이트 구분', title: '서브 사이트 선택', dateIssue: '2024.08' },
    { turn: '60', category: '사이트 구분', title: '서브 사이트 선택 ', dateIssue: '2024.08' },
    { turn: '61', category: '사이트 구분', title: '서브 사이트 선택 ', dateIssue: '2024.08' },
];

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'creator', title: '등록자' },
    { accessor: 'creatorNm', title: '등록자명' },
    { accessor: 'content', title: '내용' },
    { accessor: 'createdDate', title: '등록일' },
];

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    category: '',
};

let fixedFilters = defaultFilters;

const ComponentsDataRoomList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultParams = {
        boardId: 0,
        siteCodeId: 2,
        siteNameEng: '',
        boardType: 15,
        title: '',
        content: '',
        faqClass: '',
        processStatus: '',
        faqClassName: '',
        processStatusName: '',
        secretFlag: 'Y',
        potShowFlag: '',
        createdDate: '',
        updatedDate: '',
        creator: '',
        updaterName: '',
        fileId: 0,
        fileName: '',
        files: [],
        startDate: '',
        endDate: '',
    };

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    // const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<GetBoardsItem[]>([]);
    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [addContactModal, setAddContactModal] = useState<any>(false);
    const [date1, setDate1] = useState<any>(new Date());
    const [date, setDate] = useState<any>(new Date());
    const [modal2, setModal2] = useState(false);
    const [startDate, setStartDate] = useState<Date | null>(new Date());
    const [endDate, setEndDate] = useState<Date | null>(new Date());

    const [files, setFiles] = useState<any>([]);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [hideCols, setHideCols] = useState<any>([]);
    const { postCreateBoard, postGetBoards, postGetBoard, postDeleteBoard, postUpdateBoard } = useApiPortals();
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);
    const [delBoardId, setDelBoardId] = useState<number>(0);
    const [checkmodal, setModalCheck] = useState(false);
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    // const cols = [
    //     { accessor: 'title', title: '제목' },
    //     { accessor: 'content', title: '내용' },
    //     { accessor: 'creator', title: '작성자' },
    //     { accessor: 'createdDate', title: '등록일' },
    // ];
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const { toast } = useToast();

    // Replace the existing addContactModal with separate modals for create and edit
    const [registerModal, setRegisterModal] = useState(false);
    const [editModal, setEditModal] = useState(false);

    const fetchBoardData = async (page: number, searchType = searchtype, keyword = search) => {
        setDeleteMode(false);
        setCreateMode(false);

        if (keyword === null) {
            setSearchType(null);
            searchType = null;
        }
        if (searchType === 'createdDate' && (!startDate || !endDate)) {
            setSearchType(null);
            searchType = null;
        }

        const requestData = {
            siteCodeId: 2,
            boardType: 15,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            startDate: startDate ? new Date(startDate.getTime() + 9 * 60 * 60 * 1000).toISOString().split('T')[0] + 'T00:00:00' : null,
            endDate: endDate ? new Date(endDate.getTime() + 9 * 60 * 60 * 1000).toISOString().split('T')[0] + 'T23:59:59' : null,
        };

        try {
            const response = await postGetBoards(requestData, page - 1, pageSize);
            const sortedResponse = response.content.map((data, index) => ({
                ...data,
                order: response.totalElements - (page - 1) * pageSize - index, // 역순으로 매기기
            }));

            setRecordsData(sortedResponse);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching board data:', error);
        }
    };

    const handleGetBoard = async (boardId: number) => {
        try {
            const response = await postGetBoard({
                boardId: boardId,
                siteCodeId: 2,
                boardType: 15,
                faqClass: null,
            });
            return response;
        } catch (error) {
            console.error('Error fetching board details:', error);
        }
    };

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    // Add handlers for the new modals
    const openRegisterModal = () => {
        setParams(JSON.parse(JSON.stringify(defaultParams)));
        setRegisterModal(true);
        setDeleteFileIds([]);
        setFiles([]);
    };

    const closeRegisterModal = () => {
        setRegisterModal(false);
        setDeleteFileIds([]);
        setFiles([]);
    };

    const openEditModal = () => {
        setEditModal(true);
    };

    const closeEditModal = () => {
        setEditModal(false);
        setDeleteFileIds([]);
        setFiles([]);
    };

    const handleAdd = async (data: any) => {
        const { binaryFiles, files, ...restData } = data;
        setModalCheck(false);
        setDeleteMode(false);
        setCreateMode(false);

        const reqDTO = {
            ...restData,
            siteCodeId: 2,
            boardType: 15,
        };

        try {
            await postCreateBoard(binaryFiles, reqDTO);
            setRegisterModal(false);
            fetchBoardData(page);
            setFiles([]);
            setParams(defaultParams);
            toast({
                title: '자료가 등록되었습니다.',
            });
        } catch (error) {
            console.error('Error creating data:', error);
            setRegisterModal(false);
        }
    };

    const handleEdit = async (data: any) => {
        setModalCheck(false);
        setDeleteMode(false);
        setCreateMode(false);

        const { files, deleteFileId, ...restData } = data;
        const deleteFileIds = deleteFileId ? deleteFileId.split(',').map(Number) : [];
        const reqDTO = {
            ...restData,
            siteCodeId: 2,
            boardType: 15,
            deleteFileId: deleteFileIds,
        };
        const binaryFiles = files?.map((f) => f.file) || [];

        try {
            await postUpdateBoard(binaryFiles, reqDTO);
            setEditModal(false);
            setParams(defaultParams);
            fetchBoardData(page);
            setDeleteFileIds([]);
            setFiles([]);
            toast({
                title: '자료가 수정되었습니다.',
            });
        } catch (error) {
            console.error('Error updating data:', error);
            setEditModal(false);
        }
    };

    const handleDelete = async (boardId: number) => {
        setModalCheck(false);
        setDeleteMode(false);
        setCreateMode(false);

        try {
            await postDeleteBoard({ boardId: boardId });
            setEditModal(false);
            fetchBoardData(page);
            toast({
                title: '자료가 삭제되었습니다.',
            });
        } catch (error) {
            console.error('Error deleting data:', error);
            setEditModal(false);
        }
    };

    // Update the handleTitleClick function
    const handleTitleClick = async (boardId: number) => {
        const boardDetails = await handleGetBoard(boardId);
        if (boardDetails) {
            setParams({
                ...defaultParams,
                ...boardDetails,
                files: boardDetails.files || [],
            });
            setDate1(new Date(boardDetails.createdDate));
        }
        openEditModal();
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];

        if (selectedFile) {
            setFiles((prevFiles) => [...prevFiles, selectedFile]);

            // 파일 입력 요소를 리셋하여 같은 파일을 다시 선택할 수 있도록 함
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const handleRemoveFile = () => {
        setFiles((prevFiles) => {
            const updatedFiles = [...prevFiles];
            updatedFiles.pop(); // Remove the last file
            return updatedFiles;
        });
    };

    const handleUploadClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleSetFileDeleteIds = (file: any) => {
        if (file && file.fileId) {
            setDeleteFileIds([...deleteFileIds, file.fileId]);
            setFiles((prevFiles) => prevFiles.filter((file_: any) => file_.fileId !== file.fileId));
        } else if (file && !file.fileId) {
            setFiles((prevFiles) => prevFiles.filter((file_: any) => file_.name !== file.name));
        }
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    // useEffect(() => {
    //     console.log("@@@@@@", files)
    // }, [files]);

    useEffect(() => {
        fetchBoardData(page);
    }, [page]);

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };

        if (page === 1) {
            fetchBoardData(page);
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
        fetchBoardData(page);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchBoardData(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-4 flex flex-wrap gap-4">
                    <button
                        type="button"
                        className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} flex items-center gap-2 rounded-lg px-4 py-2`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                            />
                        </svg>
                        {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                    </button>

                    {showFilters && (
                        <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center">
                                    <label className="w-32 text-sm font-medium">검색 조건</label>
                                    <select
                                        className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                        value={filters.searchType}
                                        onChange={(e) => {
                                            setFilters({ ...filters, searchType: e.target.value });
                                            if (e.target.value === 'createdDate') {
                                                setStartDate(new Date());
                                                setEndDate(new Date());
                                            } else {
                                                setStartDate(null);
                                                setEndDate(null);
                                            }
                                        }}
                                    >
                                        {cols.map((col, i) => (
                                            <option key={i} value={col.accessor}>
                                                {col.title}
                                            </option>
                                        ))}
                                    </select>
                                    {filters.searchType === 'createdDate' ? (
                                        <div className="ml-2 flex flex-1 items-center gap-2">
                                            <Flatpickr
                                                options={{
                                                    dateFormat: 'Y-m-d',
                                                    position: isRtl ? 'auto right' : 'auto left',
                                                    locale: Korean,
                                                    disableMobile: true,
                                                }}
                                                className="form-input"
                                                value={startDate || undefined}
                                                onChange={(dates) => {
                                                    if (dates[0]) {
                                                        setStartDate(dates[0]);
                                                    }
                                                }}
                                            />
                                            <span>~</span>
                                            <Flatpickr
                                                options={{
                                                    dateFormat: 'Y-m-d',
                                                    position: isRtl ? 'auto right' : 'auto left',
                                                    locale: Korean,
                                                    disableMobile: true,
                                                }}
                                                className="form-input"
                                                value={endDate || undefined}
                                                onChange={(dates) => {
                                                    if (dates[0]) {
                                                        setEndDate(dates[0]);
                                                    }
                                                }}
                                            />
                                        </div>
                                    ) : (
                                        <input
                                            type="text"
                                            className="form-input ml-2 h-10 flex-1"
                                            value={filters.keyword}
                                            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                            onKeyPress={handleKeyPress}
                                            placeholder="검색어 입력"
                                        />
                                    )}
                                </div>

                                <div className="mt-4 flex justify-end gap-2">
                                    <button type="button" className="btn btn-outline-danger" onClick={resetFilters}>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        초기화
                                    </button>
                                    <button type="button" className="btn btn-primary" onClick={handleSearch}>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                <div className="mb-4 text-right">
                    <button type="button" className="btn btn-primary inline-block" onClick={openRegisterModal}>
                        등록
                    </button>
                </div>

                <div className="datatables">
                    <DataTable<GetBoardsItem>
                        className="table-hover whitespace-nowrap"
                        withTableBorder={true}
                        withColumnBorders
                        striped
                        highlightOnHover
                        records={recordsData}
                        emptyState={<TableEmpty />}
                        noRecordsText="등록된 데이터가 없습니다."
                        columns={[
                            {
                                accessor: 'rowNum',
                                title: '순번',
                                width: 75,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: <div style={{ textAlign: 'center' }}>제목</div>,
                                width: 250,
                                hidden: hideCols.includes('title'),
                                textAlign: 'left',
                            },
                            {
                                accessor: 'createdDate',
                                title: '등록일',
                                width: 75,
                                hidden: hideCols.includes('createdDate'),
                                textAlign: 'center',
                                render: ({ createdDate }: any) => {
                                    const date = new Date(createdDate);
                                    return date.toISOString().split('T')[0];
                                },
                            },
                            // {
                            //     accessor: 'editAction',
                            //     title: '수정',
                            //     width: 75,
                            //     render: ({ boardId }: any) => (
                            //         <button onClick={() => handleTitleClick(boardId)} className="btn btn-success mx-auto">
                            //             수정
                            //         </button>
                            //     ),
                            //     textAlign: 'center',
                            // },
                            // {
                            //     accessor: 'DeleteAction',
                            //     title: '삭제',
                            //     width: 75,
                            //     render: ({ boardId }: any) => (
                            //         <button onClick={() => { setDeleteMode(true); setModalCheck(true); setDelBoardId(boardId); } } className="btn btn-danger mx-auto">
                            //             삭제
                            //         </button>
                            //     ),
                            //     textAlign: 'center',
                            // },
                            {
                                accessor: 'manage',
                                title: '관리',
                                width: 100,
                                textAlign: 'center',
                                render: ({ boardId }: any) => (
                                    <div className="flex justify-center gap-6">
                                        <button onClick={() => handleTitleClick(boardId)} type="button" className="btn btn-success">
                                            수정
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-danger"
                                            onClick={() => {
                                                setDeleteMode(true);
                                                setModalCheck(true);
                                                setDelBoardId(boardId);
                                            }}
                                        >
                                            삭제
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
                            },
                        })}
                    />
                </div>

                <ComponentsDataRoomRegister isOpen={registerModal} onClose={closeRegisterModal} onSubmit={handleAdd} initialData={params} />

                <ComponentsDataRoomEdit
                    isOpen={editModal}
                    onClose={closeEditModal}
                    onSubmit={handleEdit}
                    onDelete={handleDelete}
                    initialData={{
                        boardId: params.boardId || 0,
                        title: params.title || '',
                        content: params.content || '',
                        deleteFileId: params.deleteFileId || '',
                        files: params.files || [],
                    }}
                />

                <Transition appear show={checkmodal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={checkmodal}
                        onClose={() => {
                            setModalCheck(false);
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={() => setModalCheck(false)}
                                                className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="mt-2 bg-[#fbfbfb] py-4 text-center text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                            {deletemode ? '삭제 요청 확인' : createmode ? '등록 요청 확인' : '수정 요청 확인'}
                                        </div>
                                        <div className="">
                                            <p className="text-center">{deletemode ? '삭제를 진행하시겠습니까?' : createmode ? '등록을 진행하시겠습니까?' : '수정을 진행하시겠습니까?'}</p>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button
                                                    type="button"
                                                    className="btn btn-primary ltr:ml-4 rtl:mr-4"
                                                    onClick={() => {
                                                        if (deletemode) {
                                                            handleDelete(delBoardId);
                                                        } else if (createmode) {
                                                            openRegisterModal();
                                                        } else {
                                                            openEditModal();
                                                        }
                                                    }}
                                                >
                                                    확인
                                                </button>
                                                <button type="button" className="btn btn-outline-danger ltr:ml-2 rtl:mr-2" onClick={() => setModalCheck(false)}>
                                                    취소
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <style jsx>{`
                    :global(.flatpickr-current-month) {
                        display: flex !important;
                        flex-direction: row !important;
                        align-items: center !important;
                        gap: 8px !important;
                    }

                    :global(.flatpickr-current-month .cur-month) {
                        order: 2 !important;
                    }

                    :global(.flatpickr-current-month .numInputWrapper) {
                        order: 1 !important;
                    }
                `}</style>
            </>
        </div>
    );
};

export default ComponentsDataRoomList;
