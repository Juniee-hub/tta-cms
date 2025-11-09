import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    setIsModalOpen: (open: boolean) => void;
    onApprove: () => void;
    onUnApprove: () => void;
    isProcessing?: boolean;
}

const BottomSection = ({
    totalCount,
    currentPage,
    onPageChange,
    renderCount,
    selectedRows,
    setIsModalOpen,
    onApprove,
    onUnApprove,
    isProcessing = false,
}: Props) => {
    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }
    };

    const actions = {
        onUnApprove: () => {
            if (selectedRows.length === 0) {
                alert('선택된 항목이 없습니다.');
                return;
            }
            onConfirm('미승인 하시겠습니까?', onUnApprove);
        },
        onReject: () => {
            if (selectedRows.length === 0) {
                alert('선택된 항목이 없습니다.');
                return;
            }
            if (selectedRows.length > 1) {
                alert('반려는 한 번에 하나의 항목만 선택할 수 있습니다.');
                return;
            }
            setIsModalOpen(true);
        },
        onApprove: () => {
            if (selectedRows.length === 0) {
                alert('선택된 항목이 없습니다.');
                return;
            }
            onConfirm('승인 하시겠습니까?', onApprove);
        },
    };

    return (
        <section className="mt-[34px] flex justify-between">
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onUnApprove} disabled={isProcessing}>
                    미승인
                </Button>
            </div>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={actions.onReject} disabled={isProcessing}>
                    반려
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onApprove} disabled={isProcessing}>
                    승인
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
