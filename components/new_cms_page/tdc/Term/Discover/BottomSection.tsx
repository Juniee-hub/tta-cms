'use client';

import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { ButtonVariantType } from '@/lib/buttonClass';
import { useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
}

type Action = 'discover' | 'delete';

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows }: Props) => {
    const queryClient = useQueryClient();
    const actions = {
        discover: {
            label: '선택 발굴',
            onClick: () => {
                onConfirm('선택한 용어를 제안 상태로 변경하시겠습니까?', 'discover');
            },
            variant: 'default',
        },
        delete: {
            label: '선택 삭제',
            onClick: () => {
                onConfirm('삭제하시겠습니까?', 'delete');
            },
            variant: 'red',
        },
    };
    const onConfirm = async (msg: string, action: Action) => {
        if (!selectedRows.length) {
            return;
        }

        const confirm = window.confirm(msg);

        let apiUrl = '';
        if (action === 'discover') {
            apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/discovery/list/updateProposal`;
        }
        if (action === 'delete') {
            apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/discovery/list/updateDelete`;
        }

        //TODO: 발굴 및 삭제 기능 추가 시 사용
        if (confirm) {
            try {
                await axios.post(apiUrl, {
                    discIds: selectedRows.map((discId) => discId).join(','),
                });
                await queryClient.invalidateQueries({ queryKey: ['termFindList'] });
                message.info('성공적으로 처리되었습니다.');
            } catch (error) {
                message.error('처리 중 오류가 발생했습니다.');
            }
            return;
        }

        return;
    };

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="flex gap-3">
                {Object.entries(actions).map(([key, action]) => (
                    <Button key={key} width="w-[120px]" fontWeight="bold" variant={action.variant as ButtonVariantType} onClick={action.onClick}>
                        {action.label}
                    </Button>
                ))}
            </div>
            {totalCount > 0 && <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />}

            <div className="w-60" />
        </section>
    );
};

export default BottomSection;
