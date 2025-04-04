'use client';

import { Fragment, useEffect, useState } from 'react';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetPolicyResponse, PoliciesContent } from '@/types/advisorySystem/types';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import {
    CreatePolicyRequest,
    DeletePolicyRequest,
    GetPoliciesRequest,
    GetPolicyRequest,
    UpdatePolicyRequest,
} from '@/types/advisorySystem/parameters';
import SearchFilter from '@/components/common/search/search-form';
import { EditButton, DeleteButton } from '@/components/common/datatable/button';
import { FormField } from '@/components/common/form/FormField';

import RegisterButton from '@/components/common/datatable/register-button';
import { CreateFormButton, UpdateFormButton, ListFormButton, DeleteFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';
import { ButtonFilter } from '@/components/common/search/button-filter';
import { DatePickerPeriodFilter } from '@/components/common/search/datepicker-filter';

import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreateCmsPolicySchema, UpdateCmsPolicySchema, CreateCmsPolicyType, UpdateCmsPolicyType } from '@/types/apps/ict-advisory-system/terms-conditions-manager/schema';
import { handleUpdateContent } from '@/components/common/validation/web-editor';
import LoadingDialog from '@/components/common/form/Loading';

const defaultFormData: GetPolicyResponse = {
    policyId: 0,
    title: '',
    content: '',
    type: '',
    activeFlag: 'Y',
    displayOrder: 1,
    startDate: '',
    endDate: '',
};

const type_config = [
    { label: '전체', value: '', hidden: true },
    { label: '기업', value: '기업' },
    { label: '전문가', value: '전문가' },
    { label: '자문신청서', value: '자문신청서' },
    { label: '경비신청서', value: '경비신청서' },
];

const defaultFilters = {
    type: '',
    startDate: '',
    endDate: '',
};

let fixedFilters = defaultFilters;

const TermsConditionsManagerTab = () => {
    let today = new Date();
    let tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0); // 시간을 00:00:00으로 설정
    tomorrow = new Date(tomorrow.getTime() + 9 * 60 * 60 * 1000);

    const minDate = tomorrow.toISOString();

    const { getPolicies, getPolicy, createPolicy, updatePolicy, deletePolicy } = useApiAdvisorySystem();

    const [policiesData, setPoliciesData] = useState<PoliciesContent[]>([]);
    const [totalRecords, setTotalRecords] = useState<number>(0);

    const [pastPoliciesData, setPastPoliciesData] = useState<PoliciesContent[]>([]);
    const [pastTotalRecords, setPastTotalRecords] = useState<number>(0);

    const [page, setPage] = useState<number>(1);
    const [pastPage, setPastPage] = useState<number>(1);
    const pageSize = 10;

    const [filters, setFilters] = useState(defaultFilters);

    const [modal, setModal] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [formData, setFormData] = useState<GetPolicyResponse>(defaultFormData);

    const [isLoadPrevVersionModalOpen, setIsLoadPrevVersionModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [isDeleteRow, setIsDeleteRow] = useState<number>(0);

    const [selectedPolicyId, setSelectedPolicyId] = useState<number>(0);

    const [modalKey, setModalKey] = useState(0);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreateCmsPolicyType | UpdateCmsPolicyType>({
        resolver: zodResolver(isEdit ? UpdateCmsPolicySchema : CreateCmsPolicySchema),
        defaultValues: defaultFormData,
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

        Object.keys(errors).forEach((field) => {
            const value = formData[field as keyof CreateCmsPolicyType];
            console.log(`Error in field ${field}:`, value);
        });
    });

    const handleGetPolicies = async () => {
        const request: GetPoliciesRequest = {
            type: fixedFilters.type,
            startDate: fixedFilters.startDate,
            endDate: fixedFilters.endDate,
        };

        try {
            const response = await getPolicies(request, page - 1, pageSize);
            setPoliciesData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFilters.type = '';
        handleGetPolicies();
    }, []);

    const handleGetPolicy = async (policyId: number) => {
        setIsEdit(true);
        setSelectedPolicyId(policyId);

        const request: GetPolicyRequest = {
            policyId: policyId,
        };

        try {
            const response = await getPolicy(request);
            setFormData(response);
            reset(response);
        } catch (error) {
            console.log(error);
        }

        setModal(true);
    };

    const handleCreatePolicy = async () => {
        const request: CreatePolicyRequest = {
            title: formData.title,
            content: formData.content,
            type: formData.type,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
            startDate: formData.startDate,
            endDate: formData.endDate,
        };

        try {
            const response = await createPolicy(request);
            setFormData(response);
        } catch (error) {
            console.log(error);
        }
    };

    const handleUpdatePolicy = async () => {
        const request: UpdatePolicyRequest = {
            policyId: formData.policyId,
            title: formData.title,
            content: formData.content,
            type: formData.type,
            activeFlag: formData.activeFlag,
            displayOrder: formData.displayOrder,
            startDate: formData.startDate,
            endDate: formData.endDate,
        };

        try {
            await updatePolicy(request);
        } catch (error) {
            console.log(error);
        }
    };

    const handleDeletePolicy = async () => {
        const request: DeletePolicyRequest = {
            policyId: isDeleteRow,
        };

        try {
            await deletePolicy(request);
            setIsDeleteRow(0);
        } catch (error) {
            console.log(error);
        }
        handleGetPolicies();
    };

    const handleCloseModal = () => {
        setModal(false);
        setFormData(defaultFormData);
        setIsEdit(false);
        setPastPoliciesData([]);
        setPastTotalRecords(0);
        reset(defaultFormData);
    };

    const handleCreate = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        await handleEditorChange();
        await handleCreatePolicy();
        await handleGetPolicies();

        handleCloseModal();
        setIsLoading(false);
    };

    const handleUpdate = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);

        await handleEditorChange();
        await handleUpdatePolicy();
        await handleGetPolicies();

        handleCloseModal();
        setSelectedPolicyId(0);
        setIsLoading(false);
    };

    const handleDeleteBanner = async () => {
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        await handleDeletePolicy();
        await handleGetPolicies();

        handleCloseModal();
        setSelectedPolicyId(0);
        setIsLoading(false);
    };

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSelectChange = (value: string) => {
        setFormData((prev) => ({ ...prev, type: value }));
    };

    const handleEditorChange = async () => {
        const editorContent = (window as any).DEXT5.getBodyValue('content');
        formData.content = editorContent;
        console.log(formData.content);
    };

    const handleDateChange = (type: 'startDate' | 'endDate', value: string) => {
        const newDate = new Date(value);
        const today = new Date(new Date().getTime() + 9 * 60 * 60 * 1000);
        console.log('today', today);
        today.setHours(0, 0, 0, 0);

        if (type === 'startDate') {
            if (newDate < today) {
                setFormData((prev) => ({
                    ...prev,
                    startDate: today.toISOString(),
                }));
                setValue('startDate', today.toISOString());
                return;
            }

            if (formData.endDate && new Date(value) > new Date(formData.endDate)) {
                setFormData((prev) => ({
                    ...prev,
                    startDate: value,
                    endDate: value,
                }));
                setValue('startDate', value);
                setValue('endDate', value);
            } else {
                setFormData((prev) => ({
                    ...prev,
                    startDate: value,
                }));
                setValue('startDate', value);
            }
        } else {
            if (formData.startDate && new Date(value) < new Date(formData.startDate)) {
                setFormData((prev) => ({
                    ...prev,
                    startDate: value,
                    endDate: value,
                }));
                setValue('startDate', value);
                setValue('endDate', value);
            } else {
                setFormData((prev) => ({
                    ...prev,
                    endDate: value,
                }));
                setValue('endDate', value);
            }
        }
    };

    useEffect(() => {
        handleGetPolicies();
    }, [page, fixedFilters.type]);

    const handleGetPoliciesForPastVersion = async () => {
        const request: GetPoliciesRequest = {
            type: formData.type,
            startDate: '',
            endDate: '',
        };

        try {
            const response = await getPolicies(request, pastPage - 1, pageSize);
            setPastPoliciesData(response.content);
            setPastTotalRecords(response.totalElements);
        } catch (error) {
            console.log(error);
        }
    };

    const handleGetPolicyForPastVersion = async (policyId: number) => {

        reset(defaultFormData);
        
        setIsLoadPrevVersionModalOpen(false);

        let today = new Date();
        let tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0); // 시간을 00:00:00으로 설정
        tomorrow = new Date(tomorrow.getTime() + 9 * 60 * 60 * 1000);

        const request: GetPolicyRequest = {
            policyId: policyId,
        };

        try {
            const response = await getPolicy(request);
            setFormData((prev) => ({
                ...prev,
                ...response,
                startDate: tomorrow.toISOString(),
                endDate: '9999-12-31T00:00:00',
            }));
            reset({...response, startDate: tomorrow.toISOString(), endDate: '9999-12-31T00:00:00'});
        } catch (error) {
            console.log(error);
        }
        setModalKey((prev) => prev + 1);
    };

    useEffect(() => {
        if (modal) {
            handleGetPoliciesForPastVersion();
        }
    }, [formData.type, modal, pastPage]);

    const handleSearch = () => {
        fixedFilters = {
            type: filters.type,
            startDate: filters.startDate,
            endDate: filters.endDate,
        };

        if (page === 1) {
            handleGetPolicies();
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
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setPage(1);
        handleGetPolicies();
    };

    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'displayOrder',
            title: '표출 순서',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'type',
            title: '구분',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>이용약관명</div>,
            width: 350,
            textAlign: 'left',
            render: (record) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.title}
                </div>
            ),
        },
        {
            accessor: 'activeFlag',
            title: '표출 여부',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'displayPeriod',
            title: '표출 기간',
            width: 300,
            textAlign: 'center',
            render: (record) => (
                <div className="text-center">
                    {record.startDate ? record.startDate.split('T')[0] : ''} ~ {record.endDate ? record.endDate.split('T')[0] : ''}
                </div>
            ),
        },
        {
            accessor: 'manage',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (record) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton text="삭제" onClick={() => {setIsDeleteRow(record.policyId); setIsDeleteModalOpen(true);}} />
                    <EditButton text="수정" onClick={() => handleGetPolicy(record.policyId)} />
                </div>
            ),
        },
    ] as DataTableColumn<PoliciesContent>[];

    const PastVersion_columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 50,
            textAlign: 'center',
        },
        {
            accessor: 'displayOrder',
            title: '표출 순서',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'type',
            title: '구분',
            width: 100,
            textAlign: 'center',
            render: (record) => (
                <div className="whitespace-pre-wrap break-keep text-center">
                    {record.type}
                </div>
            ),
        },
        {
            accessor: 'title',
            title: '이용약관명',
            width: 150,
            textAlign: 'center',
            render: (record) => <div className="whitespace-pre-wrap break-keep text-left">{record.title}</div>,
        },
        {
            accessor: 'activeFlag',
            title: '표출 여부',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'displayPeriod',
            title: '표출 기간',
            width: 100,
            textAlign: 'center',
            render: (record) => (
                <div className="whitespace-pre-wrap break-keep text-center">
                    {record.startDate ? record.startDate.split('T')[0] : ''} ~ {record.endDate ? record.endDate.split('T')[0] : ''}
                </div>
            ),
        },
        {
            accessor: 'action',
            title: '선택',
            width: 50,
            textAlign: 'center',
            render: (record) => (
                <div className="flex justify-center">
                    <EditButton 
                        text="선택" 
                        onClick={() => {
                            setSelectedPolicyId(record.policyId);
                            setIsLoadPrevVersionModalOpen(true);
                        }}
                    />
                </div>
            ),
        },
    ] as DataTableColumn<PoliciesContent>[];

    return (
        <div className="panel mt-0">
            <>
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}
                    additionalComponent={
                        <RegisterButton onClick={() => {
                            setModal(true);
                            console.log(pastPoliciesData);
                        }} />
                    }
                >
                    <ButtonFilter
                        label="구분"
                        value={filters.type}
                        options={type_config.map((type) => ({
                            label: type.label,
                            value: type.value,
                        }))}
                        onChange={(value) => {
                            setFilters({ ...filters, type: value });
                            fixedFilters.type = value;
                        }}
                    />

                    <DatePickerPeriodFilter
                        label="표출 기간"
                        startDate={filters.startDate}
                        endDate={filters.endDate}
                        startDateChange={(value) => {
                            const startDate = new Date(value);
                            if (!filters.endDate) {
                                // 종료일이 없으면 시작일로부터 3년 후로 설정
                                const threeYearsLater = new Date(startDate);
                                threeYearsLater.setFullYear(threeYearsLater.getFullYear() + 3);
                                
                                setFilters({ 
                                    ...filters, 
                                    startDate: value,
                                    endDate: threeYearsLater.toISOString() 
                                });
                            } else if (startDate > new Date(filters.endDate)) {
                                // 시작일이 종료일보다 늦으면 종료일을 시작일로 설정
                                setFilters({ 
                                    ...filters, 
                                    startDate: value,
                                    endDate: value 
                                });
                            } else {
                                // 정상적인 경우
                                setFilters({ 
                                    ...filters, 
                                    startDate: value 
                                });
                            }
                        }}
                        endDateChange={(value) => {
                            const endDate = new Date(value);
                            if (!filters.startDate) {
                                setFilters({ 
                                    ...filters, 
                                    startDate: value,
                                    endDate: value 
                                });
                            } else if (endDate < new Date(filters.startDate)) {
                                setFilters({ 
                                    ...filters, 
                                    startDate: value,
                                    endDate: value 
                                });
                            } else {
                                setFilters({ 
                                    ...filters, 
                                    endDate: value 
                                });
                            }
                        }}
                    />
                </SearchFilter>

                <DataTableWrapper columns={columns} data={policiesData} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={setPage} />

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
                                    <Dialog.Panel key={modalKey} as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                        <ModalCloseButton handleCloseModal={handleCloseModal} />
                                        <ModalTitle title={isEdit ? '약관관리 수정' : '약관관리 등록'} />

                                        <form onSubmit={onSubmit}>
                                            <FormField.Select
                                                label="구분"
                                                name="type"
                                                options={type_config}
                                                onChange={(value) => {
                                                    handleSelectChange(value);
                                                    setValue('type', value);
                                                }}
                                                value={formData.type}
                                                required
                                                error={errors.type?.message}
                                            />

                                            <FormField.Input
                                                label="표출 순서"
                                                id="displayOrder"
                                                type="number"
                                                value={formData.displayOrder}
                                                onChange={(e) => {
                                                    handleInputChange(e);
                                                    setValue('displayOrder', Number(e.target.value) || 0);
                                                }}
                                                required
                                                error={errors.displayOrder?.message}
                                            />

                                            <FormField.Input
                                                label="이용약관명"
                                                id="title"
                                                value={formData.title}
                                                onChange={(e) => {
                                                    handleInputChange(e);
                                                    setValue('title', e.target.value);
                                                }}
                                                required
                                                error={errors.title?.message}
                                            />

                                            <FormField.DatePickerPeriod
                                                label="표출기간"
                                                startDate={formData.startDate}
                                                endDate={formData.endDate}
                                                onStartDateChange={(value) => handleDateChange('startDate', value)}
                                                onEndDateChange={(value) => handleDateChange('endDate', value)}
                                                startPlaceholder={isEdit ? formData.startDate.split('T')[0] : '시작일'}
                                                endPlaceholder={isEdit ? formData.endDate.split('T')[0] : '종료일'}
                                                minDate={minDate}
                                                required
                                                error={[
                                                    errors.startDate?.message ? errors.startDate?.message : '',
                                                    errors.startDate?.message ? ' ' : '',
                                                    errors.endDate?.message ? errors.endDate?.message : '',
                                                ].filter(Boolean).join(' ')}
                                            />

                                            <FormField.Radio
                                                label="활성화 여부"
                                                name="activeFlag"
                                                options={[
                                                    { label: '활성화', value: 'Y' },
                                                    { label: '비활성화', value: 'N' },
                                                ]}
                                                onChange={(value) => {
                                                    setFormData({ ...formData, activeFlag: value });
                                                }}
                                                value={formData.activeFlag as 'Y' | 'N'}
                                                required
                                                // error={errors.activeFlag?.message}
                                            />

                                            <FormField.WebEditor
                                                label="내용"
                                                id="content"
                                                value={formData.content}
                                                site="cnsut"
                                                editorConfig={{
                                                    id: 'content',
                                                    initData: formData.content,
                                                }}
                                                required
                                                error={errors.content?.message}
                                            />

                                            <div className="flex flex-wrap justify-end gap-2 mb-4">
                                                <ListFormButton type="button" text="목록" onClick={() => setModal(false)} />

                                                {/* {isEdit && (
                                                    <DeleteFormButton
                                                        type="button"
                                                        text="삭제"
                                                        onClick={() => {
                                                            setSelectedPolicyId(formData.policyId);
                                                            setIsDeleteModalOpen(true);
                                                        }}
                                                    />
                                                )} */}

                                                {!isEdit && (
                                                    <CreateFormButton
                                                        type="submit"
                                                        text="등록"
                                                        onClick={() => {
                                                            handleUpdateContent({
                                                                setValue: setValue,
                                                                setFormData: setFormData,
                                                                formData: formData,
                                                                parameterName: 'content',
                                                            });
                                                        }}
                                                    />
                                                )}

                                                {isEdit && (
                                                    <UpdateFormButton
                                                        type="submit"
                                                        text="수정"
                                                        onClick={() => {
                                                            handleUpdateContent({
                                                                setValue: setValue,
                                                                setFormData: setFormData,
                                                                formData: formData,
                                                                parameterName: 'content',
                                                            });
                                                        }}
                                                    />
                                                )}
                                            </div>

                                        </form>

                                        <hr className="mb-4 my-4 border-t border-gray-300" />

                                        <ModalTitle title='이전버전 불러오기'/>

                                        <DataTableWrapper
                                            data={pastPoliciesData}
                                            columns={PastVersion_columns}
                                            pageSize={pageSize}
                                            page={pastPage}
                                            onPageChange={setPastPage}
                                            totalRecords={pastTotalRecords}
                                        />
                                        
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                {/* 이전버전 불러오기 모달 */}
                <CheckModal
                    isOpen={isLoadPrevVersionModalOpen}
                    onClose={() => setIsLoadPrevVersionModalOpen(false)}
                    onConfirm={() => {
                        handleGetPolicyForPastVersion(selectedPolicyId);
                    }}
                    type="create"
                    title="이전버전 불러오기"
                    message="이전버전을 불러오시겠습니까?"
                />

                {/* 등록 확인 모달 */}
                <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreate} type="create" />

                {/* 수정 확인 모달 */}
                <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdate} type="update" />

                {/* 삭제 확인 모달 */}
                <CheckModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={() => {
                        setIsLoading(true);
                        if (isDeleteRow) {
                            handleDeletePolicy();
                            setIsDeleteModalOpen(false);
                        }
                        setIsLoading(false);
                    }}
                    type="delete"
                />

                <LoadingDialog isLoading={isLoading} />
            </>
        </div>
    );
};

export default TermsConditionsManagerTab;
