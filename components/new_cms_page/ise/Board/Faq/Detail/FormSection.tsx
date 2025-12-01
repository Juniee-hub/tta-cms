'use client';

import { useState, useEffect } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Textarea from '@/components/ui/new-cms/Textarea';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import BoardFileDownload from '../../components/BoardFileDownload';
import { BoardDetail, BOARD_TYPES, SITE_CODES } from '../../api/board';
import { useUpdateCmsBoard, useCreateBoardPost } from '../../hooks/useBoardQueries';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';

const IS_VISIBLE = ['노출', '미노출'];
const FAQ_CATEGORIES = ['분류1', '분류2', '분류3', '분류4', '분류5'];

interface Props {
    boardDetail?: BoardDetail;
    isCreateMode?: boolean;
}

const FormSection = ({ boardDetail, isCreateMode = false }: Props) => {
    const router = useRouter();
    const updateMutation = useUpdateCmsBoard();
    const createMutation = useCreateBoardPost();

    const [radioItem, setRadioItem] = useState({
        isVisible: '',
    });
    const [faqCategory, setFaqCategory] = useState('분류1');
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        answer: '',
    });

    // boardDetail이 로드되면 폼 초기화
    useEffect(() => {
        if (boardDetail) {
            setFormData({
                title: boardDetail.title || '',
                content: boardDetail.content || '',
                answer: '', // FAQ는 답변이 content에 포함되어 있을 수 있음
            });
            setRadioItem({
                isVisible: boardDetail.potShowFlag === 'Y' ? '노출' : '미노출',
            });
            if (boardDetail.faqClass) {
                setFaqCategory(`분류${boardDetail.faqClass}`);
            }
        }
    }, [boardDetail]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // 등록 모드일 때만 확인 alert 표시
        if (isCreateMode) {
            const confirmResult = window.confirm('등록하시겠습니까?');
            if (!confirmResult) {
                return;
            }
        }

        try {
            const faqClassNum = parseInt(faqCategory.replace('분류', ''));

            if (isCreateMode) {
                await createMutation.mutateAsync({
                    title: formData.title,
                    content: formData.content,
                    answer: formData.answer,
                    faqClass: faqClassNum,
                    potShowFlag: radioItem.isVisible === '노출' ? 'Y' : 'N',
                    siteCodeId: Number(SITE_CODES.EXPERT),
                    boardType: Number(BOARD_TYPES.FAQ),
                    screenType: 'CMS',
                });

                alert('등록되었습니다.');
                router.push(ISE.BOARD.FAQ);
            } else {
                if (!boardDetail) return;

                await updateMutation.mutateAsync({
                    boardId: boardDetail.boardId,
                    title: formData.title,
                    content: formData.content,
                    answer: formData.answer,
                    faqClass: faqClassNum,
                    potShowFlag: radioItem.isVisible === '노출' ? 'Y' : 'N',
                });

                alert('수정되었습니다.');
                router.push(ISE.BOARD.FAQ);
            }
        } catch (error) {
            console.error('저장 실패:', error);
            const errorMessage = error instanceof Error ? error.message : '저장에 실패했습니다.';
            alert(errorMessage);
        }
    };

    return (
        <form className="mt-5 flex flex-col gap-5 text-[15px]" onSubmit={handleSubmit}>
            <section className="flex w-full flex-wrap border-t border-[#052561]">
                <FormField label="제목" isRequired>
                    <Input
                        name="title"
                        placeholder="제목 입력란입니다."
                        className="w-[520px]"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                </FormField>
                <FormField label="FAQ 분류" isRequired>
                    <Dropdown
                        label={faqCategory}
                        width="w-[160px]"
                        items={FAQ_CATEGORIES}
                        currentValue={faqCategory}
                        onChangeValue={setFaqCategory}
                    />
                </FormField>
                <FormField label="노출 여부" isRequired>
                    <RadioBox
                        name="isVisible"
                        datas={IS_VISIBLE}
                        checkedValue={radioItem.isVisible}
                        onChange={(e) => setRadioItem({ ...radioItem, isVisible: e.target.value })}
                    />
                </FormField>
                <FormField label="질문">
                    <Textarea
                        name="content"
                        placeholder="질문 입력란입니다."
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    />
                </FormField>
                <FormField label="답변">
                    <Textarea
                        name="answer"
                        placeholder="답변 입력란입니다."
                        value={formData.answer}
                        onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                    />
                </FormField>
                {boardDetail?.files && boardDetail.files.length > 0 && (
                    <FormField label="기존 첨부파일">
                        <BoardFileDownload files={boardDetail.files} boardId={boardDetail.boardId} />
                    </FormField>
                )}
            </section>
            <div className="flex justify-end gap-3">
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="rounded bg-gray-500 px-6 py-2 text-white hover:bg-gray-600"
                >
                    취소
                </button>
                <button
                    type="submit"
                    disabled={updateMutation.isPending || createMutation.isPending}
                    className="rounded bg-[#0B50D0] px-6 py-2 text-white hover:bg-[#093d9f] disabled:bg-gray-400"
                >
                    {(updateMutation.isPending || createMutation.isPending) ? '저장 중...' : (isCreateMode ? '등록' : '저장')}
                </button>
            </div>
        </form>
    );
};

export default FormSection;
