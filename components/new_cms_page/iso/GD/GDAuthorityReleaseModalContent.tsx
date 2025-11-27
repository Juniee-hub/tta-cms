'use client';

import { useState } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Button from '@/components/ui/new-cms/Button';
import { updateGD } from './api';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    selectedNos: number[]; // 선택된 GD의 no 값들
}

const GDAuthorityReleaseModalContent = ({ isOpen, onClose, selectedNos }: Props) => {
    const [isReleasing, setIsReleasing] = useState(false);
    const { toast } = useToast();
    const queryClient = useQueryClient();

    const onRelease = async () => {
        if (selectedNos.length === 0) {
            toast({
                title: '선택 오류',
                description: '해제할 항목을 선택해주세요.',
                variant: 'destructive',
            });
            return;
        }

        setIsReleasing(true);

        try {
            console.log('🔵 [GD 해제 모달] 해제 시작:', { selectedNos, count: selectedNos.length });

            // 여러 개 선택 시 모든 항목을 순차적으로 해제
            const results = await Promise.allSettled(
                selectedNos.map((no) => updateGD({ no }))
            );

            const successCount = results.filter((r) => r.status === 'fulfilled' && r.value.status === 200).length;
            const failCount = results.length - successCount;

            if (failCount === 0) {
                // 모두 성공
                toast({
                    title: 'GD 해제 완료',
                    description: `선택한 ${selectedNos.length}개의 GD 권한이 성공적으로 해제되었습니다.`,
                });

                // 목록 새로고침
                queryClient.invalidateQueries({ queryKey: ['GDList'] });

                onClose();
            } else if (successCount > 0) {
                // 일부 성공
                toast({
                    title: 'GD 해제 부분 완료',
                    description: `${successCount}개는 해제되었지만, ${failCount}개는 실패했습니다.`,
                    variant: 'destructive',
                });

                // 목록 새로고침
                queryClient.invalidateQueries({ queryKey: ['GDList'] });

                onClose();
            } else {
                // 모두 실패
                const firstError = results.find((r) => r.status === 'rejected' || (r.status === 'fulfilled' && r.value.status !== 200));
                let errorMessage = 'GD 해제에 실패했습니다.';

                if (firstError) {
                    if (firstError.status === 'rejected') {
                        errorMessage = firstError.reason?.message || 'GD 해제에 실패했습니다.';
                    } else if (firstError.status === 'fulfilled') {
                        errorMessage = firstError.value.result.resultMsg || 'GD 해제에 실패했습니다.';
                    }
                }

                toast({
                    title: 'GD 해제 실패',
                    description: errorMessage,
                    variant: 'destructive',
                });
            }
        } catch (error: any) {
            console.error('❌ [GD 해제 모달] 예외 발생:', error);
            toast({
                title: 'GD 해제 실패',
                description: error.message || 'GD 해제 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        } finally {
            setIsReleasing(false);
        }
    };

    if (!isOpen) return null;

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="" width="w-[510px]">
            <section className="flex flex-col items-center gap-6 px-6 py-4">
                <h3 className="text-[17px] font-medium text-center">선택한 위원의 GD 권한을 해제 하시겠습니까?</h3>
                <div className="flex w-full items-center justify-center gap-[10px]">
                    <Button
                        width="w-[108px]"
                        fontWeight="bold"
                        onClick={onClose}
                        disabled={isReleasing}
                    >
                        취소
                    </Button>
                    <Button
                        width="w-[108px]"
                        variant="navy"
                        fontWeight="bold"
                        onClick={onRelease}
                        disabled={isReleasing}
                    >
                        {isReleasing ? '처리 중...' : 'GD 해제'}
                    </Button>
                </div>
            </section>
        </ModalLayout>
    );
};

export default GDAuthorityReleaseModalContent;
