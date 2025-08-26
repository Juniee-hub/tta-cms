'use client';

import Title from '@/components/ui/new-cms/Title';
import { useCallback, useState } from 'react';
import SearchSection, { FormValues } from './SearchSection';
import TableSection from './TableSection';

const ManageCurrentSituation = () => {
    // 검색 조건을 state로 관리
    const [search, setSearch] = useState<Partial<FormValues> | null>(null);

    const onSubmit = useCallback((values: FormValues) => {
        // 빈 값 제거
        const cleaned = Object.fromEntries(Object.entries(values).filter(([_, v]) => v !== '' && v != null)) as Partial<FormValues>;

        setSearch(cleaned);
    }, []);

    return (
        <>
            <Title>사업참가자 현황</Title>
            <SearchSection onSubmit={onSubmit} />
            <TableSection searchValue={search} />
        </>
    );
};

export default ManageCurrentSituation;
