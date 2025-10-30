'use client';

import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { ButtonVariantType } from '@/lib/buttonClass';
import { useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';

interface Props {
    selectedRows: string[];
    setIsComparisonModalOpen?: (isOpen: boolean) => void;
    setIsHistoryModalOpen?: (isOpen: boolean) => void;
    setCompareTermNumbers: (setCompareTermNumbers: string[]) => void;
    setHistoryTermNumber: (historyTermNumber: string) => void;
}

const ActionSection = ({ selectedRows, setIsComparisonModalOpen, setIsHistoryModalOpen, setCompareTermNumbers, setHistoryTermNumber }: Props) => {
    const queryClient = useQueryClient();
    const onConfirm = (message: string) => {
        const confirm = window.confirm(message);

        //TODO: 기능 추가 시 사용
        if (confirm) {
            return;
        }

        return;
    };

    const actions = [
        {
            label: '비교',
            variant: 'blue',
            onClick: () => {
                if (selectedRows.length === 2) {
                    setIsComparisonModalOpen?.(true);
                    setCompareTermNumbers(selectedRows);
                } else {
                    alert('용어 두개를 선택하여야 합니다');
                }
                return;
            },
        },
        {
            label: '삭제',
            variant: 'red',
            onClick: async () => {
                const confirm = window.confirm('선택한 용어를 삭제 상태로 변경하시겠습니까?');
                if (!confirm) return;

                try {
                    await axios.post(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/list/delete`, {
                        params: {
                            wordSeqList: selectedRows.join(','),
                        },
                    });
                    message.success('용어가 성공적으로 삭제되었습니다.', () => {
                        queryClient.invalidateQueries({ queryKey: ['termList'] });
                    });
                } catch (error) {
                    console.error('용어 삭제 중 오류가 발생했습니다:', error);
                    message.error('용어 삭제 중 오류가 발생했습니다. 다시 시도해주세요.');
                }
            },
        },
        {
            label: '이력조회',
            variant: 'blue',
            onClick: () => {
                if (selectedRows.length === 1) {
                    setIsHistoryModalOpen?.(true);
                    setHistoryTermNumber(selectedRows[0]);
                }
                return;
            },
        },
        {
            label: 'DB삭제',
            variant: 'red',
            onClick: async () => {
                const confirm = window.confirm('선택한 용어를 삭제하시겠습니까?');
                if (!confirm) return;

                try {
                    await axios.post(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/list/dbDelete`, {
                        params: {
                            wordSeqList: selectedRows.join(','),
                        },
                    });
                    message.success('용어가 성공적으로 삭제되었습니다.', () => {
                        queryClient.invalidateQueries({ queryKey: ['termList'] });
                    });
                } catch (error) {
                    console.error('용어 삭제 중 오류가 발생했습니다:', error);
                    message.error('용어 삭제 중 오류가 발생했습니다. 다시 시도해주세요.');
                }
            },
        },
        // {
        //     label: '조회내역 전체삭제',
        //     variant: 'red',
        //     onClick: () => {
        //         onConfirm('조회된 용어 전체를 삭제하시겠습니까?');
        //     },
        // },
    ];
    return (
        <section className="flex gap-3">
            {actions.map((action) => (
                <Button
                    key={action.label}
                    width={action.label === '조회내역 전체삭제' ? 'w-[155px]' : 'w-[120px]'}
                    variant={action.variant as ButtonVariantType}
                    fontWeight="bold"
                    onClick={action.onClick}
                >
                    {action.label}
                </Button>
            ))}
        </section>
    );
};

export default ActionSection;
