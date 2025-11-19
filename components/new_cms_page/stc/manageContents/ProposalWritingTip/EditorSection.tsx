'use client';
import Dext5Editor from '@/components/Dext5EditorWrapper';
import { useEffect, useRef, useState } from 'react';
import { uniqId } from '@/lib/functions';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';
import { useMutation } from '@tanstack/react-query';
import axios from '@/lib/axios';

const config = {
    HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
    ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
    Width: '100%',
    Height: '708px',
};

interface Props {
    content?: string
}


export default function EditorSection({ content }: Props) {
    const [editorLoad, setEditorLoad] = useState(false);
    const [isContentSet, setIsContentSet] = useState(false);

    const editorIdRef = useRef(`dext5-editor_introduction${uniqId()}`);

    const { mutateAsync: updateContent } = useMutation({
        mutationFn: async (value: string) => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/content/content1`
            const response = await axios.post(apiUrl, {
                "kindCd": '20',
                "contents": value,
            })
            return response.data;
        }
    })

    async function onClickSaveButton() {
        if (window.confirm('저장하시겠습니까?')) {
            //TODO: 저장 이벤트 추가
            // 1. DEXT5Editor의 값 수동으로 가져오기
            const editorValue = (window as any).DEXT5?.getBodyValue(editorIdRef.current);

            try {
                const response = await updateContent(editorValue)
            } catch (error) {
                alert('저장에 실패했습니다.')
            }
        }
    }

    useEffect(() => {
        //DEXT5Editor Content 내용 추가하기
        if (editorLoad && !isContentSet) {
            // DEXT5Editor Load 여부 지속적으로 체크
            const interval = setInterval(() => {
                const DEXT5 = (window as any).DEXT5;

                if (DEXT5?.SetBodyValue) {
                    // DEXT5Editor Load 되었으면 값 세팅
                    DEXT5.SetBodyValue(content, editorIdRef.current);
                    setIsContentSet(true);
                    clearInterval(interval);
                }
            }, 300);

            setTimeout(() => {
                clearInterval(interval);
            }, 5000);

            return () => clearInterval(interval);
        }
    }, [editorLoad, content, isContentSet]);

    return (
        <>
            <Dext5Editor
                id={editorIdRef.current}
                config={config}
                onLoaded={() => {
                    setEditorLoad(true);
                }} />


            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `end`,
                    mt: `mt-0`,
                    right: (
                        <Button width="w-[120px]" fontWeight="bold" onClick={onClickSaveButton} variant="navy">
                            저장
                        </Button>
                    ),
                }}
            />
        </>
    );
}
