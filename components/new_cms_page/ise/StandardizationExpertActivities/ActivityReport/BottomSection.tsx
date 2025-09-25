import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    return (
        <section className="mt-[34px] flex justify-center">
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
        </section>
    );
};

export default BottomSection;
