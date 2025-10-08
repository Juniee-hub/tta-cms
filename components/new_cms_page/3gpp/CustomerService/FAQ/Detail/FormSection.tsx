'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import { message, Radio, Select } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import dayjs from 'dayjs';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import { uniqId } from '@/lib/functions';
import DEXT5Editor from '@/components/Dext5EditorWrapper';

interface Props {
    children: React.ReactNode;
    state?: string;
}

enum VALIDATION_MESSAGE {
    REQUIRED = '필수값입니다.',
}

type FormData = {
    secretFlag: string;
    potShowFlag: string;
    faqClass: number;
    title: string;
    answerId: number;
    answer: string;
    createdDate: string;
    updatedDate: string;
};

const FormSection = ({ children, state }: Props) => {
    const usePath = usePathname();
    const boardId = usePath.split('/').slice(-1)[0];
    const isUpdate = state === 'update';

    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const queryClient = useQueryClient();
    // const fileBaseUrl = process.env.NEXT_PUBLIC_3GPP_API_URL?.replace('/api/v1/cms', '');

    // 웹 에디터
    const [editorLoad, setEditorLoad] = useState(false);
    const [isContentSet, setIsContentSet] = useState(false);
    const editorIdRef = useRef(`dext5-editor_faqForm${uniqId()}`);

    const [isEditorMissing, setIsEditorMissing] = useState<boolean>(false);

    const {
        handleSubmit,
        control,
        formState: { errors },
        reset,
    } = useForm<FormData>({
        defaultValues: {
            title: '',
            secretFlag: 'N',
            potShowFlag: 'Y',
            faqClass: 0,
            answerId: 0,
            answer: '',
            createdDate: '',
            updatedDate: '',
        },
        mode: 'onChange',
    });

    //Data Fetch
    const { data: faqClassApiResponse, isLoading: isFaqClassLoading } = useQuery({
        queryKey: ['faq-class'],
        queryFn: async () => {
            try {
                const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/boards/faq-class`;
                const response = await axios.get(apiUrl);

                return response.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        select: (data) => data.data.faqClassList,
    });

    const faqClassList = useMemo(() => {
        return [
            {
                label: '기본',
                value: 0,
            },
            ...(faqClassApiResponse || []).map((item) => ({ label: item.codeNameKr, value: item.codeId })),
        ];
    }, [faqClassApiResponse]);

    // Detail
    const dataFetchEnable = !!boardId && !isNaN(Number(boardId));
    const { data: detailApiResponse, isLoading: isDetailLoading } = useQuery({
        queryKey: ['faqs', 'detail', boardId],
        queryFn: async () => {
            try {
                const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/boards/${boardId}`;
                const response = await axios.get(apiUrl);

                return response.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        enabled: dataFetchEnable,
        select: (data) => data.data,
    });

    useEffect(() => {
        if (!dataFetchEnable || isDetailLoading) return;
        reset({
            title: detailApiResponse?.title || '',
            secretFlag: detailApiResponse?.secretFlag || 'N',
            potShowFlag: detailApiResponse?.potShowFlag || 'Y',
            faqClass: detailApiResponse?.faqClass || 0,
            answerId: detailApiResponse?.answerInfo.answerId || 0,
            answer: detailApiResponse?.answerInfo.answer || '',
            createdDate: dayjs(detailApiResponse?.createdDate).format('YYYY-MM-DD HH:mm:ss') || '',
            updatedDate: dayjs(detailApiResponse?.updatedDate).format('YYYY-MM-DD HH:mm:ss') || '',
        });
    }, [dataFetchEnable, detailApiResponse, isDetailLoading, reset]);

    useEffect(() => {
        //DEXT5Editor Content 내용 추가하기
        if (editorLoad && detailApiResponse?.answerInfo.answer && !isContentSet) {
            // DEXT5Editor Load 여부 지속적으로 체크
            const interval = setInterval(() => {
                const DEXT5 = (window as any).DEXT5;

                if (DEXT5?.SetBodyValue) {
                    // DEXT5Editor Load 되었으면 값 세팅
                    DEXT5.SetBodyValue(detailApiResponse?.answerInfo.answer, editorIdRef.current);
                    setIsContentSet(true);
                    clearInterval(interval);
                }
            }, 300);

            setTimeout(() => {
                clearInterval(interval);
            }, 5000);

            return () => clearInterval(interval);
        }
    }, [editorLoad, detailApiResponse, isContentSet]);

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
    };

    const onSubmit = async (data: FormData) => {
        const editorValue = (window as any).DEXT5?.getBodyValue(editorIdRef.current);
        if (editorValue === '<p>&nbsp;</p>') {
            setIsEditorMissing(true);
            return;
        }
        const formData = new FormData();

        const reqDTO = {
            boardId: isUpdate ? boardId : null,
            title: data.title,
            secretFlag: data.secretFlag,
            potShowFlag: data.potShowFlag,
            faqClass: data.faqClass === 0 ? null : data.faqClass,
            answerId: data.answerId === 0 ? null : data.answerId,
            answer: editorValue,
            isFileChanged: 'N',
        };
        const reqDTOBlob = new Blob([JSON.stringify(reqDTO)], { type: 'application/json' });
        formData.append('reqDTO', reqDTOBlob);
        formData.append('files', new File([], '')); // 아무런 파일을 등록하지 않은 경우

        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/boards/${isUpdate ? 'update-faq' : 'create-faq'}`;

        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                key: 'msg',
                duration: 0,
            });

            await axios.post(apiUrl, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['faqs']);
                    router.back();
                },
            });
        } catch (e) {
            console.error(e);
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
            throw e;
        }
    };

    const handleDelete = async () => {
        if (!boardId) return;

        try {
            messageApi.open({
                type: 'loading',
                content: '삭제중입니다.',
                key: 'msg',
                duration: 0,
            });
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/boards/delete`;
            await axios.post(apiUrl, {
                boardId: boardId,
            });

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['faqs']);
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
    if (isFaqClassLoading || isDetailLoading) return <LoadingDialog isLoading={true} />;

    return (
        <form id={'faq-form'} className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
            <FormField label={'노출 여부'} isRequired>
                <Controller
                    name={'secretFlag'}
                    control={control}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                    render={({ field }) => (
                        <div className="flex gap-20 p-[10px]">
                            <Radio.Group
                                {...field}
                                options={[
                                    { value: 'N', label: '노출' },
                                    { value: 'Y', label: '미노출' },
                                ]}
                            />
                        </div>
                    )}
                />
                {errors.secretFlag?.message && <span className="p-[10px] text-sm text-red-500">{errors.secretFlag.message}</span>}
            </FormField>

            <FormField label={'포털 노출 여부'} isRequired>
                <Controller
                    name={'potShowFlag'}
                    control={control}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                    render={({ field }) => (
                        <div className="flex gap-20 p-[10px]">
                            <Radio.Group
                                {...field}
                                options={[
                                    { value: 'Y', label: '노출' },
                                    { value: 'N', label: '미노출' },
                                ]}
                            />
                        </div>
                    )}
                />
                {errors.potShowFlag?.message && <span className="p-[10px] text-sm text-red-500">{errors.potShowFlag.message}</span>}
            </FormField>

            <FormField label={'FAQ 유형'} isRequired>
                <Controller
                    render={({ field }) => (
                        <Select
                            {...field}
                            className={'h-[44px] w-[200px]'}
                            placeholder={'선택'}
                            options={faqClassList}
                            onChange={(value) => {
                                field.onChange(value);
                            }}
                        />
                    )}
                    name={'faqClass'}
                    control={control}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                />
                {errors.faqClass?.message && <span className="p-[10px] text-sm text-red-500">{errors.faqClass.message}</span>}
            </FormField>

            <FormField label="질문(제목)" isRequired>
                <Controller
                    name={'title'}
                    control={control}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                    render={({ field }) => (
                        <Input
                            {...field}
                            className={'w-[520px]'}
                            placeholder={'제목을 입력해주세요'}
                            onChange={(e) => {
                                field.onChange(e.target.value);
                            }}
                        />
                    )}
                />
                {errors.title?.message && <span className="p-[10px] text-sm text-red-500">{errors.title.message}</span>}
            </FormField>

            <FormField label="답변" isRequired>
                <Controller
                    render={({ field }) => (
                        <div className={'w-2/3'}>
                            <DEXT5Editor
                                id={editorIdRef.current}
                                config={config}
                                readOnly={false}
                                onLoaded={() => {
                                    setEditorLoad(true);
                                }}
                            />
                        </div>
                    )}
                    name={'answer'}
                    control={control}
                />
                {isEditorMissing && <span className="p-[10px] text-sm text-red-500">{VALIDATION_MESSAGE.REQUIRED}</span>}
            </FormField>

            {isUpdate && (
                <>
                    <FormField label="등록일">
                        <Controller render={({ field }) => <Input name="createdDate" value={field.value} placeholder="YYYY-MM-DD HH:MM:SS" disabled />} name={'createdDate'} control={control} />
                    </FormField>

                    <FormField label="수정일">
                        <Controller render={({ field }) => <Input name="updatedDate" value={field.value} placeholder="YYYY-MM-DD HH:MM:SS" disabled />} name={'updatedDate'} control={control} />
                    </FormField>
                </>
            )}
            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      //@ts-ignore
                      onDelete: handleDelete,
                      state: dataFetchEnable ? 'update' : 'create',
                  })
                : children}
        </form>
    );
};

export default FormSection;
