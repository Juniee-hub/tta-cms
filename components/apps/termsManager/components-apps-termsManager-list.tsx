'use client';

import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ButtonFilter } from '@/components/common/search/button-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { toast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { DeletePrivacyRequest, PrivacyRequest, PrivacysRequest } from '@/types/parameters';
import { PrivacyPolicy } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import { CreatePrivacyPolicySchema, CreatePrivacyPolicyType, UpdatePrivacyPolicySchema, UpdatePrivacyPolicyType } from '@/types/apps/termsManager/schema';
import { Fragment, useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import LoadingDialog from '@/components/common/form/Loading';

const defaultValue = {
    privacyPolicyId: 0,
    siteCodeId: 2,
    siteNameEng: '',
    title: '',
    content: '',
    activeFlag: 'Y',
    displayOrder: 0,
    createdDate: '',
    updatedDate: '',
    creator: '',
    updater: '',
    creatorNm: '',
    updaterNm: '',
};

const defaultFilters = {
    title: '',
    activeFlag: '',
};

// 필터에 검색어 입력만하고, 페이지 변경 시 문제가 생김 --> 고정 필터 추가
let fixedFilters = defaultFilters;

const TermsManagerListTable = () => {
    // const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [showEditForm, setShowEditForm] = useState(false);
    const [modal, setModal] = useState(false);
    const [privacys, setPrivacys] = useState<PrivacyPolicy[]>([]);
    const [searchtype, setSearchType] = useState<any>('title');

    const [formData, setFormData] = useState(defaultValue);
    const { postGetPrivacys, postGetPrivacy, postUpdatePrivacy, postCreatePrivacy, postDeletePrivacy } = useApiPortals();
    const [filters, setFilters] = useState(defaultFilters);

    // 확인 모달 상태 추가
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [delPrivacyId, setDelPrivacyId] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreatePrivacyPolicyType | UpdatePrivacyPolicyType>({
        resolver: zodResolver(showEditForm ? (UpdatePrivacyPolicySchema as any) : (CreatePrivacyPolicySchema as any)),
        defaultValues: defaultValue,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(async (data) => {
        if (showEditForm) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    });

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
            activeFlag: filters.activeFlag,
        };

        if (page === 1) {
            fetchPrivacys(searchtype, filters.title);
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
        // filters와 fixedFilters를 모두 명시적으로 초기화
        setFilters({...defaultFilters});
        fixedFilters = {...defaultFilters};
        
        // activeFlag 값을 직접 초기화
        filters.activeFlag = '';
        fixedFilters.activeFlag = '';
        
        setPage(1);
        // 초기화된 값으로 API 호출
        fetchPrivacys(searchtype, '', 1);
    };

    const fetchPrivacys = async (searchType = searchtype, keyword = '', currentPage = page, activeFlag = fixedFilters.activeFlag) => {
        if (keyword === null) {
            setSearchType(null);
        }

        console.log(activeFlag);

        const requestData: PrivacysRequest = {
            siteCodeId: 2,
            searchType: searchType,
            keyword: keyword,
            activeFlag: activeFlag,
        };

        try {
            const response = await postGetPrivacys(requestData, currentPage - 1, pageSize);

            setPrivacys(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error fetching privacy policies:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFilters.activeFlag = '';
        fetchPrivacys(searchtype, '');
    }, []);

    useEffect(() => {
        fetchPrivacys(searchtype, fixedFilters.title);
    }, [page]);

    const handleRowClick = async (privacyPolicyId: number) => {
        const requestData: PrivacyRequest = {
            privacyPolicyId,
        };

        try {
            const response = await postGetPrivacy(requestData);
            // console.log('Fetched Privacy Policy:', response);
            setFormData(response);
            reset(response);
            setModal(true);
            setShowEditForm(true);
        } catch (error) {
            console.log('Error fetching privacy policy:', error);
        }
    };

    const openCreateModal = () => {
        setModal(true);
        setShowEditForm(false);
        setFormData(defaultValue);
    };

    const openCreateValidModal = () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        setIsCreateModalOpen(true);
    };

    const openEditValidModal = () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        setIsUpdateModalOpen(true);
    };

    const handleCreatePrivacy = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const requestData = {
            siteCodeId: formData.siteCodeId,
            title: formData.title,
            content: formData.content,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
        };

        try {
            const response = await postCreatePrivacy(requestData);
            console.log('Created Privacy Policy:', response);
            fetchPrivacys();
        } catch (error) {
            console.log('Error creating privacy policy:', error);
        }

        handleCloseModal();
        setIsLoading(false);

    };

    const handleUpdatePrivacy = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;

        const requestData = {
            privacyPolicyId: formData.privacyPolicyId,
            title: formData.title,
            content: formData.content,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
        };

        try {
            const response = await postUpdatePrivacy(requestData);
            console.log('Updated Privacy Policy:', response);
            fetchPrivacys();
        } catch (error) {
            console.log('Error updating privacy policy:', error);
        }

        handleCloseModal();
        setIsLoading(false);
    };

    const handleDeletePrivacy = async () => {
        
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        const requestData: DeletePrivacyRequest = {
            privacyPolicyId: delPrivacyId as number,
        };

        try {
            await postDeletePrivacy(requestData);

            fetchPrivacys();
            toast({
                title: 'Delete Success',
            });
        } catch (error) {
            console.log('Error updating privacy policy:', error);
            toast({
                title: 'Delete Failed',
            });
        }

        setDelPrivacyId(null);
        setIsLoading(false);
    };

    const handleCloseModal = () => {
        setModal(false);

        setTimeout(() => {
            setFormData(defaultValue);
            reset(defaultValue);
        }, 200);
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
            render: (record: PrivacyPolicy) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.title}
                </div>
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
            accessor: 'updatedDate',
            title: '수정일',
            width: 150,
            textAlign: 'center',
            render: (row) => row.updatedDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'activeFlag',
            title: '표출여부',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (record: PrivacyPolicy) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        text="삭제"
                        onClick={() => {
                            setDelPrivacyId(record.privacyPolicyId);
                            setIsDeleteModalOpen(true);
                        }}
                    />
                    <EditButton text="수정" onClick={() => handleRowClick(record.privacyPolicyId)} />
                </div>
            ),
        },
    ] as DataTableColumn<PrivacyPolicy>[];

    return (
        <div className="panel mt-0">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={openCreateModal} />}>
                <ButtonFilter
                    label="표출여부"
                    value={filters.activeFlag}
                    options={[
                        { label: '전체', value: '' },
                        { label: '표출함', value: 'Y' },
                        { label: '표출안함', value: 'N' },
                    ]}
                    onChange={(value) => {
                        setFilters((prev) => ({ ...prev, activeFlag: value }));
                        // fixedFilters.activeFlag = value;
                        filters.activeFlag = value;
                    }}
                    onChangeComplete={() => fetchPrivacys(searchtype, fixedFilters.title, 1, filters.activeFlag)}
                />

                <TextFilter label="제목" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                
            </SearchFilter>

            <DataTableWrapper data={privacys} columns={columns} paginationBool={true} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={handleCloseModal}>
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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

                                    {showEditForm ? <ModalTitle title="개인정보 취급 동의서 수정" /> : <ModalTitle title="개인정보 취급 동의서 등록" />}
                                    <div>
                                        <form onSubmit={onSubmit}>
                                            <div className="pt-4">
                                                <div className="mb-4 items-start justify-between">
                                                    <FormField.Input
                                                        label="표출 우선순위"
                                                        id="displayOrder"
                                                        type="number"
                                                        value={formData.displayOrder}
                                                        onChange={(e) => {
                                                            handleInputChange(e);
                                                            setValue('displayOrder', Number(e.target.value) || 0);
                                                        }}
                                                        required
                                                        error={errors.displayOrder?.message}
                                                        minWidth="min-w-[7rem]"
                                                    />
                                                </div>

                                                <div className="mb-4 items-start justify-between">
                                                    <FormField.Input
                                                        label="제목"
                                                        id="title"
                                                        value={formData.title || ''}
                                                        onChange={(e) => {
                                                            handleInputChange(e);
                                                            setValue('title', e.target.value);
                                                        }}
                                                        required
                                                        error={errors.title?.message}
                                                        maxLength={300}
                                                        minWidth="min-w-[7rem]"
                                                    />
                                                </div>

                                                {showEditForm && (
                                                    <div className="mb-4 items-start justify-between">
                                                        <FormField.Input
                                                            label="등록일"
                                                            id="createdDate"
                                                            value={formData.createdDate?.split('T')[0].split(' ')[0]}
                                                            readOnly
                                                            count={false}
                                                            minWidth="min-w-[7rem]"
                                                        />
                                                    </div>
                                                )}

                                                {showEditForm && (
                                                    <div className="mb-4 items-start justify-between">
                                                        <FormField.Input label="등록자" name="creatorNm" value={formData.creatorNm} readOnly count={false} minWidth="min-w-[7rem]" />
                                                    </div>
                                                )}

                                                {showEditForm && (
                                                    <div className="mb-4 items-start justify-between">
                                                        <FormField.Input
                                                            label="마지막 수정일"
                                                            id="updatedDate"
                                                            value={formData.updatedDate?.split('T')[0].split(' ')[0]}
                                                            readOnly
                                                            count={false}
                                                            minWidth="min-w-[7rem]"
                                                        />
                                                    </div>
                                                )}

                                                {showEditForm && (
                                                    <div className="mb-4 items-start justify-between">
                                                        <FormField.Input label="마지막 수정자" name="updaterNm" value={formData.updaterNm} readOnly count={false} minWidth="min-w-[7rem]" />
                                                    </div>
                                                )}

                                                <div className="mb-4 items-start justify-between">
                                                    <FormField.Radio
                                                        label="표출여부"
                                                        name="activeFlag"
                                                        options={[
                                                            { label: '표출함', value: 'Y' },
                                                            { label: '표출안함', value: 'N' },
                                                        ]}
                                                        value={formData.activeFlag as 'Y' | 'N'}
                                                        onChange={(value) => setFormData((prev) => ({ ...prev, activeFlag: value }))}
                                                        required
                                                        error={errors.activeFlag?.message}
                                                        minWidth="min-w-[7rem]"
                                                    />
                                                </div>
                                                <div className="mb-4 items-start justify-between gap-6">
                                                    <FormField.WebEditor
                                                        label="내용"
                                                        id="content"
                                                        value={formData.content}
                                                        onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
                                                        required
                                                        site="portal"
                                                        editorConfig={{
                                                            id: 'content',
                                                            initData: formData.content,
                                                        }}
                                                        minWidth="min-w-[7rem]"
                                                        error={errors.content?.message}
                                                    />
                                                </div>
                                            </div>

                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <ListFormButton
                                                    type="button"
                                                    onClick={() => {
                                                        setModal(false);
                                                    }}
                                                />
                                                {/* {showEditForm ? <UpdateFormButton type="button" onClick={handleCreatePrivacy} /> : <CreateFormButton type="button" onClick={handleUpdatePrivacy} />} */}
                                                {showEditForm ? <UpdateFormButton type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })}/> :
                                                 <CreateFormButton type="submit" onClick={() => handleUpdateContent({ setValue, setFormData, formData, parameterName: 'content' })}/>}
                                            </div>
                                        </form>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            {/* 등록 확인 모달 */}
            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreatePrivacy} type="create" />

            {/* 수정 확인 모달 */}
            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdatePrivacy} type="update" />

            {/* 삭제 확인 모달 */}
            <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeletePrivacy} type="delete" />

            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default TermsManagerListTable;
