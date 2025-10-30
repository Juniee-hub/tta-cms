'use client';

import LoadingDialog from '@/components/common/form/Loading';
import DEXT5Editor from '@/components/Dext5EditorWrapper';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { uniqId } from '@/lib/functions';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Modal } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import BottomSection from './BottomSection';

const ContentsSiteIntroduce = () => {
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();
    const editorSiteIntroduceRef = useRef(`dext5-editor_site_introduce${uniqId()}`);
    const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/contents/SITE_INTRO`;

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['contents', 'site_intro'],
        queryFn: async () => {
            const { data } = await axios.get(apiUrl);
            return data.result;
        },
    });

    // 에디터 초기화
    const [isContentSet, setIsContentSet] = useState(false);
    const setEditorContent = (editorRef: React.MutableRefObject<string>, bodyData: string | undefined) => {
        if (!bodyData || isContentSet) return;

        const trySetBodyValue = () => {
            const DEXT5 = (window as any).DEXT5;

            // 에디터가 존재하고 준비되었는지 확인
            const isReady = DEXT5?.SetBodyValue && typeof DEXT5.SetBodyValue === 'function' && document.getElementById(editorRef.current); // DOM 존재 확인도 추가

            if (isReady) {
                try {
                    DEXT5.SetBodyValue(bodyData, editorRef.current);
                    setIsContentSet(true);
                    return true;
                } catch (e) {
                    console.warn('SetBodyValue 실패:', e);
                }
            }

            return false;
        };

        let attempts = 0;
        const maxAttempts = 20; // 6초 정도
        const interval = setInterval(() => {
            if (attempts > maxAttempts || trySetBodyValue()) {
                clearInterval(interval);
            }
            attempts++;
        }, 300);
    };

    useEffect(() => {
        setEditorContent(editorSiteIntroduceRef, rawData?.content);
    }, [rawData, isContentSet, setEditorContent]);

    const onSaveContents = async () => {
        Modal.confirm({
            title: '저장',
            content: '저장 하시겠습니까?',
            okText: '확인',
            cancelText: '취소',
            onOk: async () => {
                messageApi.open({ type: 'loading', content: '처리중입니다...', duration: 0, key: 'msg' });
                try {
                    const editorValue = (window as any).DEXT5?.getBodyValue(editorSiteIntroduceRef.current);
                    await axios.post(
                        apiUrl,
                        { content: editorValue },
                        {
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                        }
                    );
                    messageApi.open({
                        type: 'success',
                        content: '처리가 완료되었습니다.',
                        key: 'msg',
                        duration: 1,
                        onClose: () => {
                            // @ts-ignore
                            queryClient.invalidateQueries(['contents']);
                        },
                    });
                } catch (error) {
                    messageApi.open({
                        type: 'error',
                        content: '처리 중 오류가 발생했습니다.',
                        key: 'msg',
                        duration: 1,
                    });
                }
            },
        });
    };

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
        FocusInitObjId: 'editor-focus-guard',
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            {contextHolder}
            <Title>사이트 소개</Title>
            <div className="mt-[20px] h-[660px] w-full">
                <DEXT5Editor id={editorSiteIntroduceRef.current} config={config} readOnly={false} onLoaded={() => {}} />
            </div>
            <BottomSection onSaveContents={onSaveContents} />
        </>
    );
};

export default ContentsSiteIntroduce;
