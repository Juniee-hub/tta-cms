'use client';

import Title from '@/components/ui/new-cms/Title';
import EditorLayout from '@/components/new_cms/common/editor/EditorLayout';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';
import { useCommitteeIntroQuery, useUpdateCommitteeIntro } from './api';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const CommitteeIntroduction = () => {
    const router = useRouter();
    const { toast } = useToast();
    const [editorContent, setEditorContent] = useState<string>('');

    // menuId는 1로 고정 (이미지에서 확인)
    const menuId = 1;

    // 위원회 소개 조회
    const { data: committeeIntroData, isLoading } = useCommitteeIntroQuery({ menuId });

    // 위원회 소개 수정
    const updateCommitteeIntro = useUpdateCommitteeIntro();

    // 데이터 로드 시 에디터 내용 업데이트
    useEffect(() => {
        if (committeeIntroData?.content) {
            setEditorContent(committeeIntroData.content);
        }
    }, [committeeIntroData]);

    const onRedirect = () => {
        router.push(ISO.COMMITTEE_INTRODUCTION);
    };

    const onSave = async () => {
        if (window.confirm('저장하시겠습니까?')) {
            try {
                // DEXT5 에디터에서 내용 가져오기
                const DEXT5 = (window as any).DEXT5;
                if (!DEXT5 || !DEXT5.getBodyValue) {
                    toast({
                        title: '오류',
                        description: '에디터를 찾을 수 없습니다.',
                        variant: 'destructive',
                    });
                    return;
                }

                const content = DEXT5.getBodyValue('EditorContent');

                const result = await updateCommitteeIntro.mutateAsync({
                    menuId,
                    content,
                });

                toast({
                    title: '성공',
                    description: result.resultMsg || '위원회 소개가 저장되었습니다.',
                });

                // 저장 후 페이지 리다이렉트는 선택사항
                // onRedirect();
            } catch (error) {
                console.error('저장 실패:', error);
                toast({
                    title: '오류',
                    description: '저장 중 오류가 발생했습니다.',
                    variant: 'destructive',
                });
            }
        }
    };

    if (isLoading) {
        return (
            <>
                <Title>위원회 소개 관리</Title>
                <div className="flex items-center justify-center p-10">
                    <p>로딩 중...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <Title>위원회 소개 관리</Title>
            <EditorLayout
                onSave={onSave}
                editFormData={{
                    content: editorContent,
                }}
            />
        </>
    );
};

export default CommitteeIntroduction;
