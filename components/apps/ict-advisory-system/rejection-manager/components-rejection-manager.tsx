'use client';

import { useEffect, useState } from 'react';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetUnsubscribeMembersResponse } from '@/types/advisorySystem/types';
import { GetUnsubscribeMembersRequestDTO, UpdateUnsubscribeRequestDTO } from '@/types/advisorySystem/parameters';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { FormField } from '@/components/common/form/FormField';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { SecondaryFormButton, UpdateFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';

const defaultFilters = {
    name: '',
    memberId: '',
    email: '',
    memberType: '',
};

let fixedFilters = defaultFilters;

const RejectionManagerListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [membersList, setMembersList] = useState<GetUnsubscribeMembersResponse>([]);
    const [checkedMembers, setCheckedMembers] = useState<string[]>([]);

    const [filters, setFilters] = useState(defaultFilters);

    const [isUnsubscribeModalOpen, setIsUnsubscribeModalOpen] = useState(false);
    const [isSubscribeModalOpen, setIsSubscribeModalOpen] = useState(false);

    const columns = [
        {
            accessor: 'select',
            title: '선택',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div className="flex h-full items-center justify-center">
                    <label className="tta-checkbox flex h-6 w-6 items-center justify-between">
                        <input
                            type="checkbox"
                            className="form-checkbox h-4 w-4 cursor-pointer appearance-none rounded-md border border-gray-400 checked:border-transparent checked:bg-blue-500"
                            checked={checkedMembers.some(member => member === row.memberId)}
                            onChange={() => {
                                if (checkedMembers.some(member => member === row.memberId)) {
                                    setCheckedMembers(checkedMembers.filter(member => member !== row.memberId));
                                } else {
                                    setCheckedMembers([...checkedMembers, row.memberId]);
                                }
                            }}
                        />
                        <span className="tta-checkbox--checkmark absolute top-0.5"></span>
                    </label>
                </div>
            ),
        },
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'name',
            title: '성명',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'memberId',
            title: '아이디',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'memberType',
            title: '회원구분',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'email',
            title: '이메일',
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'unsubscribeDate',
            title: '수신거부일',
            width: 150,
            textAlign: 'center',
        },
    ] as const;

    const { postGetUnsubscribeMembers, postDownloadUnsubscribeMembersExcel, postUpdateUnsubscribe, postUpdateSubscribe } = useApiAdvisorySystem();

    const cols = [
        { accessor: 'name', title: '성명' },
        { accessor: 'memberId', title: '아이디' },
        { accessor: 'email', title: '이메일' },
    ];

    const colsIsComp = [
        { accessor: '', title: '전체' },
        { accessor: 'Y', title: '기업' },
        { accessor: 'N', title: '전문가' },
    ];

    const fetchUnsubscribeMembers = async () => {
        let reqDTO: GetUnsubscribeMembersRequestDTO = {
            name: fixedFilters.name,
            memberId: fixedFilters.memberId,
            email: fixedFilters.email,
            // // memberType: fixedFilters.memberType,
        };

        try {
            const response = await postGetUnsubscribeMembers(reqDTO, page - 1, pageSize);
            setMembersList(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchUnsubscribeMembersDownloadExcelData = async () => {
        let reqDTO: GetUnsubscribeMembersRequestDTO = {
            name: fixedFilters.name,
            memberId: fixedFilters.memberId,
            email: fixedFilters.email,
            // // memberType: fixedFilters.memberType,
        };

        try {
            const response = await postDownloadUnsubscribeMembersExcel(reqDTO);
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '수신거부 목록.xlsx';
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const updateUnsubscribeMembers = async () => {
        let reqDTO: UpdateUnsubscribeRequestDTO = {
            userInfoList: checkedMembers.map((memberId) => ({ memberId: memberId })),
        };
        await postUpdateUnsubscribe(reqDTO);
    };

    const updateSubscribeMembers = async () => {
        let reqDTO: UpdateUnsubscribeRequestDTO = {
            userInfoList: checkedMembers.map((memberId) => ({ memberId: memberId })),
        };
        await postUpdateSubscribe(reqDTO);
    };

    const handleUpdateUnsubscribe = async () => {
        setIsUnsubscribeModalOpen(false);
        await updateUnsubscribeMembers();
        await fetchUnsubscribeMembers();
        setCheckedMembers([]);
    };
    
    const handleUpdateSubscribe = async () => {
        setIsSubscribeModalOpen(false);
        await updateSubscribeMembers();
        await fetchUnsubscribeMembers();
        setCheckedMembers([]);
    };

    const handleMembersSearch = () => {
        fixedFilters = filters;
        setPage(1);
        fetchUnsubscribeMembers();
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleMembersSearch();
        }
    };

    useEffect(() => {
        fetchUnsubscribeMembers();
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setPage(1);
        fetchUnsubscribeMembers();
    };

    const handleSearch = () => {
        fixedFilters = {
            memberType: filters.memberType,
            memberId: filters.memberId,
            name: filters.name,
            email: filters.email,
        };

        if (page === 1) {
            fetchUnsubscribeMembers();
        } else {
            setPage(1);
        }
    };

    return (
        <>
            <div className="panel mt-0">
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}
                    additionalComponent={
                        <div className="flex items-center justify-end gap-2">
                            <SecondaryFormButton
                                type="button"
                                text="엑셀 다운로드"
                                onClick={() => {
                                    fetchUnsubscribeMembersDownloadExcelData();
                                }}
                            />
                            
                            {/* <RegisterButton onClick={handleUpdateUnsubscribe} disabled={checkedMembers?.length === 0} /> */}
                            <UpdateFormButton
                                type="button"
                                text="수신거부 해제"
                                onClick={() => setIsSubscribeModalOpen(true)}
                                disabled={checkedMembers?.length === 0} />
                            <UpdateFormButton
                                type="button"
                                text="수신거부 등록"
                                onClick={() => setIsUnsubscribeModalOpen(true)}
                                disabled={checkedMembers?.length === 0} />
                        </div>
                    }
                >
                    <FormField.Select
                        label="담당관리자"
                        name="type"
                        options={cols.map((col) => ({
                            label: col.title,
                            value: col.accessor,
                        }))}
                        value={filters.memberType}
                        onChange={(e) => setFilters({ ...filters, memberType: e.target.value })}
                        className="!mb-0"
                    />
                    <TextFilter label="아이디" value={filters.memberId} onChange={(value) => setFilters({ ...filters, memberId: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                    <TextFilter label="이름" value={filters.name} onChange={(value) => setFilters({ ...filters, name: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                    <TextFilter label="이메일" value={filters.email} onChange={(value) => setFilters({ ...filters, email: value })} placeholder="제목 검색어 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>

                <DataTableWrapper columns={columns} data={membersList} totalRecords={totalRecords} pageSize={pageSize} page={page} onPageChange={(newPage) => setPage(newPage)} />
            </div>

            <CheckModal
                isOpen={isUnsubscribeModalOpen}
                onClose={() => setIsUnsubscribeModalOpen(false)}
                onConfirm={handleUpdateUnsubscribe}
                type="create"
                title='수신거부 등록'
                message='수신거부 등록을 진행하시겠습니까?'
                />

            <CheckModal
                isOpen={isSubscribeModalOpen}
                onClose={() => setIsSubscribeModalOpen(false)}
                onConfirm={handleUpdateSubscribe}
                type="update"
                title='수신거부 해제'
                message='수신거부 해제를 진행하시겠습니까?'
            />
        </>
    );
};

export default RejectionManagerListTable;
