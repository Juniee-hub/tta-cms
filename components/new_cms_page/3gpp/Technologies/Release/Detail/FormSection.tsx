'use client';
import LoadingDialog from '@/components/common/form/Loading';
import DEXT5Editor from '@/components/Dext5EditorWrapper';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { uniqId } from '@/lib/functions';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

interface Props {
    children: React.ReactNode;
}
const VALIDATION_MESSAGE = {
    REQUIRED: '필수값입니다.',
};
const FormSection = ({ children }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const usePath = usePathname();
    const releaseId = usePath?.split('/').slice(-1)[0];
    const router = useRouter();
    const queryClient = useQueryClient();
    const [editorLoad, setEditorLoad] = useState(false);
    const [isContentSet, setIsContentSet] = useState(false);
    const [isEditorMissing, setIsEditorMissing] = useState(false);

    const {
        handleSubmit,
        control,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            title: '',
            content: '',
        },
        mode: 'onChange',
    });

    const dataFetchEnable = !!releaseId && !isNaN(Number(releaseId));

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['release', 'detail', releaseId],
        queryFn: async () => {
            try {
                const response = await axios(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/releases/${releaseId}`);
                return await response.data.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        enabled: dataFetchEnable,
    });

    useEffect(() => {
        if (!isLoading && rawData) {
            reset({
                title: rawData.releaseName,
            });
        }
    }, [isLoading, rawData, reset]);

    const editorIdRef = useRef(`dext5-editor_${uniqId()}`);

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

    const onSubmit = async (data: any) => {
        // 1. DEXT5Editor의 값 수동으로 가져오기
        const editorValue = (window as any).DEXT5?.getBodyValue(editorIdRef.current);
        if (editorValue === '<p>&nbsp;</p>') {
            setIsEditorMissing(true);
            return;
        }

        const submitData =
            releaseId && !isNaN(Number(releaseId))
                ? {
                      ...{ content: editorValue, releaseName: data.title },
                      releaseId: parseInt(releaseId),
                  }
                : { content: editorValue, releaseName: data.title };

        //data Submit
        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/releases/${dataFetchEnable ? 'update' : 'create'}`;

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
                    queryClient.invalidateQueries(['technologies']);
                    router.back();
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

    const handleDelete = async () => {
        if (!releaseId) return;

        try {
            messageApi.open({
                type: 'loading',
                content: '삭제중입니다...',
                duration: 0,
                key: 'msg',
            });

            await axios.post(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/releases/delete`, {
                deleteReleaseIdList: [releaseId],
            });

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['technologies']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '삭제 중 오류가 발생했습니다.',
                key: 'msg',
            });
        }
    };

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
    };

    if (dataFetchEnable && (isLoading || !rawData)) return <LoadingDialog isLoading={isLoading} />;

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" id={'release-form'} onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
            <FormField label="제목" isRequired>
                <Controller
                    name="title"
                    control={control}
                    render={({ field }) => <Input {...field} name="title" placeholder="제목 입력란입니다." className={'w-[520px]'} />}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                />
                {errors.title?.message && <span className="p-[10px] text-sm text-red-500">{errors.title.message}</span>}
            </FormField>

            <FormField label="내용" isRequired>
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
                {isEditorMissing && <span className="p-[10px] text-sm text-red-500">{VALIDATION_MESSAGE.REQUIRED}</span>}
            </FormField>

            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      //@ts-ignore
                      onDelete: handleDelete, // 여기서 props 주입
                      state: dataFetchEnable ? 'update' : 'create',
                  })
                : children}
        </form>
    );
};

export default FormSection;
