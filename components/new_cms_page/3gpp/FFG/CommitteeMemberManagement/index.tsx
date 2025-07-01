'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { THREE_GPP } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';

export interface SearchType {
    state: string;
    searchValue: string;
}

const CommitteeMemberManagement = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        state: '전체',
        searchValue: '',
    });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${THREE_GPP.FFG.COMMITTEE_MEMBER_MANAGEMENT}?page=${pageNumber}`);
    };

    const handleReject = () => {
        const [isSelected, isMultipleSelect] = [selectedRows.length > 0, selectedRows.length > 1];
        // 선택된 반려가 없을시
        if (!isSelected) {
            alert('다시 확인 후 시도 부탁드립니다.');
            return;
        }

        const confirmed = window.confirm('반려하시겠습니까?');

        if (!confirmed) return;
        // 여러개 선택시
        if (isMultipleSelect) {
            onReject();
            return;
        }

        return setIsRejectModalOpen(true);
    };

    const onReject = () => {
        //TODO: 반려 승인 api 로직 추가
        setSelectedRows([]);
        setIsRejectModalOpen(false);
        return;
    };

    const handleApprove = () => {
        const isSelected = selectedRows.length > 0;

        if (!isSelected) {
            alert('다시 확인 후 시도 부탁드립니다.');
            return;
        }

        const confirmed = window.confirm('승인하시겠습니까?');

        if (!confirmed) return;

        // TODO: 승인 api 로직 추가
        setSelectedRows([]);
        return;
    };

    return (
        <>
            <Title>TTA FFG</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} onReject={handleReject} onApprove={handleApprove} />
            {isRejectModalOpen && <ReasonInputModal isOpen={isRejectModalOpen} onClose={() => setIsRejectModalOpen(false)} title="반려 사유" onSave={onReject} />}
        </>
    );
};

export default CommitteeMemberManagement;
