'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { TDC } from '@/constants/routes';

export interface SearchType {
    state: string;
    searchValue: string;
}

const Template = () => {
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onPageChange = (pageNumber: number) => {
        router.push(`${TDC.MANAGEMENT.INQUIRY.TEMPLATE}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>템플릿</Title>
            <TableSection />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default Template;
