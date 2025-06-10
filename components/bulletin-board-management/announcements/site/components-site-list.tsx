'use client';

import { Fragment, useEffect, useState } from 'react';
import { useApiPortals } from '@/services/portals';
import { GetBoardsItem } from '@/types/portals/types';
import { CreateBoardRequest, UpdateBoardRequest, DeleteBoardRequest, UpdateBoardShowFlagRequest } from '@/types/parameters';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { DataTableColumn } from 'mantine-datatable';
import { CreateFormButton, PreviouslyButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import RegisterButton from '@/components/common/datatable/register-button';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { DeleteButton } from '@/components/common/datatable/button';
import { EditButton } from '@/components/common/datatable/button';
import { ModalTitle } from '@/components/common/title/modal-title';
import { ModalCloseButton } from '@/components/common/title/modal-title';
import { Dialog } from '@headlessui/react';
import { Transition } from '@headlessui/react';
import CheckModal from '@/components/common/modal/check-modal';
import { FormField } from '@/components/common/form/FormField';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnnouncementFormSchema, AnnouncementFormType, AnnouncementUpdateFormSchema, AnnouncementUpdateFormType } from '@/types/bulletin-board/schema';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import { IconSelector } from '@/components/common/icon/icon-selector';
import LoadingDialog from '@/components/common/form/Loading';
import { boardType } from '@/components/bulletin-board-management/announcements/components-announcements-list';
import { useRouter } from 'next/navigation';

type SiteProp = {
    siteCodeId: number;
    title: string;
};

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'creator', title: '작성자 ID' },
    { accessor: 'creatorNm', title: '작성자명' },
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
    const defaultParams = {
        turn: '',
        title: '',
        creator: '',
        siteCodeId: siteCodeId,
        boardType: 12,
        content: '',
        faqClass: null,
        processStatus: null,
        secretFlag: 'N' as 'Y' | 'N',
        potShowFlag: 'Y' as 'Y' | 'N',
        pinnedFlag: 'N' as 'Y' | 'N',
        files: [],
        startDate: '',
        endDate: '',
    };

    const router = useRouter();
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<GetBoardsItem[]>([]);
    const [openModal, setOpenModal] = useState<any>(false);
    const [isEdit, setIsEdit] = useState<any>(false);

    const { postGetBoards, postGetBoard, postDeleteBoard, postCreateBoard, postUpdateBoard, postUpdateBoardShowFlag } = useApiPortals();
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const [filters, setFilters] = useState(defaultFilters);
    const [searchtype, setSearchType] = useState<any>(cols[0].accessor);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [resetfilters, setResetfilters] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedBoardId, setSelectedBoardId] = useState<number>(0);
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));

    const [files, setFiles] = useState<File[]>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<AnnouncementFormType | AnnouncementUpdateFormType>({
        resolver: siteCodeId === 2 ? zodResolver(isEdit ? (AnnouncementUpdateFormSchema as any) : (AnnouncementFormSchema as any)) : undefined,
        defaultValues: defaultParams,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const fetchBoardData = async (page: number, searchType = searchtype, keyword = fixedFilters.keyword) => {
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

            setRecordsData(response.content);
            setTotalRecords(response.totalElements);

            if (response.content && response.content.length > 0 && tempActiveFlag === 'N') {
                await tempActiveFlagChecker(response.content[0].boardId)
            }

        } catch (error) {
            console.log('Error fetching board data:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchBoardData(page);
    }, []);

    const handleGetBoard = async (boardId: number) => {
        const request = {
            boardId: boardId,
            siteCodeId: siteCodeId,
            boardType: 12,
            faqClass: null,
        };

        try {
            const response = await postGetBoard(request);
            setFormData(response);
            setFiles(response.files);

            setValue('title', response.title);
            setValue('potShowFlag', response.potShowFlag as 'Y' | 'N');
            setValue('pinnedFlag', response.pinnedFlag as 'Y' | 'N');
            // setValue('content', response.content);
            setIsEdit(true);
            setOpenModal(true);
        } catch (error) {
            console.log('Error fetching board details:', error);
        }
    };

    const handleCreate = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const request: CreateBoardRequest = {
            siteCodeId: siteCodeId,
            boardType: 12,
            title: formData.title,
            potShowFlag: formData.potShowFlag,
            content: formData.content,
            faqClass: null,
            processStatus: null,
            pinnedFlag: formData.pinnedFlag,
            // activeFlag: 'Y',
        };

        try {
            await postCreateBoard(files, request);
            fetchBoardData(page);
        } catch (error) {
            console.log('Error creating board:', error);
        }

        handleReset();
        setIsLoading(false);
    };

    const handleUpdate = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        const request: UpdateBoardRequest = {
            boardId: selectedBoardId,
            siteCodeId: siteCodeId,
            boardType: 12,
            title: formData.title,
            potShowFlag: formData.potShowFlag,
            content: formData.content,
            faqClass: formData.faqClass,
            processStatus: formData.processStatus,
            secretFlag: formData.secretFlag as 'Y' | 'N',
            deleteFileId: deleteFileIds,
            pinnedFlag: formData.pinnedFlag,
        };

        try {
            await postUpdateBoard(files, request);
            fetchBoardData(page);
        } catch (error) {
            console.log('Error updating board:', error);
        }

        handleReset();
        setIsLoading(false);
    };

    const handleDelete = async () => {
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        const request: DeleteBoardRequest = {
            boardId: selectedBoardId,
        };

        try {
            await postDeleteBoard(request);
            fetchBoardData(page);
        } catch (error) {
            console.log('Error deleting board:', error);
        }

        handleReset();
        setIsLoading(false);
    };

    const handleUpdateBoardShowFlag = async () => {

        setIsUpdateModalOpen(false);
        setIsLoading(true);
        handleReset();

        const request: UpdateBoardShowFlagRequest = {
            boardId: selectedBoardId,
            boardType: boardType,
            siteCodeId: siteCodeId,
            potShowFlag: formData.potShowFlag,
        };

        try {
            await postUpdateBoardShowFlag(request);
            fetchBoardData(page);
        } catch (error) {
            console.log('Error updating board show flag:', error);
        }

        setIsLoading(false);
    }

    const openRegisterForm = () => {
        reset(defaultParams);
        setIsEdit(false);
        setOpenModal(true);
    };

    const handleClickEditButton = (boardId: number) => {
        setSelectedBoardId(boardId);
        handleGetBoard(boardId);
    };

    // file
    const handleSetFileDeleteIds = (fileId: number) => {
        setDeleteFileIds([...deleteFileIds, fileId]);
        setFiles((prevFiles) => prevFiles.filter((file: any) => file.fileId !== fileId));
    };

    const onSubmit = handleSubmit(async (data) => {
        if (siteCodeId !== 2) {
            setIsUpdateModalOpen(true);
        } else {
            if (isEdit) {
                setIsUpdateModalOpen(true);
            } else {
                setIsCreateModalOpen(true);
            }
        }
    }, (errors) => {
       
        console.log('errors', errors);
    });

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
        router.push('/apps/bulletin-board-management/announcements');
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

    const handleReset = () => {
        setOpenModal(false);

        setTimeout(() => {
            setIsEdit(false);
            setFormData(JSON.parse(JSON.stringify(defaultParams)));
            setFiles([]);
            setSelectedBoardId(0);
            setDeleteFileIds([]);

            setValue('title', '');
            setValue('potShowFlag', 'Y');
            // setValue('content', '');
            reset({});
        }, 200);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchBoardData(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

    useEffect(() => {
        fetchBoardData(page);
    }, [page]);

    useEffect(() => {
        if (filters.searchType === 'createdDate') {
            setStartDate(new Date());
            setEndDate(new Date());
        } else {
            setStartDate(null);
            setEndDate(null);
        }
    }, [filters.searchType]);

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
            render: (row) => {
                if(row.rowNum){
                  return row.rowNum;
                }else{
                  return (
                    <div className="flex items-center justify-center">
                      <img src={"/cms/assets/pin.svg"} alt="loading" className="w-4 h-4" />
                    </div>
                  )
                }
              },
        },
        {
            accessor: 'title',
            title: <div className='text-center'>제목</div>,
            width: 350,
            textAlign: 'left', // 헤더는 가운데 정렬
            render: (row) => (
                <div className="whitespace-pre-wrap break-keep" title={row.title}>
                    {row.title}
                </div>
            ),
        },
        {
            accessor: 'creator',
            title: '작성자 ID',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'creatorNm',
            title: '작성자명',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 150,
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'fileId',
            title: '첨부파일',
            width: 100,
            textAlign: 'center',
            render: (row) => {
                return row.fileId ? 
                    <IconSelector className="!mx-auto" height={25} width={25} /> : null;
            },
        },
        {
            accessor: 'downloadCount',
            title: '다운로드 수',
            width: 125,
            textAlign: 'center',
        },
        {
            accessor: 'potShowFlag',
            title: '표출 여부',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'action',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center gap-2">
                    {siteCodeId === 2 && (
                        <DeleteButton
                            text="삭제"
                            onClick={() => {
                                setSelectedBoardId(row.boardId);
                                setIsDeleteModalOpen(true);
                            }}
                            />
                        )}
                    <EditButton
                        text="수정"
                        onClick={() => {
                            setSelectedBoardId(row.boardId);
                            handleClickEditButton(row.boardId);
                        }}
                    />
                </div>
            ),
        },
    ] as DataTableColumn<GetBoardsItem>[];

    useEffect(() => {
        setValue('files', files);
    }, [files, setValue]);




    const [tempActiveFlag, setTempActiveFlag] = useState<string>('N');
    useEffect(() => {
        if (siteCodeId === 2) {
            setTempActiveFlag('Y');
        }
    }, []);

    const tempActiveFlagChecker = async (boardId: number) => {
        const request = {
            boardId: boardId,
            siteCodeId: siteCodeId,
            boardType: 12,
            faqClass: null,
        };

        try {
            await postGetBoard(request);
            setTempActiveFlag('Y');
        } catch (error) {
            console.log('Error fetching board details:', error);
        }
    }



    return (
        <div className="panel mt-0">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}
                    additionalComponent={
                        <div className="flex gap-2">
                            <PreviouslyButton text="이전으로" onClick={handleBack} />
                            {siteCodeId === 2 && <RegisterButton onClick={openRegisterForm} />}
                        </div>
                    }>
                    <SearchConditionFilter
                        searchType={filters.searchType}
                        keyword={filters.keyword}
                        options={cols}
                        onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                        onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                        onKeyPress={handleKeyPress}
                        DateParams={['createdDate']}
                        startDate={startDate?.toISOString()}
                        endDate={endDate?.toISOString()}
                        onStartDateChange={(value) => setStartDate(new Date(value))}
                        onEndDateChange={(value) => setEndDate(new Date(value))}
                    />
                </SearchFilter>

                <DataTableWrapper data={recordsData} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

                <Transition appear show={openModal} as={Fragment}>
                    <Dialog as="div" open={openModal} onClose={handleReset} className="relative z-50">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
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
                                        <ModalCloseButton handleCloseModal={handleReset} />
                                        <ModalTitle title={`${title} 공지사항 ${isEdit ? '수정' : '등록'}`} />

                                        <form onSubmit={onSubmit}>
                                            <FormField.Input
                                                label="제목"
                                                name="title"
                                                value={formData.title || ''}
                                                onChange={(e) => {
                                                    setValue('title', e.target.value);
                                                    setFormData({ ...formData, title: e.target.value });
                                                }}
                                                error={errors.title?.message}
                                                required={siteCodeId === 2}
                                                maxLength={300}
                                                readOnly={siteCodeId !== 2}
                                                count={siteCodeId === 2}
                                            />

                                            <FormField.Radio
                                                label="표출 여부"
                                                name="potShowFlag"
                                                value={formData.potShowFlag || 'Y'}
                                                options={[
                                                    { label: '표출', value: 'Y' },
                                                    { label: '미표출', value: 'N' },
                                                ]}
                                                onChange={(value) => {
                                                    setValue('potShowFlag', value);
                                                    setFormData({ ...formData, potShowFlag: value });
                                                }}
                                                required={true}
                                            />
                                            
                                            <FormField.Radio
                                                label="상단고정"
                                                name="pinnedFlag"
                                                value={formData.pinnedFlag || 'N'}
                                                options={[
                                                    { label: '고정', value: 'Y' },
                                                    { label: '미고정', value: 'N' },
                                                ]}
                                                onChange={(value) => {
                                                    setValue('pinnedFlag', value);
                                                    setFormData({ ...formData, pinnedFlag: value });
                                                }}
                                                required={true}
                                            />

                                            <FormField.WebEditor
                                                label="내용"
                                                name="content"
                                                value={formData.content}
                                                setValue={setValue}
                                                site="portal"
                                                editorConfig={{
                                                    id: 'content',
                                                    initData: formData.content,
                                                }}
                                                required={siteCodeId === 2}
                                                error={errors.content?.message}
                                                readOnly={siteCodeId !== 2}
                                            />

                                            <FormField.FileAttachmentForm
                                                files={files}
                                                setFiles={setFiles}
                                                activeDeleteFile={activeDeleteFile}
                                                setActiveDeleteFile={setActiveDeleteFile}
                                                handleSetFileDeleteIds={handleSetFileDeleteIds}
                                                readOnly={siteCodeId !== 2}
                                                _type='board'
                                                // error={errors.files?.message}
                                                // required={true}
                                            />

                                            <div className="mt-8 flex items-center justify-end gap-2">
                                                <ListFormButton text="목록" className="btn btn-outline-dark" onClick={handleReset} />
                                                {siteCodeId !== 2 ? <UpdateFormButton text="수정" type="submit" /> : 
                                                    isEdit ? <UpdateFormButton text="수정" type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })}/> : 
                                                    <CreateFormButton text="등록" type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })}/>}
                                            </div>
                                        </form>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreate} type="create" />

                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={siteCodeId !== 2 ? handleUpdateBoardShowFlag : handleUpdate} type="update" />

                <CheckModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={() => {
                        if (selectedBoardId) {
                            handleDelete();
                            setSelectedBoardId(0);
                            setIsDeleteModalOpen(false);
                        }
                    }}
                    type="delete"
                />

                <LoadingDialog isLoading={isLoading} />
            </>
        </div>
    );
};

export default ComponentsList;
