import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { useUpdateMeetingList } from '../hooks';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    setSelectedRows: (rows: string[]) => void;
    setIsModalOpen: (open: boolean) => void;
    refetch: () => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, setSelectedRows, setIsModalOpen, refetch }: Props) => {
    const updateMeetingMutation = useUpdateMeetingList();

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
                alert('선택된 항목이 없습니다.');
                return;
            }
            onConfirm('미승인 하시겠습니까?', () => {
                const updateData = selectedRows.map((seq) => ({
                    stu: '01', // 미승인(대기)
                    mtrgCommSeq: seq,
                    userId: 'admin', // TODO: 실제 사용자 ID로 변경 필요
                }));

                updateMeetingMutation.mutate(
                    { updateMeetingList: updateData },
                    {
                        onSuccess: () => {
                            alert('미승인 처리되었습니다.');
                            setSelectedRows([]);
                            refetch();
                        },
                        onError: () => {
                            alert('미승인 처리 중 오류가 발생했습니다.');
                        },
                    }
                );
            });
        },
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
        onApprove: () => {
            if (selectedRows.length === 0) {
                alert('선택된 항목이 없습니다.');
                return;
            }
            onConfirm('승인 하시겠습니까?', () => {
                const updateData = selectedRows.map((seq) => ({
                    stu: '02', // 승인
                    mtrgCommSeq: seq,
                    userId: 'admin', // TODO: 실제 사용자 ID로 변경 필요
                }));

                updateMeetingMutation.mutate(
                    { updateMeetingList: updateData },
                    {
                        onSuccess: () => {
                            alert('승인되었습니다.');
                            setSelectedRows([]);
                            refetch();
                        },
                        onError: () => {
                            alert('승인 처리 중 오류가 발생했습니다.');
                        },
                    }
                );
            });
        },
    };

    return (
        <section className="mt-[34px] flex justify-between">
            <div className="flex gap-3">
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="red" 
                    onClick={actions.onUnApprove}
                    disabled={updateMeetingMutation.isPending}
                >
                    미승인
                </Button>
            </div>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="blue" 
                    onClick={actions.onReject}
                    disabled={updateMeetingMutation.isPending}
                >
                    반려
                </Button>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="navy" 
                    onClick={actions.onApprove}
                    disabled={updateMeetingMutation.isPending}
                >
                    승인
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
