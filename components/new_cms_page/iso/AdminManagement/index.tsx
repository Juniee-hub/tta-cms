'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import Title from '@/components/ui/new-cms/Title';

const AdminManagement = () => {
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.ADMIN_MANAGEMENT}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>관리자 관리</Title>
            <TableSection totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default AdminManagement;
