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
import { Korean } from 'flatpickr/dist/l10n/ko.js';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { DataTableColumn } from 'mantine-datatable';
import { CreateFormButton, ListFormButton, UpdateFormButton, DeleteFormButton } from '@/components/common/button/form';
import RegisterButton from '@/components/common/datatable/register-button';
import { DeleteButton, EditButton } from '@/components/common/datatable/button';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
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
};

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

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedBoardId, setSelectedBoardId] = useState<number | null>(null);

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
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const fetchBoardData = async (page: number, searchType = searchtype, keyword = search) => {
        setDeleteMode(false);
        setCreateMode(false);

        if (keyword === '' && searchType !== 'createdDate') {
            searchType = '';
        }

        if (searchType === 'createdDate' && (!startDate || !endDate)) {
            searchType = '';
            keyword = '';
        }

        const requestData = {
            siteCodeId: siteCodeId,
            boardType: 12,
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
            const [boardDetails] = await Promise.all([handleGetBoard(boardId), postGetBoard(requestData)]);

            if (boardDetails) {
                setParams({
                    ...defaultParams,
                    ...boardDetails,
                    files: boardDetails.files || [],
                });
                setDate1(new Date(boardDetails.createdDate));
            }
            setFiles((boardDetails && boardDetails.files) || []);
            setUpdateModal(true);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];

        if (selectedFile) {
            setFiles((prevFiles) => [...prevFiles, selectedFile]);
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
        const { binaryFiles, files, ...restData } = data; // 둘 다 array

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

            setModalCheck(false);
            setAddContactModal(!addContactModal);
            setDeleteMode(false);
            setCreateMode(false);
        } catch (error) {
            console.error('Error creating Popup:', error);
            // setAddContactModal(!addContactModal);
            // setIsEdit(false);
        }
    };

    const handleEdit = async (data: any) => {
        const { files, deleteFileId, ...restData } = data;
        const deleteFileIds = deleteFileId ? deleteFileId.split(',').map(Number) : [];
        const reqDTO = {
            ...restData,
            // faqClass: '',
            // secretFlag: null,
            // processStatus: '',
            siteCodeId: siteCodeId,
            boardType: 12,
            deleteFileId: deleteFileIds,
        };
        const binaryFiles = files.map((f) => f.file);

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

            setModalCheck(false);
            setDeleteMode(false);
            setCreateMode(false);
        } catch (error) {
            console.error('Error updating announcement:', error);
            // setUpdateModal(false);
            // setIsEdit(false);
        }
    };

    const handleDelete = async (boardId: number) => {
        try {
            const response = await postDeleteBoard({ boardId: boardId });
            // setUpdateModal(!updateModal);
            setIsEdit(false);
            fetchBoardData(page);
            toast({
                title: '공지사항을 삭제하였습니다.',
            });

            setModalCheck(false);
            setDeleteMode(false);
            setCreateMode(false);
        } catch (error) {
            console.error('Error creating Popup:', error);
            // setUpdateModal(!updateModal);
            // setIsEdit(false);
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

        if (page === 1) {
            fetchBoardData(page);
        } else {
            setPage(1);
        }
    };

    const handleBack = () => {
        window.location.href = '/apps/bulletin-board-management/announcements';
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

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            sortable: false,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: '제목',
            sortable: false,
            textAlign: 'center', // 헤더는 가운데 정렬
            hidden: hideCols.includes('title'),
            render: (row) => (
                <div className="truncate text-left min-w-[300px] max-w-[700px]" title={row.title}>{row.title}</div> // 너비 제한 추가
            ),
        },
        {
            accessor: 'creator',
            title: '등록자',
            width: 150,
            sortable: false,
            textAlign: 'center',
        },
        {
            accessor: 'creatorNm',
            title: '등록자명',
            width: 150,
            sortable: false,
            textAlign: 'center',
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 150,
            sortable: false,
            hidden: hideCols.includes('createdDate'),
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'fileId',
            title: '첨부파일',
            width: 100,
            sortable: false,
            render: (row) => {
                // 'fileId'가 hideCols에 포함되지 않은 경우에만 아이콘을 생성
                return !hideCols.includes('fileId') && row.fileId ? <IconPdf className="!mx-auto" /> : null;
            },
            textAlign: 'center',
        },
        {
            accessor: 'downloadCount',
            title: '다운로드 수',
            width: 125,
            sortable: false,
            hidden: hideCols.includes('downloadCount'),
            textAlign: 'center',
        },
        {
            accessor: 'potShowFlag',
            title: '표출여부',
            width: 100,
            sortable: false,
            hidden: hideCols.includes('potShowFlag'),
            textAlign: 'center',
        },
        {
            accessor: 'action',
            title: '관리',
            width: 150,
            sortable: false,
            hidden: hideCols.includes('action'),
            textAlign: 'center',
            // render: ({ turn, title }) => <button className="btn btn-success mx-auto" onClick={() => handleTitleClick(`${turn}`)}>{`수정`}</button>,
            render: (row) => (
                <div className="flex justify-center gap-2">
                    {/* <UpdateFormButton text="수정" className="btn btn-success" onClick={() => handleTitleClick(boardId)} /> */}
                    <DeleteButton text="삭제" onClick={() => {
                        setSelectedBoardId(row.boardId);
                        setIsDeleteModalOpen(true);
                    }} />
                    <EditButton text="수정" onClick={() => handleTitleClick(row.boardId)} />
                </div>
            ),
        },
    ] as DataTableColumn<GetBoardsItem>[];

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex items-center">
                    <button
                        type="button"
                        className=" btn btn-outline-dark text-nowrap"
                        onClick={() => {
                            handleBack();
                        }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-arrow-left-short" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5" />
                        </svg>
                        <span>이전으로</span>
                    </button>
                </div>

                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                    <SearchConditionFilter
                        searchType={filters.searchType}
                        keyword={filters.keyword}
                        options={cols}
                        onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                        onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <RegisterButton onClick={openAddPublication} />

                <DataTableWrapper data={recordsData} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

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

                <ComponentsSiteRegister isOpen={addContactModal} onClose={openAddPublication} onSubmit={handleAdd} title={title} initialData={params} isEdit={isEdit} />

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
                        creatorNm: params.creatorNm || '',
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
                                            className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <div className="mb-6 text-center mt-2">
                                            {deletemode ? '삭제 요청 확인' : createmode ? '등록 요청 확인' : '수정 요청 확인'}
                                        </div>
                                        <div className="">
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

                {/* 삭제 확인 모달 */}
                <CheckModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={() => {
                        if (selectedBoardId) {
                            handleDelete(selectedBoardId);
                            setSelectedBoardId(null);
                            setIsDeleteModalOpen(false);
                        }
                    }}
                    type="delete"
                />
            </>
        </div>
    );
};

export default ComponentsList;
