'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import ListAllModalContent from './ListAllModalContent';
import { TDC } from '@/constants/routes';

export interface SearchType {
    category: string;
    searchValue: string;
}

const SettingsTermSubCategory = () => {
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [searchState, setSearchState] = useState<SearchType>({
        category: '전체',
        searchValue: '',
    });
    const [isListAllModalOpen, setIsListAllModalOpen] = useState(false);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onPageChange = (pageNumber: number) => {
        router.push(`${TDC.SETTINGS.TERM_SUB_CATEGORY}?page=${pageNumber}`);
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    return (
        <>
            <Title>분류 및 설정 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection selectedRows={selectedRows} setSelectedRows={setSelectedRows} handleRowSelect={handleRowSelect} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} selectedRows={selectedRows} setIsListAllModalOpen={setIsListAllModalOpen} />
            <ListAllModalContent isOpen={isListAllModalOpen} onClose={() => setIsListAllModalOpen(false)} />
        </>
    );
};

export default SettingsTermSubCategory;
