'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export interface SearchType {
    count: string;
    searchValue: string;
}

const MailTemplateManageMentRegisterRegister = () => {
    return (
        <>
            <Title>템플릿 관리 등록</Title>
            <TableSection />
            <BottomSection />
        </>
    );
};

export default MailTemplateManageMentRegisterRegister;
