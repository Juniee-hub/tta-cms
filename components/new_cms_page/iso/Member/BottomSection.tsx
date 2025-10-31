import Pagination from '@/components/new_cms/common/Pagination';

interface Props {
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    totalCount: number;
    pageSize: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, pageSize }: Props) => {
    const totalPages = Math.ceil(totalCount / pageSize);
    
    return (
        <section className="mt-[34px] flex items-center justify-center self-stretch">
            <Pagination 
                totalPage={totalPages} 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={renderCount} 
            />
        </section>
    );
};

export default BottomSection;