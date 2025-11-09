import Pagination from '@/components/new_cms/common/Pagination';

interface Props {
    totalPages: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    hasData?: boolean;
}

const BottomSection = ({ totalPages, currentPage, onPageChange, renderCount, hasData = true }: Props) => {
    if (!hasData) {
        return null;
    }

    const safeTotalPages = Math.max(1, totalPages);

    return (
        <section className="mt-[34px] flex items-center justify-center self-stretch">
            <Pagination totalPage={safeTotalPages} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
        </section>
    );
};

export default BottomSection;
