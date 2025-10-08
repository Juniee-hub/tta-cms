'use client';

import React from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import { Controller, useForm } from 'react-hook-form';
import { Input, message, Radio } from 'antd';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { useQueryClient } from '@tanstack/react-query';

interface Props {
    data: any;
    handleCancel: () => void;
}
type FormData = {
    keywordId: number;
    title: string;
    isUsed: string;
};

enum VALIDATION_MESSAGE {
    REQUIRED = '필수값입니다.',
}

const TdocSearchKeywordModalContent = ({ data, handleCancel }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();

    const {
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            keywordId: data.keywordId,
            title: data.title,
            isUsed: data.isUsed,
        },
        mode: 'onChange',
    });

    const onSubmit = async (data: FormData) => {
        if (isNaN(data.keywordId)) return;

        const reqDTO = {
            keywordId: data.keywordId,
            title: data.title,
            isUsed: data.isUsed,
        };
        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/tdoc-search-keywords/update`;

        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                key: 'msg',
                duration: 0,
            });

            await axios.post(apiUrl, reqDTO);

            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    handleCancel();
                    //@ts-ignore
                    queryClient.invalidateQueries(['tdoc-keywords']);
                },
            });
        } catch (error) {
            console.error('Error:', error);
            throw error;
        }
    };
    return (
        <form onSubmit={handleSubmit(onSubmit)} className={'border-t border-[#052561] text-[15px]'}>
            {contextHolder}
            <FormField label="키워드명" isRequired>
                <Controller
                    control={control}
                    name={'title'}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                    render={({ field }) => (
                        <Input
                            name="title"
                            value={field.value}
                            placeholder="키워드명을 입력해주세요."
                            className="w-[520px]"
                            onChange={(e) => {
                                field.onChange(e.target.value);
                            }}
                        />
                    )}
                />
                {errors.title?.message && <span className="p-[10px] text-sm text-red-500">{errors.title.message}</span>}
            </FormField>
            <FormField label="사용 여부" isRequired>
                <Controller
                    control={control}
                    name={'isUsed'}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                    render={({ field }) => (
                        <div className={`flex gap-20 p-[10px]`}>
                            <Radio.Group
                                {...field}
                                defaultValue={'Y'}
                                options={[
                                    { value: 'Y', label: '사용' },
                                    { value: 'N', label: '미사용' },
                                ]}
                            />
                        </div>
                    )}
                />
                {errors.isUsed?.message && <span className={'flex items-center p-[10px] text-sm text-red-500'}>{errors.isUsed.message}</span>}
            </FormField>
            <div className={'align-center mt-10 flex justify-end gap-10'}>
                <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={() => handleCancel()}>
                    취소
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" type={'submit'}>
                    저장
                </Button>
            </div>
        </form>
    );
};

export default TdocSearchKeywordModalContent;
