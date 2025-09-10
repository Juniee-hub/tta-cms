'use client';

import Pagination from '@/components/new_cms/common/Pagination';
import { cn } from '@/lib/utils';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    ids: string[];
    handleSelectAll: (ids: string[]) => void;
    handleUnSelectAll: () => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, selectedRows, ids, handleSelectAll, handleUnSelectAll, renderCount }: Props) => {
    const styles = {
        ctn: `relative mt-[34px] flex items-center justify-center self-stretch`,
        innerCtn: `absolute flex gap-[12px]`,
    };

    return (
        <>
            <section className={cn(styles.ctn)}>
                <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            </section>
        </>
    );
};

export default BottomSection;
