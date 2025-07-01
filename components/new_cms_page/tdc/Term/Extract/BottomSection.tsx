import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows }: Props) => {
    const onConfirm = (message: string) => {
        const confirm = window.confirm(message);

        if (confirm) {
            return;
        }

        return;
    };

    const handleSelectDelete = () => {
        if (selectedRows.length) {
            onConfirm('선택한 이력을 삭제하시겠습니까?');
            return;
        }

        return;
    };

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={handleSelectDelete}>
                이력 삭제
            </Button>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="w-60" />
        </section>
    );
};

export default BottomSection;
