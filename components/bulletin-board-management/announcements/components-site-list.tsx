'use client';

import Dropdown from '@/components/dropdown';
import IconArrowBackward from '@/components/icon/icon-arrow-backward';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import Link from 'next/link';
import { Fragment, useEffect, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { useApiPortals } from '@/services/portals';
import { GetBoardsItem } from '@/types/portals/types';
import { CreateBoardRequest, UpdateBoardRequest, DeleteBoardRequest } from '@/types/parameters';
import { useToast } from '@/hooks/use-toast';
import ComponentsSiteRegister from './components-site-register';
import ComponentsAnnouncementsEdit from './components-announcements-edit';
import { AnnouncementUpdateFormType } from '@/types/bulletin-board/schema';
import TableEmpty from '@/components/TableEmpty';
import { Korean } from "flatpickr/dist/l10n/ko.js";

type SiteProp = {
    siteCodeId: number;
    title: string;
};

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
}

let fixedFilters = defaultFilters;

const ComponentsList = ({ siteCodeId, title }: SiteProp) => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultParams = {
        turn: '',
        title: '',
        creator: '',
        siteCodeId: siteCodeId,
        boardType: 12,
        content: '',
        faqClass: '',
        processStatus: '',
        secretFlag: 'Y',
        potShowFlag: '',
        files: [],
        startDate: '',
        endDate: '',
    };

    // show/hide
    const { toast } = useToast();
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<GetBoardsItem[]>([]);
    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [addContactModal, setAddContactModal] = useState<any>(false);
    const [updateModal, setUpdateModal] = useState<any>(false);
    const [date1, setDate1] = useState<any>(new Date());
    const [dateModify, setdateModify] = useState<any>(new Date());
    const [files, setFiles] = useState<any>([]);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [isEdit, setIsEdit] = useState<any>(false);
    const [search, setSearch] = useState('');
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    const [hideCols, setHideCols] = useState<string[]>([]);
    const { postGetBoards, postGetBoard, postDeleteBoard, postCreateBoard, postUpdateBoard } = useApiPortals();
    const [modaldel, setModalDel] = useState(false);
    const [checkmodal, setModalCheck] = useState(false);
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const fetchBoardData = async (page: number, searchType = searchtype, keyword = search) => {
        setDeleteMode(false);
        setCreateMode(false);
        
        if (keyword === '' && searchType !== "createdDate") {
            searchType = '';
        }

        if (searchType === "createdDate" && (!startDate || !endDate)) {
            searchType = '';
            keyword = '';
        }
    
        const requestData = {
            siteCodeId: siteCodeId,
            boardType: 12,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            startDate: startDate ? new Date(startDate.getTime() + (9 * 60 * 60 * 1000)).toISOString().split('T')[0] + 'T00:00:00' : null,
            endDate: endDate ? new Date(endDate.getTime() + (9 * 60 * 60 * 1000)).toISOString().split('T')[0] + 'T23:59:59' : null
        };

        try {
            const response = await postGetBoards(requestData, page - 1, pageSize);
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
                siteCodeId: siteCodeId,
                boardType: 12,
                faqClass: null,
            });
            return response;
        } catch (error) {
            console.error('Error fetching board details:', error);
        }
    };

    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const openAddPublication = () => {
        setParams(JSON.parse(JSON.stringify(defaultParams)));
        // console.log(defaultParams)
        setAddContactModal(!addContactModal);
        setIsEdit(false);
        setDeleteFileIds([]);
        setFiles([]);
    };

    const openUpdatePublication = () => {
        setParams(JSON.parse(JSON.stringify(params)));
        setUpdateModal(!updateModal);
        setIsEdit(false);
        setDeleteFileIds([]);
        setFiles([]);
    };

    const handleTitleClick = async (boardId: number) => {

        const requestData = {
            boardId: boardId,
            siteCodeId: siteCodeId,
            boardType: 12,
            faqClass: null,
        };

        try {
            const [boardDetails] = await Promise.all([ handleGetBoard(boardId), postGetBoard( requestData ) ]);

            if (boardDetails) {
                setParams({
                    ...defaultParams,
                    ...boardDetails,
                    files: boardDetails.files || []
                });
                setDate1(new Date(boardDetails.createdDate));
            }
            setUpdateModal(true);
            setFiles( boardDetails && boardDetails.files || []);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
    
        if (selectedFile) {
            setFiles(prevFiles => [...prevFiles, selectedFile]);
            setActiveDeleteFile(true);
    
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
        setActiveDeleteFile(false);
    };

    const handleUploadClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleAdd = async (data: any) => {
        const {binaryFiles,files, ...restData } = data;  // 둘 다 array
        setModalCheck(false);
        setAddContactModal(!addContactModal);
        setDeleteMode(false);
        setCreateMode(false);
        setParams(JSON.parse(JSON.stringify(params)));
        const reqDTO: CreateBoardRequest = {
            ...restData,
            siteCodeId: siteCodeId,
            boardType: 12,
        };
        
        try {
            const response = await postCreateBoard(binaryFiles, reqDTO);
            setIsEdit(false);
            fetchBoardData(page);
            setFiles([]);
            setParams(defaultParams);
            toast({
                title: 'Create Success',
            });
        } catch (error) {
            console.error('Error creating Popup:', error);
            setAddContactModal(!addContactModal);
            setIsEdit(false);
            }
    };

    const handleEdit = async (data: any) => {
        setModalCheck(false);
        setDeleteMode(false);
        setCreateMode(false);

        
        const {files, deleteFileId,...restData} = data;
        const deleteFileIds = deleteFileId ? deleteFileId.split(',').map(Number) : [];
        const reqDTO = {
            ...restData,
            // faqClass: '',
            // secretFlag: null,
            // processStatus: '',
            siteCodeId: siteCodeId,
            boardType: 12,
            deleteFileId: deleteFileIds
        };
        const binaryFiles = files.map((f) => (f.file));

        try {
            const response = await postUpdateBoard(binaryFiles, reqDTO);
            setUpdateModal(false);
            setParams(defaultParams);
            setIsEdit(false);
            fetchBoardData(page);
            setDeleteFileIds([]);
            setFiles([]);
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.error('Error updating announcement:', error);
            setUpdateModal(false);
            setIsEdit(false);
        }
    };

    const handleDelete = async (boardId: number) => {
        setModalCheck(false);
        setDeleteMode(false);
        setCreateMode(false);
  

        try {
            const response = await postDeleteBoard({boardId: boardId});
            setUpdateModal(!updateModal);
            setIsEdit(false);
            fetchBoardData(page);
            toast({
                title: '공지사항을 삭제하였습니다.',
            });
        } catch (error) {
            console.error('Error creating Popup:', error);
            setUpdateModal(!updateModal);
            setIsEdit(false);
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
        fetchBoardData(page);
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        if (searchtype === 'createdDate') {
            setStartDate(new Date());
            setEndDate(new Date());
            setSearch('');
        } else {
            setStartDate(null);
            setEndDate(null);
        }

    }, [searchtype]);

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };
        fetchBoardData(page);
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
                                        <div className="flex flex-1 items-center gap-2 ml-2">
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
                                            className="form-input flex-1 ml-2 h-10"
                                            value={filters.keyword}
                                            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                            onKeyPress={handleKeyPress}
                                            placeholder="검색어 입력"
                                        />
                                    )}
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
                <div className="mb-4 text-right">
                    <button type="button" className="btn btn-primary inline-block" onClick={openAddPublication}>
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
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: '제목',
                                width: 250,
                                sortable: false,
                                textAlign: 'center', // 헤더는 가운데 정렬
                                hidden: hideCols.includes('title'),
                                render: (row) => (
                                    <div style={{ textAlign: 'left' }}>{row.title}</div> // 나머지 값들은 좌측 정렬
                                ),
                            },
                            {
                                accessor: 'createdDate',
                                title: '등록일',
                                width: 75,
                                sortable: false,
                                hidden: hideCols.includes('createdDate'),
                                textAlign: 'center',
                                render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
                            },
                            {
                                accessor: 'fileId',
                                title: '첨부파일',
                                width: 75,
                                sortable: false,
                                render: (row) => {
                                    // 'fileId'가 hideCols에 포함되지 않은 경우에만 아이콘을 생성
                                    return !hideCols.includes('fileId') && row.fileId ? (
                                        <IconPdf className="!mx-auto" />
                                    ) : null;
                                },
                                textAlign: 'center',
                            },
                            {
                                accessor: 'downloadCount',
                                title: '파일 다운로드 수',
                                width: 75,
                                sortable: false,
                                hidden: hideCols.includes('downloadCount'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'potShowFlag',
                                title: '표출여부',
                                width: 75,
                                sortable: false,
                                hidden: hideCols.includes('potShowFlag'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'action',
                                title: '상세',
                                width: 75,
                                sortable: false,
                                hidden: hideCols.includes('action'),
                                textAlign: 'center',
                                // render: ({ turn, title }) => <button className="btn btn-success mx-auto" onClick={() => handleTitleClick(`${turn}`)}>{`수정`}</button>,
                                render: ({ boardId }: any) => (
                                    <button onClick={() => handleTitleClick(boardId)} className="btn btn-success mx-auto">
                                        수정
                                    </button>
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


                </div>

                <ComponentsSiteRegister 
                    isOpen={addContactModal}
                    onClose={openAddPublication}
                    onSubmit={handleAdd}
                    title={title}
                    initialData={params}
                    isEdit={isEdit}
                />

                <ComponentsAnnouncementsEdit 
                    isOpen={updateModal}
                    onClose={openUpdatePublication}
                    onSubmit={handleEdit}
                    onDelete={handleDelete}
                    initialData={{
                        boardId: params.boardId || 0,
                        title: params.title || '',
                        content: params.content || '',
                        potShowFlag: params.potShowFlag || 'Y',
                        deleteFileId: params.deleteFileId || '',
                        files: params.files || [],
                        createdDate: params.createdDate || '',
                        updatedDate: params.updatedDate || '',
                        creator: params.creator || '',
                        creatorNm: params.creatorNm || ''
                    }}
                />

                {/* <Transition appear show={checkmodal} as={Fragment}>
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
                                                        handleDelete();
                                                    } else if (createmode) {
                                                        // handleAdd(params);
                                                    } else {
                                                        handleEdit(params);
                                                    }
                                                }}>
                                                    확인
                                                </button>
                                                <button type="button" className="btn btn-outline-danger ltr:ml-2 rtl:mr-2" onClick={() => { setModalCheck(false); }}>
                                                    취소
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition> */}

            </>
        </div>
    );
};

export default ComponentsList;
