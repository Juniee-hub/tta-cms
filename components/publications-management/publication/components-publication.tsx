'use client';

import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { PublicationsRequest } from '@/types/parameters';
import { Publication, PublicationDeleteRequestDTO, PublicationRequestDTO, PublicationUpdateRequestDTO } from '@/types/portals/types';
import { CreatePublicationSchema, CreatePublicationType, UpdatePublicationSchema, UpdatePublicationType } from '@/types/publications-management/schema';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useEffect, useState } from 'react';
import DataTableWrapper from '@/components/common/datatable/data-table';
import CheckModal from '@/components/common/modal/check-modal';
import { DataTableColumn } from 'mantine-datatable';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { SelectFilter } from '@/components/common/search/select-filter';
import RegisterButton from '@/components/common/datatable/register-button';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { FormField } from '@/components/common/form/FormField';
import { CreateFormButton, ListFormButton, PreviewButton, UpdateFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton, SecondaryButton } from '@/components/common/datatable/button';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { IconSelector } from '@/components/common/icon/icon-selector';
import LoadingDialog from '@/components/common/form/Loading';
import { HtmlPackageViewer } from './HtmlPackageViewer';

interface Category {
    accessor: string;
    title: string;
    hidden: boolean;
}

interface Params {
    mainSection: number;
    subSection: number;
    category: number | null;
    categoryNm: string;
    year: number;
    publishedDate: string;
    title: string;
    writer: string;
    department: string;
    summary: string;
    pinnedFlag: 'Y' | 'N';
}

interface Filters {
    searchType: string;
    keyword: string;
    category: string;
}

interface Column {
    accessor: string;
    title: string;
}

type PublicationProps = {
    category_list: Category[];
    defaultParams: Params;
    defaultFilters: Filters;
    fixedFilters: Filters;
    cols: Column[];
    titleModal: string;
};

const ComponentsPublication = ({ defaultParams, defaultFilters, fixedFilters, category_list, cols, titleModal }: PublicationProps) => {
    
    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFilters.category = '';
    }, []);

    const { postGetPublications, postCreatePublication, postPublicationDetail, postUpdatePublication, postDeletePublication } = useApiPortals();

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);

    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [modal, setModal] = useState<any>(false);
    const [editmode, setEditmode] = useState(false);

    const { toast } = useToast();
    const [files, setFiles] = useState<File[]>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);
    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const [publications, setPublications] = useState<Publication[]>([]);

    // 상태 관리 추가
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deletecPubId, setDeletecPubId] = useState<number | null>(null);
    const [isPreviewModalOpen, setIsPreviewModalOpen] = useState<boolean>(false);

    const [isLoading, setIsLoading] = useState(false);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreatePublicationType | UpdatePublicationType>({
        resolver: zodResolver(editmode ? (UpdatePublicationSchema as any) : (CreatePublicationSchema as any)),
        defaultValues: defaultParams,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(async (data) => {
        if (editmode) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    }, (errors) => {
        console.log(errors, 'errors');
        console.log(params, 'params');
    })

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setParams((prev) => ({ ...prev, [id]: value }));
    };

    const fetchPublications = async (page: number) => {
        // setEditmode(false);

        const requestData: PublicationsRequest = {
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            mainSection: defaultParams.mainSection,
            subSection: defaultParams.subSection,
            category: Number(fixedFilters.category) || '',
        };

        try {
            const response = await postGetPublications(requestData, page - 1, pageSize);
            setPublications(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error fetching publications:', error);
        }
    };

    const onOpenModalCreate = () => {
        setEditmode(false);
        setModal(true);
        setParams(defaultParams);
        setFiles([]);
        setValue('files', []);
        reset(defaultParams);
    };

    const onCloseModalPublication = () => {
        setModal(false);
        setDeleteFileIds([]);
        setParams(defaultParams);
        setFiles([]);
        reset(defaultParams);
    };

    const handleCreatePublication = async () => {
        setEditmode(false);
        setIsLoading(true);
        setIsCreateModalOpen(false);

        const formatToISOString = (dateStr: string) => {
            if (!dateStr.includes('T')) {
                return new Date(dateStr + 'T00:00:00.000Z').toISOString();
            }
            return new Date(dateStr).toISOString();
        };

        const requestData: PublicationRequestDTO = {
            mainSection: defaultParams.mainSection,
            subSection: defaultParams.subSection,
            category: params.category ? params.category : null,
            year: params.year,
            publishedDate: formatToISOString(params.publishedDate),
            title: params.title,
            writer: params.writer,
            department: params.department,
            summary: params.summary,
            pinnedFlag: params.pinnedFlag,
            htmlDirPath: params.htmlDirPath==='' ? null : params.htmlDirPath,
        };

        try {
            await postCreatePublication(files, requestData);
            fetchPublications(page);
            toast({
                title: 'Create Success',
            });
        } catch (error) {
            console.log('Error creating banner:', error);
        }
        
        handleCloseModal();
    };

    const handleUpdatePublication = async () => {
        setIsLoading(true);
        setEditmode(false);
        setIsUpdateModalOpen(false);
        
        const requestData: PublicationUpdateRequestDTO = {
            publicationId: params.publicationId,
            category: params.category ? params.category : null,
            year: params.year,
            publishedDate: params.publishedDate,
            title: params.title,
            writer: params.writer,
            department: params.department,
            summary: params.summary || '',
            deleteFileIds: deleteFileIds,
            pinnedFlag: params.pinnedFlag,
            htmlDirPath: params.htmlDirPath==='' ? null : params.htmlDirPath,
        };

       
        
        try {
            await postUpdatePublication(files, requestData);
            fetchPublications(page);
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.log('Error updating publication:', error);
        }
        
        handleCloseModal();
    };

    const handleDeletePublication = async () => {
        if (!deletecPubId) return;
        // setEditmode(false);

        const requestData: PublicationDeleteRequestDTO = {
            publicationId: deletecPubId,
        };

        try {
            await postDeletePublication(requestData);
            fetchPublications(page);
            toast({
                title: 'Delete Success',
            });

            setIsDeleteModalOpen(false);
            setDeletecPubId(null);
        } catch (error) {
            console.log('Error deleting publication:', error);
        }
    };

    const handlePublicationDetail = async (record: Publication) => {
        setEditmode(true);
        try {
            const response = await postPublicationDetail({ publicationId: record.publicationId });
            setFiles(response.files);
            
            // files 값을 form에 설정
            setValue('files', response.files);
            
            // defaultParams의 키와 일치하는 값만 추출하여 params에 설정
            const filteredResponse = Object.keys(defaultParams).reduce((acc, key) => {
                if (key in response) {
                    acc[key] = response[key] === null ? undefined : response[key];
                }
                return acc;
            }, {});

            const category = category_list.length > 0 ? Number(category_list.find((item) => item.title === response.category)?.accessor) : null;
            const categoryNm = response.category;
            
            setParams((prevParams: any) => ({
                ...prevParams,
                ...filteredResponse,
                publicationId: response.publicationId,
                categoryNm: categoryNm,
                category: category,
                htmlDirPath: response.htmlDirPath,
            }));

            // console.log(filteredResponse, 'filteredResponse');

            reset({...filteredResponse, category: category, files: response.files, year: response.year || null});
            
        } catch (error) {
            console.log('Error fetching publication detail:', error);
        }
        setModal(true);
    };

    const handleSetFileDeleteIds = (fileId: number) => {
        setDeleteFileIds([...deleteFileIds, fileId]);
        setFiles((prevFiles) => prevFiles.filter((file: any) => file.fileId !== fileId));
    };

    useEffect(() => {
        handleSearch();
    }, [fixedFilters.category]);

    const handleSearch = () => {
        fixedFilters = {
            searchType: filters.searchType,
            keyword: filters.keyword,
            category: filters.category,
        };

        if (page === 1) {
            fetchPublications(1);
        } else {
            setPage(1);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters({
            ...defaultFilters,
            category: '',
        });
        fixedFilters = {
            ...defaultFilters,
            category: '',
        };
        setPage(1);
        setResetfilters(true);
        // fetchPublications(page);
    };

    const handleCloseModal = () => {
        setModal(false);
        setIsLoading(false);

        setTimeout(() => {
            resetData();
        }, 200); // 애니메이션 시간(200ms) 후에 실행
    };

    const resetData = () => {
        setParams(defaultParams);
        reset(defaultParams);
        setFiles([]);
        setDeleteFileIds([]);
        setEditmode(false);
    };

    useEffect(() => {
        fetchPublications(page);
    }, [page]);

    useEffect(() => {
        if (resetfilters) {
            fetchPublications(page);
            setResetfilters(false);
        }
    }, [resetfilters]);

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
            accessor: 'category',
            title: '구분',
            width: 150,
            textAlign: 'center',
            hidden: category_list.length === 0,
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            width: 350,
            textAlign: 'left',
            render: (record: Publication) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.title}
                </div>
            ),
        },
        {
            accessor: 'publishedDate',
            title: '발행일',
            width: 150,
            textAlign: 'center',
            render: (row) => row.publishedDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'writer',
            title: '저자',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'files',
            title: '첨부파일',
            width: 100,
            textAlign: 'center',
            render: (record: Publication) => (
                <div className="flex justify-center gap-1">
                    {record?.files.length > 0 && (
                        <IconSelector className="!mx-auto" height={25} width={25} />
                    )}
                </div>
            ),
        },
        {
            accessor: 'downloadCount',
            title: '다운로드 수',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (record: Publication) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        text="삭제"
                        onClick={() => {
                            setDeletecPubId(record.publicationId);
                            setIsDeleteModalOpen(true);
                        }}
                    />
                    <EditButton
                        text="수정"
                        onClick={() => {
                            handlePublicationDetail(record);
                        }}
                    />
                </div>
            ),
        },
    ] as DataTableColumn<Publication>[];

    return (
        <div className="">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={onOpenModalCreate} />}>
                {category_list.length > 0 && (
                    <SelectFilter
                        label="구분"
                        value={filters.category}
                        onChange={(value) => {
                            setFilters({ ...filters, category: value });
                            fixedFilters.category = value;
                        }}
                        options={category_list.map((col) => ({ value: col.accessor, label: col.title }))}
                    />
                )}
                <SearchConditionFilter
                    searchType={filters.searchType}
                    keyword={filters.keyword}
                    options={cols}
                    onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                    onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                    onKeyPress={handleKeyPress}
                />
            </SearchFilter>

            <DataTableWrapper data={publications} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

            {/* Modal Create,Edit,Delete */}
            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={() => handleCloseModal()} className="relative z-50">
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
                                    <ModalCloseButton handleCloseModal={() => handleCloseModal()} />

                                    <ModalTitle title={editmode ? `${titleModal} 상세` : `${titleModal} 등록`} />

                                    <form onSubmit={onSubmit}>
                                        <div>
                                            {category_list.length > 0 && (
                                                <FormField.Select
                                                    label="구분"
                                                    name="category"
                                                    value={params.categoryNm || ''}
                                                    onChange={(value: string) => {
                                                        setParams((prev) => ({ ...prev, categoryNm: value, category: Number(category_list.find((item) => item.title === value)?.accessor) }));
                                                        setValue('category', Number(category_list.find((item) => item.title === value)?.accessor));
                                                    }}
                                                    error={errors.category?.message}
                                                    required={category_list.length > 0}
                                                    options={category_list.map((col) => ({ value: col.title, label: col.title, hidden: col.hidden }))}
                                                />
                                            )}

                                            <FormField.DatePicker
                                                label="발행일"
                                                value={params.publishedDate || ''}
                                                onChange={(value: string) => {
                                                    setParams((prev) => ({ ...prev, publishedDate: value }));
                                                    setValue('publishedDate', value);
                                                }}
                                                error={errors.publishedDate?.message}
                                                required={true}
                                                format="Y-m-d"
                                            />

                                            <FormField.Input
                                                label="제목"
                                                id="title"
                                                value={params.title || ''}
                                                onChange={(e) => {
                                                    handleInputChange(e);
                                                    setValue('title', e.target.value);
                                                }}
                                                error={errors.title?.message}
                                                required={true}
                                                maxLength={300}
                                            />

                                            <FormField.Input
                                                label="저자"
                                                id="writer"
                                                value={params.writer || ''}
                                                onChange={(e) => {
                                                    handleInputChange(e);
                                                    setValue('writer', e.target.value);
                                                }}
                                                error={errors.writer?.message}
                                                required={true}
                                                maxLength={100}
                                            />

                                            <FormField.Input
                                                label="소속"
                                                id="department"
                                                value={params.department || ''}
                                                onChange={(e) => {
                                                    handleInputChange(e);
                                                    setValue('department', e.target.value);
                                                }}
                                                error={errors.department?.message}
                                                required={true}
                                                maxLength={100}
                                            />

                                            <FormField.Radio
                                                label="상단고정"
                                                name="pinnedFlag"
                                                value={params.pinnedFlag || 'N'}
                                                options={[
                                                    { label: '고정', value: 'Y' },
                                                    { label: '미고정', value: 'N' },
                                                ]}
                                                onChange={(value) => {
                                                    setParams((prev) => ({ ...prev, pinnedFlag: value }));
                                                    setValue('pinnedFlag', value);
                                                }}
                                            />

                                            <div className="flex items-center gap-2 ">
                                            <FormField.Input
                                                className='flex-1'
                                                label="HTML 패키지 경로"
                                                id="htmlDirPath"
                                                value={params.htmlDirPath || ''}
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    
                                                    // 빈 값이 아닌 경우에만 유효성 검사 수행
                                                    if (value && value.trim() !== '') {
                                                        const regex = /^\/[a-zA-Z0-9_-]*$/;
                                                        if (!regex.test(value)) {
                                                            toast({
                                                                title: 'HTML 패키지 경로는 /로 시작하고 영문자, 숫자, _, - 만 입력 가능합니다.',
                                                            });
                                                            return false;
                                                        }
                                                    }

                                                    handleInputChange(e);
                                                    setValue('htmlDirPath', e.target.value);
                                                }}
                                                error={errors.htmlDirPath?.message}
                                                required={true}
                                                maxLength={300}
                                            />
                                            <button
                                                type="button"
                                                className='tta-btn tta-btn--md tta-btn-secondary mb-10'
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setIsPreviewModalOpen(true);
                                                }}
                                                
                                            >
                                                HTML 패키지 미리보기
                                            </button>
                                            </div>

                                            <FormField.FileAttachmentForm
                                                files={files}
                                                setFiles={(newFiles) => {
                                                    setFiles(newFiles);
                                                    setValue('files', newFiles);
                                                }}
                                                activeDeleteFile={activeDeleteFile}
                                                setActiveDeleteFile={setActiveDeleteFile}
                                                handleSetFileDeleteIds={(fileId) => {
                                                    handleSetFileDeleteIds(fileId);
                                                    setValue('files', files.filter((file: any) => file.fileId !== fileId));
                                                }}
                                                error={errors.files?.message}
                                                required={true}
                                                _type='pub'
                                            />

                                            <FormField.TextArea
                                                label="요약 (키워드)"
                                                id="summary"
                                                value={params.summary || ''}
                                                onChange={(e) => {
                                                    handleInputChange(e);
                                                    setValue('summary', e.target.value);
                                                }}
                                                error={errors.summary?.message}
                                                required={false}
                                                rows={3}
                                                placeholder="요약(키워드)를 입력해주세요"
                                                maxLength={1300}
                                            />

                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <ListFormButton onClick={onCloseModalPublication} />
                                                {editmode ? (
                                                    <div className="flex items-center gap-2">
                                                        {/* <DeleteFormButton onClick={handleDeleteConfirm} /> */}
                                                        <UpdateFormButton type="submit" />
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center gap-2">
                                                        <CreateFormButton type="submit" />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            {/* HTML 패키지 미리보기 모달 */}
            <HtmlPackageViewer
                open={isPreviewModalOpen}
                onOpenChange={(open) => setIsPreviewModalOpen(open)}
                htmlDirPath={"http://std.tta.or.kr/publications/guides-cases/html"+params.htmlDirPath}
            />

            {/* 등록 확인 모달 */}
            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreatePublication} type="create" />

            {/* 수정 확인 모달 */}
            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdatePublication} type="update" />

            {/* 삭제 확인 모달 */}
            <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeletePublication} type="delete" />

            <LoadingDialog isLoading={isLoading} />

        </div>
    );
};

export default ComponentsPublication;
