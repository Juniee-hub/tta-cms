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

const MailTemplate = () => {
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onPageChange = (pageNumber: number) => {
        router.push(`${TDC.MAIL.TEMPLATE}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>메일 관리</Title>
            <TableSection />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default MailTemplate;
