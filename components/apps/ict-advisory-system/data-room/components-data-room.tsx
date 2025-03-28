'use client';

import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { EditButton, DeleteButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import IconPdf from '@/components/icon/icon-pdf';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { UpdateRepositoryRequestDTO } from '@/types/advisorySystem/parameters';
import { DataRoom, GetCodeInfosResponse, GetDataRoomDetailResponse, GetRepositoryLinkResponse } from '@/types/advisorySystem/types';
import { CreateRepositoryRequestDTOSchema, CreateRepositoryRequestSchema, UpdateRepositoryRequestDTOSchema, UpdateRepositoryRequestSchema } from '@/types/apps/ict-advisory-system/data-room/schema';
import { Dialog, Tab, TabGroup, TabList, TabPanel, TabPanels, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import LoadingDialog from '@/components/common/form/Loading';

const menuTabs = [
    {
        label: '표준인포그래픽',
        mainCate: '367',
    },
    {
        label: '표준동영상',
        mainCate: '366',
    },
    {
        label: '표준해설서',
        mainCate: '382',
    },
    {
        label: '간행물',
        mainCate: '383',
    },
    {
        label: '활용맵',
        mainCate: '384',
    },
    {
        label: '전략맵',
        mainCate: '385',
    },
];

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'content', title: '내용' },
];

const defaultFormData: GetDataRoomDetailResponse & UpdateRepositoryRequestDTO = {
    boardId: 0,
    mainCate: 372,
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
};

const defaultLinkFormData: GetRepositoryLinkResponse = {
    boardId: 0,
    siteCodeId: 4,
    siteCodeIdName: '',
    boardType: 15,
    boardTypeName: '',
    mainCate: 0,
    mainCateName: '',
    url: '',
};

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
};

let fixedFilters = defaultFilters;

const DataRoomListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<DataRoom[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);

    const [modal, setModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [activeTab, setActiveTab] = useState(0);

    const [formData, setFormData] = useState<GetDataRoomDetailResponse & UpdateRepositoryRequestDTO>(defaultFormData);
    const [linkFormData, setLinkFormData] = useState<GetRepositoryLinkResponse>(defaultLinkFormData);

    const [subCateId, setSubCateId] = useState<number | null>(null);

    const [mainCodeInfos, setMainCodeInfos] = useState<GetCodeInfosResponse>([]);

    const [subCodeInfos, setSubCodeInfos] = useState<GetCodeInfosResponse>([]);

    const [files, setFiles] = useState<any>([]);
    const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
    const [imageFiles, setImageFiles] = useState<File[]>([]);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    const { postGetDataRoom, postGetRepositoryLink, postUpdateRepositoryLink, postGetDataRoomDetail, postGetCodeInfos, postCreateRepository, postUpdateRepository, postDeleteRepository } = useApiAdvisorySystem();

    const [filters, setFilters] = useState(defaultFilters);
    // const [errors, setErrors] = useState<Record<string, string>>({});
    const [resetfilters, setResetfilters] = useState(false);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deleteBoardId, setDeleteBoardId] = useState(0);

    const [isLoading, setIsLoading] = useState(false);

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'mainCateName',
            title: '분류',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            width: 350,
            textAlign: 'left',
            render: (row) => {
                return <div className="whitespace-pre-wrap break-keep">{row.title}</div>;
            },
        },
        {
            accessor: 'publishedDate',
            title: '발행일',
            width: 150,
            textAlign: 'center',
            render: (row) => {
                return row.publishedDate ? new Date(row.publishedDate).toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }) : '';
            },
        },
        {
            accessor: 'files',
            title: '첨부파일',
            width: 150,
            textAlign: 'center',
            render: (row) => {
                return row.files && row.files.length > 0 ? <IconPdf className="!mx-auto" /> : null;
            },
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row) => {
                return (
                    <div className="flex justify-center gap-2">
                        <DeleteButton text="삭제" onClick={() => {
                            setDeleteBoardId(row.boardId);
                            setIsDeleteModalOpen(true);
                        }} />
                        <EditButton text="수정" onClick={() => handleRowClick(row)} />
                    </div>
                );
            },
        },
    ] as DataTableColumn<DataRoom>[];

    const columns2 = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'mainCateName',
            title: '분류',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            width: 350,
            textAlign: 'left',
            render: (row) => {
                return <div className="whitespace-pre-wrap break-keep">{row.title}</div>;
            },
        },
        {
            accessor: 'publishedDate',
            title: '발행일',
            width: 150,
            textAlign: 'center',
            render: (row) => {
                return row.publishedDate ? new Date(row.publishedDate).toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }) : '';
            },
        },
        {
            accessor: 'files',
            title: '첨부파일',
            width: 150,
            textAlign: 'center',
            render: (row) => {
                return row.files && row.files.length > 0 ? <IconPdf className="!mx-auto" /> : null;
            },
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row) => {
                return (
                    <div className="flex justify-center gap-2">
                        <DeleteButton text="삭제" onClick={() => {
                            setDeleteBoardId(row.boardId);
                            setIsDeleteModalOpen(true);
                        }} />
                        <EditButton text="수정" onClick={() => handleRowClick(row)} />
                    </div>
                );
            },
        },
    ] as DataTableColumn<DataRoom>[];

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<UpdateRepositoryRequestDTOSchema | CreateRepositoryRequestDTOSchema>({
        resolver: zodResolver(isEditing ? (UpdateRepositoryRequestSchema as any) : (CreateRepositoryRequestSchema as any)),
        defaultValues: defaultFormData as any,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(
        async (data) => {
            if (isEditing) {
                setIsUpdateModalOpen(true);
            } else {
                setIsCreateModalOpen(true);
            }
        },
        (errors) => {
            console.log('errors', errors);
            console.log('formData', formData);
        }
    );

    const fetchGetDataRoom = async () => {
        const request = {
            siteCodeId: 4,
            boardType: 15,
            mainCate: Number(menuTabs[activeTab].mainCate),
            subCate: subCateId || null,
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
        };

        try {
            const response = await postGetDataRoom(request, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log(error, 'error');
        }
    };

    const fetchGetRepositoryLink = async () => {
        const response = await postGetRepositoryLink({
            siteCodeId: 4,
            boardType: 15,
            mainCate: Number(menuTabs[activeTab].mainCate),
        });

        try {
            setLinkFormData(response);
        } catch (error) {
            console.log(error, 'error');
        }
    };

    const fetchUpdateRepositoryLink = async (boardId: number, url: string) => {
        const response = await postUpdateRepositoryLink({
            boardId: boardId,
            url: url,
        });

        try {
            fetchGetRepositoryLink();
        } catch (error) {
            console.log(error, 'error');
        }
    };

    const fetchGetDataRoomDetail = async (boardId: number) => {
        const request = {
            boardId: boardId,
        };
        try {
            const response = await postGetDataRoomDetail(request);
            setFormData(response as GetDataRoomDetailResponse & UpdateRepositoryRequestDTO);
            reset(response as any);

            setAttachedFiles(response.files);
            setImageFiles(response.imageInfos);

            // setMainCateId(response.mainCate);
            setSubCateId(response.subCate);
            setModal(true);
        } catch (error) {
            console.log(error, 'error');
        }
    };

    const fetchGetCodeInfos = async (upCodeId: number, type: string) => {
        const request = {
            upCodeId: upCodeId,
        };

        try {
            const response = await postGetCodeInfos(request);
            if (type === 'main') {
                console.log(response, 'response');
                setMainCodeInfos(response.filter((item) => item.codeId === 366 || item.codeId === 367));
            } else {
                setSubCodeInfos(response);
            }
            return response;
        } catch (error) {
            console.log(error, 'error');
        }
    };

    const handleRowClick = (row: DataRoom) => {
        fetchGetDataRoomDetail(row.boardId);
        setIsEditing(true);
    };

    const handleCreateClick = () => {
        setIsEditing(false);
        handleResetForm();
        setModal(true);
    };

    // 등록 및 수정
    const fetchCreateRepository = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request = {
            siteCodeId: 4,
            boardType: 15,
            mainCate: formData.mainCate,
            subCate: formData.subCate,
            publishedDate: formData.publishedDate,
            title: formData.title,
            content: formData.content,
            downloadFlag: formData.downloadFlag,
        };

        try {
            await postCreateRepository(files, request);
            fetchGetDataRoom();
        } catch (error) {
            console.log(error, 'error');
        }

        handleResetForm();
        setIsLoading(false);
    };

    const fetchUpdateRepository = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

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
            deleteFileIds: deleteFileIds,
        };

        try {
            await postUpdateRepository(files, request);
            fetchGetDataRoom();
        } catch (error) {
            console.log(error, 'error');
        }
        handleResetForm();
        setIsLoading(false);
    };

    const handleDeleteRepository = async () => {
        if (deleteBoardId) {
            await postDeleteRepository({ boardId: deleteBoardId });
            await fetchGetDataRoom();
            setIsDeleteModalOpen(false);
            setDeleteBoardId(0);
        }
    };

    const handleResetForm = () => {
        setModal(false);
        setFormData({
            ...defaultFormData,
            mainCate: Number(menuTabs[activeTab].mainCate),
        });
        reset(defaultFormData as any);
        setFiles([]);
        setAttachedFiles([]);
        setImageFiles([]);
        setIsEditing(false);
        // setMainCateId(Number(menuTabs[0].mainCate));
        setSubCateId(0);
    };

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
        };

        if (page === 1) {
            fetchGetDataRoom();
        } else {
            setPage(1);
        }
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
        setPage(1);
        setResetfilters(true);
    };

    // 필터나 페이지 변경 시 API 호출
    useEffect(() => {
        if (resetfilters) {
            setResetfilters(false);
            fetchGetDataRoom();
        }
    }, [resetfilters]);

    useEffect(() => {
        resetFilters();
        // setMainCateId(Number(menuTabs[activeTab].mainCate));
        setFormData((prev) => ({ ...prev, mainCate: Number(menuTabs[activeTab].mainCate) }));
    }, [activeTab]);

    useEffect(() => {
        setSubCateId(null);
        // fixedFilters = defaultFilters;

        if (activeTab === 0) {
            fetchGetDataRoom();
        } else if (activeTab === 1) {
            fetchGetDataRoom();
        } else {
            fetchGetRepositoryLink();
        }

        // 표준인포그래픽, 표준동영상 세부분류 조회
        if (activeTab === 0) {
            // 표준인포그래픽
            fetchGetCodeInfos(371, 'sub');
        } else if (activeTab === 1) {
            // 표준동영상
            fetchGetCodeInfos(368, 'sub');
        }
    }, [activeTab, page]);

    useEffect(() => {
        // setPage(1);

        if (activeTab === 0 || activeTab === 1) {
            fetchGetDataRoom();
        } else {
            fetchGetRepositoryLink();
        }

        // 표준인포그래픽, 표준동영상 세부분류 조회
        if (activeTab === 0) {
            // 표준인포그래픽
            fetchGetCodeInfos(371, 'sub');
        } else if (activeTab === 1) {
            // 표준동영상
            fetchGetCodeInfos(368, 'sub');
        }
    }, [subCateId]);

    useEffect(() => {
        if (isEditing) {
            fetchGetCodeInfos(365, 'main');
        }
    }, [isEditing]);

    useEffect(() => {
        fetchGetCodeInfos(365, 'main');
    }, []);

    // useEffect(() => {
    //     if (mainCateId == 366) {
    //         fetchGetCodeInfos(368, 'sub');
    //     } else if (mainCateId == 367) {
    //         fetchGetCodeInfos(371, 'sub');
    //     } else {
    //         setSubCodeInfos([]);
    //     }
    // }, [mainCateId]);

    useEffect(() => {
        formData.content = '';
        if (formData.mainCate === 366) {
            fetchGetCodeInfos(368, 'sub');
        } else if (formData.mainCate === 367) {
            fetchGetCodeInfos(371, 'sub');
        }
    }, [formData.mainCate]);

    // files 상태 업데이트를 위한 useEffect 추가
    useEffect(() => {
        setFiles([...attachedFiles, ...imageFiles]);
    }, [attachedFiles, imageFiles]);

    return (
        <>
            <div className="panel mt-0">
                <>
                    <TabGroup className="" onChange={(index) => setActiveTab(index)}>
                        <div className="margin-top overflow-x-auto">
                            <TabList className="mt-0 flex flex-nowrap border-b border-white-light dark:border-[#191e3a]">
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
                                <div className="mt-6">
                                    <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={handleCreateClick} />}>
                                        <SearchConditionFilter
                                            label="검색 조건"
                                            searchType={filters.searchType}
                                            keyword={filters.keyword}
                                            options={[
                                                { accessor: 'title', title: '제목' },
                                                { accessor: 'content', title: '내용' },
                                            ]}
                                            onSearchTypeChange={(value: string) => setFilters({ ...filters, searchType: value })}
                                            onKeywordChange={(value: string) => setFilters({ ...filters, keyword: value })}
                                            onKeyPress={handleKeyPress}
                                        />
                                    </SearchFilter>

                                    <DataTableWrapper columns={columns} data={recordsData} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />
                                </div>
                            </TabPanel>

                            <TabPanel>
                                <div className="mt-6">
                                    <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={handleCreateClick} />}>
                                        <SearchConditionFilter
                                            label="검색 조건"
                                            searchType={filters.searchType}
                                            keyword={filters.keyword}
                                            options={[
                                                { accessor: 'title', title: '제목' },
                                                { accessor: 'content', title: '내용' },
                                            ]}
                                            onSearchTypeChange={(value: string) => setFilters({ ...filters, searchType: value })}
                                            onKeywordChange={(value: string) => setFilters({ ...filters, keyword: value })}
                                            onKeyPress={handleKeyPress}
                                        />
                                    </SearchFilter>

                                    <DataTableWrapper columns={columns2} data={recordsData} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />
                                </div>
                            </TabPanel>

                            <TabPanel>
                                <form className="py-4">
                                    <>
                                        <div className="mb-4 flex flex-col md:flex-row md:items-center">
                                            <label className="mb-1 w-full font-medium md:mb-0 md:w-20">링크</label>
                                            <input
                                                type="text"
                                                className="form-input w-full rounded border-gray-300 md:flex-1"
                                                placeholder="표준해설서 링크"
                                                value={linkFormData?.url}
                                                onChange={(e) => setLinkFormData({ ...linkFormData, url: e.target.value })}
                                            />
                                        </div>

                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                            <CreateFormButton type="button" text="적용" onClick={() => setIsApplyModalOpen(true)} />
                                        </div>
                                    </>
                                </form>
                            </TabPanel>

                            <TabPanel>
                                <form className="py-4">
                                    <>
                                        <div className="mb-4 flex flex-col md:flex-row md:items-center">
                                            <label className="mb-1 w-full font-medium md:mb-0 md:w-20">링크</label>
                                            <input
                                                type="text"
                                                className="form-input w-full rounded border-gray-300 md:flex-1"
                                                placeholder="간행물 링크"
                                                value={linkFormData?.url}
                                                onChange={(e) => setLinkFormData({ ...linkFormData, url: e.target.value })}
                                            />
                                        </div>

                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                            <CreateFormButton type="button" text="적용" onClick={() => setIsApplyModalOpen(true)} />
                                            {/* <CreateFormButton type="button" text="적용" onClick={() => fetchUpdateRepositoryLink(linkFormData?.boardId, linkFormData?.url)} /> */}
                                        </div>
                                    </>
                                </form>
                            </TabPanel>

                            <TabPanel>
                                <form className="py-4">
                                    <>
                                        <div className="mb-4 flex flex-col md:flex-row md:items-center">
                                            <label className="mb-1 w-full font-medium md:mb-0 md:w-20">링크</label>
                                            <input
                                                type="text"
                                                className="form-input w-full rounded border-gray-300 md:flex-1"
                                                placeholder="활용맵 링크"
                                                value={linkFormData?.url}
                                                onChange={(e) => setLinkFormData({ ...linkFormData, url: e.target.value })}
                                            />
                                        </div>

                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                            <CreateFormButton type="button" text="적용" onClick={() => setIsApplyModalOpen(true)} />
                                            {/* <CreateFormButton type="button" text="적용" onClick={() => fetchUpdateRepositoryLink(linkFormData?.boardId, linkFormData?.url)} /> */}
                                        </div>
                                    </>
                                </form>
                            </TabPanel>

                            <TabPanel>
                                <form className="py-4">
                                    <>
                                        <div className="mb-4 flex flex-col md:flex-row md:items-center">
                                            <label className="mb-1 w-full font-medium md:mb-0 md:w-20">링크</label>
                                            <input
                                                type="text"
                                                className="form-input w-full rounded border-gray-300 md:flex-1"
                                                placeholder="전략맵 링크"
                                                value={linkFormData?.url}
                                                onChange={(e) => setLinkFormData({ ...linkFormData, url: e.target.value })}
                                            />
                                        </div>

                                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                            <CreateFormButton type="button" text="적용" onClick={() => setIsApplyModalOpen(true)} />
                                            {/* <CreateFormButton type="button" text="적용" onClick={() => fetchUpdateRepositoryLink(linkFormData?.boardId, linkFormData?.url)} /> */}
                                        </div>
                                    </>
                                </form>
                            </TabPanel>
                        </TabPanels>
                    </TabGroup>
                </>
            </div>

            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={handleResetForm} className="relative z-50">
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
                                <Dialog.Panel className="panel w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton handleCloseModal={handleResetForm} />

                                    <ModalTitle title={isEditing ? '자료실 수정' : '자료실 등록'} />

                                    <form onSubmit={onSubmit}>
                                        <FormField.Select
                                            className="relative z-20"
                                            label="구분"
                                            name="mainCate"
                                            value={formData.mainCate}
                                            options={mainCodeInfos.map((item) => ({
                                                label: item.codeNameKr,
                                                value: item.codeId,
                                            }))}
                                            onChange={(selectedOption) => {
                                                if (selectedOption) {
                                                    setFormData((prev) => ({
                                                        ...prev,
                                                        mainCate: Number(selectedOption),
                                                    }));
                                                    setValue('mainCate', Number(selectedOption));
                                                }
                                            }}
                                        />

                                        <FormField.Select
                                            label="세부구분"
                                            name="subCate"
                                            value={formData.subCate}
                                            options={subCodeInfos.map((item) => ({ value: item.codeId, label: item.codeNameKr }))}
                                            onChange={(selectedOption) => {
                                                if (selectedOption) {
                                                    setFormData((prev) => ({
                                                        ...prev,
                                                        subCate: Number(selectedOption),
                                                    }));
                                                    setValue('subCate', Number(selectedOption));
                                                }
                                            }}
                                            required={true}
                                            error={errors.subCate?.message}
                                        />

                                        <FormField.DatePicker
                                            label="발행일"
                                            value={formData.publishedDate}
                                            onChange={(date) => setFormData((prev) => ({ ...prev, publishedDate: date }))} 
                                        />

                                        <FormField.Input
                                            label="제목"
                                            name="title"
                                            // placeholder="제목 입력(입력폼)"
                                            value={formData.title}
                                            onChange={(e) => {
                                                setFormData((prev) => ({ ...prev, title: e.target.value }));
                                                setValue('title', e.target.value);
                                            }}
                                            error={errors.title?.message}
                                            required={true}
                                            maxLength={300}
                                        />

                                        {formData.mainCate === 366 ? (
                                            <FormField.Input
                                                label="링크"
                                                name="content"
                                                value={formData.content}
                                                onChange={(e) => {
                                                    setFormData({ ...formData, content: e.target.value });
                                                    setValue('content', e.target.value);
                                                }}
                                                required
                                                error={errors.content?.message}
                                            />
                                        ) : (
                                            <FormField.WebEditor
                                                label="내용"
                                                name="content"
                                                site="portal"
                                                value={formData.content || ''}
                                                editorConfig={{
                                                    id: 'content',
                                                    initData: formData.content || '',
                                                }}
                                                required
                                                error={errors.content?.message}
                                            />
                                        )}

                                        <FormField.FileAttachmentForm
                                            files={attachedFiles}
                                            setFiles={setAttachedFiles}
                                            // setActiveDeleteFile={setActiveDeleteFile}
                                            // handleSetFileDeleteIds={handleSetFileDeleteIds}
                                            // error={errors.files}
                                            required={false}
                                            readOnly={false}
                                        />

                                        <FormField.FileAttachmentForm
                                            label="이미지등록"
                                            files={imageFiles}
                                            setFiles={setImageFiles}
                                            // setActiveDeleteFile={setActiveDeleteFile}
                                            // handleSetFileDeleteIds={handleSetFileDeleteIds}
                                            // error={errors.imageInfos}
                                        />

                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-9">
                                            <div className="gap-5 sm:flex md:gap-9">
                                                <div className="flex w-24 shrink-0 items-center text-nowrap font-medium sm:w-20">다운로드여부</div>
                                                <label className="flex cursor-pointer items-center">
                                                    <input
                                                        type="checkbox"
                                                        className="form-checkbox hover:border-tta-bg/primary"
                                                        checked={formData.downloadFlag === 'Y'}
                                                        onChange={(e) => {
                                                            setFormData((prev) => ({
                                                                ...prev,
                                                                downloadFlag: e.target.checked ? 'Y' : 'N',
                                                            }));
                                                        }}
                                                    />
                                                    <span className="ml-2 font-normal">다운로드 허용</span>
                                                </label>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center justify-end gap-2">
                                            <ListFormButton type="button" text="취소" onClick={handleResetForm} />

                                            {isEditing ? (
                                                <UpdateFormButton type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })} />
                                            ) : (
                                                <CreateFormButton type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })} />
                                            )}
                                        </div>
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={fetchCreateRepository} type="create" />

            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={fetchUpdateRepository} type="update" />

            <CheckModal
                isOpen={isApplyModalOpen}
                onClose={() => setIsApplyModalOpen(false)}
                onConfirm={() => {
                    setIsLoading(true);
                    fetchUpdateRepositoryLink(linkFormData?.boardId, linkFormData?.url);
                    setIsApplyModalOpen(false);
                    setIsLoading(false);
                }}
                type="create"
                title="적용"
                message="적용을 진행하시겠습니까?"
            />

            <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteRepository} type="delete" />

            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default DataRoomListTable;
