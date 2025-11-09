import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { useUpdateActStopList } from '../hooks/useExpertActivitiesQueries';
import { useToast } from '@/hooks/use-toast';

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

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    setSelectedRows: (rows: string[]) => void;
    setIsModalOpen: (open: boolean) => void;
}

const BottomSection = ({
    totalCount,
    currentPage,
    onPageChange,
    renderCount,
    selectedRows,
    setSelectedRows,
    setIsModalOpen,
}: Props) => {
    const updateMutation = useUpdateActStopList();
    const { toast } = useToast();

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }
    };

    const ensureSelectionExists = () => {
        if (selectedRows.length === 0) {
            toast({
                title: '안내',
                description: '선택된 항목이 없습니다.',
            });
            return false;
        }

        return true;
    };

const handleUpdate = async (status: '01' | '02', successDefaultMessage: string) => {
        try {
            if (!ensureSelectionExists()) {
                return;
            }

            const updateList = selectedRows.map((seq) => ({
                stu: status,
                expDropReqSeq: seq,
            apprDd: status === '02' ? getCurrentTimestamp() : null,
            }));

            const result = await updateMutation.mutateAsync({ actStopList: updateList });

            const isSuccess = result?.resultMsg?.includes('성공') || result?.resultMsg?.includes('완료');

            toast({
                title: isSuccess ? '성공' : '실패',
                description: result?.resultMsg || `${successDefaultMessage} 처리가 완료되었습니다.`,
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setSelectedRows([]);
            }
        } catch (error) {
            console.error(`${successDefaultMessage} 실패:`, error);
            toast({
                title: '오류',
                description: `${successDefaultMessage} 처리 중 오류가 발생했습니다.`,
                variant: 'destructive',
            });
        }
    };

    const actions = {
    onUnApprove: () => {
            if (!ensureSelectionExists()) return;
            onConfirm('미승인 하시겠습니까?', () => {
            void handleUpdate('01', '미승인');
            });
        },
        onReject: () => {
            if (!ensureSelectionExists()) return;
            if (selectedRows.length !== 1) {
                toast({
                    title: '안내',
                    description: '반려는 한 건씩만 가능합니다.',
                });
                return;
            }
            setIsModalOpen(true);
        },
    onApprove: () => {
            if (!ensureSelectionExists()) return;
            onConfirm('승인 하시겠습니까?', () => {
            void handleUpdate('02', '승인');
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
