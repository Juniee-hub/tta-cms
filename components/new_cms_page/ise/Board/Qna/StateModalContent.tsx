'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Textarea from '@/components/ui/new-cms/Textarea';
import Button from '@/components/ui/new-cms/Button';
import { useInsertAnswer, useUpdateAnswer } from '../hooks/useBoardQueries';

interface Props {
    onClose: () => void;
    onSave: () => void;
    selectedRowAdminName: string;
    boardId?: string | number;
    existingAnswer?: string;
    answerId?: number;
}

const StateModalContent = ({ onClose, onSave, selectedRowAdminName, boardId, existingAnswer, answerId }: Props) => {
    const [answer, setAnswer] = useState(existingAnswer || '');
    const [isSaving, setIsSaving] = useState(false);
    const insertAnswerMutation = useInsertAnswer();
    const updateAnswerMutation = useUpdateAnswer();

    const handleSave = async () => {
        // 이미 저장 중이면 중복 호출 방지
        if (isSaving || insertAnswerMutation.isPending || updateAnswerMutation.isPending) {
            return;
        }

        if (!boardId) {
            alert('게시글 ID가 없습니다.');
            return;
        }

        if (!answer.trim()) {
            alert('답변 내용을 입력해주세요.');
            return;
        }

        // 저장 확인 - 한 번만 표시
        const confirmed = window.confirm('저장하시겠습니까?');
        if (!confirmed) {
            return;
        }

        setIsSaving(true);

        try {
            const numericBoardId = typeof boardId === 'string' ? parseInt(boardId, 10) : boardId;

            const isValidAnswerId = typeof answerId === 'number' && !Number.isNaN(answerId);

            if (isValidAnswerId) {
                await updateAnswerMutation.mutateAsync({
                    boardId: numericBoardId,
                    answerId,
                    answer,
                });
                alert('답변이 수정되었습니다.');
            } else {
                await insertAnswerMutation.mutateAsync({
                    boardId: numericBoardId,
                    answer,
                });
                alert('답변이 등록되었습니다.');
            }

            // 성공 후에만 onSave 호출 및 모달 닫기
            onSave();
        } catch (error: any) {
            console.error('답변 저장 실패:', error);
            const errorMessage = error?.response?.data?.result?.msg || error?.message || '답변 저장에 실패했습니다.';
            alert(errorMessage);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <section className="w-[750px]">
            <div className="border-t border-[#052561]" />
            <FormField label="답변 내용">
                <Textarea
                    name="answer"
                    placeholder="내용 입력란입니다."
                    height="h-[170px]"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                />
            </FormField>
            {selectedRowAdminName !== '' && <FormField label="처리자">{selectedRowAdminName}</FormField>}
            <div className="mt-5 flex justify-center gap-3">
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="navy"
                    onClick={handleSave}
                    disabled={isSaving || insertAnswerMutation.isPending || updateAnswerMutation.isPending}
                >
                    {(isSaving || insertAnswerMutation.isPending || updateAnswerMutation.isPending) ? '저장 중...' : '저장'}
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClose}>
                    닫기
                </Button>
            </div>
        </section>
    );
};

export default StateModalContent;
