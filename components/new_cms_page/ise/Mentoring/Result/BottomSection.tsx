import { useCallback } from 'react';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { useUpdateResultList } from '../hooks';
import type { UpdateResultListParams } from '../api/mentoringResult';
import { useToast } from '@/hooks/use-toast';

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
    const updateResultMutation = useUpdateResultList();
    const { toast } = useToast();

    const isSuccessResponse = (message?: string) => {
        if (!message) return true;
        return message.includes('성공') || message.includes('완료') || message.includes('성공적으로');
    };

    const getCurrentTimestamp = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    };

    const handleUpdate = useCallback(
        async (params: UpdateResultListParams) => {
            try {
                const result = await updateResultMutation.mutateAsync(params);
                const success = isSuccessResponse(result?.resultMsg);

                toast({
                    title: success ? '성공' : '실패',
                    description: result?.resultMsg || (success ? '처리가 완료되었습니다.' : '처리 중 문제가 발생했습니다.'),
                    variant: success ? 'default' : 'destructive',
                });

                if (success) {
                    setSelectedRows([]);
                    refetch();
                }
            } catch (error) {
                console.error('[MentoringResult] 상태 변경 실패:', error);
                toast({
                    title: '오류',
                    description: '처리 중 오류가 발생했습니다.',
                    variant: 'destructive',
                });
            }
        },
        [refetch, setSelectedRows, toast, updateResultMutation],
    );

    const actions = {
        onUnApprove: async () => {
            if (selectedRows.length === 0) {
                toast({
                    title: '오류',
                    description: '선택된 항목이 없습니다.',
                    variant: 'destructive',
                });
                return;
            }
            const confirmed = window.confirm('미승인 하시겠습니까?');
            if (!confirmed) return;

            const updateData = selectedRows.map((seq) => ({
                stu: '01' as const, // 미승인(대기)
                mtrgResultSeq: Number(seq),
                apprDd: null,
            }));

            await handleUpdate({ updateResultList: updateData });
        },
        onReject: () => {
            if (selectedRows.length === 0) {
                toast({
                    title: '오류',
                    description: '선택된 항목이 없습니다.',
                    variant: 'destructive',
                });
                return;
            }
            if (selectedRows.length !== 1) {
                toast({
                    title: '오류',
                    description: '반려는 한 건씩만 가능합니다.',
                    variant: 'destructive',
                });
                return;
            }
            setIsModalOpen(true);
        },
        onApprove: async () => {
            if (selectedRows.length === 0) {
                toast({
                    title: '오류',
                    description: '선택된 항목이 없습니다.',
                    variant: 'destructive',
                });
                return;
            }
            const confirmed = window.confirm('승인 하시겠습니까?');
            if (!confirmed) return;

            const timestamp = getCurrentTimestamp();
            const updateData = selectedRows.map((seq) => ({
                stu: '02' as const, // 승인
                mtrgResultSeq: Number(seq),
                apprDd: timestamp,
            }));

            await handleUpdate({ updateResultList: updateData });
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
                    disabled={updateResultMutation.isPending}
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
                    disabled={updateResultMutation.isPending}
                >
                    반려
                </Button>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="navy" 
                    onClick={actions.onApprove}
                    disabled={updateResultMutation.isPending}
                >
                    승인
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
