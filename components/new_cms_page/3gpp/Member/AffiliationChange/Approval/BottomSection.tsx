import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    onReject: () => void;
    onApprove: () => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, onReject, onApprove, renderCount }: Props) => {
    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-60 gap-3" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <div className="w-[120px]" />
                <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={onReject}>
                    반려
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onApprove}>
                    승인
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
