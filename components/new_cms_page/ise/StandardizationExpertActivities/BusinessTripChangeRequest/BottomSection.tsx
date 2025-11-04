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
    onStatusUpdate: (status: '01' | '02' | '03') => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, setIsModalOpen, onStatusUpdate }: Props) => {
    const actions = {
        onUnApprove: () => {
            if (selectedRows.length === 0) {
                alert('선택된 항목이 없습니다.');
                return;
            }
            onStatusUpdate('01'); // 01: 대기 (미승인)
        },
        onReject: () => {
            if (selectedRows.length === 0) {
                alert('선택된 항목이 없습니다.');
                return;
            }
            setIsModalOpen(true);
        },
        onApprove: () => {
            if (selectedRows.length === 0) {
                alert('선택된 항목이 없습니다.');
                return;
            }
            onStatusUpdate('02'); // 02: 승인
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
