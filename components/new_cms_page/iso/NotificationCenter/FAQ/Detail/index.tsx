'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import BottomSection from './BottomSection';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Textarea from '@/components/ui/new-cms/Textarea';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';
import { useBoardDetail, useDeleteBoard, useInsertBoard, useUpdateBoard } from '../../hooks/useNotificationYard';
import { ISO } from '@/constants/routes';

const ISO_SITE_CODE_ID = '10';
const BOARD_TYPE_FAQ = '13';

const NotificationFAQDetail = () => {
    const router = useRouter();
    const pathname = usePathname();
    const params = useParams();
    const boardId = params?.id as string;
    const isCreate = pathname?.split('/').pop() === 'create';

    const visibleRadioItems = useMemo(() => ['표출', '미표출'], []);
    const topFixedRadioItems = useMemo(() => ['고정', '미고정'], []);

    const [formData, setFormData] = useState({
        question: '',
        answer: '',
        visible: '표출',
        topFixed: '미고정',
    });

    const { data: boardDetail, isLoading } = useBoardDetail({
        boardId: boardId || '',
        siteCodeId: ISO_SITE_CODE_ID,
        boardType: BOARD_TYPE_FAQ,
    });
    const insertBoard = useInsertBoard();
    const updateBoard = useUpdateBoard();
    const deleteBoard = useDeleteBoard();

    useEffect(() => {
        if (boardDetail && !isCreate) {
            setFormData({
                question: boardDetail.title || '',
                answer: boardDetail.content || '',
                visible: boardDetail.potShowFlag === 'Y' ? '표출' : '미표출',
                topFixed: boardDetail.pinnedFlag === 'Y' ? '고정' : '미고정',
            });
        }
    }, [boardDetail, isCreate]);

    const getEditorContent = () => {
        let editorContent = '';
        try {
            if ((window as any).DEXT5) {
                editorContent = (window as any).DEXT5.getBodyValue('NotificationFAQDetailContent') || '';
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
        if (!formData.question || !editorContent) {
            alert('필수 항목을 입력해주세요.');
            return;
        }

        insertBoard.mutate(
            {
                siteCodeId: ISO_SITE_CODE_ID,
                boardType: BOARD_TYPE_FAQ,
                title: formData.question,
                content: editorContent,
                answer: editorContent, // FAQ일 경우 answer 필수
                potShowFlag: formData.visible === '표출' ? 'Y' : 'N',
                pinnedFlag: formData.topFixed === '고정' ? 'Y' : 'N',
                secretFlag: 'N',
            },
            {
                onSuccess: () => {
                    alert('등록되었습니다.');
                    router.push(ISO.NOTIFICATION_CENTER.FAQ);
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
        if (!formData.question || !editorContent) {
            alert('필수 항목을 입력해주세요.');
            return;
        }

        updateBoard.mutate(
            {
                boardId,
                title: formData.question,
                content: editorContent,
                answer: editorContent, // FAQ일 경우 answer 필수
                potShowFlag: formData.visible === '표출' ? 'Y' : 'N',
                pinnedFlag: formData.topFixed === '고정' ? 'Y' : 'N',
                secretFlag: 'N',
            },
            {
                onSuccess: () => {
                    alert('수정되었습니다.');
                    router.push(ISO.NOTIFICATION_CENTER.FAQ);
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
                    router.push(ISO.NOTIFICATION_CENTER.FAQ);
                },
                onError: (error) => {
                    console.error('삭제 실패:', error);
                    alert('삭제에 실패했습니다.');
                },
            }
        );
    };

    if (!isCreate && isLoading) {
        return <div>로딩 중...</div>;
    }

    return (
        <>
            <SubTitle className="text-[15px]">FAQ</SubTitle>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={(e) => e.preventDefault()}>
                <FormField label="표출 여부" isRequired>
                    <RadioBox
                        name="visible"
                        datas={visibleRadioItems}
                        checkedValue={formData.visible}
                        onChange={(e) => setFormData((prev) => ({ ...prev, visible: e.target.value }))}
                    />
                </FormField>
                <FormField label="상단고정" isRequired>
                    <RadioBox
                        name="topFixed"
                        datas={topFixedRadioItems}
                        checkedValue={formData.topFixed}
                        onChange={(e) => setFormData((prev) => ({ ...prev, topFixed: e.target.value }))}
                    />
                </FormField>
                <FormField label="질문" isRequired>
                    <Textarea
                        name="question"
                        placeholder="질문 입력란입니다."
                        value={formData.question}
                        onChange={(e) => setFormData((prev) => ({ ...prev, question: e.target.value }))}
                    />
                </FormField>
                <FormField label="내용" isRequired>
                    <ExistingFormField.WebEditor
                        label=""
                        site="newCms"
                        minWidth=""
                        value={formData.answer}
                        editorConfig={{
                            id: 'NotificationFAQDetailContent',
                            initData: formData.answer,
                        }}
                        newCmsConfig={{
                            Height: '250px',
                        }}
                        className="w-full"
                    />
                </FormField>
            </form>

            <BottomSection isCreate={isCreate} onCreate={handleCreate} onUpdate={handleUpdate} onDelete={handleDelete} />
        </>
    );
};

export default NotificationFAQDetail;
