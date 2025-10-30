'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';

export interface SearchType {
    searchValue: string;
}

const BusinessTripActivityApplication = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const router = useRouter();

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.BUSINESS_TRIP_ACTIVITY_APPLICATION}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSaveReject = () => {
        const isConfirmed = window.confirm('저장 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 저장 기능 추가
            setIsModalOpen(false);
            setSelectedRows([]);
        }
        return;
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    return (
        <>
            <Title>출장신청 수요조사 활동신청</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={10} selectedRows={selectedRows} setSelectedRows={setSelectedRows} handleRowSelect={handleRowSelect} />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={10}
                totalCount={30}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setIsModalOpen={setIsModalOpen}
            />
            <ModalLayout title="전문가 소속기관 관리" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <ReasonInputModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={onSaveReject} />
            </ModalLayout>
        </>
    );
};

export default BusinessTripActivityApplication;
