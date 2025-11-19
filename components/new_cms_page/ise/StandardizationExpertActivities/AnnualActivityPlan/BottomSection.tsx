import Pagination from '@/components/new_cms/common/Pagination';

interface Props {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    onPageChange: (page: number) => void;
}

const BottomSection = ({ totalCount, totalPages, currentPage, onPageChange }: Props) => {
    const safeCurrentPage = currentPage <= 0 ? 1 : currentPage;
    const safeTotalPages = totalPages <= 0 ? 1 : totalPages;
    const blockSize = 10;

    return (
        <section className="mt-[34px] flex flex-col items-center gap-2">
            <span className="text-sm text-[#6D7882]">총 {totalCount}개</span>
            <Pagination totalPage={safeTotalPages} currentPage={safeCurrentPage} onPageChange={onPageChange} renderCount={blockSize} />
        </section>
    );
};

export default BottomSection;
