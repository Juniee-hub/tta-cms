'use client';

import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { toast, useToast } from '@/hooks/use-toast';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { FAQs } from '@/types/advisorySystem/types';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { FormField } from '@/components/common/form/FormField';
import RegisterButton from '@/components/common/datatable/register-button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton, UnderlineButton } from '@/components/common/datatable/button';
import { DataTableColumn } from 'mantine-datatable';
import CheckModal from '@/components/common/modal/check-modal';
import LoadingDialog from '@/components/common/form/Loading';
import { CreateCmsFaqRequestDTO, UpdateCmsFaqRequestDTO, CreateCmsFaqSchema, UpdateCmsFaqSchema } from '@/types/apps/ict-advisory-system/FAQ/schema';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { handleUpdateContent } from '@/components/common/validation/web-editor';

const cols = [{ accessor: 'title', title: '제목' }];

const defaultFormData = {
    boardId: 0,
    title: '',
    content: '',
    creator: '',
    updater: '',
    createdDate: '',
    updatedDate: '',
};
    
const defaultFilters = {
    keyword: '',
};

let fixedFilters = defaultFilters;

const FAQListTable = () => {
    const { toast } = useToast();
    const { postGetFAQs, postCreateFAQs, postUpdateFAQs, postDeleteFAQs, postGetFAQ } = useApiAdvisorySystem();
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [recordsData, setRecordsData] = useState<FAQs[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [search, setSearch] = useState('');
    const [modal, setModal] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [formData, setFormData] = useState(defaultFormData);
    const [filters, setFilters] = useState({
        keyword: '',
    });
    const [isCreateCheckModal, setIsCreateCheckModal] = useState(false);
    const [isUpdateCheckModal, setIsUpdateCheckModal] = useState(false);
    const [isDeleteCheckModal, setIsDeleteCheckModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    
    const [isBoardId, setIsBoardId] = useState(0);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreateCmsFaqRequestDTO | UpdateCmsFaqRequestDTO>({
        resolver: zodResolver(isEdit ? (UpdateCmsFaqSchema as any) : (CreateCmsFaqSchema as any)),
        defaultValues: {
            ...defaultFormData,
        },
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(
        async (data) => {
            if (isEdit) {
                setIsUpdateCheckModal(true);
            } else {
                setIsCreateCheckModal(true);
            }
        },
        (errors) => {
            console.log('errors', errors);
            console.log('formData', formData);
        }
    );


    const fetchFAQsdata = async () => {
        let reqDTO = {
            title: fixedFilters.keyword,
        };

        try {
            const response = await postGetFAQs(reqDTO, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error fetching FAQs:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchFAQsdata();
    }, []);

    const fetchFAQdata = async (rowData: FAQs) => {
        const reqDTO = {
            boardId: rowData.boardId,
        };

        try {
            const response = await postGetFAQ(reqDTO);
            setFormData(response);
            reset(response);
        } catch (error) {
            setFormData(defaultFormData);
            console.log('Error fetching FAQ:', error);
        }
        setModal(true);
    };

    useEffect(() => {
        fetchFAQsdata();
    }, [page, pageSize]);

    const handleRegisterClick = () => {
        setIsEdit(false);
        setModal(true);
        setFormData(defaultFormData);
        setSelectedDate(new Date());
    };

    const handleRowClick = (rowData: FAQs) => {
        setIsEdit(true);
        fetchFAQdata(rowData);
        setSelectedDate(new Date(rowData.createdDate));
    };

    const handleCreateFAQs = async () => {
        setIsCreateCheckModal(false);
        setIsLoading(true);

        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request = {
            title: formData.title,
            content: formData.content,
        };

        try {
            await postCreateFAQs(request);
            fetchFAQsdata();
            toast({
                title: 'FAQs 등록이 완료되었습니다.',
            });
        } catch (error) {
            toast({
                title: '등록 중 오류가 발생했습니다.',
            });
            console.log(error);
        }

        setModal(false);
        setIsLoading(false);
    };

    const handleUpdateFAQs = async () => {
        setIsUpdateCheckModal(false);
        setIsLoading(true);

        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const request = {
            boardId: formData.boardId,
            title: formData.title,
            content: formData.content,
        };

        try {
            await postUpdateFAQs(request);
            fetchFAQsdata();
            toast({
                title: 'FAQs 수정이 완료되었습니다.',
            });
        } catch (error) {
            toast({
                title: '수정 중 오류가 발생했습니다.',
            });
            console.log(error);
        }
        setModal(false);
        setIsLoading(false);
    };

    const handleDeleteFAQs = async () => {
        setIsDeleteCheckModal(false);
        setIsLoading(true);

        const request = {
            boardId: isBoardId,
        };
        
        try {
            await postDeleteFAQs(request);
            fetchFAQsdata();
            toast({
                title: 'FAQs 삭제가 완료되었습니다.',
            });
        } catch (error) {
            toast({
                title: '삭제 중 오류가 발생했습니다.',
            });
            console.log(error);
        }
        setModal(false);
        setIsLoading(false);
    };

    const handleSearch = () => {
        fixedFilters = {
            keyword: filters.keyword,
        };

        if (page === 1) {
            fetchFAQsdata();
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
    };

    const handleCloseModal = () => {
        setModal(false);
        setIsEdit(false);
        setFormData(defaultFormData);
        setSelectedDate(new Date());
        reset(defaultFormData);
    };

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>질문</div>,
            width: 350,
            textAlign: 'left',
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep">
                    {row.title as ReactNode}
                </div>
                // <UnderlineButton onClick={() => handleRowClick(row)} className="text-left" text={row.title as ReactNode} />
            ),
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 150,
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'viewCount',
            title: '조회수',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton text="삭제" onClick={() => {
                        setIsBoardId(row.boardId);
                        setIsDeleteCheckModal(true);
                    }} />
                    <EditButton  text='수정' onClick={() => handleRowClick(row)} />
                </div>
            ),
        },
        // {
        //     accessor: 'attachment',
        //     title: '첨부파일',
        //     width: 75,
        //     textAlign: 'center',
        //     render: (row) => {
        //         return row.files && row.files.length > 0 ? (
        //             <IconPdf className="!mx-auto" />
        //         ) : null;
        //     },
        // },
    ] as DataTableColumn<FAQs>[];

    return (
        <div className="panel mt-0">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={handleRegisterClick} />}>
                    <SearchConditionFilter
                        searchType={filters.keyword}
                        keyword={filters.keyword}
                        options={cols}
                        onSearchTypeChange={(value) => setFilters({ ...filters, keyword: value })}
                        onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                        onKeyPress={handleKeyPress}
                    />
                </SearchFilter>

                <DataTableWrapper columns={columns} data={recordsData} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />

                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={handleCloseModal}>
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
                                        <ModalCloseButton handleCloseModal={handleCloseModal} />
                                        <ModalTitle title={isEdit ? `FAQ 수정` : 'FAQ 등록'} />
                                        <form onSubmit={onSubmit}>
                                            <FormField.Input
                                                label="Q 질문"
                                                id="title"
                                                value={formData.title}
                                                maxLength={300}
                                                onChange={(e) => {
                                                    setFormData({ ...formData, title: e.target.value });
                                                    setValue('title', e.target.value);
                                                }}
                                                required
                                                error={errors.title?.message}
                                            />

                                            {isEdit && (
                                                <FormField.Input
                                                    label="작성자 ID"
                                                    id="updater"
                                                    value={formData.updater}
                                                    onChange={(e) => setFormData({ ...formData, updater: e.target.value })}
                                                    readOnly={isEdit}
                                                    count={!isEdit}
                                                />
                                            )}

                                            <FormField.DatePicker
                                                label="등록일"
                                                value={selectedDate ? selectedDate.toISOString() : ''}
                                                onChange={(dateString) => {
                                                    setSelectedDate(new Date(dateString));
                                                }}
                                                disabled
                                                readOnly
                                                required
                                            />

                                            <FormField.WebEditor
                                                label="A 답변"
                                                id="content"
                                                site="cnsut"
                                                value={formData.content || ''}
                                                editorConfig={{
                                                    id: 'content',
                                                    initData: formData.content || '',
                                                }}
                                                required
                                                error={errors.content?.message}
                                            />

                                            <div className="mt-6 flex items-center justify-end gap-2">
                                                <ListFormButton type="button" text="목록" onClick={handleCloseModal} />
                                                {isEdit ? 
                                                    <UpdateFormButton type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })} /> : 
                                                    <CreateFormButton type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })} />
                                                }
                                            </div>
                                        </form>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal
                    isOpen={isCreateCheckModal}
                    onClose={() => setIsCreateCheckModal(false)}
                    onConfirm={handleCreateFAQs}
                    type="create"
                />

                <CheckModal
                    isOpen={isUpdateCheckModal}
                    onClose={() => setIsUpdateCheckModal(false)}
                    onConfirm={handleUpdateFAQs}
                    type="update"
                />

                <CheckModal
                    isOpen={isDeleteCheckModal}
                    onClose={() => setIsDeleteCheckModal(false)}
                    onConfirm={handleDeleteFAQs}
                    type="delete"
                />

                <LoadingDialog isLoading={isLoading} />
            </>
        </div>
    );
};

export default FAQListTable;
