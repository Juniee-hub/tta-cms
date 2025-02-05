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
import { Korean } from "flatpickr/dist/l10n/ko.js";

const rowData = [
    { turn: '57', category: '사이트 구분', title: '서브 사이트 선택', dateIssue: '2024.08' },
    { turn: '58', category: '사이트 구분', title: '서브 사이트 선택', dateIssue: '2024.08' },
    { turn: '59', category: '사이트 구분', title: '서브 사이트 선택', dateIssue: '2024.08' },
    { turn: '60', category: '사이트 구분', title: '서브 사이트 선택 ', dateIssue: '2024.08' },
    { turn: '61', category: '사이트 구분', title: '서브 사이트 선택 ', dateIssue: '2024.08' },
];

const ComponentsDataRoomList = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultParams = {
        boardId: 0,
        siteCodeId: 2,
        siteNameEng: '',
        boardType: 15,
        title: '',
        content: '',
        faqClass: "",
        processStatus: "",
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
    const [date1, setDate1] = useState<any>(new Date);
    const [date, setDate] = useState<any>(new Date);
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

    const cols = [
        { accessor: 'title', title: '제목' },
        { accessor: 'content', title: '내용' },
        { accessor: 'creator', title: '작성자' },
        { accessor: 'createdDate', title: '등록일' },
    ];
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
        if (searchType === "createdDate" && (!startDate || !endDate)) {
            setSearchType(null);
            searchType = null;
        }

        const requestData = {
            siteCodeId: 2,
            boardType: 15,
            searchType: searchType,
            keyword: keyword,
            startDate: startDate ? new Date(startDate.getTime() + (9 * 60 * 60 * 1000)).toISOString().split('T')[0] + 'T00:00:00' : null,
            endDate: endDate ? new Date(endDate.getTime() + (9 * 60 * 60 * 1000)).toISOString().split('T')[0] + 'T23:59:59' : null
        };

        try {
            const response = await postGetBoards(requestData, page -1, pageSize);
            const sortedResponse = response.content
                .map((data, index) => ({
                    ...data,
                    order: response.totalElements - ((page - 1) * pageSize) - index // 역순으로 매기기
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
        const {binaryFiles, files, ...restData } = data;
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

        const {files, deleteFileId, ...restData} = data;
        const deleteFileIds = deleteFileId ? deleteFileId.split(',').map(Number) : [];
        const reqDTO = {
            ...restData,
            siteCodeId: 2,
            boardType: 15,
            deleteFileId: deleteFileIds
        };
        const binaryFiles = files?.map((f) => (f.file)) || [];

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
            await postDeleteBoard({boardId: boardId});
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
                files: boardDetails.files || []
            });
            setDate1(new Date(boardDetails.createdDate));
        }
        openEditModal();
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
    
        if (selectedFile) {
            setFiles(prevFiles => [...prevFiles, selectedFile]);
    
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

    // useEffect(() => {
    //     const from = (page - 1) * pageSize;
    //     const to = from + pageSize;
    //     setRecordsData([...initialRecords.slice(from, to)]);
    // }, [page, pageSize, initialRecords]);

    // useEffect(() => {
    //     setInitialRecords(() => {
    //         return rowData.filter((item) => {
    //             return (
    //                 item.category.toString().includes(search.toLowerCase()) || item.title.toLowerCase().includes(search.toLowerCase()) || item.dateIssue.toLowerCase().includes(search.toLowerCase())
    //             );
    //         });
    //     });
    // }, [search]);

    // useEffect(() => {
    //     const data = sortBy(initialRecords, sortStatus.columnAccessor);
    //     setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
    //     setPage(1);
    // }, [sortStatus]);

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        <select
                            className="form-select border border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                            value={searchtype}
                            onChange={(e) => {
                                setSearchType(e.target.value);
                                if(e.target.value !== 'createdDate') {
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

                        {searchtype === 'createdDate' ? (
                            <div className="flex w-full items-center gap-2">
                                <Flatpickr
                                    options={{
                                        dateFormat: 'Y-m-d',
                                        position: isRtl ? 'auto right' : 'auto left',
                                        altInput: false,
                                        defaultDate: new Date(),
                                        locale: Korean,
                                        disableMobile: true,
                                        onReady: function(selectedDates, dateStr, instance) {
                                            instance.monthElements.forEach(month => {
                                                month.style.order = '2';
                                            });
                                            instance.yearElements.forEach(year => {
                                                year.style.order = '1';
                                            });
                                        },
                                    }}
                                    className="form-input w-full"
                                    placeholder="검색 시작일"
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
                                        altInput: false,
                                        defaultDate: new Date(),
                                        locale: Korean,
                                        disableMobile: true,
                                        onReady: function(selectedDates, dateStr, instance) {
                                            instance.monthElements.forEach(month => {
                                                month.style.order = '2';
                                            });
                                            instance.yearElements.forEach(year => {
                                                year.style.order = '1';
                                            });
                                        },
                                    }}
                                    className="form-input w-full"
                                    placeholder="검색 종료일"
                                    onChange={(dates) => {
                                        if (dates[0]) {
                                            setEndDate(dates[0]);
                                        }
                                    }}
                                />
                                <button 
                                    type="button" 
                                    className="btn btn-outline-primary text-nowrap bg-blue-500 text-white"
                                    onClick={() => { setPage(1); fetchBoardData(page, searchtype, search); }}
                                >
                                    검색
                                </button>
                            </div>
                        ) : (
                            <div className="w-full">
                                <div className="flex">
                                    <input 
                                        type="text" 
                                        className="form-input ltr:rounded-r-none rtl:rounded-l-none" 
                                        placeholder="검색어 입력" 
                                        value={search} 
                                        onChange={(e) => setSearch(e.target.value)} 
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                setPage(1);
                                                fetchBoardData(page, searchtype, search);
                                            }
                                        }}
                                    />
                                    <button 
                                        type="button" 
                                        className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                        onClick={() => { setPage(1); fetchBoardData(page, searchtype, search); }}
                                    >
                                        검색
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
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
                        columns={[
                            {
                                accessor: 'order',
                                title: '순번',
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: <div style={{ textAlign: 'center' }}>제목</div>,
                                sortable: false,
                                hidden: hideCols.includes('title'),
                                textAlign: 'left',
                            },
                            {
                                accessor: 'createdDate',
                                title: '등록일',
                                sortable: false,
                                hidden: hideCols.includes('createdDate'),
                                textAlign: 'center',
                                render: ({ createdDate }: any) => {
                                    const date = new Date(createdDate);
                                    return date
                                        .toLocaleDateString('ko-KR', {
                                            year: 'numeric',
                                            month: '2-digit',
                                            day: '2-digit',
                                        })
                                        .split('.')
                                        .slice(0, 3)
                                        .join('-')
                                        .trim();
                                },
                            },
                            {
                                accessor: 'editAction',
                                title: '수정',
                                sortable: false,
                                render: ({ boardId }: any) => (
                                    <button onClick={() => handleTitleClick(boardId)} className="btn btn-success mx-auto">
                                        수정
                                    </button>
                                ),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'DeleteAction',
                                title: '삭제',
                                sortable: false,
                                render: ({ boardId }: any) => (
                                    <button onClick={() => { setDeleteMode(true); setModalCheck(true); setDelBoardId(boardId); } } className="btn btn-danger mx-auto">
                                        삭제
                                    </button>
                                ),
                                textAlign: 'center',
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
                </div>

                <ComponentsDataRoomRegister 
                    isOpen={registerModal}
                    onClose={closeRegisterModal}
                    onSubmit={handleAdd}
                    initialData={params}
                />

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
                        files: params.files || []
                    }}
                />

                <Transition appear show={checkmodal} as={Fragment}>
                    <Dialog as="div" open={checkmodal} onClose={() => { setModalCheck(false); }}>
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
                                            onClick={() => setModalCheck(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5 text-center mt-2">
                                            {deletemode ? '삭제 요청 확인' : createmode ? '등록 요청 확인' : '수정 요청 확인'}
                                        </div>
                                        <div className="p-5">
                                            <p className="text-center">{deletemode ? '삭제를 진행하시겠습니까?' : createmode ? '등록을 진행하시겠습니까?' : '수정을 진행하시겠습니까?'}</p>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => {
                                                    if (deletemode) {
                                                        handleDelete(delBoardId);
                                                    } else if (createmode) {
                                                        openRegisterModal();
                                                    } else {
                                                        openEditModal();
                                                    }
                                                }}>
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
