import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    return (
        <section className="relative mt-[34px] flex items-center justify-center self-stretch">
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="absolute right-0 flex gap-3">
                <Button width="w-[120px]" variant="red" fontWeight="bold">
                    자격정지 처리
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy">
                    메일 발송
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
