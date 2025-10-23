'use client';

import LoadingDialog from '@/components/common/form/Loading';
import FormField from '@/components/new_cms/common/form/FormField';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Input as AntdInput, message, Select } from 'antd';
import { useParams, useRouter } from 'next/navigation';
import React, { useEffect, useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';

interface Props {
    children: React.ReactNode;
}

type FormValues = {
    // 분류(소분류 코드)
    field: string | number | undefined;
    name: string;
    title: string; // 소속
    email?: string;
    phone?: string;
};

const FormSection = ({ children }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();
    const { id } = useParams<{ id?: string }>();
    const router = useRouter();

    const { data } = useQuery({
        queryKey: ['termAuthorDetail', id],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/committeeDetailes`, {
                params: {
                    adminSeq: id,
                },
            });
            return data.result;
        },
        enabled: !!id,
    });

    // 소분류 옵션 조회
    const { data: options, isLoading } = useQuery({
        queryKey: ['smallCategoryAll'],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/smallCategoryAll`);
            return data.result.items as Array<{
                bigCategoryCd: number;
                subCategories: Array<{ subCategoryCd: number | string; subCategoryNm: string }>;
            }>;
        },
        // bigCategoryCd === 49인 항목의 subCategories를 Select options로 변환
        select: (items) =>
            (items?.find((it) => it.bigCategoryCd === 49)?.subCategories ?? []).map((s) => ({
                value: s.subCategoryCd,
                label: s.subCategoryNm,
            })),
    });

    // RHF
    const {
        handleSubmit,
        control,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        defaultValues: {
            field: undefined, // 최초 미선택
            name: '',
            title: '',
            email: '',
            phone: '',
        },
        mode: 'onSubmit',
    });

    const selectOptions = useMemo(() => options ?? [], [options]);
    useEffect(() => {
        if (data) {
            reset({
                field: data.smallField,
                name: data.adminNm,
                title: data.adminOrg,
                email: data.adminEmail,
                phone: data.adminPhone,
            });
        }
    }, [data, reset]);
    // 제출
    const onSubmit = async (values: FormValues) => {
        const submitData = {
            smallField: values.field,
            adminNm: values.name,
            adminOrg: selectOptions.find((item) => item.value === values.field)?.label,
            adminEmail: values.email || '',
            adminPhone: values.phone || '',
            ...(id && { adminSeq: Number(id) }),
        };

        messageApi.open({
            type: 'loading',
            content: '처리중입니다.',
            duration: 0,
            key: 'msg',
        });
        try {
            const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/${id ? 'committeeUpdate' : 'committeeCreate'}`;
            await axios.post(apiUrl, submitData);
            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: async () => {
                    await queryClient.invalidateQueries({ queryKey: ['termAuthor'] });
                    router.back();
                },
            });
        } catch (error) {
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
        }
    };

    const handleDelete = async () => {
        const submitData = {
            ...(id && { adminSeq: Number(id) }),
            isDel: 'Y',
        };

        messageApi.open({
            type: 'loading',
            content: '처리중입니다.',
            duration: 0,
            key: 'msg',
        });
        try {
            const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/committeeUpdate`;
            await axios.post(apiUrl, submitData);
            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: async () => {
                    await queryClient.invalidateQueries({ queryKey: ['termAuthor'] });
                    router.back();
                },
            });
        } catch (error) {
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
        }
    };

    if (isLoading) return <LoadingDialog isLoading />;

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)} noValidate>
            {contextHolder}
            {/* 분야(= 소분류) */}
            <FormField label="분야">
                <Controller
                    name="field"
                    control={control}
                    rules={{ required: '분야를 선택해주세요.' }}
                    render={({ field }) => (
                        <Select
                            {...field}
                            className="h-[44px] w-[520px]"
                            placeholder="선택"
                            options={selectOptions}
                            allowClear={true}
                            value={field.value ?? undefined}
                            onChange={(v) => field.onChange(v)}
                            showSearch
                            optionFilterProp="label"
                        />
                    )}
                />
                {errors.field && <p className="mt-1 text-sm text-red-600">{errors.field.message}</p>}
            </FormField>

            {/* 이름 */}
            <FormField label="이름" isRequired>
                <Controller
                    name="name"
                    control={control}
                    rules={{ required: '이름을 입력해주세요.' }}
                    render={({ field }) => <AntdInput {...field} placeholder="이름 입력란입니다." className="h-[44px] w-[520px]" />}
                />
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
            </FormField>

            {/* 소속 */}
            <FormField label="소속" isRequired>
                <Controller
                    name="title"
                    control={control}
                    rules={{ required: '소속을 입력해주세요.' }}
                    render={({ field }) => <AntdInput {...field} placeholder="소속 입력란입니다." className="h-[44px] w-[520px]" />}
                />
                {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
            </FormField>

            {/* 이메일 */}
            <FormField label="이메일">
                <Controller
                    name="email"
                    control={control}
                    rules={{
                        pattern: {
                            value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
                            message: '이메일 형식이 올바르지 않습니다.',
                        },
                    }}
                    render={({ field }) => <AntdInput {...field} placeholder="이메일 입력란입니다." className="h-[44px] w-[520px]" />}
                />
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
            </FormField>

            {/* 전화번호 */}
            <FormField label="전화번호">
                <Controller
                    name="phone"
                    control={control}
                    rules={{
                        pattern: {
                            // 숫자/하이픈만 허용(예: 010-1234-5678)
                            value: /^[0-9-]*$/,
                            message: '숫자와 하이픈(-)만 입력 가능합니다.',
                        },
                    }}
                    render={({ field }) => (
                        <AntdInput
                            {...field}
                            placeholder="전화번호 입력란입니다."
                            className="h-[44px] w-[520px]"
                            onBlur={(e) => {
                                const value = e.target.value.replace(/-/g, '');
                                if (value.length === 11) {
                                    // 11자리 숫자인 경우 (예: 01012345678)
                                    field.onChange(value.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3'));
                                } else if (value.length === 10) {
                                    // 10자리 숫자인 경우 (예: 0212345678)
                                    field.onChange(value.replace(/(\d{2})(\d{4})(\d{4})/, '$1-$2-$3'));
                                }
                                field.onBlur();
                            }}
                        />
                    )}
                />
                {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
            </FormField>

            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      //@ts-ignore
                      onDelete: handleDelete, // 여기서 props 주입
                  })
                : children}
        </form>
    );
};

export default FormSection;
