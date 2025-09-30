'use client';
import Pagination from '@/components/new_cms/common/Pagination';
import { cn } from '@/lib/utils';
import { BottomContainer } from '@/components/new_cms/stc/container';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    return (
        <>
            <BottomContainer
                variant="pagination"
                pagination={{
                    pagination: <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />,
                }}
            />
        </>
    );
};

export default BottomSection;
