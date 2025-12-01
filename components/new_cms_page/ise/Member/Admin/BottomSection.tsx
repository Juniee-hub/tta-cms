import Pagination from '@/components/new_cms/common/Pagination';

interface Props {
    totalPages: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalPages, currentPage, onPageChange, renderCount }: Props) => {
    return (
        <section className="mt-[34px] flex justify-center">
            <Pagination totalPage={totalPages} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
        </section>
    );
};

export default BottomSection;
