import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { useIseMentoringManagementApi } from '../api/mentoringManagement';

interface Props {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    setSelectedRows: (rows: string[]) => void;
    setIsModalOpen: (open: boolean) => void;
    refetchData: () => void;
}

const extractPlanSeqFromRowKey = (rowKey: string) => {
    if (!rowKey) return NaN;
    const [seq] = rowKey.split('__');
    const parsed = Number(seq);
    return Number.isNaN(parsed) ? NaN : parsed;
};

const BottomSection = ({ totalCount, totalPages, currentPage, onPageChange, renderCount, selectedRows, setSelectedRows, setIsModalOpen, refetchData }: Props) => {
    const { updatePlanList } = useIseMentoringManagementApi();

    const isSuccessResponse = (message?: string) => {
        if (!message) return true;
        return message.includes('성공') || message.includes('완료') || message.includes('성공적으로');
    };

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const handleStatusUpdate = async (status: string, statusName: string) => {
        try {
            const planSeqs = Array.from(
                new Set(
                    selectedRows
                        .map(extractPlanSeqFromRowKey)
                        .filter((seq) => Number.isInteger(seq))
                )
            );

            if (planSeqs.length === 0) {
                alert('선택된 항목 정보를 확인할 수 없습니다.');
                return;
            }

            const result = await updatePlanList({
                updatePlanList: planSeqs.map((seq) => ({
                    mtrgPlanSeq: seq,
                    stu: status,
                })),
            });

            const success = isSuccessResponse(result?.resultMsg);

            if (success) {
                setSelectedRows([]);
                refetchData();
                return;
            }

            alert(result?.resultMsg || `${statusName} 처리에 실패했습니다.`);
        } catch (error) {
            console.error('상태 변경 실패:', error);
            alert('상태 변경에 실패했습니다.');
        }
    };

    const actions = {
        onUnApprove: () => {
            if (selectedRows.length === 0) {
                alert('선택된 항목이 없습니다.');
                return;
            }
            onConfirm('비승인 하시겠습니까?', () => {
                handleStatusUpdate('01', '비승인');
            });
        },
        onReject: () => {
            if (selectedRows.length !== 1) {
                alert('반려는 한 개의 항목만 선택해야 합니다.');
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
                handleStatusUpdate('02', '승인');
            });
        },
    };
    return (
        <section className="mt-[34px] flex justify-between">
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onUnApprove}>
                    비승인
                </Button>
            </div>
            <Pagination totalPage={totalPages} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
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
