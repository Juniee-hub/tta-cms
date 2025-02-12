'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import { Dialog, Tab, TabGroup, TabList, TabPanel, TabPanels, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import IconPdf from '@/components/icon/icon-pdf';
import { DataRoom, GetRepositoryLinkResponse, GetDataRoomDetailResponse, GetCodeInfosResponse } from '@/types/advisorySystem/types';
import { UpdateRepositoryLinkRequestDTO, CreateRepositoryRequestDTO, UpdateRepositoryRequestDTO } from '@/types/advisorySystem/parameters';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from "flatpickr/dist/l10n/ko.js";
import { DEXT5Editor } from 'dext5editor-react';

const menuTabs = [
    {
        label: '표준인포그래픽',
        mainCate: '367'
    },
    {
        label: '표준동영상',
        mainCate: '368'
    },
    {
        label: '표준해설서',
        mainCate: '382'
    },
    {
        label: '간행물',
        mainCate: '383'
    },
    {
        label: '활용맵',
        mainCate: '384'
    },
    {
        label: '전략맵',
        mainCate: '385'
    },
];


const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'content', title: '내용' },
];

const defaultFormData : (GetDataRoomDetailResponse & UpdateRepositoryRequestDTO) = {
    boardId: 0,
    mainCate: 0,
    mainCateName: '',
    subCate: 0,
    subCateName: '',
    title: '',
    content: '',
    publishedDate: new Date().toISOString(),
    files: [],
    imageInfos: [],
    deleteFileIds: [],
    downloadFlag: 'N',
}

const defaultLinkFormData : GetRepositoryLinkResponse = {
    boardId: 0,
    siteCodeId: 4,
    siteCodeIdName: '',
    boardType: 15,
    boardTypeName: '',
    mainCate: 0,
    mainCateName: '',
    url: '',
}

const DataRoomListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<DataRoom[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [search, setSearch] = useState('');
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);
    const [tabName, setTabName] = useState<string>('');

    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });
    // const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal, setModal] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [activeTab, setActiveTab] = useState(0);


    const [formData, setFormData] = useState<GetDataRoomDetailResponse & UpdateRepositoryRequestDTO>(defaultFormData);
    const [linkFormData, setLinkFormData] = useState<GetRepositoryLinkResponse>(defaultLinkFormData);

    const [mainCateId, setMainCateId] = useState<number>(Number(menuTabs[0].mainCate));
    const [subCateId, setSubCateId] = useState<number | null>(null);
    
    const [mainCodeInfos, setMainCodeInfos] = useState<GetCodeInfosResponse>([]);
    const [subCodeInfos, setSubCodeInfos] = useState<GetCodeInfosResponse>([]);



    const [files, setFiles] = useState<any>([]);

    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const imageInputRef = useRef<HTMLInputElement | null>(null);

    // 상태 변수 분리
    const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
    const [imageFiles, setImageFiles] = useState<File[]>([]);

    const { postGetDataRoom, postGetRepositoryLink, 
        postUpdateRepositoryLink, postGetDataRoomDetail, postGetCodeInfos,
        postCreateRepository, postUpdateRepository
    } = useApiAdvisorySystem();

    const fetchGetDataRoom = async (searchType: string|null = searchtype, keyword: string|null = search, mainCate: number = mainCateId) => {
        if (keyword === '') {
            keyword = null;
            searchType = null;
        }

        const request = {
            siteCodeId: 4,
            boardType: 15,
            mainCate: mainCate,
            subCate: subCateId || null,
            searchType: searchType,
            keyword: keyword,
        }

        const response = await postGetDataRoom(request, page-1, pageSize);
        console.log(response, "response");
        setRecordsData(response.content);
        setTotalRecords(response.totalElements);
    }

    const fetchGetRepositoryLink = async () => {
        const response = await postGetRepositoryLink({
            siteCodeId: 4,
            boardType: 15,
            mainCate: Number(menuTabs[activeTab].mainCate),
        });
        console.log(response, "response");
        setLinkFormData(response);
    }

    const fetchUpdateRepositoryLink = async (boardId: number, url: string) => {
        const response = await postUpdateRepositoryLink({
            boardId: boardId,
            url: url,
        });
        fetchGetRepositoryLink();
        console.log(response, "response");
    }




    const fetchGetDataRoomDetail = async (boardId: number) => {
        const request = {
            boardId: boardId,
        }
        const response = await postGetDataRoomDetail(request);
        console.log(response, "response");
        setFormData(response as GetDataRoomDetailResponse & UpdateRepositoryRequestDTO);
        setMainCateId(response.mainCate);
        setSubCateId(response.subCate);
        setModal2(true);
    }

    const fetchGetCodeInfos = async (upCodeId: number, type: string) => {
        const request = {   
            upCodeId: upCodeId,
        }
        const response = await postGetCodeInfos(request);
        console.log(11111111111111, response);
        if (type === 'main') {
            setMainCodeInfos(response.filter((item) => item.codeId === 366 || item.codeId === 367));
        } else {
            setSubCodeInfos(response);
        }
        return response;
    }

    const handleRowClick = (row: DataRoom) => {
        fetchGetDataRoomDetail(row.boardId);
        setIsEditing(true);
        ;
    };

    const handleCreateClick = () => {
        setIsEditing(false);
        setModal2(true);
    };

    // 등록 및 수정
    const fetchCreateRepository = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request = {
            siteCodeId: 4,
            boardType: 15,
            mainCate: Number(menuTabs[activeTab].mainCate),
            subCate: formData.subCate,
            publishedDate: formData.publishedDate,
            title: formData.title,
            content: formData.content,
            downloadFlag: formData.downloadFlag,
        }

        try {
            const response = await postCreateRepository(files, request);
            console.log(response, "response");
        } catch (error) {
            console.log(error, "error");
        }
    }

    
    const fetchUpdateRepository = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request = {
            boardId: formData.boardId,
            mainCate: formData.mainCate,
            subCate: formData.subCate,
            publishedDate: formData.publishedDate,
            title: formData.title,
            content: formData.content,
            downloadFlag: formData.downloadFlag,
            deleteFileIds: formData.deleteFileIds,
        }

        try {
            const response = await postUpdateRepository(files, request);
            console.log(response, "response");
        } catch (error) {
            console.log(error, "error");
        }
        
    }

    
    const handleCreate = () => {
        setModal2(false);
        fetchCreateRepository();
        handleResetForm();
        fetchGetDataRoom();
    }
    
    const handleUpdate = () => {
        setModal2(false);
        fetchUpdateRepository();
        handleResetForm();
        fetchGetDataRoom();
    }



    const handleResetForm = () => {
        setModal2(false);
        setFormData(defaultFormData);
        setFiles([]);
        setAttachedFiles([]);
        setImageFiles([]);
        setIsEditing(false);
        setMainCateId(Number(menuTabs[0].mainCate));
        setSubCateId(0);
    };


    useEffect(() => {

        setSubCateId(null);
        
        if (activeTab === 0) {
            fetchGetDataRoom(searchtype, search, 367);
        } else if (activeTab === 1) {
            fetchGetDataRoom(searchtype, search, 366);
        } else {
            fetchGetRepositoryLink();
        }

        // 표준인포그래픽, 표준동영상 세부분류 조회
        if (activeTab === 0) { // 표준인포그래픽
            fetchGetCodeInfos(371, 'sub');

        } else if (activeTab === 1) { // 표준동영상
            fetchGetCodeInfos(368, 'sub');
        }

    }, [activeTab, page]);

    useEffect(() => {
        setPage(1);

        if (activeTab === 0 || activeTab === 1) {
            fetchGetDataRoom();
        } else {
            fetchGetRepositoryLink();
        }

        // 표준인포그래픽, 표준동영상 세부분류 조회
        if (activeTab === 0) { // 표준인포그래픽
            fetchGetCodeInfos(371, 'sub');

        } else if (activeTab === 1) { // 표준동영상
            fetchGetCodeInfos(368, 'sub');
        }

    }, [subCateId]);

    useEffect(() => {
        if (isEditing) {
            fetchGetCodeInfos(365, 'main');
        }
    }, [isEditing]);

    useEffect(() => {
        if (mainCateId == 366) {
            fetchGetCodeInfos(368, 'sub');
        } else if (mainCateId == 367) {
            fetchGetCodeInfos(371, 'sub');
        } else {
            setSubCodeInfos([])
        }
    }, [mainCateId]);

    // files 상태 업데이트를 위한 useEffect 추가
    useEffect(() => {
        setFiles([...attachedFiles, ...imageFiles]);
    }, [attachedFiles, imageFiles]);

    


    // useEffect(() => {
    //     let previousContent = '';
    //     // Function to capture value on changes
    //     const handleValueChange = () => {
    //         const content = (window as any).DEXT5?.getBodyValue('content');
    //         if (content !== previousContent) {
    //             previousContent = content; // Update the previous content
    //             setFormData((prev) => ({ ...prev, content }));
    //         }
    //     };

    //     // Add a periodic check to simulate `onChange`
    //     const interval = setInterval(() => {
    //         handleValueChange();
    //     }, 500);

    //     return () => clearInterval(interval); // Clean up on unmount
    // }, []);



    return (
        <>
            <div className="panel mt-6">
                <>
                    {(activeTab === 0 || activeTab === 1) && (
                        <>
                            {/* <h1 className='text-base text-red-500 mb-4'>*선택된 탭의 세부분류가 선택지로 표출</h1> */}
                            <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                                <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                                    <select
                                        className="form-select border border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                        value={subCateId || ''}
                                        onChange={(e) => {
                                            setSubCateId(Number(e.target.value));
                                        }}
                                    >
                                        <option value="">세부 분류</option>
                                        {subCodeInfos.map((info) => (
                                            <option key={info.codeId} value={info.codeId}>
                                                {info.codeNameKr}
                                            </option>
                                        ))}
                                    </select>

                                    <select
                                        className="form-select border border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                        value={searchtype}
                                        onChange={(e) => {
                                            setSearchType(e.target.value);
                                        }}
                                    >
                                        {cols.map((col, i) => (
                                            <option key={i} value={col.accessor}>
                                                {col.title}
                                            </option>
                                        ))}
                                    </select>

                                    <div className="w-full">
                                        <div className="flex">
                                            <input 
                                                type="text" 
                                                className="form-input rounded-md" 
                                                placeholder="검색어 입력" 
                                                value={search} 
                                                onChange={(e) => setSearch(e.target.value)} 
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') {
                                                        setPage(1);
                                                        fetchGetDataRoom(searchtype, search);
                                                    }
                                                }}
                                            />
                                            <button 
                                                type="button" 
                                                className="btn btn-outline-primary text-nowrap bg-blue-500 text-white rounded-md"
                                                onClick={() => { setPage(1); fetchGetDataRoom(searchtype, search); }}
                                            >
                                                검색
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    <TabGroup className="panel" onChange={(index) => setActiveTab(index)}>
                        <div className="overflow-x-auto">
                            <TabList className="mt-3 flex flex-nowrap border-b border-white-light dark:border-[#191e3a]">
                                {menuTabs.map((item, i) => (
                                    <Tab as={Fragment} key={`tab-ict-${i}`}>
                                        {({ selected }) => (
                                            <button
                                                className={`${selected ? '!border-white-light !border-b-white text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''} 
                                        -mb-[1px] block whitespace-nowrap border border-transparent p-2 text-sm hover:text-primary dark:hover:border-b-black sm:p-3 sm:text-base`}
                                            >
                                                {item.label}
                                            </button>
                                        )}
                                    </Tab>
                                ))}
                            </TabList>
                        </div>

                        <TabPanels>
                            <TabPanel>
                                <div className="datatables">
                                    <DataTable<DataRoom>
                                        className="table-hover whitespace-nowrap"
                                        withTableBorder={true}
                                        withColumnBorders
                                        striped
                                        highlightOnHover
                                        records={recordsData}
                                        noRecordsText="등록된 데이터가 없습니다."
                                        columns={[
                                            {
                                                accessor: 'rowNum',
                                                title: '번호',
                                                width: 50,
                                                textAlign: 'center',
                                            },
                                            {
                                                accessor: 'mainCateName',
                                                title: '분류',
                                                width: 100,
                                                textAlign: 'center',
                                            },
                                            {
                                                accessor: 'title',
                                                title: <div style={{ textAlign: 'center' }}>제목</div>,
                                                width: 200,
                                                textAlign: 'left',
                                                render: (row) => (
                                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                                        {row.title}
                                                    </div>
                                                ),
                                            },
                                            {
                                                accessor: 'publishedDate',
                                                title: '발행일',
                                                width: 75,
                                                textAlign: 'center',
                                                render: (row) => {
                                                    return row.publishedDate ? new Date(row.publishedDate).toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }) : '';
                                                },
                                            },
                                            {
                                                accessor: 'files',
                                                title: '첨부파일',
                                                width: 75,
                                                textAlign: 'center',
                                                render: (row) => {
                                                    // return !hideCols.includes('files') && row.files && row.files.length > 0 ? (
                                                    return row.files && row.files.length > 0 ? (
                                                        <IconPdf className="!mx-auto" />
                                                    ) : null;
                                                },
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
                                <div className="mb-4 flex items-center justify-end gap-2 mt-6">
                                    {/* <h1 className='text-base text-red-500'>*표준맵, 표준동영상은 위와 동일 형식</h1> */}
                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={handleCreateClick}>
                                        등록
                                    </button>
                                </div>
                            </TabPanel>

                            <TabPanel>
                                <div className="datatables">
                                    <DataTable<DataRoom>
                                        className="table-hover whitespace-nowrap"
                                        withTableBorder={true}
                                        withColumnBorders
                                        striped
                                        highlightOnHover
                                        records={recordsData}
                                        noRecordsText="등록된 데이터가 없습니다."
                                        columns={[
                                            {
                                                accessor: 'rowNum',
                                                title: '번호',
                                                width: 50,
                                                textAlign: 'center',
                                            },
                                            {
                                                accessor: 'mainCateName',
                                                title: '분류',
                                                width: 100,
                                                textAlign: 'center',
                                            },
                                            {
                                                accessor: 'title',
                                                title: <div style={{ textAlign: 'center' }}>제목</div>,
                                                width: 200,
                                                textAlign: 'left',
                                                render: (row) => (
                                                    <div className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={() => handleRowClick(row)}>
                                                        {row.title}
                                                    </div>
                                                ),
                                            },
                                            {
                                                accessor: 'publishedDate',
                                                title: '발행일',
                                                width: 75,
                                                textAlign: 'center',
                                                render: (row) => {
                                                    return row.publishedDate ? new Date(row.publishedDate).toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }) : '';
                                                },
                                            },
                                            {
                                                accessor: 'files',
                                                title: '첨부파일',
                                                width: 75,
                                                render: (row) => {
                                                    // return !hideCols.includes('files') && row.files && row.files.length > 0 ? (
                                                    return row.files && row.files.length > 0 ? (
                                                        <IconPdf className="!mx-auto" />
                                                    ) : null;
                                                },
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
                                <div className="mb-4 flex items-center justify-end gap-2 mt-6">
                                    {/* <h1 className='text-base text-red-500'>*표준맵, 표준동영상은 위와 동일 형식</h1> */}
                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={handleCreateClick}>
                                        등록
                                    </button>
                                </div>
                            </TabPanel>

                            <TabPanel>
                                <form className="py-4">
                                    <>

                                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                                            <label className="w-full md:w-20 font-medium mb-1 md:mb-0">링크</label>
                                            <input
                                                type="text"
                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                placeholder="시작일, 종료일 데이트피커"
                                                value={linkFormData?.url}
                                                onChange={(e) => setLinkFormData({ ...linkFormData, url: e.target.value })}
                                            />
                                        </div>

                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => fetchUpdateRepositoryLink(linkFormData?.boardId, linkFormData?.url)}>
                                                적용
                                            </button>
                                        </div>
                                    </>
                                </form>
                            </TabPanel>

                            <TabPanel>
                                <form className="py-4">
                                    <>

                                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                                            <label className="w-full md:w-20 font-medium mb-1 md:mb-0">링크</label>
                                            <input
                                                type="text"
                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                placeholder="시작일, 종료일 데이트피커"
                                                value={linkFormData?.url}
                                                onChange={(e) => setLinkFormData({ ...linkFormData, url: e.target.value })}
                                            />
                                        </div>

                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => fetchUpdateRepositoryLink(linkFormData?.boardId, linkFormData?.url)}>
                                                적용
                                            </button>
                                        </div>
                                    </>
                                </form>
                            </TabPanel>

                            <TabPanel>
                                <form className="py-4">
                                    <>

                                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                                            <label className="w-full md:w-20 font-medium mb-1 md:mb-0">링크</label>
                                            <input
                                                type="text"
                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                placeholder="시작일, 종료일 데이트피커"
                                                value={linkFormData?.url}
                                                onChange={(e) => setLinkFormData({ ...linkFormData, url: e.target.value })}
                                            />
                                        </div>

                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => fetchUpdateRepositoryLink(linkFormData?.boardId, linkFormData?.url)}>
                                                적용
                                            </button>
                                        </div>
                                    </>
                                </form>
                            </TabPanel>

                            <TabPanel>
                                <form className="py-4">
                                    <>

                                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                                            <label className="w-full md:w-20 font-medium mb-1 md:mb-0">링크</label>
                                            <input
                                                type="text"
                                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                                placeholder="시작일, 종료일 데이트피커"
                                                value={linkFormData?.url}
                                                onChange={(e) => setLinkFormData({ ...linkFormData, url: e.target.value })}
                                            />
                                        </div>

                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                            <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => fetchUpdateRepositoryLink(linkFormData?.boardId, linkFormData?.url)}>
                                                적용
                                            </button>
                                        </div>
                                    </>
                                </form>
                            </TabPanel>
                        </TabPanels>
                    </TabGroup>

                </>
            </div>

            <>
                <Transition appear show={modal2} as={Fragment}>
                    <Dialog as="div" open={modal2} onClose={handleResetForm}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-0 px-4 md:px-10 lg:px-36 text-black dark:text-white-dark">
                                        <button
                                            type="button"
                                            onClick={handleResetForm}
                                            className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                        <form className="py-10">
                                            <>
                                                {isEditing ? (
                                                    <h1 className="mt-6 text-center text-2xl font-bold">자료실 수정</h1>
                                                ) : (
                                                    <h1 className="mt-6 text-center text-2xl font-bold">자료실 등록</h1>
                                                )}
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <div className='flex gap-10'>
                                                        <div className="w-24 shrink-0 sm:w-20 flex items-center font-bold">
                                                            구분
                                                        </div>
                                                        {/* <select id="mainCode" className="form-select w-40" value={mainCateId} onChange={(e) => setMainCateId(Number(e.target.value))}> */}
                                                        
                                                        <select 
                                                            id="mainCode" 
                                                            className="form-select w-40" 
                                                            value={!isEditing ? menuTabs[activeTab].mainCate : mainCateId} 
                                                            onChange={(e) => {
                                                                setMainCateId(Number(e.target.value));
                                                                setFormData(prev => ({ ...prev, 'mainCate': Number(e.target.value) }));
                                                            }}
                                                            disabled={!isEditing}
                                                        >

                                                            {mainCodeInfos.map((info) => (
                                                                <option key={info.codeId} value={info.codeId}>
                                                                    {info.codeNameKr}
                                                                </option>
                                                            ))}
                                                        </select>
                                                        <div className="w-24 shrink-0 sm:w-20 flex items-center font-bold">
                                                            세부구분
                                                        </div>
                                                        <select 
                                                            id="subCode" 
                                                            className="form-select w-40" 
                                                            value={formData.subCate ? formData.subCate : subCateId? subCateId : ''} 
                                                            onChange={(e) => {
                                                                setFormData(prev => ({ ...prev, 'subCate': Number(e.target.value) }));
                                                            }}
                                                        >
                                                            <option value="">세부 분류</option>
                                                            {subCodeInfos.map((info) => (
                                                                <option key={info.codeId} value={info.codeId}>
                                                                    {info.codeNameKr}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <div className="w-24 shrink-0 sm:w-20 flex items-center font-bold">
                                                        발행일
                                                    </div>
                                                    <div className="flex-1">
                                                        <Flatpickr
                                                            value={formData.publishedDate ? new Date(formData.publishedDate) : new Date()}
                                                            options={{ 
                                                                dateFormat: 'Y-m', 
                                                                position: isRtl ? 'auto right' : 'auto left',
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
                                                        
                                                            onChange={(date) => setFormData(prev => ({ ...prev, 'pu.publishedDate': date[0].toISOString() }))}
                                                            className="form-input w-full pr-10"
                                                            placeholder="2024.10.10"
                                                        />
                                                    </div>
                                                </div>
                                                {/* <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <div className="w-24 shrink-0 sm:w-20 flex items-center font-bold">
                                                        구분
                                                    </div>
                                                    <select id="isActive" className="form-select w-40" >
                                                        <option value="">드랍다운</option>
                                                        <option value="Y">Yes</option>
                                                        <option value="N">No</option>
                                                    </select>
                                                </div> */}
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-20">
                                                        제목
                                                    </label>
                                                    <input id="programCode" type="text" className="form-input" placeholder="제목 입력(입력폼)" value={formData.title} onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))} />
                                                </div>
                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-20">
                                                        내용
                                                    </label>
                                                    <DEXT5Editor 
                                                        id="content" 
                                                        initData={formData.content}
                                                        config={{
                                                            HandlerUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL + '/api/v1/cnsut/web-editor',
                                                            ImageBaseUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL,
                                                        }}
                                                    />
                                                </div>

                                                <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="fileUpload" className="w-24 shrink-0 sm:w-20 mt-2">
                                                        첨부파일
                                                    </label>
                                                    <div className="flex-1">
                                                        <div className="mb-2">
                                                            <input
                                                                ref={fileInputRef}
                                                                type="file"
                                                                id="fileUpload"
                                                                className="hidden"
                                                                onChange={(e) => {
                                                                    if (e.target.files && e.target.files.length > 0) {
                                                                        const newFiles = Array.from(e.target.files);
                                                                        setAttachedFiles([...attachedFiles, ...newFiles]);
                                                                        if (fileInputRef.current) {
                                                                            fileInputRef.current.value = '';
                                                                        }
                                                                    }
                                                                }}
                                                                multiple
                                                            />
                                                            <button 
                                                                type="button" 
                                                                className="btn btn-outline-primary w-[120px]"
                                                                onClick={() => fileInputRef.current?.click()}
                                                            >
                                                                파일 선택
                                                            </button>
                                                        </div>
                                                        <div className="flex flex-wrap gap-2 pl-0">
                                                            {formData.files?.map((file, index) => (
                                                                <div key={`existing-file-${index}`} className="flex items-center gap-1 bg-gray-100 rounded px-2 py-1">
                                                                    <span className="text-sm">{file.fileName}</span>
                                                                    <button
                                                                        type="button"
                                                                        className="text-red-500 hover:text-red-700"
                                                                        onClick={() => {
                                                                            setFormData(prev => ({
                                                                                ...prev,
                                                                                files: prev.files.filter((_, i) => i !== index),
                                                                                deleteFileIds: [...(prev.deleteFileIds || []), file.fileId]
                                                                            }));
                                                                        }}
                                                                    >
                                                                        <IconX className="w-4 h-4" />
                                                                    </button>
                                                                </div>
                                                            ))}
                                                            {attachedFiles.map((file: File, index: number) => (
                                                                <div key={`new-file-${file.name}-${index}`} className="flex items-center gap-1 bg-gray-100 rounded px-2 py-1">
                                                                    <span className="text-sm">{file.name}</span>
                                                                    <button
                                                                        type="button"
                                                                        className="text-red-500 hover:text-red-700"
                                                                        onClick={() => {
                                                                            const newFiles = attachedFiles.filter((_, i) => i !== index);
                                                                            setAttachedFiles(newFiles);
                                                                        }}
                                                                    >
                                                                        <IconX className="w-4 h-4" />
                                                                    </button>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="mb-4 gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="imageUpload" className="w-24 shrink-0 sm:w-20 mt-2">
                                                        이미지등록
                                                    </label>
                                                    <div className="flex-1">
                                                        <div className="mb-2">
                                                            <input
                                                                ref={imageInputRef}
                                                                type="file"
                                                                id="imageUpload"
                                                                className="hidden"
                                                                accept="image/*"
                                                                onChange={(e) => {
                                                                    if (e.target.files && e.target.files.length > 0) {
                                                                        const newImages = Array.from(e.target.files);
                                                                        setImageFiles([...imageFiles, ...newImages]);
                                                                        if (imageInputRef.current) {
                                                                            imageInputRef.current.value = '';
                                                                        }
                                                                    }
                                                                }}
                                                                multiple
                                                            />
                                                            <button 
                                                                type="button" 
                                                                className="btn btn-outline-primary w-[120px]"
                                                                onClick={() => imageInputRef.current?.click()}
                                                            >
                                                                이미지 선택
                                                            </button>
                                                        </div>
                                                        <div className="flex flex-wrap gap-2 pl-0">
                                                            {formData.imageInfos?.map((image, index) => (
                                                                <div key={`existing-image-${index}`} className="flex items-center gap-1 bg-gray-100 rounded px-2 py-1">
                                                                    <span className="text-sm">{image.imageName}</span>
                                                                    <button
                                                                        type="button"
                                                                        className="text-red-500 hover:text-red-700"
                                                                        onClick={() => {
                                                                            const imageId = image.imageApi.split("/").pop();
                                                                            setFormData(prev => ({
                                                                                ...prev,
                                                                                imageInfos: prev.imageInfos.filter((_, i) => i !== index),
                                                                                deleteFileIds: [...(prev.deleteFileIds || []), Number(imageId)]
                                                                            }));
                                                                        }}
                                                                    >
                                                                        <IconX className="w-4 h-4" />
                                                                    </button>
                                                                </div>
                                                            ))}
                                                            {imageFiles.map((file: File, index: number) => (
                                                                <div key={`new-image-${file.name}-${index}`} className="flex items-center gap-1 bg-gray-100 rounded px-2 py-1">
                                                                    <span className="text-sm">{file.name}</span>
                                                                    <button
                                                                        type="button"
                                                                        className="text-red-500 hover:text-red-700"
                                                                        onClick={() => {
                                                                            const newFiles = imageFiles.filter((_, i) => i !== index);
                                                                            setImageFiles(newFiles);
                                                                        }}
                                                                    >
                                                                        <IconX className="w-4 h-4" />
                                                                    </button>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <label htmlFor="programCode" className="w-24 shrink-0 sm:w-20">
                                                        URL
                                                    </label>
                                                    <input 
                                                        id="programCode" 
                                                        type="text" 
                                                        className="form-input max-w-[30.25rem]" 
                                                        placeholder="URL 입력" 
                                                        readOnly={true} 
                                                    />
                                                </div> */}

                                                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                    <div className="gap-5 sm:flex md:gap-10">
                                                        <div className="w-24 shrink-0 sm:w-20 flex items-center font-bold text-nowrap">
                                                            다운로드여부
                                                        </div>
                                                        <label className="flex items-center cursor-pointer">
                                                            <input
                                                                type="checkbox"
                                                                className="form-checkbox"
                                                                checked={formData.downloadFlag === 'Y'}
                                                                onChange={(e) => {
                                                                    setFormData(prev => ({
                                                                        ...prev,
                                                                        downloadFlag: e.target.checked ? 'Y' : 'N'
                                                                    }));
                                                                }}
                                                            />
                                                            <span className="text-sm ml-2">다운로드 허용</span>
                                                        </label>
                                                    </div>
                                                </div>

                                                <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                                                    <button type="button" className="btn btn-outline-dark text-nowrap" onClick={handleResetForm}>
                                                        취소
                                                    </button>
                                                    {isEditing ? (
                                                        <button type="button" className="btn btn-primary text-nowrap" onClick={handleUpdate}>
                                                            수정
                                                        </button>
                                                    ) : (
                                                        <button type="button" className="btn btn-primary text-nowrap" onClick={handleCreate}>
                                                            등록
                                                        </button>
                                                    )}
                                                </div>
                                            </>
                                        </form>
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
        </>
    );
};

export default DataRoomListTable;
