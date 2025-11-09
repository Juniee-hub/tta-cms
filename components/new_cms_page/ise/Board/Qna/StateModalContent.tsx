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
    const insertAnswerMutation = useInsertAnswer();
    const updateAnswerMutation = useUpdateAnswer();

    const handleSave = async () => {
        if (!boardId) {
            alert('게시글 ID가 없습니다.');
            return;
        }

        if (!answer.trim()) {
            alert('답변 내용을 입력해주세요.');
            return;
        }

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
            onSave();
        } catch (error) {
            console.error('답변 저장 실패:', error);
            alert('답변 저장에 실패했습니다.');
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
                    disabled={insertAnswerMutation.isPending || updateAnswerMutation.isPending}
                >
                    {(insertAnswerMutation.isPending || updateAnswerMutation.isPending) ? '저장 중...' : '저장'}
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClose}>
                    닫기
                </Button>
            </div>
        </section>
    );
};

export default StateModalContent;
