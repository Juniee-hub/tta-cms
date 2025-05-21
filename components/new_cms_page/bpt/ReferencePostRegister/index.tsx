'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TabSection from './TabSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export interface SearchType {
    range: string;
    searchValue: string;
}

const ReferencePostRegister = () => {
    return (
        <>
            <Title>게시글 등록</Title>
            <TableSection />
            <BottomSection />
        </>
    );
};

export default ReferencePostRegister;
