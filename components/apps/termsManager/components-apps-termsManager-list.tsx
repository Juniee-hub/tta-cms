'use client';

import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { useApiPortals } from '@/services/portals';
import { CreatePrivacyPolicySchema, UpdatePrivacyPolicySchema } from '@/types/apps/termsManager/schema';
import { PrivacyRequest, PrivacysRequest } from '@/types/parameters';
import { PrivacyPolicy } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DEXT5Editor } from 'dext5editor-react';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import 'react-quill/dist/quill.snow.css';
import { z } from 'zod';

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
};

const defaultFilters = {
    title: '',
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
    const [errors, setErrors] = useState<Record<string, string>>({});
    const { postGetPrivacys, postGetPrivacy, postUpdatePrivacy, postCreatePrivacy } = useApiPortals();
    const [filters, setFilters] = useState(defaultFilters);

    // 확인 모달 상태 추가
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const validateForm = (schema, data) => {
        try {
            schema.parse(data);
            setErrors({});
            return true;
        } catch (err) {
            if (err instanceof z.ZodError) {
                const formattedErrors = err.errors.reduce((acc, e) => {
                    acc[e.path[0]] = e.message;
                    return acc;
                }, {});
                setErrors(formattedErrors);
                //console.log("error132: ",formattedErrors)
            }
            return false;
        }
    };

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
        };

        setPage(1);
        fetchPrivacys(searchtype, filters.title);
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

    const fetchPrivacys = async (searchType = searchtype, keyword = '', currentPage = page) => {
        if (keyword === null) {
            setSearchType(null);
        }

        const requestData: PrivacysRequest = {
            siteCodeId: 2,
            searchType: searchType,
            keyword: keyword,
        };

        try {
            const response = await postGetPrivacys(requestData, currentPage - 1, pageSize);

            setPrivacys(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching privacy policies:', error);
        }
    };

    useEffect(() => {
        fetchPrivacys(searchtype, '', page);
    }, [page]);

    const handleRowClick = async (privacyPolicyId: number) => {
        const requestData: PrivacyRequest = {
            privacyPolicyId,
        };

        try {
            const response = await postGetPrivacy(requestData);
            console.log('Fetched Privacy Policy:', response);
            setFormData(response);
            setModal(true);
            setShowEditForm(true);
        } catch (error) {
            console.error('Error fetching privacy policy:', error);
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
        const isValid = validateForm(CreatePrivacyPolicySchema, formData);
        if (!isValid) return;

        setIsCreateModalOpen(true);
    };

    const openEditValidModal = () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;
        const isValid = validateForm(UpdatePrivacyPolicySchema, formData);
        if (!isValid) return;

        setIsUpdateModalOpen(true);
    };

    const openDeleteValidModal = () => {
        setIsDeleteModalOpen(true);
    };

    const handleCreatePrivacy = async () => {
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
            setModal(false);
            setFormData(defaultValue);
            fetchPrivacys();
        } catch (error) {
            console.error('Error creating privacy policy:', error);
        }

        setIsCreateModalOpen(false);
    };

    const handleUpdatePrivacy = async () => {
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
            setModal(false);
            setFormData(defaultValue);
            fetchPrivacys();
        } catch (error) {
            console.error('Error updating privacy policy:', error);
        }

        setIsUpdateModalOpen(false);
    };

    const handleDeletePrivacy = async () => {
        const requestData = {
            privacyPolicyId: formData.privacyPolicyId,
        };

        try {
            // const response = await postDeletePrivacy(requestData);
            setModal(false);
            // setFormData(defaultValue);
            // fetchPrivacys();
        } catch (error) {
            console.error('Error updating privacy policy:', error);
        }

        setIsDeleteModalOpen(false);
    };

    const columns = [
        {
            accessor: 'rowNum',
            title: '순번',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>제목</div>,
            width: 300,
            // hidden: hideCols.includes('title'),
            textAlign: 'left',
            render: (record: PrivacyPolicy) => <div className="whitespace-normal break-words text-left">{record.title}</div>,
        },
        {
            accessor: 'createdDate',
            title: '등록일',
            width: 100,
            // hidden: hideCols.includes('createdDate'),
            textAlign: 'center',
            render: (row) => row.createdDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'updatedDate',
            title: '수정일',
            width: 100,
            // hidden: hideCols.includes('updatedDate'),
            textAlign: 'center',
            render: (row) => row.updatedDate?.split('T')[0].split(' ')[0],
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 100,
            // hidden: hideCols.includes('edit'),
            textAlign: 'center',
            render: (record: PrivacyPolicy) => (
                <div className="flex justify-center">
                    <EditButton text="수정" onClick={() => handleRowClick(record.privacyPolicyId)} />
                </div>
            ),
        },
    ] as DataTableColumn<PrivacyPolicy>[];

    return (
        <div className="panel mt-6">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                <TextFilter label="제목" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
            </SearchFilter>

            <RegisterButton onClick={openCreateModal} />

            <DataTableWrapper data={privacys} columns={columns} paginationBool={true} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

            <Transition appear show={modal} as={Fragment}>
                <Dialog
                    as="div"
                    open={modal}
                    onClose={() => {
                        setModal(false);
                        setErrors({});
                        setFormData(defaultValue);
                    }}
                >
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
                                    <div>
                                        <div className="">
                                            <div className="mb-4 items-start justify-between gap-6 sm:flex">
                                                <div className="w-28 shrink-0 md:pt-4">표출 우선순위</div>
                                                <div className="flex-1">
                                                    <input
                                                        type="number"
                                                        name="displayOrder"
                                                        value={formData.displayOrder || ''}
                                                        className={`form-input ${errors.displayOrder ? 'border-red-500' : ''}`}
                                                        placeholder="표출 우선순위"
                                                        onChange={(e) => setFormData((prev) => ({ ...prev, displayOrder: Number(e.target.value) }))}
                                                    />
                                                    {errors.displayOrder && <p className="mt-1 text-sm text-red-500">{errors.displayOrder}</p>}
                                                </div>
                                            </div>

                                            <div className="mb-4 items-start justify-between gap-6 sm:flex">
                                                <div className="w-28 shrink-0 md:pt-4">타이틀</div>
                                                <div className="flex-1">
                                                    <input
                                                        type="text"
                                                        name="title"
                                                        defaultValue={showEditForm ? formData.title : ''}
                                                        className={`form-input ${errors.title ? 'border-red-500' : ''}`}
                                                        placeholder="개인정보 수집 및 이용 동의"
                                                        onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                                                    />
                                                    {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
                                                </div>
                                            </div>

                                            {showEditForm ? (
                                                <div className="mb-4 items-start justify-between gap-6 sm:flex">
                                                    <div className="w-28 shrink-0 md:pt-4">등록일</div>
                                                    <div className="flex-1">
                                                        <input
                                                            type="text"
                                                            name="displayPeriod"
                                                            defaultValue={formData.createdDate?.split('T')[0].split(' ')[0]}
                                                            className="h-8 w-full rounded border bg-gray-100 p-1 ps-2 focus:outline-none"
                                                            placeholder="2024. 07. 21 (단순표출)"
                                                            readOnly
                                                        />
                                                    </div>
                                                </div>
                                            ) : null}

                                            {showEditForm ? (
                                                <div className="mb-4 items-start justify-between gap-6 sm:flex">
                                                    <div className="w-28 shrink-0 md:pt-4">등록자</div>
                                                    <div className="flex-1">
                                                        <input
                                                            type="text"
                                                            name="displayPeriod"
                                                            defaultValue={formData.creator}
                                                            className="h-8 w-full rounded border bg-gray-100 p-1 ps-2 focus:outline-none"
                                                            placeholder="김표준 (단순표출)"
                                                            readOnly
                                                        />
                                                    </div>
                                                </div>
                                            ) : null}

                                            {showEditForm ? (
                                                <div className="mb-4 items-start justify-between gap-6 sm:flex">
                                                    <div className="w-28 shrink-0 md:pt-4">마지막 수정일</div>
                                                    <div className="flex-1">
                                                        <input
                                                            type="text"
                                                            name="displayPeriod"
                                                            defaultValue={formData.updatedDate?.split('T')[0].split(' ')[0]}
                                                            className="h-8 w-full rounded border bg-gray-100 p-1 ps-2 focus:outline-none"
                                                            placeholder="2024. 10. 10 (단순표출)"
                                                            readOnly
                                                        />
                                                    </div>
                                                </div>
                                            ) : null}

                                            {showEditForm ? (
                                                <div className="mb-4 items-start justify-between gap-6 sm:flex">
                                                    <div className="w-28 shrink-0 md:pt-4">마지막 수정자</div>
                                                    <div className="flex-1">
                                                        <input
                                                            type="text"
                                                            name="displayPeriod"
                                                            defaultValue={formData.updater}
                                                            className="h-8 w-full rounded border bg-gray-100 p-1 ps-2 focus:outline-none"
                                                            placeholder="김표준 (단순표출)"
                                                            readOnly
                                                        />
                                                    </div>
                                                </div>
                                            ) : null}

                                            <div className="mb-4 items-start justify-between gap-6 sm:flex">
                                                <div className="w-28 shrink-0">표출여부</div>
                                                <div className="flex flex-1 gap-3">
                                                    <label className="ml-2 mr-4 inline-flex gap-1">
                                                        <input
                                                            type="radio"
                                                            name="activeFlag"
                                                            defaultValue={formData.activeFlag}
                                                            checked={formData.activeFlag === 'Y'}
                                                            onChange={() => setFormData((prev) => ({ ...prev, activeFlag: 'Y' }))}
                                                        />
                                                        표출함
                                                    </label>
                                                    <label>
                                                        <input
                                                            type="radio"
                                                            name="activeFlag"
                                                            defaultValue={formData.activeFlag}
                                                            checked={formData.activeFlag === 'N'}
                                                            onChange={() => setFormData((prev) => ({ ...prev, activeFlag: 'N' }))}
                                                        />{' '}
                                                        표출안함
                                                    </label>
                                                    {errors.activeFlag && <p className="mt-1 text-sm text-red-500">{errors.activeFlag}</p>}
                                                </div>
                                            </div>
                                            <div className="mb-4 items-start justify-between gap-6 sm:flex">
                                                <div className="w-28 shrink-0 md:pt-4">내용</div>
                                                <div className="flex-1">
                                                    <DEXT5Editor
                                                        id="content"
                                                        initData={formData.content}
                                                        onEditorLoaded={(editor) => {
                                                            if (formData.content) {
                                                                editor.setBodyValue(formData.content);
                                                            }
                                                        }}
                                                        config={{
                                                            HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/portal/web-editor',
                                                            ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
                                                        }}
                                                    />
                                                    {errors.content && <p className="mt-1 text-sm text-red-500">{errors.content}</p>}
                                                </div>
                                            </div>
                                        </div>

                                        <div className={`mt-8 flex items-center justify-end gap-2`}>
                                            {showEditForm ? <UpdateFormButton type="button" onClick={openEditValidModal} /> : <CreateFormButton type="button" onClick={openCreateValidModal} />}
                                            {showEditForm ? <DeleteFormButton type="button" onClick={openDeleteValidModal} /> : null}
                                            <ListFormButton
                                                type="button"
                                                onClick={() => {
                                                    setModal(false);
                                                    setErrors({});
                                                }}
                                            />
                                        </div>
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
        </div>
    );
};

export default TermsManagerListTable;
