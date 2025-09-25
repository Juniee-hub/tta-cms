import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    setSelectedRows: (rows: string[]) => void;
    setIsModalOpen: (open: boolean) => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, setSelectedRows, setIsModalOpen }: Props) => {
    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };
    const actions = {
        onUnApprove: () => {
            if (selectedRows.length === 0) {
                return;
            }
            onConfirm('미승인 하시겠습니까?', () => {
                setSelectedRows([]);
            });
        },
        onReject: () => {
            if (selectedRows.length !== 1) {
                return;
            }
            setIsModalOpen(true);
        },
        onApprove: () => {
            if (selectedRows.length === 0) {
                return;
            }
            onConfirm('승인 하시겠습니까?', () => {
                setSelectedRows([]);
            });
        },
    };
    return (
        <section className="mt-[34px] flex justify-between">
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onUnApprove}>
                    미승인
                </Button>
            </div>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={actions.onReject}>
                    반려
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onApprove}>
                    승인
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
