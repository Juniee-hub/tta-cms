'use client';
import Pagination from '@/components/new_cms/common/Pagination';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { usePathname } from 'next/navigation';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const path = usePathname();
    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-60" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" href={`${path}/create`}>
                등록
            </LinkButton>
        </section>
    );
};

export default BottomSection;
