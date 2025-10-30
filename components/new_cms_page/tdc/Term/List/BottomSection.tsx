'use client';
import Pagination from '@/components/new_cms/common/Pagination';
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
            <div className="w-60 gap-3" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3" />
        </section>
    );
};

export default BottomSection;
