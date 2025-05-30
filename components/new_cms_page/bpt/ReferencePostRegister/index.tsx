'use client';

import Title from '@/components/ui/new-cms/Title';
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
