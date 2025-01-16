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

type SiteProp = {
    siteCodeId: number;
    title: string;
};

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

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const { postGetBoards, postGetBoard, postDeleteBoard, postCreateBoard, postUpdateBoard } = useApiPortals();
    const [modaldel, setModalDel] = useState(false);
    const [checkmodal, setModalCheck] = useState(false);
    const [deletemode, setDeleteMode] = useState(false);
    const [createmode, setCreateMode] = useState(false);
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const fetchBoardData = async (page: number, searchType = searchtype, keyword = search) => {
        setDeleteMode(false);
        setCreateMode(false);

        if (keyword === null) {
            setSearchType(null);
            searchType = null;
        }
        if (searchType === "CREATED_DATE" && (!startDate || !endDate)) {
            setSearchType(null);
            searchType = null;
        }
    
        const requestData = {
            siteCodeId: siteCodeId,
            boardType: 12,
            searchType: searchType,
            keyword: keyword,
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
        console.log(defaultParams)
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

    const changeValue = (e: any) => {
        const { value, id } = e.target;
        setParams((prevParams) => ({ ...prevParams, [id]: value }));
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

    const handleAdd = async () => {
        setModalCheck(false);
        setAddContactModal(!addContactModal);
        setDeleteMode(false);
        setCreateMode(false);
        setParams(JSON.parse(JSON.stringify(params)));
        const reqDTO: CreateBoardRequest = {
            ...params,
            siteCodeId: siteCodeId,
        };
        
        try {
            const response = await postCreateBoard(files, reqDTO);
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

    const handleEdit = async () => {
        setModalCheck(false);
        setDeleteMode(false);
        setCreateMode(false);
        setParams(JSON.parse(JSON.stringify(params)));
        const reqDTO: UpdateBoardRequest = {
            ...params,
            siteCodeId: siteCodeId,
            faqClass: null,
            deleteFileId: deleteFileIds
        };

        try {
            console.log(params)
            const response = await postUpdateBoard(files, reqDTO);
            setUpdateModal(!updateModal);
            setParams(defaultParams);
            setIsEdit(false);
            fetchBoardData(page);
            setDeleteFileIds([]);
            setFiles([]);
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.error('Error creating Popup:', error);
            setUpdateModal(!updateModal);
            setIsEdit(false);
            }
    };

    const handleDelete = async () => {
        setModalCheck(false);
        setDeleteMode(false);
        setCreateMode(false);
        setParams(JSON.parse(JSON.stringify(params)));
        const boardId: DeleteBoardRequest = {
            boardId: params.boardId,
        };

        try {
            console.log(params)
            const response = await postDeleteBoard(boardId);
            setUpdateModal(!updateModal);
            setIsEdit(false);
            fetchBoardData(page);
            toast({
                title: 'Delete Success',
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

    const cols = [
        // { accessor: 'turn', title: '순번' },
        { accessor: 'title', title: '제목' },
        // { accessor: 'dateIssue', title: '등록일' },
        // { accessor: 'attachment', title: '첨부파일' },
        // { accessor: 'downloadNumber', title: '파일 다운로드 수' },
        // { accessor: 'activate', title: '표출여부' },
        { accessor: 'CREATED_DATE', title: '등록일' },
    ];
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const formatDate = (dateStr) => {
        if (!dateStr) {
            // console.error("Invalid date:", dateStr);
            return '';
        }
        const date = new Date(dateStr);
        return date.toISOString().split('T')[0];
    };

    useEffect(() => {
        fetchBoardData(page);
    }, [page]);

    // useEffect(() => {
    // }, [files]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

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
                                if(e.target.value !== 'CREATED_DATE') {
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

                        {searchtype === 'CREATED_DATE' ? (
                            <div className="flex w-full items-center gap-2">
                                <Flatpickr
                                    options={{
                                        dateFormat: 'Y-m-d',
                                        position: isRtl ? 'auto right' : 'auto left',
                                        altInput: false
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
                                        altInput: false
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
                        columns={[
                            {
                                accessor: 'order',
                                title: '순번',
                                sortable: false,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: '제목',
                                sortable: true,
                                textAlign: 'center',
                                hidden: hideCols.includes('title'),
                            },
                            {
                                accessor: 'createdDate',
                                title: '등록일',
                                sortable: true,
                                hidden: hideCols.includes('createdDate'),
                                textAlign: 'center',
                                render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
                            },
                            {
                                accessor: 'fileId',
                                title: '첨부파일',
                                sortable: true,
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
                                sortable: true,
                                hidden: hideCols.includes('downloadCount'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'potShowFlag',
                                title: '표출여부',
                                sortable: true,
                                hidden: hideCols.includes('potShowFlag'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'action',
                                title: '상세',
                                sortable: true,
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
                    />
                </div>

                <Transition appear show={addContactModal} as={Fragment}>
                    <Dialog as="div" open={addContactModal} onClose={openAddPublication} className="relative z-50">
                        <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                            onClick={openAddPublication}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                            {params.turn ? '공지사항 등록' : `${title} 공지사항 등록`}
                                        </div>
                                        <div className="p-5">
                                            <form>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0" htmlFor="dateExport">
                                                        등록일
                                                    </label>
                                                    <Flatpickr
                                                        value={date1}
                                                        options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                        className="form-input"
                                                        onChange={(date) => setDate1(date)}
                                                        disabled={isEdit}
                                                    />
                                                    <input type="text" id="dateExport" value={date1} readOnly className="hidden" />
                                                </div>
                                                {params.turn && (
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label className="w-24 shrink-0" htmlFor="dateExport">
                                                            수정일
                                                        </label>
                                                        <Flatpickr
                                                            value={dateModify}
                                                            options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                            className="form-input"
                                                            onChange={(date) => setdateModify(date)}
                                                            disabled={isEdit}
                                                        />
                                                        <input type="text" id="dateExport" value={dateModify} readOnly className="hidden" />
                                                    </div>
                                                )}
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="title" className="w-24 shrink-0">
                                                        제목
                                                    </label>
                                                    <input id="title" type="text" placeholder="제목을 입력해주세요" className="form-input" onChange={(e) => changeValue(e)} />
                                                </div>
                                                {/* <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="author" className="w-24 shrink-0">
                                                        작성자
                                                    </label>
                                                    <input id="author" type="text" placeholder="작성자를 입력해 주세요" className="form-input" onChange={(e) => changeValue(e)} />
                                                </div> */}
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="potShowFlag" className="w-24 shrink-0">
                                                        표출여부
                                                    </label>
                                                    <div className="flex gap-4">
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input
                                                                type="radio"
                                                                className="form-radio"
                                                                name="type"
                                                                value="Y"
                                                                // checked={params.potShowFlag === 'Y'}
                                                                onChange={(e) => setParams({ ...params, potShowFlag: e.target.value })}
                                                            />
                                                            <span className="ltr:pl-2 rtl:pr-2">표출함</span>
                                                        </label>
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input
                                                                type="radio"
                                                                className="form-radio"
                                                                name="type"
                                                                value="N"
                                                                // checked={params.potShowFlag === 'N'}
                                                                onChange={(e) => setParams({ ...params, potShowFlag: e.target.value })}
                                                            />
                                                            <span className="ltr:pl-2 rtl:pr-2">표출안함</span>
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0" htmlFor="desc">
                                                        내용
                                                    </label>
                                                    <textarea
                                                        id="content"
                                                        rows={3}
                                                        className="form-textarea min-h-[130px] resize-none"
                                                        placeholder="내용을 입력해주세요."
                                                        value={params.content}
                                                        onChange={(e) => changeValue(e)}
                                                    ></textarea>
                                                </div>

                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="attachment" className="w-24 shrink-0">
                                                        첨부파일
                                                    </label>
                                                    <div className="flex grow">
                                                        <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                                                            파일선택
                                                        </button>
                                                        <input ref={fileInputRef} id="fileInput" type="file" accept=".pdf, .docx" onChange={handleFileChange} className="hidden" />
                                                        <input
                                                            type="text"
                                                            id="attachment"
                                                            placeholder="No file selected"
                                                            value={files.length > 0 ? files.map((file: any) => file.fileName || file.name).join(', ') : ''}
                                                            readOnly
                                                            className={`form-input rounded-l-none ${files.length > 0 && 'rounded-none'}`}
                                                        />

                                                        {/* {activeDeleteFile && (
                                                            <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                                파일삭제
                                                            </button>
                                                        )} */}
                                                    </div>
                                                </div>
                                                <div className="mb-4 items-center gap-5 text-sm sm:flex md:gap-10">
                                                    <div className="w-24 shrink-0"></div>
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        {files.length > 0 &&
                                                            files.map((file: any, index: number) => (
                                                                <div key={index} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-2 py-1">
                                                                    <IconPdf className="!h-5 !w-5" />
                                                                    <span>{file.fileName || file.name}</span>
                                                                    {/* {file.fileId && (
                                                                        <button type="button" onClick={() => handleSetFileDeleteIds(file.fileId)}>
                                                                            <IconX />
                                                                        </button>
                                                                    )} */}
                                                                    <button type="button" onClick={() => handleSetFileDeleteIds(file)}>
                                                                        <IconX />
                                                                    </button>
                                                                </div>
                                                            ))}
                                                    </div>
                                                </div>

                                                <div className={`mt-8 flex items-center justify-end`}>
                                                    <button type="button" className="btn btn-outline-dark" onClick={openAddPublication}>
                                                        목록
                                                    </button>
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => { setCreateMode(true); setModalCheck(true); }}>
                                                        {params.turn ? '등록' : '등록'}
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                
                <Transition appear show={updateModal} as={Fragment}>
                    <Dialog as="div" open={updateModal} onClose={() => { openUpdatePublication();  }} className="relative z-50">
                        <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                            onClick={openUpdatePublication}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                            {params.turn ? '공지사항 수정' : `${title} 공지사항 수정`}
                                        </div>
                                        <div className="p-5">
                                            <form>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="title" className="w-24 shrink-0">
                                                        제목
                                                    </label>
                                                    <input id="title" type="text" placeholder="제목을 입력해주세요" className="form-input" value={params.title} onChange={(e) => changeValue(e)} />
                                                </div>
                                                
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="createdDate" className="w-24 shrink-0">
                                                        등록일
                                                    </label>
                                                    <Flatpickr
                                                        value={date1}
                                                        options={{ dateFormat: 'Y-m-d', position: isRtl ? 'auto right' : 'auto left' }}
                                                        className="form-input"
                                                        onChange={(date) => setDate1(date)}
                                                        disabled={isEdit}
                                                    />
                                                    <input type="text" id="dateExport" value={date1} readOnly className="hidden" />
                                                </div>

                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="attachment" className="w-24 shrink-0">
                                                        첨부파일
                                                    </label>
                                                    <div className="flex grow">
                                                        <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                                                            파일선택
                                                        </button>
                                                        <input ref={fileInputRef} id="fileInput" type="file" accept=".pdf, .docx" onChange={handleFileChange} className="hidden" />
                                                        <input
                                                            type="text"
                                                            id="attachment"
                                                            placeholder="No file selected"
                                                            value={files.length > 0 ? files.map((file: any) => file.fileName || file.name).join(', ') : ''}
                                                            readOnly
                                                            className={`form-input rounded-l-none ${files.length > 0 && 'rounded-none'}`}
                                                        />

                                                        {/* {activeDeleteFile && (
                                                            <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                                파일삭제
                                                            </button>
                                                        )} */}
                                                    </div>
                                                </div>
                                                <div className="mb-4 items-center gap-5 text-sm sm:flex md:gap-10">
                                                    <div className="w-24 shrink-0"></div>
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        {files.length > 0 &&
                                                            files.map((file: any, index: number) => (
                                                                <div key={index} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-2 py-1">
                                                                    <IconPdf className="!h-5 !w-5" />
                                                                    <span>{file.fileName || file.name}</span>
                                                                    {/* {file.fileId && (
                                                                        <button type="button" onClick={() => handleSetFileDeleteIds(file.fileId)}>
                                                                            <IconX />
                                                                        </button>
                                                                    )} */}
                                                                    <button type="button" onClick={() => handleSetFileDeleteIds(file)}>
                                                                        <IconX />
                                                                    </button>
                                                                </div>
                                                            ))}
                                                    </div>
                                                </div>
                                                
                                                <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0" htmlFor="desc">
                                                        내용
                                                    </label>
                                                    <textarea
                                                        id="content"
                                                        rows={3}
                                                        className="form-textarea min-h-[130px] resize-none"
                                                        placeholder="내용을 입력해주세요."
                                                        value={params.content}
                                                        onChange={(e) => changeValue(e)}
                                                        // readOnly
                                                    ></textarea>
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="potShowFlag" className="w-24 shrink-0">
                                                        표출여부
                                                    </label>
                                                    <div className="flex gap-4">
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input
                                                                type="radio"
                                                                className="form-radio"
                                                                name="type"
                                                                value="Y"
                                                                checked={params.potShowFlag === 'Y'}
                                                                onChange={(e) => setParams({ ...params, potShowFlag: e.target.value })}
                                                            />
                                                            <span className="ltr:pl-2 rtl:pr-2">표출함</span>
                                                        </label>
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input
                                                                type="radio"
                                                                className="form-radio"
                                                                name="type"
                                                                value="N"
                                                                checked={params.potShowFlag === 'N'}
                                                                onChange={(e) => setParams({ ...params, potShowFlag: e.target.value })}
                                                            />
                                                            <span className="ltr:pl-2 rtl:pr-2">표출안함</span>
                                                        </label>
                                                    </div>
                                                </div>

                                                <div className={`mt-8 flex items-center justify-end`}>
                                                    <button type="button" className="btn btn-outline-dark" onClick={openUpdatePublication}>
                                                        목록
                                                    </button>
                                                    <button type="button" className="btn btn-outline-danger ltr:ml-3 rtl:mr-3" onClick={() => { setDeleteMode(true); setModalCheck(true); }}>
                                                        삭제
                                                    </button>
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModalCheck(true)}>
                                                        {params.turn ? '수정' : '수정'}
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                {/* <Transition appear show={modaldel} as={Fragment}>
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
                                            onClick={() => setModalDel(false)}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">삭제 요청 확인</div>
                                        <div className="p-5">
                                            <p>삭제를 진행하시겠습니까?</p>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-outline-danger" onClick={() => setModalDel(false)}>
                                                    취소
                                                </button>
                                                <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={handleDelete}>

                                                    확인
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition> */}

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
                                                        handleDelete();
                                                    } else if (createmode) {
                                                        handleAdd();
                                                    } else {
                                                        handleEdit();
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
                </Transition>

            </>
        </div>
    );
};

export default ComponentsList;
