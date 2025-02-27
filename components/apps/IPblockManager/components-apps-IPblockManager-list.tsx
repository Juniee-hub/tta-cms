'use client';

import { DeleteButton, EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { ButtonFilter } from '@/components/common/search/button-filter';
import SearchFilter from '@/components/common/search/search-form';
import { SearchConditionFilter } from '@/components/common/search/searchtype-filter';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { CreateIpSchema, UpdateIpSchema } from '@/types/apps/IPblockManager/schema';
import { GetIpsItem } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { z } from 'zod';

type RowData = {
    ipId: number;
    turn: number;
    name: string;
    ip: string;
    status: boolean;
};

const cols = [
    { accessor: 'name', title: '관리용 이름' },
    { accessor: 'ipAddr', title: 'IP주소' },
];

const defaultFilters = {
    permitFlag: '',
    searchType: cols[0].accessor,
    keyword: '',
};

let fixedFilters = defaultFilters;

const IPblockManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);

    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<GetIpsItem[]>([]);
    const [selectedRow, setSelectedRow] = useState<RowData | null>(null);
    const [isEdit, setIsEdit] = useState(false);
    const [isAllowed, setIsAllowed] = useState<boolean | null>(null);

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal3, setModal3] = useState(false);
    const [permitFlag, setPermitFlag] = useState<null | 'Y' | 'N'>(null);
    const [idIPs, setIdIPs] = useState<number>(0);

    const { postGetIps, postGetIp, postUpdateIpInfo, postCreateIpInfo } = useApiPortals();

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formData, setFormData] = useState({
        ipAddr: '',
        name: '',
        permitFlag: '',
    });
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
            }
            return false;
        }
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
            console.error('Error:', error);
        }
    };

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

            setModal3(true);
            setIsEdit(true);
            setIdIPs(ipId);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleUpdateClick = async () => {
        try {
            const isValid = validateForm(UpdateIpSchema, formData);
            if (!isValid) return;
            const response = await postUpdateIpInfo({
                ipId: idIPs,
                name: formData.name,
                ipAddr: formData.ipAddr,
                permitFlag: formData.permitFlag,
            });

            if (response) {
                fetchIpData(permitFlag);
                setModal3(false);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleOpen = () => {
        setModal3(true);
        setIsEdit(false);
        setFormData({
            ipAddr: '',
            name: '',
            permitFlag: 'Y',
        });
    };

    const handleCreateClick = async () => {
        try {
            const isValid = validateForm(CreateIpSchema, formData);
            if (!isValid) return;
            const response = await postCreateIpInfo({
                name: formData.name,
                ipAddr: formData.ipAddr,
                permitFlag: formData.permitFlag,
            });

            if (response) {
                fetchIpData(permitFlag);
                setModal3(false);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleDelete = async (record: GetIpsItem) => {
        console.log(record);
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

    const columns = [
        {
            accessor: 'rowNum',
            title: '순번',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'name',
            title: '관리용 이름',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'ipAddr',
            title: 'IP주소',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'permit_flag',
            title: '허용/차단',
            width: 100,
            textAlign: 'center',
            render: (record) => <span>{record.permitFlag === 'Y' ? '허용' : '차단'}</span>,
        },
        {
            accessor: 'actions',
            title: '관리',
            width: 200,
            textAlign: 'center',
            render: (record) => (
                <div className="flex justify-center gap-2">
                    <EditButton text="수정" onClick={() => handleRowClick(record.ipId)} />
                    <DeleteButton text="삭제API필요" onClick={() => handleDelete(record)} />
                </div>
            ),
        },
    ] as DataTableColumn<GetIpsItem>[];

    return (
        <div className="panel mt-6">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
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

            <RegisterButton onClick={handleOpen} text="IP 등록" />

            <DataTableWrapper data={recordsData} columns={columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

            <Transition appear show={modal3} as={Fragment}>
                <Dialog
                    as="div"
                    open={modal3}
                    onClose={() => {
                        setModal3(false);
                        setErrors({});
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
                                                <div className="w-28 shrink-0 md:pt-2">관리용 이름</div>
                                                <div className="flex-1">
                                                    <input
                                                        type="text"
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                        className="form-input"
                                                        placeholder="기존 관리용 이름"
                                                    />
                                                    {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                                                </div>
                                            </div>
                                            <div className="mb-4 items-start justify-between gap-6 sm:flex">
                                                <div className="w-28 shrink-0 md:pt-2">IP주소</div>
                                                <div className="flex-1">
                                                    <input
                                                        type="text"
                                                        name="ipAddr"
                                                        value={formData.ipAddr}
                                                        onChange={(e) => setFormData({ ...formData, ipAddr: e.target.value })}
                                                        className="form-input"
                                                        placeholder="IP 주소"
                                                    />
                                                    {errors.ipAddr && <p className="text-sm text-red-500">{errors.ipAddr}</p>}
                                                </div>
                                            </div>
                                            <div className="mb-4 items-start justify-between gap-6 sm:flex">
                                                <div className="w-28 shrink-0">허용/차단 여부</div>
                                                <div className="flex flex-1 gap-1">
                                                    <label className="ml-2 mr-4">
                                                        <input
                                                            type="radio"
                                                            name="permitFlag"
                                                            value="Y"
                                                            checked={formData.permitFlag === 'Y'}
                                                            onChange={() => setFormData({ ...formData, permitFlag: 'Y' })}
                                                        />
                                                        허용
                                                    </label>
                                                    <label>
                                                        <input
                                                            type="radio"
                                                            name="permitFlag"
                                                            value="N"
                                                            checked={formData.permitFlag === 'N'}
                                                            onChange={() => setFormData({ ...formData, permitFlag: 'N' })}
                                                        />
                                                        차단
                                                    </label>
                                                    {errors.permitFlag && <p className="text-sm text-red-500">{errors.permitFlag}</p>}
                                                </div>
                                            </div>
                                        </div>
                                        <div className={`mt-8 flex items-center justify-end gap-2`}>
                                            <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={isEdit ? handleUpdateClick : handleCreateClick}>
                                                {isEdit ? '수정' : '등록'}
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-outline-dark gap-2"
                                                onClick={() => {
                                                    setModal3(false);
                                                    setErrors({});
                                                }}
                                            >
                                                목록
                                            </button>
                                        </div>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
};

export default IPblockManagerListTable;
