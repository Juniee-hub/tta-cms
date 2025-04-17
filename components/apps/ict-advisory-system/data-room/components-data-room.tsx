'use client';

import { EditButton, DeleteButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { UpdateRepositoryRequestDTO } from '@/types/advisorySystem/parameters';
import { DataRoom, GetCodeInfosResponse, GetDataRoomDetailResponse, GetRepositoryLinkResponse } from '@/types/advisorySystem/types';
import { CreateRepositoryRequestDTOSchema, CreateRepositoryRequestSchema, UpdateRepositoryRequestDTOSchema, UpdateRepositoryRequestSchema } from '@/types/apps/ict-advisory-system/data-room/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import LoadingDialog from '@/components/common/form/Loading';
import DataRoomForm from '@/components/common/form/data-room/data-room-form';
import { IconSelector } from '@/components/common/icon/icon-selector';

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'content', title: '내용' },
];

const defaultFormData: GetDataRoomDetailResponse & UpdateRepositoryRequestDTO = {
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

    const [formData, setFormData] = useState<GetDataRoomDetailResponse & UpdateRepositoryRequestDTO>(defaultFormData);

    const [subCateId, setSubCateId] = useState<number | null>(null);

    const [mainCodeInfos, setMainCodeInfos] = useState<GetCodeInfosResponse>([]);

    const [subCodeInfos, setSubCodeInfos] = useState<GetCodeInfosResponse>([]);

    const [files, setFiles] = useState<any>([]);
    const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
    const [imageFiles, setImageFiles] = useState<File[]>([]);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);

    const { postGetDataRoom, postGetDataRoomDetail, postGetCodeInfos, postCreateRepository, postUpdateRepository, postDeleteRepository } = useApiAdvisorySystem();

    const [filters, setFilters] = useState(defaultFilters);
    const [resetfilters, setResetfilters] = useState(false);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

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
                return row.files && row.files.length > 0 ? <IconSelector filename=".default" className="!mx-auto" height={16} width={16} /> : null;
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
            mainCate: null,
            subCate: null,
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
                setMainCodeInfos(response.filter((item) => item.codeId === 366 || item.codeId === 367));
            } else {
                setSubCodeInfos(response);
            }
            return response;
        } catch (error) {
            console.log(error, 'error');
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchGetDataRoom();
        fetchGetCodeInfos(365, 'main');
    }, []);
    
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

    const handleSetFileDeleteIds = (fileId: number) => {
        
        // 파일 ID를 deleteFileIds 배열에 추가
        setDeleteFileIds([...deleteFileIds, fileId]);
        
        // 파일 ID에 해당하는 파일을 UI에서 제거
        // 첨부파일 필터링
        const updatedAttachedFiles = attachedFiles.filter((file: any) => {
            // fileId가 있는 경우 fileId로 비교
            if (file.fileId) {
                return file.fileId !== fileId;
            }
            // imageApi가 있는 경우 imageApi의 마지막 부분과 비교
            if (file.imageApi) {
                const imageApiId = file.imageApi.split('/').pop();
                return imageApiId !== fileId.toString();
            }
            // mgnFileId가 있는 경우 mgnFileId로 비교
            if (file.mgnFileId) {
                return file.mgnFileId !== fileId;
            }
            // 위 조건에 해당하지 않으면 유지
            return true;
        });
        setAttachedFiles(updatedAttachedFiles);
        
        // 이미지 파일 필터링
        const updatedImageFiles = imageFiles.filter((file: any) => {
            // fileId가 있는 경우 fileId로 비교
            if (file.fileId) {
                return file.fileId !== fileId;
            }
            // imageApi가 있는 경우 imageApi의 마지막 부분과 비교
            if (file.imageApi) {
                const imageApiId = file.imageApi.split('/').pop();
                return imageApiId !== fileId.toString();
            }
            // mgnFileId가 있는 경우 mgnFileId로 비교
            if (file.mgnFileId) {
                return file.mgnFileId !== fileId;
            }
            // 위 조건에 해당하지 않으면 유지
            return true;
        });
        setImageFiles(updatedImageFiles);
        
        // files 상태 업데이트 (첨부파일과 이미지 파일 모두 포함)
        setFiles([...updatedAttachedFiles, ...updatedImageFiles]);
    };

    const handleResetForm = () => {
        setModal(false);
        setFormData({
            ...defaultFormData,
            mainCate: 0,
        });
        reset(defaultFormData as any);
        setFiles([]);
        setAttachedFiles([]);
        setImageFiles([]);
        setIsEditing(false);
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
        setSubCateId(null);
        formData.content = '';
        formData.subCate = 0;

        setValue("content", '');
        setValue("subCate", 0);
        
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
        <div className="panel mt-6">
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

            <DataRoomForm
                title=""
                modal={modal}
                formData={formData}
                setFormData={setFormData}
                isEdit={isEditing}
                handleReset={handleResetForm}
                onSubmit={onSubmit}
                setValue={setValue}
                errors={errors}
                files={attachedFiles}
                setFiles={setAttachedFiles}
                imageFiles={imageFiles}
                setImageFiles={setImageFiles}

                // 삭제 파일 처리
                activeDeleteFile={activeDeleteFile}
                setActiveDeleteFile={setActiveDeleteFile}
                handleSetFileDeleteIds={handleSetFileDeleteIds}

                showMainCategory={true}
                showSubCategory={true}
                mainCodeInfos={mainCodeInfos}
                subCodeInfos={subCodeInfos}
                showDownloadFlag={true}
                readOnly={false}
                showPotShowFlag={false}
                siteCodeId={4}
                webEditorParameterName="content"
            />

            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={fetchCreateRepository} type="create" />

            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={fetchUpdateRepository} type="update" />

            <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteRepository} type="delete" />

            <LoadingDialog isLoading={isLoading} />
        
        </div>
    );
};

export default DataRoomListTable;
