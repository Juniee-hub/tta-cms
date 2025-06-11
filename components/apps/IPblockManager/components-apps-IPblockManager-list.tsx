'use client';

import { CreateFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import { ButtonFilter } from '@/components/common/search/button-filter';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { CreateIpSchema, CreateIpType, UpdateIpSchema, UpdateIpType } from '@/types/apps/IPblockManager/schema';
import { GetIpsItem } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { DeleteIpInfoRequest } from '@/types/parameters';
import { toast } from '@/hooks/use-toast';
import CheckModal from '@/components/common/modal/check-modal';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import LoadingDialog from '@/components/common/form/Loading';

const cols = [
    { accessor: 'name', title: '관리용 이름' },
    { accessor: 'ipAddr', title: 'IP 주소' },
];

const defaultFilters = {
    permitFlag: '',
    searchType: cols[0].accessor,
    keyword: '',
};

let fixedFilters = defaultFilters;

const IPblockManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const defaultParams = {
        ipAddr: '',
        name: '',
        permitFlag: '',
    };
    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);

    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<GetIpsItem[]>([]);
    const [isEdit, setIsEdit] = useState(false);
    const [isAllowed, setIsAllowed] = useState<boolean | null>(null);

    const [IPmanagerModal, setIPmanagerModal] = useState(false);
    const [permitFlag, setPermitFlag] = useState<null | 'Y' | 'N'>(null);
    const [idIPs, setIdIPs] = useState<number>(0);

    const { postGetIps, postGetIp, postUpdateIpInfo, postCreateIpInfo, postDeleteIpInfo } = useApiPortals();

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);
    const [formData, setFormData] = useState(defaultParams);

    const [deleteIpId, setDeleteIpId] = useState<number>(0);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreateIpType | UpdateIpType>({
        resolver: zodResolver(isEdit ? (UpdateIpSchema as any) : (CreateIpSchema as any)),
        defaultValues: defaultParams,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(async (data) => {
        if (isEdit) {
            setIsUpdateModalOpen(true);
        } else {
            setIsCreateModalOpen(true);
        }
    });

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const fetchIpData = async (permitFlag: string | null) => {
        const request = {
            searchType: fixedFilters.searchType,
            keyword: fixedFilters.keyword,
            permitFlag: permitFlag,
        };

        try {
            const response = await postGetIps(request, page - 1, pageSize);
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFilters.permitFlag = '';
        fetchIpData(null);
    }, []);

    const handleApplyClick = (isAllowed: boolean | null) => {
        setIsAllowed(isAllowed);
        setPermitFlag(isAllowed === null ? null : isAllowed ? 'Y' : 'N');
        fetchIpData(isAllowed === null ? null : isAllowed ? 'Y' : 'N');
    };

    const handleRowClick = async (ipId: number) => {
        try {
            const response = await postGetIp({
                ipId: ipId,
            });

            setFormData({
                ipAddr: response.ipAddr,
                name: response.name,
                permitFlag: response.permitFlag,
            });
            reset(response);

            setIPmanagerModal(true);
            setIsEdit(true);
            setIdIPs(ipId);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const handleUpdateClick = async () => {

        setIsUpdateModalOpen(false);
        setIsLoading(true);

        try {
            const response = await postUpdateIpInfo({
                ipId: idIPs,
                name: formData.name,
                ipAddr: formData.ipAddr,
                permitFlag: formData.permitFlag,
            });

            if (response) {
                fetchIpData(permitFlag);
            }
        } catch (error) {
            console.log('Error:', error);
        }
        
        handleCloseModal();
        setIsLoading(false);
    };

    const handleOpen = () => {
        setIPmanagerModal(true);
        setIsEdit(false);
        setFormData({
            ipAddr: '',
            name: '',
            permitFlag: 'Y',
        });
    };

    const handleCreateClick = async () => {

        setIsCreateModalOpen(false);
        setIsLoading(true);

        try {
            const response = await postCreateIpInfo({
                name: formData.name,
                ipAddr: formData.ipAddr,
                permitFlag: formData.permitFlag,
            });

            if (response) {
                fetchIpData(permitFlag);
            }
        } catch (error) {
            console.log('Error:', error);
        }

        handleCloseModal();
        setIsLoading(false);
    };

    const handleDelete = async () => {

        setIsDeleteModalOpen(false);
        setIsLoading(true);
        const requestData: DeleteIpInfoRequest = {
            ipId: deleteIpId,
        };

        try {
            await postDeleteIpInfo(requestData);
            fetchIpData(permitFlag);
            toast({
                title: 'Delete Success',
            });
        } catch (error) {
            console.log('Error:', error);
            toast({
                title: 'Delete Failed',
            });
        }

        setIsLoading(false);
    };

    const handleCloseModal = () => {
        setIPmanagerModal(false);
        setTimeout(() => {
            setFormData({
                ipAddr: '',
                name: '',
                permitFlag: 'Y',
            });
            reset(defaultParams);
        }, 200);
    };

    const handleSearch = () => {
        fixedFilters = {
            permitFlag: filters.permitFlag,
            searchType: filters.searchType,
            keyword: filters.keyword,
        };

        if (page === 1) {
            fetchIpData(permitFlag);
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
        setPermitFlag(null);
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        setPage(1);
        fetchIpData(permitFlag);
    };

    useEffect(() => {
        if (resetfilters) {
            fetchIpData(permitFlag);
            setResetfilters(false);
        } else {
            fetchIpData(permitFlag);
        }
    }, [page, resetfilters]);

    useEffect(() => {
        setValue('permitFlag', formData.permitFlag);
    }, [formData.permitFlag, setValue]);
    
    const columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'name',
            title: <div className="text-center">관리용 이름</div>,
            width: 350,
            textAlign: 'left',
            render: (record: GetIpsItem) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.name}
                </div>
            ),
        },
        {
            accessor: 'ipAddr',
            title: 'IP 주소',
            width: 200,
            textAlign: 'center',
            render: (record: GetIpsItem) => (
                <div className="whitespace-pre-wrap break-keep">
                    {record.ipAddr}
                </div>
            ),
        },
        {
            accessor: 'permit_flag',
            title: '허용/차단',
            width: 200,
            textAlign: 'center',
            render: (record) => <span>{record.permitFlag === 'Y' ? '허용' : '차단'}</span>,
        },
        {
            accessor: 'actions',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (record) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        text="삭제"
                        onClick={() => {
                            setDeleteIpId(record.ipId);
                            setIsDeleteModalOpen(true);
                        }}
                    />
                    <EditButton text="수정" onClick={() => handleRowClick(record.ipId)} />
                </div>
            ),
        },
    ] as DataTableColumn<GetIpsItem>[];

    return (
        <div className="panel mt-0">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={handleOpen} text="등록" />}>
                <ButtonFilter
                    label="허용/차단"
                    value={filters.permitFlag}
                    options={[
                        { label: '전체', value: '' },
                        { label: '허용', value: 'Y' },
                        { label: '차단', value: 'N' },
                    ]}
                    onChange={(value) => {
                        setFilters({ ...filters, permitFlag: value });
                        handleApplyClick(value === '' ? null : value === 'Y');
                    }}
                />

                <SearchConditionFilter
                    searchType={filters.searchType}
                    keyword={filters.keyword}
                    options={cols}
                    onSearchTypeChange={(value) => setFilters({ ...filters, searchType: value })}
                    onKeywordChange={(value) => setFilters({ ...filters, keyword: value })}
                    onKeyPress={handleKeyPress}
                />
            </SearchFilter>

            <DataTableWrapper data={recordsData} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

            <Transition appear show={IPmanagerModal} as={Fragment}>
                <Dialog as="div" open={IPmanagerModal} onClose={handleCloseModal}>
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

                                    <ModalTitle title={isEdit ? 'IP 허용/차단 수정' : 'IP 허용/차단 등록'} />

                                    <div className="pt-4">
                                        <form onSubmit={onSubmit}>
                                            <div className="mb-4 items-start justify-between">
                                                <FormField.Input
                                                    label="관리용 이름"
                                                    id="name"
                                                    value={formData.name}
                                                    maxLength={100}
                                                    onChange={(e) => {
                                                        handleInputChange(e);
                                                        setValue('name', e.target.value);
                                                    }}
                                                    required
                                                    error={errors.name?.message}
                                                />
                                            </div>
                                            <div className="mb-4 items-start justify-between">
                                                <FormField.Input
                                                    label="IP 주소"
                                                    id="ipAddr"
                                                    value={formData.ipAddr}
                                                    maxLength={100}
                                                    onChange={(e) => {
                                                        handleInputChange(e);
                                                        setValue('ipAddr', e.target.value);
                                                    }}
                                                    required
                                                    error={errors.ipAddr?.message}
                                                />
                                            </div>
                                            <div className="mb-4 items-start justify-between">
                                                <FormField.Radio
                                                    label="허용/차단 여부"
                                                    name="permitFlag"
                                                    value={formData.permitFlag as 'Y' | 'N'}
                                                    options={[
                                                        { label: '허용', value: 'Y' },
                                                        { label: '차단', value: 'N' },
                                                    ]}
                                                    onChange={(value) => setFormData({ ...formData, permitFlag: value as 'Y' | 'N' })}
                                                    required
                                                    error={errors.permitFlag?.message}
                                                />
                                            </div>

                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <ListFormButton
                                                    type="button"
                                                    onClick={() => {
                                                        setIPmanagerModal(false);
                                                    }}
                                                />
                                                {isEdit ? <UpdateFormButton type="submit" /> : <CreateFormButton type="submit" />}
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
            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreateClick} type="create" />

            {/* 수정 확인 모달 */}
            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateClick} type="update" />

            {/* 삭제 확인 모달 */}
            <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDelete} type="delete" />
        
            <LoadingDialog isLoading={isLoading} />

        </div>
    );
};

export default IPblockManagerListTable;
