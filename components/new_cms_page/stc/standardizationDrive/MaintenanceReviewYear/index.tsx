'use client';

import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    year: string;
}

const TITLE = `유지보수 검토년도`;

const MaintenanceReviewYear = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        year: `선택`,
    });

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} />
            <TableSection />
        </>
    );
};

export default MaintenanceReviewYear;
