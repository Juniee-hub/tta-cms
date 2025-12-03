'use client';

import { useState, useEffect } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Textarea from '@/components/ui/new-cms/Textarea';
import FilePicker from '@/components/new_cms/common/FilePicker';
import BoardFileDownload from '../../components/BoardFileDownload';
import { BoardDetail, BOARD_TYPES, SITE_CODES } from '../../api/board';
import { useUpdateCmsBoard, useCreateBoardPost } from '../../hooks/useBoardQueries';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';

const IS_VISIBLE = ['노출', '미노출'];

interface Props {
    boardDetail?: BoardDetail;
    isCreateMode?: boolean;
    formId?: string;
}

const FormSection = ({ boardDetail, isCreateMode = false, formId = 'publications-detail-form' }: Props) => {
    const router = useRouter();
    const updateMutation = useUpdateCmsBoard();
    const createMutation = useCreateBoardPost();

    const [radioItem, setRadioItem] = useState({
        isVisible: '',
    });
    const [formData, setFormData] = useState({
        title: '',
        content: '',
    });
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

    // boardDetail이 로드되면 폼 초기화
    useEffect(() => {
        if (boardDetail) {
            setFormData({
                title: boardDetail.title || '',
                content: boardDetail.content || '',
            });
            setRadioItem({
                isVisible: boardDetail.potShowFlag === 'Y' ? '노출' : '미노출',
            });
        }
    }, [boardDetail]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            if (isCreateMode) {
                await createMutation.mutateAsync({
                    title: formData.title,
                    content: formData.content,
                    potShowFlag: radioItem.isVisible === '노출' ? 'Y' : 'N',
                    siteCodeId: Number(SITE_CODES.EXPERT),
                    boardType: Number(BOARD_TYPES.PUBLICATIONS),
                    screenType: 'CMS',
                    files: selectedFiles.length > 0 ? selectedFiles : undefined,
                });

                alert('등록되었습니다.');
                router.push(ISE.BOARD.PUBLICATIONS);
            } else {
                if (!boardDetail) return;

                await updateMutation.mutateAsync({
                    boardId: boardDetail.boardId,
                    title: formData.title,
                    content: formData.content,
                    potShowFlag: radioItem.isVisible === '노출' ? 'Y' : 'N',
                    screenType: 'CMS',
                    files: selectedFiles.length > 0 ? selectedFiles : undefined,
                });

                alert('수정되었습니다.');
                router.push(ISE.BOARD.PUBLICATIONS);
            }
        } catch (error) {
            console.error('저장 실패:', error);
            const errorMessage = error instanceof Error ? error.message : '저장에 실패했습니다.';
            alert(errorMessage);
        }
    };

    return (
        <form id={formId} className="mt-5 flex flex-col gap-5 text-[15px]" onSubmit={handleSubmit}>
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
                <FormField label="노출 여부" isRequired>
                    <RadioBox name="isVisible" datas={IS_VISIBLE} checkedValue={radioItem.isVisible} onChange={(e) => setRadioItem({ ...radioItem, isVisible: e.target.value })} />
                </FormField>
                <FormField label="내용">
                    <Textarea
                        name="content"
                        placeholder="내용 입력란입니다."
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    />
                </FormField>
                <FormField label="첨부파일">
                    <FilePicker
                        name="files"
                        multiple
                        description="첨부파일 총 5개 까지 가능합니다. 파일당 10MB 제한"
                        selectedFiles={selectedFiles}
                        onChange={(files) => setSelectedFiles(files)}
                    />
                </FormField>
                {boardDetail?.files && boardDetail.files.length > 0 && (
                    <FormField label="기존 첨부파일">
                        <BoardFileDownload files={boardDetail.files} boardId={boardDetail.boardId} />
                    </FormField>
                )}
            </section>
        </form>
    );
};

export default FormSection;
