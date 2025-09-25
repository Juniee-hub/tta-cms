'use client';

import DEXT5Editor from '@/components/Dext5EditorWrapper';
import Button from '@/components/ui/new-cms/Button';
import { THREE_GPP } from '@/constants/routes';
import axios from '@/lib/axios';
import { uniqId } from '@/lib/functions';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

const CONNECTION_MENU_ID = 255;

const TechnologiesReleaseTimeline = () => {
    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const usePath = usePathname();
    const releaseId = usePath?.split('/').slice(-1)[0];
    const queryClient = useQueryClient();
    const [editorLoad, setEditorLoad] = useState(false);
    const [isContentSet, setIsContentSet] = useState(false);

    const { handleSubmit, control, register, setValue, getValues, reset } = useForm({
        defaultValues: {
            title: '',
            content: '',
        },
    });

    // create,update 확인하여 react-query enable 처리
    const dataFetchEnable = !!releaseId && !isNaN(Number(releaseId));

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['About 3gpp', 'releaseTimeline', releaseId],
        queryFn: async () => {
            try {
                const response = await axios(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/menus/${CONNECTION_MENU_ID}/content`);
                return await response.data.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        // enabled: dataFetchEnable,
    });

    const editorIdRef = useRef(`dext5-editor_introduction${uniqId()}`);

    useEffect(() => {
        //DEXT5Editor Content 내용 추가하기
        if (editorLoad && rawData?.content && !isContentSet) {
            // DEXT5Editor Load 여부 지속적으로 체크
            const interval = setInterval(() => {
                const DEXT5 = (window as any).DEXT5;

                if (DEXT5?.SetBodyValue) {
                    // DEXT5Editor Load 되었으면 값 세팅
                    DEXT5.SetBodyValue(rawData.content, editorIdRef.current);
                    setIsContentSet(true);
                    clearInterval(interval);
                }
            }, 300);

            setTimeout(() => {
                clearInterval(interval);
            }, 5000);

            return () => clearInterval(interval);
        }
    }, [editorLoad, rawData, isContentSet]);

    const onRedirect = () => {
        router.push(THREE_GPP.ABOUT.INTRODUCTION);
    };

    //TODO: 저장 기능 추가 시 사용
    const onSave = () => {
        if (window.confirm('저장하시겠습니까?')) {
            onRedirect();
        }
    };

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
    };

    const onSubmit = async (data: any) => {
        // 1. DEXT5Editor의 값 수동으로 가져오기
        const editorValue = (window as any).DEXT5?.getBodyValue(editorIdRef.current);

        const submitData =
            releaseId && !isNaN(Number(releaseId))
                ? {
                      ...{ content: editorValue, menuId: CONNECTION_MENU_ID },
                      releaseId: parseInt(releaseId),
                  }
                : { content: editorValue, menuId: CONNECTION_MENU_ID };

        //data Submit
        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/menus/update-content`;

        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                duration: 0,
                key: 'msg',
            });
            await axios.post(apiUrl, { ...submitData });
            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['About 3gpp']);
                    // router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
            throw error;
        }
    };

    return (
        <form className="mt-5 flex flex-wrap justify-end gap-4 border-t border-[#052561] text-[15px]" id={'release-form'} onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
            <div className="w-full">
                <Controller
                    name="content"
                    control={control}
                    render={({ field }) => (
                        <DEXT5Editor
                            id={editorIdRef.current}
                            config={config}
                            readOnly={false}
                            onLoaded={() => {
                                setEditorLoad(true);
                            }}
                        />
                    )}
                />
            </div>
            <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit">
                수정
            </Button>
        </form>
    );
};

export default TechnologiesReleaseTimeline;
