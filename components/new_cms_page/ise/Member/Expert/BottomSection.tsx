import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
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
    setIsRejectModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const BottomSection = ({ 
    totalCount, 
    currentPage, 
    onPageChange, 
    renderCount, 
    selectedRows, 
    setSelectedRows, 
    setIsRejectModalOpen 
}: Props) => {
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

    const handleStatusUpdate = async ({
        actionLabel,
        confirmMessage,
        statusCode,
        successMessage,
    }: {
        actionLabel: string;
        confirmMessage: string;
        statusCode: '02' | '03';
        successMessage: string;
    }) => {
        if (selectedRows.length === 0) {
            messageApi.warning(`${actionLabel}할 데이터를 선택해주세요.`);
            return;
        }

        if (!isSingleSelect) {
            messageApi.warning('한 건만 선택해주세요.');
            return;
        }

        onConfirm(confirmMessage, async () => {
            const expSeq = Number(selectedRows[0]);
            if (Number.isNaN(expSeq)) {
                messageApi.error('선택한 데이터의 ID가 올바르지 않습니다.');
                return;
            }

            try {
                const requestData = {
                    updateCMSExpertList: [
                        {
                            stu: statusCode,
                            expSeq,
                        },
                    ],
                };

                console.log(`📤 ${actionLabel} 요청:`, JSON.stringify(requestData, null, 2));

                await updateCMSExpertListMutation.mutateAsync(requestData);

                messageApi.success(successMessage);
                setSelectedRows([]);
            } catch (error: any) {
                console.error(`❌ ${actionLabel} 실패:`, error);
                if (error.response) {
                    console.error('에러 응답:', error.response.data);
                }
                const errorMessage =
                    error?.response?.data?.result?.resultMsg || error?.message || `${actionLabel}에 실패했습니다.`;
                messageApi.error(errorMessage);
            }
        });
    };

    const actions = {
        onApprove: () =>
            handleStatusUpdate({
                actionLabel: '승인',
                confirmMessage: '승인하시겠습니까?',
                statusCode: '02',
                successMessage: '승인되었습니다.',
            }),
        onDisapprove: () =>
            handleStatusUpdate({
                actionLabel: '미승인',
                confirmMessage: '미승인 처리하시겠습니까?',
                statusCode: '03',
                successMessage: '미승인으로 변경되었습니다.',
            }),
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
            <div className="flex gap-[10px]">
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="red" 
                    onClick={actions.onDisapprove}
                    disabled={updateCMSExpertListMutation.isPending}
                >
                    미승인
                </Button>
            </div>
            <Pagination 
                totalPage={totalCount} 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={renderCount} 
            />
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