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
    const [isEditMode, setIsEditMode] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [formData, setFormData] = useState(defaultFormData);
    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState({
        keyword: '',
    });
    const [isCreateCheckModal, setIsCreateCheckModal] = useState(false);
    const [isUpdateCheckModal, setIsUpdateCheckModal] = useState(false);
    const [isDeleteCheckModal, setIsDeleteCheckModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    
    const [isBoardId, setIsBoardId] = useState(0);
    
    const defaultFilters = {
        keyword: '',
    };

    let fixedFilters = {
        keyword: '',
    };

    const fetchFAQsdata = async () => {
        let reqDTO = {
            title: fixedFilters.keyword,
        };

        try {
            const response = await postGetFAQs(reqDTO, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching FAQs:', error);
        }
    };

    const fetchFAQdata = async (rowData: FAQs) => {
        const reqDTO = {
            boardId: rowData.boardId,
        };

        try {
            const response = await postGetFAQ(reqDTO);
            setFormData(response);
        } catch (error) {
            setFormData(defaultFormData);
            console.error('Error fetching FAQ:', error);
        }
        setModal(true);
    };

    useEffect(() => {
        fetchFAQsdata();
    }, [page, pageSize]);

    const handleRegisterClick = () => {
        setIsEditMode(false);
        setModal(true);
        setFormData(defaultFormData);
        setSelectedDate(new Date());
    };

    const handleRowClick = (rowData: FAQs) => {
        setIsEditMode(true);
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
            console.error(error);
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
            console.error(error);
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
            console.error(error);
        }
        setModal(false);
        setIsLoading(false);
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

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
        setResetfilters(true);
        setPage(1);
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
            title: <div style={{ textAlign: 'center' }}>제목</div>,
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
            title: '작성일',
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
                    <Dialog as="div" open={modal} onClose={() => setModal(false)}>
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
                                        <ModalCloseButton handleCloseModal={() => setModal(false)} />
                                        <div className="">
                                            <ModalTitle title={isEditMode ? `FAQ 수정` : 'FAQ 등록'} />
                                            <div>
                                                <FormField.Input
                                                    label="제목"
                                                    id="title"
                                                    value={formData.title}
                                                    maxLength={300}
                                                    // placeholder="FAQ 질문 입력 (입력폼)"
                                                    onChange={(e) => {
                                                        setFormData({ ...formData, title: e.target.value });
                                                    }}
                                                    // readOnly={isEditMode}
                                                    // count={!isEditMode}
                                                />

                                                {isEditMode && (
                                                    <FormField.Input
                                                        label="작성자"
                                                        id="updater"
                                                        value={formData.updater}
                                                        // maxLength={100}
                                                        // placeholder="관리자"
                                                        onChange={(e) => setFormData({ ...formData, updater: e.target.value })}
                                                        readOnly={isEditMode}
                                                        count={!isEditMode}
                                                    />
                                                )}

                                                <FormField.DatePicker
                                                    label="등록일"
                                                    value={selectedDate ? selectedDate.toISOString() : ''}
                                                    onChange={(dateString) => setSelectedDate(new Date(dateString))}
                                                />

                                                <FormField.WebEditor
                                                    label="내용"
                                                    id="content"
                                                    site="cnsut"
                                                    value={formData.content || ''}
                                                    editorConfig={{
                                                        id: 'content',
                                                        initData: formData.content || '',
                                                    }}
                                                    // required
                                                />
{/* 
                                                <FormField.TextArea
                                                    label="내용"
                                                    id="content"
                                                    value={formData.content || ''}
                                                    maxLength={300}
                                                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                                    placeholder="공지 직접입력 시 사용, 웹 에디터"
                                                /> */}

                                                {/* <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                <button type="button" className="btn btn-primary text-nowrap text-white">
                                                    첨부파일 업로드
                                                </button> */}

                                                <div className="mt-6 flex items-center justify-end gap-2">
                                                    <ListFormButton type="button" text="목록" onClick={() => setModal(false)} />
                                                    {isEditMode ? 
                                                        <UpdateFormButton type="button" onClick={() => setIsUpdateCheckModal(true)} /> : 
                                                        <CreateFormButton type="button" onClick={() => setIsCreateCheckModal(true)} />
                                                    }
                                                </div>
                                            </div>
                                        </div>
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
