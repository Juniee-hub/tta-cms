'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';

interface Props {
    children: React.ReactNode;
}
type FormValues = {
    forumName: string;
};
const FormSection = ({ children }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const usePath = usePathname();
    const organizationId = usePath?.split('/').slice(-1)[0];
    const router = useRouter();
    const queryClient = useQueryClient();

    // RHF
    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
        setValue,
        watch,
    } = useForm<FormValues>({
        defaultValues: {
            forumName: '',
        },
    });
    const dataFetchEnable = !!organizationId && !isNaN(Number(organizationId));

    const onSubmit: SubmitHandler<FormValues> = async (values) => {
        const submitData = { ...values, ...(organizationId && { orgId: organizationId }) };

        messageApi.open({ type: 'loading', content: '처리중입니다...', duration: 0, key: 'tech-msg' });

        try {
            await axios.post(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/organizations/${dataFetchEnable ? 'update-org' : 'create-org'}`, submitData);

            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'tech-msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['organization']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({ type: 'error', content: '에러가 발생했습니다. 다시 시도해주세요.', key: 'tech-msg' });
            throw error;
        }
    };

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['organization', 'detail', organizationId],
        queryFn: async () => {
            const res = await axios.get(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/organizations/${organizationId}`);
            return res.data.data;
        },
        enabled: dataFetchEnable,
    });

    useEffect(() => {
        if (rawData) {
            reset({
                forumName: rawData?.forumName ?? '',
            });
        }
    }, [rawData, reset]);

    // ====== 삭제 ======
    const handleDelete = async () => {
        if (!organizationId) return;

        try {
            messageApi.open({ type: 'loading', content: '삭제중입니다...', duration: 0, key: 'msg' });
            await axios.post(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/organizations/delete-org/${organizationId}`);

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['tech-field']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({ type: 'error', content: '삭제 중 오류가 발생했습니다.', key: 'msg' });
        }
    };

    return (
        <form id={'organization-form'} className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
            <FormField label="기구명" isRequired>
                <Controller name={'forumName'} control={control} render={({ field }) => <Input {...field} placeholder="기구명을 입력하세요." />} />
            </FormField>

            {/* 하위 액션 버튼 등 */}
            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      // @ts-ignore
                      onDelete: handleDelete,
                  })
                : children}
        </form>
    );
};

export default FormSection;
