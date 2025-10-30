import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { Dispatch, SetStateAction } from 'react';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    pageSize: number;
    setIsCreate: Dispatch<SetStateAction<boolean>>;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, pageSize, setIsCreate }: Props) => {
    const totalPages = Math.ceil(totalCount / pageSize);
    
    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-[120px]" />
            <Pagination 
                totalPage={totalPages} 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={renderCount} 
            />
            <Button width="w-[113px]" variant="navy" fontWeight="bold" onClick={() => setIsCreate(true)}>
                기고서 등록
            </Button>
        </section>
    );
};

export default BottomSection;
