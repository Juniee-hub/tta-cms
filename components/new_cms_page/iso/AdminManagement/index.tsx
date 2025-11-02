'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import Title from '@/components/ui/new-cms/Title';
import { useAdminList } from './hooks/useAdminManagement';

const AdminManagement = () => {
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // API 호출 - 페이지는 0-based이므로 currentPage - 1
    const { data, isLoading, error } = useAdminList({
        page: currentPage - 1,
        size: 20,
    });

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISO.ADMIN_MANAGEMENT}?page=${pageNumber}`);
    };

    const adminList = data?.adminList?.content || [];
    const totalElements = data?.adminList?.totalElements || 0;

    return (
        <>
            <Title>관리자 관리</Title>
            <TableSection adminList={adminList} totalCount={totalElements} isLoading={isLoading} />
            <BottomSection 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={adminList.length} 
                totalCount={totalElements} 
            />
        </>
    );
};

export default AdminManagement;
