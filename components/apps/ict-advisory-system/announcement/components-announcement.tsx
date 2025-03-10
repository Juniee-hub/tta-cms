'use client';

import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { Notices } from '@/types/advisorySystem/types';
import { GetNoticeResponse } from '@/types/advisorySystem/types';
import { CreateNoticeRequestDTO, UpdateNoticeRequestDTO } from '@/types/advisorySystem/parameters';
import { CreateNoticeRequestDTOSchema, CreateNoticeRequestSchema, UpdateNoticeRequestDTOSchema, UpdateNoticeRequestSchema } from '@/types/apps/ict-advisory-system/announcement/schema';
import { FormField } from '@/components/common/form/FormField';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { ButtonFilter } from '@/components/common/search/button-filter';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import RegisterButton from '@/components/common/datatable/register-button';
import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import CheckModal from '@/components/common/modal/check-modal';
import { UnderlineButton } from '@/components/common/datatable/button';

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
    const [activeDeleteFile, setActiveDeleteFile] = useState<boolean>(false);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 50,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            width: 200,
            textAlign: 'left',
            render: (row) => <UnderlineButton onClick={() => handleRowClick(row)} text={row.title as ReactNode} />,
        },
        {
            accessor: 'creator',
            title: '작성자',
            width: 75,
            textAlign: 'center',
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 75,
            textAlign: 'center',
            render: (row) => <div>{row.createdDate.split('T')[0]}</div>,
        },
        {
            accessor: 'potShowFlag',
            title: '게시여부',
            width: 75,
            textAlign: 'center',
        },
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

    const handleReset = () => {
        const resetFilters = {
            searchType: cols[0].accessor,
            keyword: '',
        };
        setFilters(resetFilters);
        fixedFilter = defaultFilter;
        setPage(1);
        fetchGetNotices();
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
            setFormData({ ...response, deleteFileIds: [], showFlag: '' });
            setIsEdit(true);
            setModal(true);
            setFiles(response.fileInfoResDTOs? response.fileInfoResDTOs : [] );

            setValue("boardId", response.boardId);
            setValue("title", response.title);
            setValue("showFlag", response.showFlag);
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
            deleteFileIds: formData.deleteFileIds,
            showFlag: formData.showFlag,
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

        setIsDeleteModalOpen(false);

        const request = {
            boardId: formData.boardId,
        };

        try {
            const response = await postDeleteNotice(request);
            setIsDeleteModalOpen(false);
            fetchDeleteNotice();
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
        handleResetForm();
        setIsAnswerEditing(true);
    };

    const handleResetForm = () => {
        setFormData(defaultFormData);
        setFiles([]);
        setIsEdit(false);
    };

    const handleFileDelete = (fileId: number) => {
        setFormData((prev) => ({
            ...prev,
            fileInfoResDTOs: prev.fileInfoResDTOs.filter((file) => file.fileId !== fileId),
            deleteFileIds: [...prev.deleteFileIds, fileId],
        }));

        const updatedFiles = files.filter((file) => file.fileId !== fileId);
        setFiles(updatedFiles);

        setValue('files', updatedFiles);

        console.log('Updated deleteFileIds:', formData.deleteFileIds);
    };

    useEffect(() => {
        fetchGetNotices();
    }, [page, pageSize]);

    useEffect(() => {
        console.log(files);
    }, [files]);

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
        setIsAnswerEditing(false);
        setTimeout(() => {
            handleResetForm();
            setFiles([]);
            setActiveDeleteFile(false);
            setIsEdit(false);
            reset({});
        }, 100);
    };


    useEffect(() => {
        console.log('Validation Errors:', errors);
    }, [errors]);

    return (
        <div className="panel mt-6">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilter}>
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
                        placeholder="분류코드명 검색어 입력"
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <RegisterButton onClick={handleRegisterClick} />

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
                                            handleCloseModal={() => {
                                                setModal(false);
                                                handleResetForm();
                                            }}
                                        />
                                        <ModalTitle title="공지사항 세부 사항" />

                                        <form onSubmit={onSubmit}>
                                            <FormField.Input
                                                label="제목"
                                                id="title"
                                                value={formData.title}
                                                count={false}
                                                placeholder="공지사항 제목"
                                                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                                                required
                                                error={errors.title?.message}
                                            />

                                            <FormField.DatePicker
                                                label="등록일"
                                                value={formData.createdDate ? formData.createdDate.split('T')[0] : ''}
                                                onChange={() => {}}
                                                readOnly
                                            />

                                            <FormField.Radio
                                                label="게시 여부"
                                                name="showFlag"
                                                options={[
                                                    { label: '활성화', value: 'Y' },
                                                    { label: '비활성화', value: 'N' },
                                                ]}
                                                value={formData.showFlag as 'Y' | 'N'}
                                                onChange={(value) => {
                                                    setFormData((prev) => ({ ...prev, showFlag: value }));
                                                    setValue('showFlag', value);
                                                }}
                                                error={errors.showFlag?.message}
                                            />

                                            <FormField.WebEditor
                                                label="공지사항 상세"
                                                id="content"
                                                value={formData.content}
                                                onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
                                                site="cnsut"
                                                editorConfig={{
                                                    id: 'content',
                                                    initData: formData.content,
                                                }}
                                            />

                                            <FormField.FileAttachmentForm
                                                label="첨부파일"
                                                files={files}
                                                setFiles={setFiles}
                                                activeDeleteFile={activeDeleteFile}
                                                setActiveDeleteFile={setActiveDeleteFile}
                                                handleSetFileDeleteIds={handleFileDelete}
                                                required={true}
                                            />

                                            <div className="mt-4 flex items-center justify-end gap-2">
                                                <ListFormButton
                                                    type="button"
                                                    text="목록"
                                                    onClick={() => {
                                                        setModal(false);
                                                    }}
                                                />
                                                <DeleteFormButton type="button" onClick={() => setIsDeleteModalOpen(true)} />
                                                <UpdateFormButton type="submit" />
                                            </div>
                                        </form>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <Transition appear show={isAnswerEditing} as={Fragment}>
                    <Dialog
                        as="div"
                        open={isAnswerEditing}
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 py-6 text-black dark:text-white-dark md:px-10 lg:px-20">
                                        <ModalCloseButton
                                            handleCloseModal={() => {
                                                setIsAnswerEditing(false);
                                                handleResetForm();
                                            }}
                                        />
                                        <ModalTitle title="공지사항 등록" />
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

                                            <FormField.Radio
                                                label="게시 여부"
                                                name="showFlag"
                                                options={[
                                                    { label: '활성화', value: 'Y' },
                                                    { label: '비활성화', value: 'N' },
                                                ]}
                                                value={formData.showFlag as 'Y' | 'N'}
                                                onChange={(value: 'Y' | 'N') => {
                                                    setFormData((prev) => {
                                                        if (!prev) return prev;
                                                        return {
                                                            ...prev,
                                                            showFlag: value,
                                                        };
                                                    });
                                                    setValue('showFlag', value);
                                                }}
                                                error={errors.showFlag?.message}
                                            />

                                            <FormField.WebEditor
                                                label="공지사항 상세"
                                                id="content"
                                                value={formData.content}
                                                onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
                                                site="cnsut"
                                                editorConfig={{
                                                    id: 'content',
                                                    initData: formData.content,
                                                }}
                                            />

                                            <FormField.FileAttachmentForm
                                                label="첨부파일"
                                                files={files}
                                                setFiles={setFiles}
                                                activeDeleteFile={activeDeleteFile}
                                                setActiveDeleteFile={setActiveDeleteFile}
                                                handleSetFileDeleteIds={handleFileDelete}
                                                required={true}
                                            />

                                            <div className="mt-4 flex items-center justify-end gap-2">
                                                <ListFormButton
                                                    type="button"
                                                    text="취소"
                                                    onClick={() => {
                                                        setIsAnswerEditing(false);
                                                        handleResetForm();
                                                    }}
                                                />
                                                <CreateFormButton type="submit" text="등록" />
                                            </div>
                                        </form>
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
