'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import BottomSection from './BottomSection';
import Textarea from '@/components/ui/new-cms/Textarea';
import FilePicker from '@/components/new_cms/common/FilePicker';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import { useBoardDetail, useDeleteBoard, useInsertBoard, useUpdateBoard } from '../../hooks/useNotificationYard';
import { ISO } from '@/constants/routes';

const ISO_SITE_CODE_ID = '10';
const BOARD_TYPE_QNA = '14';

const NotificationQNADetail = () => {
    const router = useRouter();
    const pathname = usePathname();
    const params = useParams();
    const boardId = params?.id as string;
    const isCreate = pathname?.split('/').pop() === 'create';

    const [formData, setFormData] = useState({
        title: '',
        question: '',
        email: '',
        answer: '',
        createdDate: '',
        creator: '',
        potShowFlag: 'Y',
        pinnedFlag: 'N',
        secretFlag: 'N',
    });
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

    const { data: boardDetail, isLoading } = useBoardDetail({
        boardId: boardId || '',
        siteCodeId: ISO_SITE_CODE_ID,
        boardType: BOARD_TYPE_QNA,
    });
    const insertBoard = useInsertBoard();
    const updateBoard = useUpdateBoard();
    const deleteBoard = useDeleteBoard();

    useEffect(() => {
        if (boardDetail && !isCreate) {
            setFormData((prev) => ({
                ...prev,
                title: boardDetail.title || '',
                question: boardDetail.content || '',
                email: boardDetail.email || '',
                answer: boardDetail.answerInfo?.answer || '',
                createdDate: boardDetail.createdDate || '',
                creator: boardDetail.creator || '',
                potShowFlag: boardDetail.potShowFlag || 'Y',
                pinnedFlag: boardDetail.pinnedFlag || 'N',
                secretFlag: boardDetail.secretFlag || 'N',
            }));
        }
    }, [boardDetail, isCreate]);

    const getEditorContent = () => {
        let editorContent = '';
        try {
            if ((window as any).DEXT5) {
                editorContent = (window as any).DEXT5.getBodyValue('NotificationQNADetailContent') || '';
            } else {
                console.warn('DEXT5 에디터가 초기화되지 않았습니다.');
            }
        } catch (error) {
            console.error('에디터 내용 가져오기 실패:', error);
        }
        return editorContent;
    };

    const handleCreate = () => {
        const editorContent = getEditorContent();
        if (!formData.title || !formData.question) {
            alert('필수 항목을 입력해주세요.');
            return;
        }

        insertBoard.mutate(
            {
                siteCodeId: ISO_SITE_CODE_ID,
                boardType: BOARD_TYPE_QNA,
                title: formData.title,
                content: formData.question,
                email: formData.email || undefined,
                answer: editorContent || undefined,
                potShowFlag: formData.potShowFlag,
                pinnedFlag: formData.pinnedFlag,
                secretFlag: formData.secretFlag,
                files: selectedFiles.length ? selectedFiles : undefined,
            },
            {
                onSuccess: () => {
                    alert('등록되었습니다.');
                    router.push(ISO.NOTIFICATION_CENTER.QNA);
                },
                onError: (error) => {
                    console.error('등록 실패:', error);
                    alert('등록에 실패했습니다.');
                },
            }
        );
    };

    const handleUpdate = () => {
        const editorContent = getEditorContent();
        if (!formData.title || !formData.question) {
            alert('필수 항목을 입력해주세요.');
            return;
        }

        updateBoard.mutate(
            {
                boardId,
                title: formData.title,
                content: formData.question,
                answer: editorContent,
                potShowFlag: formData.potShowFlag,
                pinnedFlag: formData.pinnedFlag,
                secretFlag: formData.secretFlag,
                files: selectedFiles.length ? selectedFiles : undefined,
            },
            {
                onSuccess: () => {
                    alert('수정되었습니다.');
                    router.push(ISO.NOTIFICATION_CENTER.QNA);
                },
                onError: (error) => {
                    console.error('수정 실패:', error);
                    alert('수정에 실패했습니다.');
                },
            }
        );
    };

    const handleDelete = () => {
        deleteBoard.mutate(
            { boardId },
            {
                onSuccess: () => {
                    alert('삭제되었습니다.');
                    router.push(ISO.NOTIFICATION_CENTER.QNA);
                },
                onError: (error) => {
                    console.error('삭제 실패:', error);
                    alert('삭제에 실패했습니다.');
                },
            }
        );
    };

    const formattedDate = useMemo(() => {
        if (isCreate) {
            const today = new Date();
            return today.toISOString().split('T')[0];
        }

        return formData.createdDate ? formData.createdDate.split('T')[0] : '-';
    }, [formData.createdDate, isCreate]);

    if (!isCreate && isLoading) {
        return <div>로딩 중...</div>;
    }

    return (
        <>
            <SubTitle className="text-[15px]">Q&A {isCreate ? '등록' : '수정'}</SubTitle>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={(e) => e.preventDefault()}>
                <FormField label="등록일">{formattedDate}</FormField>
                <FormField label="제목" isRequired>
                    {isCreate ? (
                        <Input
                            name="title"
                            placeholder="제목 입력란입니다."
                            value={formData.title}
                            onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                        />
                    ) : (
                        formData.title || '-'
                    )}
                </FormField>
                <FormField label="작성자 ID" isFullWidth={false}>
                    {formData.creator || '-'}
                </FormField>
                <FormField label="이메일" isFullWidth={false}>
                    <Input
                        name="email"
                        placeholder="이메일을 입력하세요."
                        value={formData.email}
                        onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                        disabled={!isCreate}
                    />
                </FormField>
                <FormField label="내용" isRequired>
                    {isCreate ? (
                        <Textarea
                            name="question"
                            placeholder="질문 내용을 입력하세요."
                            height="h-[200px]"
                            value={formData.question}
                            onChange={(e) => setFormData((prev) => ({ ...prev, question: e.target.value }))}
                        />
                    ) : (
                        <div
                            className="min-h-[130px] whitespace-pre-wrap rounded-md border border-[#E1E5EB] bg-[#F8FAFC] px-5 py-4 text-[15px] text-[#1E2124]"
                            dangerouslySetInnerHTML={{ __html: formData.question || '' }}
                        />
                    )}
                </FormField>
                <FormField label="답변">
                    <ExistingFormField.WebEditor
                        label=""
                        site="newCms"
                        minWidth=""
                        value={formData.answer}
                        editorConfig={{
                            id: 'NotificationQNADetailContent',
                            initData: formData.answer,
                        }}
                        newCmsConfig={{
                            Height: '250px',
                        }}
                        className="w-full"
                    />
                </FormField>
                <FormField label="첨부파일">
                    <FilePicker name="file" multiple selectedFiles={selectedFiles} onChange={(files) => setSelectedFiles(files)} />
                </FormField>
            </form>

            <BottomSection isCreate={isCreate} onCreate={handleCreate} onUpdate={handleUpdate} onDelete={handleDelete} />
        </>
    );
};

export default NotificationQNADetail;
