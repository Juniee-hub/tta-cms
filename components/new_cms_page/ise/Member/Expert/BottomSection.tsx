import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { SearchType } from '.';
import { useUpdateCMSExpertList } from '../hooks/useMemberQueries';
import { message } from 'antd';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    id?: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    searchState: SearchType;
    setIsRejectModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    rejectReason: string;
    onSaveReject: () => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, setSelectedRows, setIsRejectModalOpen, rejectReason, onSaveReject }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const isSingleSelect = selectedRows.length === 1;
    const updateCMSExpertListMutation = useUpdateCMSExpertList();

    const onConfirm = (message: string, callback?: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            return callback?.();
        }

        return;
    };

    const actions = {
        onApprove: async () => {
            if (selectedRows.length === 0) {
                messageApi.warning('승인할 데이터를 선택해주세요.');
                return;
            }
            
            if (!isSingleSelect) {
                messageApi.warning('한 건만 선택해주세요.');
                return;
            }

            onConfirm('승인하시겠습니까?', async () => {
                try {
                    await updateCMSExpertListMutation.mutateAsync({
                        expertId: selectedRows[0],
                        expertStatus: '02', // 승인
                    });
                    messageApi.success('승인되었습니다.');
                    setSelectedRows([]);
                } catch (error: any) {
                    console.error('승인 실패:', error);
                    const errorMessage = error?.message || '승인에 실패했습니다.';
                    messageApi.error(errorMessage);
                }
            });
        },
        onReject: () => {
            if (selectedRows.length === 0) {
                messageApi.warning('반려할 데이터를 선택해주세요.');
                return;
            }
            
            if (!isSingleSelect) {
                messageApi.warning('한 건만 선택해주세요.');
                return;
            }

            setIsRejectModalOpen(true);
        },
    };

    return (
        <section className="mt-[34px] flex justify-between self-stretch">
            {contextHolder}
            <div className="w-96" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-[10px]">
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="blue" 
                    onClick={actions.onReject}
                    disabled={updateCMSExpertListMutation.isPending}
                >
                    반려
                </Button>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="navy" 
                    onClick={actions.onApprove}
                    disabled={updateCMSExpertListMutation.isPending}
                >
                    승인
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
