import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { useUpdateApplyList } from '../hooks';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    setSelectedRows: (rows: string[]) => void;
    setIsModalOpen: (open: boolean) => void;
    refetch?: () => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, setSelectedRows, setIsModalOpen, refetch }: Props) => {
    const updateMutation = useUpdateApplyList();
    const { toast } = useToast();
    const queryClient = useQueryClient();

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

    const isMutationSuccess = (message?: string) => {
        if (!message) {
            return true;
        }

        const normalized = message.replace(/\s+/g, '').toLowerCase();
        const failureKeywords = ['실패', '오류', '에러', 'error', 'fail', '불가', '권한'];
        if (failureKeywords.some((keyword) => normalized.includes(keyword))) {
            return false;
        }

        const successKeywords = ['성공', '완료', '정상', '처리'];
        return successKeywords.some((keyword) => normalized.includes(keyword));
    };

    const invalidateListQuery = () => {
        queryClient.invalidateQueries({ queryKey: ['mentoringApplyList'] });
    };

    const handleMutationResult = (resultMsg?: string, fallbackMessage?: string) => {
        const isSuccess = isMutationSuccess(resultMsg);

        toast({
            title: isSuccess ? '성공' : '실패',
            description: resultMsg || fallbackMessage || '요청을 처리했습니다.',
            variant: isSuccess ? 'default' : 'destructive',
        });

        return Boolean(isSuccess);
    };

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }
    };

    const actions = {
        onUnApprove: async () => {
            if (selectedRows.length === 0) {
                toast({
                    title: '안내',
                    description: '선택된 항목이 없습니다.',
                });
                return;
            }
            onConfirm('미승인 하시겠습니까?', async () => {
                try {
                    const result = await updateMutation.mutateAsync({
                        updateApplyList: selectedRows.map((seq) => ({
                            stu: '01', // 미승인 (대기)
                            mtrgReqSeq: seq,
                            apprDd: null,
                        })),
                    });
                    if (handleMutationResult(result.resultMsg, '미승인 처리가 완료되었습니다.')) {
                        setSelectedRows([]);
                        invalidateListQuery();
                        await refetch?.();
                    }
                } catch (error) {
                    console.error('미승인 실패:', error);
                    toast({
                        title: '오류',
                        description: '미승인 처리 중 오류가 발생했습니다.',
                        variant: 'destructive',
                    });
                }
            });
        },
        onReject: () => {
            if (selectedRows.length === 0) {
                toast({
                    title: '안내',
                    description: '선택된 항목이 없습니다.',
                });
                return;
            }
            if (selectedRows.length !== 1) {
                toast({
                    title: '안내',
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
                    title: '안내',
                    description: '선택된 항목이 없습니다.',
                });
                return;
            }
            onConfirm('승인 하시겠습니까?', async () => {
                try {
                    const result = await updateMutation.mutateAsync({
                        updateApplyList: selectedRows.map((seq) => ({
                            stu: '02', // 승인
                            mtrgReqSeq: seq,
                            apprDd: getCurrentTimestamp(),
                        })),
                    });
                    if (handleMutationResult(result.resultMsg, '승인 처리가 완료되었습니다.')) {
                        setSelectedRows([]);
                        invalidateListQuery();
                        await refetch?.();
                    }
                } catch (error) {
                    console.error('승인 실패:', error);
                    toast({
                        title: '오류',
                        description: '승인 처리 중 오류가 발생했습니다.',
                        variant: 'destructive',
                    });
                }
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
                    disabled={updateMutation.isPending}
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
