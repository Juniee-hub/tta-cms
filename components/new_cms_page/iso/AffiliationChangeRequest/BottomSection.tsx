import Pagination from '@/components/new_cms/common/Pagination';

interface Props {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, totalPages, currentPage, onPageChange, renderCount }: Props) => {
    // 데이터가 없으면 페이지네이션을 표시하지 않음
    if (totalCount === 0 || totalPages === 0) {
        return null;
    }

    return (
        <section className="mt-[34px] flex items-center justify-center self-stretch">
            <Pagination totalPage={totalPages} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
        </section>
    );
};

export default BottomSection;
