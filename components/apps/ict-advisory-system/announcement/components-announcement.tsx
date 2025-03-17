'use client';

import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { UnderlineButton, DeleteButton, EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import { ButtonFilter } from '@/components/common/search/button-filter';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { CreateNoticeRequestDTO, UpdateNoticeRequestDTO } from '@/types/advisorySystem/parameters';
import { GetNoticeResponse, Notices } from '@/types/advisorySystem/types';
import { CreateNoticeRequestDTOSchema, CreateNoticeRequestSchema, UpdateNoticeRequestDTOSchema, UpdateNoticeRequestSchema } from '@/types/apps/ict-advisory-system/announcement/schema';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import { rest } from 'lodash';
const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'content', title: '내용' },
];

const defaultFormData: GetNoticeResponse & UpdateNoticeRequestDTO & CreateNoticeRequestDTO = {
    boardId: 0,
    title: '',
    content: '',
    creator: '',
    updater: '',
    createdDate: new Date().toISOString(),
    updatedDate: new Date().toISOString(),
    fileInfoResDTOs: [],
    deleteFileIds: [],
    showFlag: 'Y',
    potShowFlag: 'Y',
};

const defaultFilter = {
    searchType: cols[0].accessor,
    keyword: '',
};

let fixedFilter = defaultFilter;

const AnnouncementListTable = () => {
    const { postGetNotices, postGetNotice, postCreateNotice, postUpdateNotice, postDeleteNotice } = useApiAdvisorySystem();

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<Notices[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilter);
    
    const [modal, setModal] = useState(false);
    const [isAnswerEditing, setIsAnswerEditing] = useState(false);
    
    const [formData, setFormData] = useState<GetNoticeResponse & UpdateNoticeRequestDTO>(defaultFormData);
    const [isEdit, setIsEdit] = useState(false);

    const [files, setFiles] = useState<File[]>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const [selectedNotice, setSelectedNotice] = useState<number|null>(null);

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            width: 350,
            textAlign: 'left',
            render: (row) => {
                return <div className="whitespace-pre-wrap break-words">{row.title}</div>;
            },
        },
        {
            accessor: 'creator',
            title: '작성자',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 150,
            textAlign: 'center',
            render: (row) => <div>{row.createdDate.split('T')[0]}</div>,
        },
        {
            accessor: 'potShowFlag',
            title: '게시여부',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className='flex items-center justify-center gap-2'>
                <DeleteButton onClick={() => {
                    setSelectedNotice(row.boardId);
                    setIsDeleteModalOpen(true);
                }} text="삭제" />
                <EditButton onClick={() => handleRowClick(row)} text="수정" />
            </div>,
        }
    ] as DataTableColumn<Notices>[];

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<UpdateNoticeRequestDTOSchema | CreateNoticeRequestDTOSchema>({
        resolver: zodResolver(isEdit ? (UpdateNoticeRequestSchema as any) : (CreateNoticeRequestSchema as any)),
        defaultValues: {
            ...defaultFormData,
            files: [],
        },
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(async (data) => {

        if (isEdit) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    }, (errors) => {
        console.log('errors', errors);
        console.log('formData', formData);
    });

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSetFileDeleteIds = (fileId: number) => {
        setDeleteFileIds([...deleteFileIds, fileId]);
        setFiles((prevFiles) => prevFiles.filter((file: any) => file.fileId !== fileId));
    };

    const handleReset = () => {
        const resetFilters = {
            searchType: cols[0].accessor,
            keyword: '',
        };
        setFiles([]);
        setDeleteFileIds([]);
        setFilters(resetFilters);
        fixedFilter = defaultFilter;
        setPage(1);
        fetchGetNotices();
        reset();
    };

    const fetchGetNotices = async () => {
        const request = {
            keyword: fixedFilter.keyword,
            searchType: fixedFilter.searchType,
        };

        try {
            const response = await postGetNotices(request, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching notices:', error);
        }
    };

    const fetchGetNotice = async (boardId: number) => {
        try {
            const response = await postGetNotice({ boardId });
            setFormData({ ...response, deleteFileIds: [], showFlag: response.potShowFlag });
            reset({ ...response, deleteFileIds: [], showFlag: response.potShowFlag, files: response?.fileInfoResDTOs });
            setFiles(response?.fileInfoResDTOs?.map(({ fileName, fileId }) => Object.assign({ fileId, fileName })) || []);
            setIsEdit(true);
            setModal(true);
            setFiles(response.fileInfoResDTOs? response.fileInfoResDTOs : [] );

            setValue("boardId", response.boardId);
            setValue("title", response.title);
            setValue("showFlag", response.potShowFlag);
            // setValue('files', response.fileInfoResDTOs);
        } catch (error) {
            console.error('Error fetching notice:', error);
        }
    };

    const fetchCreateNotice = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        setIsCreateModalOpen(false);

        const request = {
            title: formData.title,
            content: formData.content,
            showFlag: formData.showFlag,
        };

        try {
            const response = await postCreateNotice(files, request);
            setIsCreateModalOpen(false);
            fetchGetNotices();
        } catch (error) {
            console.error('Error updating notice:', error);
        }
        setModal(false);
        setIsAnswerEditing(false);
        handleResetForm();
    };

    const fetchUpdateNotice = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        setIsUpdateModalOpen(false);

        const request = {
            boardId: formData.boardId,
            title: formData.title,
            content: formData.content,
            deleteFileIds: deleteFileIds,
            potShowFlag: formData.showFlag,
        };

        try {
            const response = await postUpdateNotice(files, request);
            setIsUpdateModalOpen(false);
            fetchGetNotices();
        } catch (error) {
            console.error('Error updating notice:', error);
        }
        setModal(false);
        handleResetForm();
    };

    const fetchDeleteNotice = async () => {
        if (!selectedNotice) return;

        setIsDeleteModalOpen(false);

        const request = {
            boardId: selectedNotice,
        };

        try {
            const response = await postDeleteNotice(request);
            setIsDeleteModalOpen(false);
            // fetchDeleteNotice();
            fetchGetNotices();
        } catch (error) {
            console.error('Error deleting notice:', error);
        }
        setModal(false);
        handleResetForm();
    };

    const handleRowClick = (rowData) => {
        fetchGetNotice(rowData.boardId);
        // setIsEdit(true);
        // setModal(true);
    };

    const handleRegisterClick = () => {
        setModal(true);
        setIsEdit(false);
        handleResetForm();
        reset(defaultFormData);
    };

    const handleResetForm = () => {
        setFormData(defaultFormData);
        setFiles([]);
        setDeleteFileIds([]);
        setIsEdit(false);
        reset(defaultFormData);
    };

    useEffect(() => {
        fetchGetNotices();
    }, [page, pageSize]);

    const handleSearch = () => {
        fixedFilter = {
            searchType: filters.searchType,
            keyword: filters.keyword,
        };

        if (page === 1) {
            fetchGetNotices();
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
        setFilters(defaultFilter);
        fixedFilter = { ...defaultFilter };
        setPage(1);
        fetchGetNotices();
    };

    const handleCloseModal = () => {
        setModal(false);
        setTimeout(() => {
            handleResetForm();
        }, 200);
    };

    return (
        <div className="panel mt-0">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilter} additionalComponent={<RegisterButton onClick={handleRegisterClick} />}>
                    <ButtonFilter
                        label="허용/차단"
                        value={filters.searchType}
                        options={[
                            { label: '제목', value: 'title' },
                            { label: '내용', value: 'content' },
                        ]}
                        onChange={(value: string) => setFilters({ ...filters, searchType: value })}
                    />

                    <TextFilter
                        label="분류코드명"
                        value={filters.keyword}
                        onChange={(value) => setFilters({ ...filters, keyword: value })}
                        placeholder="검색어 입력"
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <DataTableWrapper columns={columns} data={recordsData} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />

                <Transition appear show={modal} as={Fragment}>
                    <Dialog
                        as="div"
                        open={modal}
                        onClose={handleCloseModal}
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton
                                            handleCloseModal={handleCloseModal}
                                        />
                                        <ModalTitle title={isEdit ? '공지사항 세부 사항' : '공지사항 등록'} />

                                        <div className="pt-4">
                                            <form onSubmit={onSubmit}>
                                                <FormField.Input
                                                    label="제목"
                                                    id="title"
                                                    value={formData.title}
                                                    placeholder="공지사항 제목"
                                                    onChange={(e) => {
                                                        handleInputChange(e);
                                                        setValue('title', e.target.value);
                                                    }}
                                                    required
                                                    maxLength={100}
                                                    error={errors.title?.message}
                                                />
                                                {isEdit && (
                                                    <div className="mb-4 items-center gap-4 sm:flex ">
                                                        <FormField.Input label="등록일" id="createdDate" value={formData.createdDate ? formData.createdDate.split('T')[0] : ''} readOnly />
                                                        <FormField.Input label="등록일" id="creator" value={formData.creator} readOnly />
                                                    </div>
                                                )}

                                                <FormField.Radio
                                                    label="게시 여부"
                                                    name="potShowFlag"
                                                    options={[
                                                        { label: '활성화', value: 'Y' },
                                                        { label: '비활성화', value: 'N' },
                                                    ]}
                                                    value={formData.showFlag as 'Y' | 'N'}
                                                    onChange={(value) => setFormData((prev) => ({ ...prev, showFlag: value }))}
                                                    error={errors.showFlag?.message}
                                                />

                                                <FormField.WebEditor
                                                    label="공지사항 상세"
                                                    site="cnsut"
                                                    name="content"
                                                    value={formData.content || ''}
                                                    editorConfig={{
                                                        id: 'content',
                                                        initData: formData.content || '',
                                                    }}
                                                    required
                                                    error={errors.content?.message}
                                                    setValue={setValue}
                                                />

                                                <FormField.FileAttachmentForm
                                                    files={files}
                                                    setFiles={setFiles}
                                                    activeDeleteFile={activeDeleteFile}
                                                    setActiveDeleteFile={setActiveDeleteFile}
                                                    handleSetFileDeleteIds={handleSetFileDeleteIds}
                                                    // error={errors.files?.message}
                                                    // required={true}
                                                    accept="*.*"
                                                    register={register}
                                                    setValue={setValue}
                                                />

                                                <div className="mt-4 flex items-center justify-end gap-2">
                                                    <ListFormButton
                                                        type="button"
                                                        text="목록"
                                                        onClick={() => {
                                                            setModal(false);
                                                        }}
                                                    />
                                                    {/* {isEdit && <DeleteFormButton type="button" onClick={() => setIsDeleteModalOpen(true)} />} */}
                                                    {isEdit ? <UpdateFormButton type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })}/> :
                                                     <CreateFormButton type="submit" text="저장" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })}/>}
                                                </div>
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={fetchCreateNotice} type="create" />

                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={fetchUpdateNotice} type="update" />

                <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={fetchDeleteNotice} type="delete" />
            </>
        </div>
    );
};

export default AnnouncementListTable;
