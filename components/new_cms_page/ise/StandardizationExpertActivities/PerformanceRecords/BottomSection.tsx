import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { useUpdateMandatoryPerformanceList } from '../hooks/useExpertActivitiesQueries';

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
    const updateMutation = useUpdateMandatoryPerformanceList();

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }
    };

    const actions = {
        onReject: () => {
            if (selectedRows.length === 0) {
                alert('선택된 항목이 없습니다.');
                return;
            }
            if (selectedRows.length !== 1) {
                alert('반려는 한 건씩만 가능합니다.');
                return;
            }
            setIsModalOpen(true);
        },
        onApprove: async () => {
            if (selectedRows.length === 0) {
                alert('선택된 항목이 없습니다.');
                return;
            }
            onConfirm('승인 하시겠습니까?', async () => {
                try {
                    await updateMutation.mutateAsync({
                        updateList: selectedRows.map((seq) => ({
                            stu: '02', // 승인
                            seq: parseInt(seq),
                        })),
                    });
                    alert('승인되었습니다.');
                    setSelectedRows([]);
                } catch (error) {
                    console.error('승인 실패:', error);
                    alert('승인에 실패했습니다.');
                }
            });
        },
    };

    return (
        <section className="mt-[34px] flex justify-between">
            <div className="flex gap-3" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="blue" 
                    onClick={actions.onReject}
                    disabled={updateMutation.isPending}
                >
                    반려
                </Button>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="navy" 
                    onClick={actions.onApprove}
                    disabled={updateMutation.isPending}
                >
                    승인
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
