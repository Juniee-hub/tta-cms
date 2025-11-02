'use client';

import Pagination from '@/components/new_cms/common/Pagination';

interface Props {
    currentPage: number;
    onPageChange: (pageNumber: number) => void;
    renderCount: number;
    totalCount: number;
}

const BottomSection = ({ currentPage, onPageChange, renderCount, totalCount }: Props) => {
    return (
        <section className="mt-[34px] flex justify-center">
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
        </section>
    );
};

export default BottomSection;

