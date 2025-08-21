import { useState } from 'react';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import CompareModal from './CompareModal';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-60 gap-3" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red">
                    선택 삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" onClick={() => setIsCompareModalOpen(true)}>
                    비교
                </Button>
            </div>
            <CompareModal isOpen={isCompareModalOpen} onClose={() => setIsCompareModalOpen(false)} />
        </section>
    );
};

export default BottomSection;
